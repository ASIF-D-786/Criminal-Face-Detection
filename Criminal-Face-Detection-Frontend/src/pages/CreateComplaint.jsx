import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createComplaint, createComplaintWithMedia } from "../services/complaintService";

export default function CreateComplaint() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    incidentDate: "",
    category: "THEFT"
  });
  const [media, setMedia] = useState(null);
  const [mediaPreview, setMediaPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const categories = [
    { value: "THEFT", label: "🔓 Theft" },
    { value: "ASSAULT", label: "👊 Assault" },
    { value: "FRAUD", label: "💳 Fraud" },
    { value: "VANDALISM", label: "🔨 Vandalism" },
    { value: "BURGLARY", label: "🏠 Burglary" },
    { value: "CYBERCRIME", label: "💻 Cybercrime" },
    { value: "DRUG_RELATED", label: "💊 Drug Related" },
    { value: "TRAFFIC", label: "🚗 Traffic Violation" },
    { value: "OTHER", label: "📋 Other" }
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError("");
  };

  const handleMediaSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setMedia(file);
      
      // Create preview for images
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => setMediaPreview(e.target.result);
        reader.readAsDataURL(file);
      } else {
        setMediaPreview(null);
      }
      setError("");
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && (file.type.startsWith('image/') || file.type.startsWith('video/'))) {
      setMedia(file);
      
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => setMediaPreview(e.target.result);
        reader.readAsDataURL(file);
      } else {
        setMediaPreview(null);
      }
      setError("");
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const validateForm = () => {
    if (!formData.title.trim()) {
      setError("Title is required");
      return false;
    }
    if (!formData.description.trim()) {
      setError("Description is required");
      return false;
    }
    if (!formData.location.trim()) {
      setError("Location is required");
      return false;
    }
    if (!formData.incidentDate) {
      setError("Incident date is required");
      return false;
    }
    return true;
  };

  const submitComplaint = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    setError("");

    try {
      if (media) {
        await createComplaintWithMedia({
          ...formData,
          media
        });
      } else {
        await createComplaint(formData);
      }

      setSuccess("Complaint submitted successfully! Redirecting...");
      setTimeout(() => {
        navigate("/user/complaints");
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit complaint. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const clearForm = () => {
    setFormData({
      title: "",
      description: "",
      location: "",
      incidentDate: "",
      category: "THEFT"
    });
    setMedia(null);
    setMediaPreview(null);
    setError("");
    setSuccess("");
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">File a Complaint</h1>
        <p className="page-subtitle">
          Report an incident or crime for investigation
        </p>
      </div>

      <div className="card" style={{ maxWidth: "800px", margin: "0 auto" }}>
        <form onSubmit={submitComplaint}>
          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Incident Title *</label>
              <input
                className="form-input"
                type="text"
                name="title"
                placeholder="Brief title of the incident"
                value={formData.title}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Category *</label>
              <select
                className="form-input"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
              >
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Detailed Description *</label>
            <textarea
              className="form-textarea"
              name="description"
              placeholder="Provide a detailed description of what happened, including any relevant details..."
              value={formData.description}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Location *</label>
              <input
                className="form-input"
                type="text"
                name="location"
                placeholder="Where did this incident occur?"
                value={formData.location}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Incident Date *</label>
              <input
                className="form-input"
                type="datetime-local"
                name="incidentDate"
                value={formData.incidentDate}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Evidence (Photos/Videos)</label>
            
            <div
              className="image-upload"
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onClick={() => document.getElementById('mediaInput').click()}
            >
              {mediaPreview ? (
                <div>
                  <img src={mediaPreview} alt="Preview" className="image-preview" />
                  <p style={{ marginTop: "10px", color: "#6b7280" }}>
                    {media?.name} - Click to change
                  </p>
                </div>
              ) : media ? (
                <div>
                  <div style={{ fontSize: "48px", marginBottom: "16px", color: "#9ca3af" }}>
                    🎥
                  </div>
                  <p style={{ color: "#6b7280", marginBottom: "8px" }}>
                    {media.name}
                  </p>
                  <p style={{ color: "#9ca3af", fontSize: "14px" }}>
                    Click to change file
                  </p>
                </div>
              ) : (
                <div>
                  <div style={{ fontSize: "48px", marginBottom: "16px", color: "#9ca3af" }}>
                    📎
                  </div>
                  <p style={{ color: "#6b7280", marginBottom: "8px" }}>
                    Click to upload or drag and drop
                  </p>
                  <p style={{ color: "#9ca3af", fontSize: "14px" }}>
                    Images, videos up to 50MB
                  </p>
                </div>
              )}
            </div>

            <input
              id="mediaInput"
              type="file"
              accept="image/*,video/*"
              onChange={handleMediaSelect}
              style={{ display: "none" }}
            />
          </div>

          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}

          {success && (
            <div className="alert alert-success">
              {success}
            </div>
          )}

          <div style={{ 
            display: "flex", 
            gap: "12px", 
            marginTop: "24px",
            justifyContent: "flex-end"
          }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={clearForm}
              disabled={loading}
            >
              Clear Form
            </button>
            
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Complaint"}
            </button>
          </div>
        </form>

        <div style={{ 
          marginTop: "24px", 
          padding: "16px", 
          background: "#f0f9ff", 
          borderRadius: "8px",
          fontSize: "14px",
          color: "#1e40af",
          border: "1px solid #bfdbfe"
        }}>
          <strong>📋 Important Notes:</strong>
          <ul style={{ marginTop: "8px", marginLeft: "20px" }}>
            <li>Provide as much detail as possible for better investigation</li>
            <li>Include photos or videos if available as evidence</li>
            <li>You will receive updates on your complaint status</li>
            <li>For emergencies, call local authorities immediately</li>
          </ul>
        </div>
      </div>
    </div>
  );
}