import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getAiResultsByComplaint } from "../services/analysisService";
import MediaViewer from "../components/MediaViewer";

export default function OfficerAiResults() {
  const { complaintId } = useParams();
  const [results, setResults] = useState([]);

  useEffect(() => {
    getAiResultsByComplaint(complaintId).then(res => {
      setResults(res.data);
    });
  }, [complaintId]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>AI Analysis Results</h2>

      {results.map(result => (
        <div
          key={result.id}
          style={{
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "15px",
            marginBottom: "15px"
          }}
        >
          <p><strong>Detected:</strong> {result.detectedName}</p>
          <p><strong>Confidence:</strong> {result.confidence.toFixed(2)}%</p>
          <p><strong>Faces Detected:</strong> {result.facesDetected}</p>

          <MediaViewer
            mediaType={result.mediaType}
            mediaPath={result.mediaPath}
          />
        </div>
      ))}
    </div>
  );
}