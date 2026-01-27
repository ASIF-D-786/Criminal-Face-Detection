package com.project.criminalfacedetection.controller;

import com.project.criminalfacedetection.dto.FaceResult;
import com.project.criminalfacedetection.service.FlaskClientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/face")
public class FaceController {

    @Autowired
    private FlaskClientService flaskClientService;

    // TEST endpoint
    @PostMapping("/ping")
    public String ping() {
        return "FACE CONTROLLER WORKING";
    }

    // REAL endpoint
    @PostMapping("/recognize")
    public FaceResult recognize(@RequestParam String image) {
        return flaskClientService.recognizeImage(image);
    }
}
