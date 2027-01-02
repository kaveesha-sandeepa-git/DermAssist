package com.dermassist.backend.ml.Dto;

import java.util.Map;

public record RagResult(
        String source,
        String title,
        String snippet,
        Double score,
        Map<String,Object> metadata
) {
}
