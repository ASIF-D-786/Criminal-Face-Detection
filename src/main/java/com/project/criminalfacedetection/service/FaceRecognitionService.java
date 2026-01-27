package com.project.criminalfacedetection.service;

import com.project.criminalfacedetection.dto.FaceRecognitionResponse;
import org.springframework.core.io.FileSystemResource;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;

import java.io.File;

@Service
public class FaceRecognitionService {

    private static final String AI_URL = "http://localhost:5000/recognize";

    public FaceRecognitionResponse recognize(String mediaPath) {

        RestTemplate restTemplate = new RestTemplate();

        FileSystemResource fileResource =
                new FileSystemResource(new File(mediaPath));

        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
        body.add("media", fileResource); // must match Flask key

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.MULTIPART_FORM_DATA);

        HttpEntity<MultiValueMap<String, Object>> request =
                new HttpEntity<>(body, headers);

        ResponseEntity<FaceRecognitionResponse> response =
                restTemplate.postForEntity(
                        AI_URL,
                        request,
                        FaceRecognitionResponse.class
                );

        return response.getBody();
    }
}
