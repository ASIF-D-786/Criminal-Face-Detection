package com.project.criminalfacedetection.dto;

import java.util.List;

public class FlaskResponse {
    private int faces_detected;
    private List<FaceResult> results;

    public int getFaces_detected() { return faces_detected; }
    public void setFaces_detected(int faces_detected) { this.faces_detected = faces_detected; }

    public List<FaceResult> getResults() { return results; }
    public void setResults(List<FaceResult> results) { this.results = results; }
}
