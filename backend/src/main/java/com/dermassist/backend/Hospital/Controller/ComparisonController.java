package com.dermassist.backend.Hospital.Controller;

import com.dermassist.backend.Common.ResourceNotFoundException;
import com.dermassist.backend.Common.TenantContext;
import com.dermassist.backend.Hospital.Dto.ComparisonResponse;
import com.dermassist.backend.Hospital.Mapper.VisitMapper;
import com.dermassist.backend.Hospital.Repository.LesionRepository;
import com.dermassist.backend.Hospital.Repository.VisitRepository;
import com.dermassist.backend.Hospital.Service.ReferralPdfService;
import com.dermassist.backend.ml.Dto.SearchRequest;
import com.dermassist.backend.ml.Dto.SearchResponse;
import com.dermassist.backend.ml.MlServiceClient;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
public class ComparisonController {
    private final LesionRepository lesionRepository;
    private final VisitRepository visitRepository;
    private final VisitMapper visitMapper;
    private final ReferralPdfService referralPdfService;
    private final TenantContext tenantContext;
    private final MlServiceClient mlServiceClient;

    @GetMapping("/lesions/{lesionId}/comparison")
    public ComparisonResponse comparison(@PathVariable Long lesionId) {
        Long hospitalId = tenantContext.requireHospitalId();
        lesionRepository.findByIdAndHospitalId(lesionId, hospitalId)
                .orElseThrow(() -> new ResourceNotFoundException("Lesion not found"));
        var visits = visitRepository.findByLesionIdAndHospitalIdOrderByVisitedAtAsc(lesionId, hospitalId);
        if (visits.isEmpty()) return new ComparisonResponse(null, null, null, java.util.List.of());
        var baseline = visits.get(0);
        var latest = visits.get(visits.size() - 1);
        Double delta = baseline.getDiameterMm() == null || latest.getDiameterMm() == null
                ? null : latest.getDiameterMm() - baseline.getDiameterMm();
        return new ComparisonResponse(
                visitMapper.toResponse(baseline),
                visitMapper.toResponse(latest),
                delta,
                visits.stream().map(visitMapper::toResponse).toList()
        );
    }

    @GetMapping("/lesions/{lesionId}/referral-pdf")
    public ResponseEntity<byte[]> referralPdf(@PathVariable Long lesionId) {
        ComparisonResponse comparison = comparison(lesionId);
        byte[] pdf = referralPdfService.createReferral(comparison);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"dermassist-referral-" + lesionId + ".pdf\"")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
    }

    @PostMapping("/rag/search")
    public SearchResponse ragSearch(@RequestBody SearchRequest request) {
        return mlServiceClient.searchRag(request);
    }
}
