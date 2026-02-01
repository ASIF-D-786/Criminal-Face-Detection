import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyComplaints } from "../services/complaintService";

const BACKEND_URL = "http://localhost:8080";

export default function MyComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("ALL");

  useEffect(() => {
    loadComplaints();
  }, []);

  const loadComplaints = async () => {
    try {
      setLoading(true);
      const res = await getMyComplaints();
      setComplaints(res.data);
    } catch (err) {
      setError("Failed to load complaints");
      console.error("Error loading complaints:", err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "PENDING": return "badge-warning";
      case "APPROVED": return "badge-info";
      case "INVESTIGATING": return "badge-info";
      case "RESOLVED": return "badge-success";
      case "REJECTED": return "badge-danger";
      default: return "badge-info";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "PENDING": return "⏳";
      case "APPROVED": return "✅";
      case "INVESTIGATING": return "🔍";
      case "RESOLVED": return "✅";
      case "REJECTED": return "❌";
      default: return "📋";
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case "THEFT": return "🔓";
      case "ASSAULT": return "👊";
      case "FRAUD": return "💳";
      case "VANDALISM": return "🔨";
      case "BURGLARY": return "🏠";
      case "CYBERCRIME": return "💻";
      case "DRUG_RELATED": return "💊";
      case "TRAFFIC": return "🚗";
      default: return "📋";
    }
  };

  const filteredComplaints = complaints.filter(complaint => {
    if (filter === "ALL") return true;
    return complaint.status === filter;
  });

  const stats = {
    total: complaints.length,
    pending: complaints.filter(c => c.status === "PENDING").length,
    approved: complaints.filter(c => c.status === "APPROVED" || c.status === "INVESTIGATING").length,
    resolved: complaints.filter(c => c.status === "RESOLVED").length,
    rejected: complaints.filter(c => c.status === "REJECTED").length
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">My Complaints</h1>
        <p className="page-subtitle">
          Track the status of your filed complaints
        </p>
      </div>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-4" style={{ marginBottom: "32px" }}>
        <div className="stats-card">
          <div className="stats-number">{stats.total}</div>
          <div className="stats-label">Total Complaints</div>
        </div>
        
        <div className="stats-card">
          <div className="stats-number">{stats.pending}</div>
          <div className="stats-label">Pending Review</div>
        </div>
        
        <div className="stats-card">
          <div className="stats-number">{stats.approved}</div>
          <div className="stats-label">Under Investigation</div>
        </div>
        
        <div className="stats-card">
          <div className="stats-number">{stats.resolved}</div>
          <div className="stats-label">Resolved</div>
        </div>
      </div>

      <div className="card">
        {/* Filter Controls */}
        <div style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          marginBottom: "24px",
          flexWrap: "wrap",
          gap: "16px"
        }}>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {["ALL", "PENDING", "APPROVED", "INVESTIGATING", "RESOLVED", "REJECTED"].map((status) => (
              <button
                key={status}
                className={`btn ${filter === status ? "btn-primary" : "btn-secondary"}`}
                onClick={() => setFilter(status)}
                style={{ fontSize: "14px", padding: "8px 16px" }}
              >
                {status === "ALL" ? "All" : status.charAt(0) + status.slice(1).toLowerCase()}
              </button>
            ))}
          </div>

          <Link to="/user/create-complaint" className="btn btn-primary">
            📋 File New Complaint
          </Link>
        </div>

        {/* Complaints List */}
        {filteredComplaints.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {filteredComplaints.map((complaint) => (
              <div
                key={complaint.id}
                style={{
                  border: "1px solid #e5e7eb",
                  borderRadius: "12px",
                  padding: "24px",
                  background: "#f9fafb",
                  transition: "all 0.3s ease"
                }}
              >
                {/* Header */}
                <div style={{ 
                  display: "flex", 
                  justifyContent: "space-between", 
                  alignItems: "start",
                  marginBottom: "16px",
                  flexWrap: "wrap",
                  gap: "12px"
                }}>
                  <div>
                    <h3 style={{ 
                      margin: "0 0 8px 0", 
                      color: "#1f2937",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px"
                    }}>
                      {getCategoryIcon(complaint.category)} {complaint.title}
                    </h3>
                    <p style={{ margin: 0, color: "#6b7280", fontSize: "14px" }}>
                      Case #{complaint.id} • Filed on {new Date(complaint.createdAt || Date.now()).toLocaleDateString()}
                    </p>
                  </div>
                  
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontSize: "20px" }}>
                      {getStatusIcon(complaint.status)}
                    </span>
                    <span className={`badge ${getStatusBadge(complaint.status)}`}>
                      {complaint.status}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div style={{ marginBottom: "16px" }}>
                  <p style={{ 
                    margin: "0 0 12px 0", 
                    color: "#374151",
                    lineHeight: "1.6"
                  }}>
                    {complaint.description}
                  </p>
                  
                  {complaint.location && (
                    <p style={{ margin: "4px 0", color: "#6b7280", fontSize: "14px" }}>
                      📍 <strong>Location:</strong> {complaint.location}
                    </p>
                  )}
                  
                  {complaint.incidentDate && (
                    <p style={{ margin: "4px 0", color: "#6b7280", fontSize: "14px" }}>
                      📅 <strong>Incident Date:</strong> {new Date(complaint.incidentDate).toLocaleString()}
                    </p>
                  )}
                </div>

                {/* Media */}
                {complaint.mediaPath && (
                  <div style={{ marginBottom: "16px" }}>
                    {complaint.mediaType === "IMAGE" ? (
                      <img
                        src={`${BACKEND_URL}/${complaint.mediaPath}`}
                        alt="Evidence"
                        style={{
                          maxWidth: "300px",
                          width: "100%",
                          borderRadius: "8px",
                          border: "1px solid #e5e7eb"
                        }}
                      />
                    ) : complaint.mediaType === "VIDEO" ? (
                      <video 
                        controls 
                        style={{ 
                          maxWidth: "400px", 
                          width: "100%",
                          borderRadius: "8px"
                        }}
                      >
                        <source
                          src={`${BACKEND_URL}/${complaint.mediaPath}`}
                          type="video/mp4"
                        />
                        Your browser does not support the video tag.
                      </video>
                    ) : null}
                  </div>
                )}

                {/* Status Message */}
                <div style={{ 
                  padding: "12px 16px",
                  background: "white",
                  borderRadius: "8px",
                  border: "1px solid #e5e7eb"
                }}>
                  {complaint.status === "PENDING" && (
                    <p style={{ margin: 0, color: "#92400e" }}>
                      ⏳ Your complaint is pending review by our officers. You will be notified once it's assigned.
                    </p>
                  )}
                  {complaint.status === "APPROVED" && (
                    <p style={{ margin: 0, color: "#1e40af" }}>
                      ✅ Your complaint has been approved and assigned to an investigating officer.
                    </p>
                  )}
                  {complaint.status === "INVESTIGATING" && (
                    <p style={{ margin: 0, color: "#1e40af" }}>
                      🔍 Investigation is in progress. We'll update you with any developments.
                    </p>
                  )}
                  {complaint.status === "RESOLVED" && (
                    <p style={{ margin: 0, color: "#065f46" }}>
                      ✅ Your complaint has been resolved. Thank you for your patience.
                    </p>
                  )}
                  {complaint.status === "REJECTED" && (
                    <p style={{ margin: 0, color: "#991b1b" }}>
                      ❌ Your complaint could not be processed. Please contact support for more information.
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ 
            textAlign: "center", 
            color: "#9ca3af", 
            padding: "60px 20px" 
          }}>
            {filter === "ALL" ? (
              <div>
                <div style={{ fontSize: "4rem", marginBottom: "16px" }}>📋</div>
                <h3 style={{ margin: "0 0 8px 0", color: "#6b7280" }}>No Complaints Filed</h3>
                <p style={{ margin: "0 0 24px 0", color: "#9ca3af" }}>
                  You haven't filed any complaints yet.
                </p>
                <Link to="/user/create-complaint" className="btn btn-primary">
                  File Your First Complaint
                </Link>
              </div>
            ) : (
              <div>
                <div style={{ fontSize: "3rem", marginBottom: "16px" }}>🔍</div>
                <h3 style={{ margin: "0 0 8px 0", color: "#6b7280" }}>
                  No {filter.toLowerCase()} complaints
                </h3>
                <p style={{ margin: 0, color: "#9ca3af" }}>
                  Try selecting a different filter to view other complaints.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}