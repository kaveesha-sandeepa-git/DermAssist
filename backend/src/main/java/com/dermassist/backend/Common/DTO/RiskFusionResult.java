package com.dermassist.backend.Common.DTO;

import java.util.List;

public record RiskFusionResult(
        String concernLevel,
        int score,
        double malignantProbability,
        List<RiskRule> ruleBreakDown

) {
}
