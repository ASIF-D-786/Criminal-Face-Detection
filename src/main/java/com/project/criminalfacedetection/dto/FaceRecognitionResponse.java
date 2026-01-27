package com.project.criminalfacedetection.dto;

import java.util.List;

public class FaceRecognitionResponse {

    private String media_type;
    private int faces_detected;
    private int frames_processed; // for video
    private List<Result> results;

    public static class Result {
        private String name;
        private double confidence;

        public String getName() {
            return name;
        }

        public void setName(String name) {
            this.name = name;
        }

        public double getConfidence() {
            return confidence;
        }

        public void setConfidence(double confidence) {
            this.confidence = confidence;
        }
    }

    public String getMedia_type() {
        return media_type;
    }

    public void setMedia_type(String media_type) {
        this.media_type = media_type;
    }

    public int getFaces_detected() {
        return faces_detected;
    }

    public void setFaces_detected(int faces_detected) {
        this.faces_detected = faces_detected;
    }

    public int getFrames_processed() {
        return frames_processed;
    }

    public void setFrames_processed(int frames_processed) {
        this.frames_processed = frames_processed;
    }

    public List<Result> getResults() {
        return results;
    }

    public void setResults(List<Result> results) {
        this.results = results;
    }
}
