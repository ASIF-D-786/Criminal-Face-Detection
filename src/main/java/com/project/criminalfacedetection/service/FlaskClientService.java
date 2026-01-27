package com.project.criminalfacedetection.service;

import com.project.criminalfacedetection.dto.FaceResult;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Service
public class FlaskClientService {

    @Autowired
    private RestTemplate restTemplate;

    private static final String FLASK_URL = "http://127.0.0.1:5000/recognize";

    public FaceResult recognizeImage(String imageName) {

        // Request body expected by Flask
        Map<String, String> request = new HashMap<>();
        request.put("image", imageName);

        return restTemplate.postForObject(
                FLASK_URL,
                request,
                FaceResult.class
        );
    }
}
