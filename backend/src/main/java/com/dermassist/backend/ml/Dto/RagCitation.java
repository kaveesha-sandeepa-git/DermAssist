package com.dermassist.backend.ml.Dto;

public record RagCitation(
        String source ,
        String title,
        String snippet,
        Double score
) {
}
