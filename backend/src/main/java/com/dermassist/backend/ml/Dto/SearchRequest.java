package com.dermassist.backend.ml.Dto;

import jakarta.validation.constraints.NotBlank;

public record SearchRequest(
        @NotBlank
        String query,

        Integer topK
) {
}
