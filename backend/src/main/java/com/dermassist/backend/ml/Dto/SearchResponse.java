package com.dermassist.backend.ml.Dto;

import java.sql.ResultSet;
import java.util.List;

public record SearchResponse(
        boolean vectorDb,
        List<RagResult> results
) {
}
