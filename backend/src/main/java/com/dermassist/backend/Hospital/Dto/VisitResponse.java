package com.dermassist.backend.Hospital.Dto;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

public record VisitResponse(

        Long id,
        Long lesionId,
        LocalDateTime visitedAt,
        String captureMode,
        Double diameterMm,
        Map<String, Double> probs,
        String heatMapBase64,
        String concernLevel,
        Map<String, Object> fusionAudit,
        List<Map<String, Object>> ragCitations,
        boolean simulated,
        String clinicianNotes,
        String modelUsed,
        String topClass
) {
}
