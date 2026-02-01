import React from "react";
import "./MediaViewer.css";

const BACKEND_URL = "http://localhost:8080";

export default function MediaViewer({ mediaType, mediaPath }) {
  if (!mediaPath) return null;

  const fullUrl = `${BACKEND_URL}/${mediaPath}`;

  return (
    <div style={{ marginTop: "12px" }}>
      {mediaType === "IMAGE" && (
        <img
          src={fullUrl}
          alt="Evidence"
          style={{
            maxWidth: "100%",
            maxHeight: "400px",
            borderRadius: "8px",
            border: "1px solid #ccc"
          }}
        />
      )}

      {mediaType === "VIDEO" && (
        <video
          src={fullUrl}
          controls
          style={{
            width: "100%",
            maxHeight: "450px",
            borderRadius: "8px",
            border: "1px solid #ccc"
          }}
        />
      )}
    </div>
  );
}