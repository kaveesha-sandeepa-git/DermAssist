package com.dermassist.backend.Common.DTO;

public record RiskRule(
        String factor,
        String input,
        int points
) {}
