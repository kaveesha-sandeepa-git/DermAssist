package com.dermassist.backend.Hospital.Dto;

import java.util.List;

public record ComparisonResponse(
        VisitResponse baselineVisit,
        VisitResponse latestVisit,
        Double diameterDeltaMm,
        List<VisitResponse> visitHistory
) {
}
