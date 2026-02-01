import { useState } from "react";
import { searchPersonByImage } from "../services/missingPersonService";

export default function FindPerson() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
      setError("");
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
      setError("");
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleSearch = async () => {
    if (!selectedImage) {
      setError("Please select an image to search");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const results = await searchPersonByImage(selectedImage);
      setSearchResults(results);
    } catch (err) {
      setError("Failed to search for person. Please try again.");
      console.error("Search error:", err);
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setSearchResults([]);
    setError("");
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Find Person</h1>
        <p className="page-subtitle">
          Upload an image to search for missing persons using AI face recognition
        </p>
      </div>

      <div className="grid grid-2">
        {/* Upload Section */}
        <div className="card">
          <h2 style={{ marginBottom: "20px", color: "#374151" }}>Upload Image</h2>
          
          <div
            className="image-upload"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={() => document.getElementById('imageInput').click()}
          >
            {imagePreview ? (
              <div>
                <img src={imagePreview} alt="Preview" className="image-preview" />
                <p style={{ marginTop: "10px", color: "#6b7280" }}>
                  Click to change image or drag a new one
                </p>
              </div>
            ) : (
              <div>
                <div style={{ fontSize: "48px", marginBottom: "16px", color: "#9ca3af" }}>
                  📷
                </div>
                <p style={{ color: "#6b7280", marginBottom: "8px" }}>
                  Click to upload or drag and drop
                </p>
                <p style={{ color: "#9ca3af", fontSize: "14px" }}>
                  PNG, JPG, GIF up to 10MB
                </p>
              </div>
            )}
          </div>

          <input
            id="imageInput"
            type="file"
            accept="image/*"
            onChange={handleImageSelect}
            style={{ display: "none" }}
          />

          {error && (
            <div className="alert alert-error" style={{ marginTop: "16px" }}>
              {error}
            </div>
          )}

          <div style={{ marginTop: "20px", display: "flex", gap: "12px" }}>
            <button
              className="btn btn-primary"
              onClick={handleSearch}
              disabled={loading || !selectedImage}
              style={{ flex: 1 }}
            >
              {loading ? "Searching..." : "Search Person"}
            </button>
            
            <button
              className="btn btn-secondary"
              onClick={clearSearch}
              disabled={loading}
            >
              Clear
            </button>
          </div>
        </div>

        {/* Results Section */}
        <div className="card">
          <h2 style={{ marginBottom: "20px", color: "#374151" }}>Search Results</h2>
          
          {loading && (
            <div className="loading">
              <div className="spinner"></div>
            </div>
          )}

          {searchResults.length > 0 && !loading && (
            <div>
              <div className="alert alert-info">
                Found {searchResults.length} potential match(es)
              </div>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {searchResults.map((person, index) => (
                  <div
                    key={index}
                    style={{
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                      padding: "16px",
                      background: "#f9fafb"
                    }}
                  >
                    <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                      {person.imageUrl && (
                        <img
                          src={person.imageUrl}
                          alt={person.name}
                          style={{
                            width: "80px",
                            height: "80px",
                            borderRadius: "8px",
                            objectFit: "cover"
                          }}
                        />
                      )}
                      
                      <div style={{ flex: 1 }}>
                        <h3 style={{ margin: "0 0 8px 0", color: "#1f2937" }}>
                          {person.name}
                        </h3>
                        <p style={{ margin: "4px 0", color: "#6b7280" }}>
                          <strong>Age:</strong> {person.age}
                        </p>
                        <p style={{ margin: "4px 0", color: "#6b7280" }}>
                          <strong>Last Seen:</strong> {person.lastSeenLocation}
                        </p>
                        <p style={{ margin: "4px 0", color: "#6b7280" }}>
                          <strong>Confidence:</strong> {person.confidence}%
                        </p>
                        
                        <div style={{ marginTop: "12px" }}>
                          <span
                            className={`badge ${
                              person.confidence > 80
                                ? "badge-success"
                                : person.confidence > 60
                                ? "badge-warning"
                                : "badge-danger"
                            }`}
                          >
                            {person.confidence > 80
                              ? "High Match"
                              : person.confidence > 60
                              ? "Possible Match"
                              : "Low Match"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {searchResults.length === 0 && !loading && selectedImage && (
            <div className="alert alert-warning">
              No matches found. The person might not be in our missing persons database.
            </div>
          )}

          {!selectedImage && !loading && (
            <div style={{ textAlign: "center", color: "#9ca3af", padding: "40px" }}>
              Upload an image to start searching
            </div>
          )}
        </div>
      </div>
    </div>
  );
}