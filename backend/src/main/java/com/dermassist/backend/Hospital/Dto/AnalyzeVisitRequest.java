package com.dermassist.backend.Hospital.Dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PositiveOrZero;

public record AnalyzeVisitRequest(

        @NotBlank
        String captureMode,

        @PositiveOrZero
        Double diameterMm,

        String clinicianNotes,
        boolean evolution,
        boolean borderOrMultipleColors,
        boolean bleedingOrNonBleeding
) {
}
