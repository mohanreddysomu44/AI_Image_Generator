package com.ai.SpringAi;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

@Service
public class ChatService {

    private final WebClient webClient;
    private final String apikey;

    public ChatService(WebClient.Builder webClientBuilder,
                       @Value("${spring.ai.replicate.url}") String baseurl,
                       @Value("${spring.ai.replicate.api.key}") String replicateApikey) {
        this.apikey = replicateApikey;
        this.webClient = webClientBuilder.baseUrl(baseurl).build();
    }

    public String AIReply(String prompt) {
        String requestBody = String.format("""
            {
              "input": {
                "prompt": "%s",
                "aspect_ratio": "16:9",
                "safety_filter_level": "block_medium_and_above"
              }
            }
            """, prompt);

        String response= webClient.post()
                .header("Authorization", "Token " + apikey)
                .header("Content-Type", "application/json")
                .bodyValue(requestBody)
                .retrieve()
                .bodyToMono(String.class)
                .block();

          String imageUrl=extractUrl(response);
          return imageUrl;
    }

    public String extractUrl(String response){

          try {
            ObjectMapper map=new ObjectMapper();
            JsonNode node=map.readTree(response);

            String imageUrl=node.path("urls").path("stream").asText();

            return imageUrl;

            
          } catch (Exception e) {
            e.printStackTrace();
          }


          return "Something went wrong";
    }
}