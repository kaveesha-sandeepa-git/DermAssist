package com.dermassist.backend.ml;

import com.dermassist.backend.ml.Dto.MlAnalyzeResponse;
import com.dermassist.backend.ml.Dto.SearchRequest;
import com.dermassist.backend.ml.Dto.SearchResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;

@Service
@RequiredArgsConstructor
public class MlServiceClient {
    private final RestClient restClient;

    public MlAnalyzeResponse analyzeMl(
            byte[] image, String captureMode,String mimeType
    ){
        ByteArrayResource resource = new ByteArrayResource(image){
            @Override
            public String getFilename() {
                return "lesion.jpg";
            }
        };
        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
        body.add("image", resource);
        body.add("mode", captureMode);
        return restClient.post()
                .uri("/ml/analyze")
                .contentType(MediaType.MULTIPART_FORM_DATA)
                .body(body)
                .retrieve()
                .body(MlAnalyzeResponse.class);
    }

    public SearchResponse searchRag(SearchRequest request) {
        return restClient.post()
                .uri("/ml/rag/search")
                .contentType(MediaType.APPLICATION_JSON)
                .body(request)
                .retrieve()
                .body(SearchResponse.class);
    }
}
