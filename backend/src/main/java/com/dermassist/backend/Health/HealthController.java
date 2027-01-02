package com.dermassist.backend.Health;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/v1")
public class HealthController {

    @Value("${dermAssist.ml-service.url}")
    private String mlServiceUrl;

    public Map<String,Object> getHealth(){
        return Map.of(
                "status","UP",
                "db","configured",
                "ml-service",mlServiceUrl,
                "mode","visit-analysis"
        );
    }
}
