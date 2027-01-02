package com.dermassist.backend.Hospital.Controller;


import com.dermassist.backend.Common.DTO.RiskFusionResult;
import com.dermassist.backend.Common.ResourceNotFoundException;
import com.dermassist.backend.Common.RiskFusionService;
import com.dermassist.backend.Common.TenantContext;
import com.dermassist.backend.Hospital.Dto.VisitResponse;
import com.dermassist.backend.Hospital.Entity.Lesion;
import com.dermassist.backend.Hospital.Entity.Visit;
import com.dermassist.backend.Hospital.Mapper.VisitMapper;
import com.dermassist.backend.Hospital.Repository.LesionRepository;
import com.dermassist.backend.Hospital.Repository.VisitRepository;
import com.dermassist.backend.ml.Dto.MlAnalyzeResponse;
import com.dermassist.backend.ml.MlServiceClient;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import tools.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.util.Base64;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1")
public class VisitAnalysisController {
    private final LesionRepository lesionRepository;
    private final VisitRepository visitRepository;
    private final MlServiceClient mlServiceClient;
    private final RiskFusionService riskFusionService;
    private final VisitMapper visitMapper;
    private final ObjectMapper objectMapper;
    private final TenantContext tenantContext;


    @PostMapping(value = "/lesions/{lesionId}/visits/analyze", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public VisitResponse analyze(
            @PathVariable Long lesionId,
            @RequestParam("image") MultipartFile image,
            @RequestParam("captureMode") String captureMode,
            @RequestParam(value = "diameterMm", required = false) Double diameterMm,
            @RequestParam(value = "notes", defaultValue = "") String notes,
            @RequestParam(value = "evolution", defaultValue = "false") boolean evolution,
            @RequestParam(value = "borderOrMultipleColors", defaultValue = "false") boolean borderOrMultipleColors,
            @RequestParam(value = "bleedingOrNonHealing", defaultValue = "false") boolean bleedingOrNonHealing
    ) throws IOException {
        Long hospitalId = tenantContext.requireHospitalId();
        Lesion lesion = lesionRepository.findByIdAndHospitalId(lesionId, hospitalId)
                .orElseThrow(() -> new ResourceNotFoundException("Lesion not found"));

        if (image.isEmpty()) throw new IllegalArgumentException("Image is required");
        String contentType = image.getContentType();
        if (contentType == null || !contentType.startsWith("image/")) {
            throw new IllegalArgumentException("Uploaded file must be an image");
        }

        MlAnalyzeResponse ml = mlServiceClient.analyzeMl(image.getBytes(), captureMode, contentType);
        Double priorDiameter = visitRepository
                .findTopByLesionIdAndHospitalIdOrderByVisitedAtDesc(lesionId, hospitalId)
                .map(Visit::getDiameterMm).orElse(null);
        Double diameterDelta = priorDiameter == null || diameterMm == null
                ? null : diameterMm - priorDiameter;

        RiskFusionResult fusion = riskFusionService.fuse(
                ml.probs(), evolution, borderOrMultipleColors, bleedingOrNonHealing, diameterDelta);

        Visit visit = new Visit();
        visit.setHospitalId(hospitalId);
        visit.setLesion(lesion);
        visit.setCaptureMode(captureMode);
        visit.setDiameterMm(diameterMm);
        visit.setOriginalImage(image.getBytes());
        visit.setHeatMapImage(decodeHeatmap(ml.heatMapB64()));
        visit.setProbsJson(writeJson(ml.probs()));
        visit.setConcernLevel(fusion.concernLevel());
        visit.setFusionAudit(writeJson(fusion.ruleBreakDown()));
        visit.setRagCitation(writeJson(ml.ragCitations()));
        visit.setSimulated(ml.isSimulated());
        visit.setClinicianNotes(notes);
        visit.setModelUsed(ml.modelUsed());
        visit.setTopClass(ml.topClass());
        Visit saved = visitRepository.save(visit);
        return visitMapper.toResponse(saved);
    }

    private byte[] decodeHeatmap(String base64) {
        if (base64 == null || base64.isBlank()) return null;
        String value = base64.contains(",") ? base64.substring(base64.indexOf(',') + 1) : base64;
        try {
            return Base64.getDecoder().decode(value);
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Invalid heatmap image");
        }
    }

    private String writeJson(Object value) {
        if (value == null) return null;
        try {
            return objectMapper.writeValueAsString(value);
        } catch (Exception e) {
            throw new IllegalStateException("Could not serialize analysis result", e);
        }
    }
}
