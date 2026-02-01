import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getAnalysisByComplaint } from "../services/aiAnalysisService";

export default function AiAnalysis() {
  const { complaintId } = useParams();
  const [results, setResults] = useState([]);

  useEffect(() => {
    const load = async () => {
      const res = await getAnalysisByComplaint(complaintId);
      setResults(res.data);
    };
    load();
  }, [complaintId]);

  return (
    <div>
      <h2>AI Analysis Results</h2>

      {results.length === 0 && <p>No AI results found</p>}

      {results.map((r) => (
        <div
          key={r.id}
          style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}
        >
          <p><strong>Detected Name:</strong> {r.detectedName}</p>
          <p><strong>Confidence:</strong> {r.confidence}%</p>
          <p><strong>Faces Detected:</strong> {r.facesDetected}</p>
          <p><strong>Media Type:</strong> {r.mediaType}</p>
        </div>
      ))}
    </div>
  );
}