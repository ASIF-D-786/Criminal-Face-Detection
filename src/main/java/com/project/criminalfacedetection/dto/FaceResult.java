package com.project.criminalfacedetection.dto;

import java.util.List;

public class FaceResult {

    private int faces_detected;
    private List<Result> results;

    public int getFaces_detected() {
        return faces_detected;
    }

    public void setFaces_detected(int faces_detected) {
        this.faces_detected = faces_detected;
    }

    public List<Result> getResults() {
        return results;
    }

    public void setResults(List<Result> results) {
        this.results = results;
    }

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
}
