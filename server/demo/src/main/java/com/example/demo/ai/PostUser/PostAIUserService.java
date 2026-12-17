package com.example.demo.ai.PostUser;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

import org.springframework.stereotype.Service;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

@Service
// docker exec -it ollama ollama pull qwen3.5:2b
public class PostAIUserService {

    public String createMessage() throws Exception {

        System.out.println("Executing AI request...");

        String prompt = "Create message about an interesting fact about biotechnology, neurosciense, galaxy, or AI, choose whatever topic you want, max 80 characters, only text without special characters.";
        String json = "{\"prompt\":\"" + prompt + "\"}";

        HttpClient client = HttpClient.newBuilder()
                .version(HttpClient.Version.HTTP_1_1)
                .build();

                
        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create("http://localhost:8000/generate"))
                .header("Content-Type", "application/json")
                .timeout(Duration.ofMinutes(5)) // a 2B model on CPU can be slow
                .POST(HttpRequest.BodyPublishers.ofString(json))
                .build();

        
        // Parse JSON to avoid {"message": "CRISPR...}
        
        HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
        
        String msg = response.body();
        return msg;
    }

}
