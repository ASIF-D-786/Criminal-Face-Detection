package com.project.criminalfacedetection.config;

import org.springframework.context.annotation.Configuration;

import java.io.File;

@Configuration
public class FileUploadConfig {

    public FileUploadConfig() {
        new File("uploads/images").mkdirs();
        new File("uploads/videos").mkdirs();
    }
}
