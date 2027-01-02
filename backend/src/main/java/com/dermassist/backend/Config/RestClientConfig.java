package com.dermassist.backend.Config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.client.JdkClientHttpRequestFactory;
import org.springframework.web.client.RestClient;

@Configuration
public class RestClientConfig {

    @Bean
    RestClient mlServiceRestClient(
            @Value("${dermAssist.ml-service.url}") String baseUrl
    ) {
        var httpClient = java.net.http.HttpClient.newBuilder()
                .connectTimeout(
                        java.time.Duration.ofSeconds(30)
                )
                .build();

        var factory =
                new JdkClientHttpRequestFactory(httpClient);
        return RestClient.builder()
                .baseUrl(baseUrl)
                .requestFactory(factory)
                .build();

    }
}
