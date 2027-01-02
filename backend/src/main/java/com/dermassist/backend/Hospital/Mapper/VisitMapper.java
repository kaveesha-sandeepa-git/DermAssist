package com.dermassist.backend.Hospital.Mapper;

import com.dermassist.backend.Hospital.Dto.VisitResponse;
import com.dermassist.backend.Hospital.Entity.Visit;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;

import java.util.Base64;
import java.util.Collections;
import java.util.List;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class VisitMapper {

    private final ObjectMapper objectMapper;

    public VisitResponse toResponse(Visit visit) {

        Map<String, Double> probs = readMap(visit.getProbsJson(), new TypeReference<>() {
        });

        Map<String, Object> audit = readMap(visit.getFusionAudit(), new TypeReference<>() {
        });

        List<Map<String, Object>> citations = readList(visit.getRagCitation());

        String heatMap = visit.getHeatMapImage() == null ? null :
                Base64.getEncoder().encodeToString(visit.getHeatMapImage());

        return new VisitResponse(
                visit.getId(),
                visit.getLesion().getId(),
                visit.getVisitedAt(),
                visit.getCaptureMode(),
                visit.getDiameterMm(),
                probs,
                heatMap,
                visit.getConcernLevel(),
                audit,
                citations,
                visit.isSimulated(),
                visit.getClinicianNotes(),
                visit.getModelUsed(),
                visit.getTopClass()
        );
    }

    private List<Map<String, Object>> readList(String ragCitation) {
        if (ragCitation == null || ragCitation.isBlank()) {
            return Collections.emptyList();
        }

        try {
            return objectMapper.readValue(ragCitation, new TypeReference<List<Map<String, Object>>>() {
            });

        } catch (Exception e) {
            throw new IllegalStateException("Could not parse ragCitation: " + ragCitation, e);
        }


    }

    private <T> T readMap(String json, TypeReference<T> type) {
        if (json == null || json.isBlank()) {
            return null;
        }

        try {
            return objectMapper.readValue(
                    json, type
            );

        } catch (Exception e) {
            throw new IllegalStateException("Could not read JSON object from " + json, e);
        }


    }
}
