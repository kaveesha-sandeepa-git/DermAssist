package com.dermassist.backend.ml.Dto;

import java.util.List;
import java.util.Map;

public record MlAnalyzeResponse(

        boolean passed,
        String modelUsed,
        boolean isSimulated,
        String topClass,
        Map<String,Double> probs,
        String heatMapB64,
        List<RagCitation> ragCitations
) {
}
