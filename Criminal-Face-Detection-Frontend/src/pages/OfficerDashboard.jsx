import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  getAllComplaints,
  updateComplaintStatus,
} from "../services/officerComplaintService";

export default function OfficerDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [stats, setStats] = useState({
    totalCases: 0,
    pendingCases: 0,
    activeCases: 0,
    resolvedCases: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    loadComplaints();
  }, []);

  const loadComplaints = async () => {
    try {
      setLoading(true);
      const res = await getAllComplaints();
      setComplaints(res.data);
      
      // Calculate stats
      const total = res.data.length;
      const pending = res.data.filter(c => c.status === "PENDING").length;
      const active = res.data.filter(c => c.status === "APPROVED" || c.status === "INVESTIGATING").length;
      const resolved = res.data.filter(c => c.status === "RESOLVED").length;
      
      setStats({
        totalCases: total,
        pendingCases: pending,
        activeCases: active,
        resolvedCases: resolved
      });
    } catch (err) {
      setError("Failed to load complaints");
      console.error("Error loading complaints:", err);
    } finally {
      setLoading(false);
    }
  };

  const changeStatus = async (id, status) => {
    try {
      await updateComplaintStatus(id, status);
      await loadComplaints(); // Reload to update stats
    } catch (err) {
      setError("Failed to update complaint status");
      console.error("Error updating status:", err);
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

  const quickActions = [
    {
      title: "New Investigation",
      description: "Start a new case investigation",
      icon: "🔍",
      link: "/officer/create-complaint",
      color: "#667eea"
    },
    {
      title: "AI Analysis",
      description: "Run AI analysis on evidence",
      icon: "🤖",
      link: "/officer/ai-analysis",
      color: "#10b981"
    },
    {
      title: "Missing Persons",
      description: "Manage missing person cases",
      icon: "👤",
      link: "/officer/missing-persons",
      color: "#f59e0b"
    },
    {
      title: "Face Recognition",
      description: "Search using face recognition",
      icon: "📷",
      link: "/officer/find-person",
      color: "#8b5cf6"
    }
  ];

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
        <h1 className="page-title">Officer Dashboard</h1>
        <p className="page-subtitle">
          Manage cases, investigations, and AI analysis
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
          <div className="stats-number">{stats.totalCases}</div>
          <div className="stats-label">Total Cases</div>
        </div>
        
        <div className="stats-card">
          <div className="stats-number">{stats.pendingCases}</div>
          <div className="stats-label">Pending Review</div>
        </div>
        
        <div className="stats-card">
          <div className="stats-number">{stats.activeCases}</div>
          <div className="stats-label">Active Cases</div>
        </div>
        
        <div className="stats-card">
          <div className="stats-number">{stats.resolvedCases}</div>
          <div className="stats-label">Resolved</div>
        </div>
      </div>

      <div className="grid grid-2">
        {/* Quick Actions */}
        <div className="card">
          <h2 style={{ marginBottom: "24px", color: "#374151" }}>Quick Actions</h2>
          
          <div className="grid grid-2">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.link}
                style={{
                  textDecoration: "none",
                  color: "inherit"
                }}
              >
                <div
                  style={{
                    padding: "20px",
                    border: "2px solid #e5e7eb",
                    borderRadius: "12px",
                    textAlign: "center",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    background: "white"
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.borderColor = action.color;
                    e.target.style.transform = "translateY(-2px)";
                    e.target.style.boxShadow = `0 8px 25px ${action.color}20`;
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.borderColor = "#e5e7eb";
                    e.target.style.transform = "translateY(0)";
                    e.target.style.boxShadow = "none";
                  }}
                >
                  <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>
                    {action.icon}
                  </div>
                  <h3 style={{ 
                    margin: "0 0 8px 0", 
                    color: "#1f2937",
                    fontSize: "1.1rem"
                  }}>
                    {action.title}
                  </h3>
                  <p style={{ 
                    margin: 0, 
                    color: "#6b7280",
                    fontSize: "0.9rem"
                  }}>
                    {action.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Cases */}
        <div className="card">
          <h2 style={{ marginBottom: "20px", color: "#374151" }}>Recent Cases</h2>
          
          {complaints.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {complaints.slice(0, 5).map((complaint) => (
                <div
                  key={complaint.id}
                  style={{
                    padding: "16px",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                    background: "#f9fafb"
                  }}
                >
                  <div style={{ 
                    display: "flex", 
                    justifyContent: "space-between", 
                    alignItems: "start", 
                    marginBottom: "8px" 
                  }}>
                    <h4 style={{ margin: 0, color: "#1f2937" }}>
                      Case #{complaint.id}
                    </h4>
                    <span className={`badge ${getStatusBadge(complaint.status)}`}>
                      {complaint.status}
                    </span>
                  </div>
                  
                  <p style={{ 
                    margin: "8px 0", 
                    color: "#374151",
                    fontWeight: "500"
                  }}>
                    {complaint.title}
                  </p>
                  
                  <div style={{ 
                    display: "flex", 
                    gap: "8px", 
                    marginTop: "12px",
                    flexWrap: "wrap"
                  }}>
                    {complaint.status === "PENDING" && (
                      <>
                        <button
                          className="btn btn-success"
                          style={{ fontSize: "12px", padding: "6px 12px" }}
                          onClick={() => changeStatus(complaint.id, "APPROVED")}
                        >
                          ✅ Approve
                        </button>
                        <button
                          className="btn btn-danger"
                          style={{ fontSize: "12px", padding: "6px 12px" }}
                          onClick={() => changeStatus(complaint.id, "REJECTED")}
                        >
                          ❌ Reject
                        </button>
                      </>
                    )}
                    
                    <button
                      className="btn btn-secondary"
                      style={{ fontSize: "12px", padding: "6px 12px" }}
                      onClick={() => navigate(`/officer/analysis/${complaint.id}`)}
                    >
                      🤖 AI Analysis
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ 
              textAlign: "center", 
              color: "#9ca3af", 
              padding: "40px" 
            }}>
              No cases available
            </div>
          )}

          <div style={{ marginTop: "20px", textAlign: "center" }}>
            <Link to="/officer/complaints" className="btn btn-primary">
              View All Cases
            </Link>
          </div>
        </div>
      </div>

      {/* Cases Table */}
      <div className="card" style={{ marginTop: "32px" }}>
        <h2 style={{ marginBottom: "20px", color: "#374151" }}>All Cases</h2>
        
        {complaints.length > 0 ? (
          <div style={{ overflowX: "auto" }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Case ID</th>
                  <th>Title</th>
                  <th>Status</th>
                  <th>Submitted</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {complaints.map((complaint) => (
                  <tr key={complaint.id}>
                    <td>#{complaint.id}</td>
                    <td>{complaint.title}</td>
                    <td>
                      <span className={`badge ${getStatusBadge(complaint.status)}`}>
                        {complaint.status}
                      </span>
                    </td>
                    <td>{new Date(complaint.createdAt || Date.now()).toLocaleDateString()}</td>
                    <td>
                      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                        {complaint.status === "PENDING" && (
                          <>
                            <button
                              className="btn btn-success"
                              style={{ fontSize: "12px", padding: "4px 8px" }}
                              onClick={() => changeStatus(complaint.id, "APPROVED")}
                            >
                              Approve
                            </button>
                            <button
                              className="btn btn-danger"
                              style={{ fontSize: "12px", padding: "4px 8px" }}
                              onClick={() => changeStatus(complaint.id, "REJECTED")}
                            >
                              Reject
                            </button>
                          </>
                        )}
                        
                        <button
                          className="btn btn-secondary"
                          style={{ fontSize: "12px", padding: "4px 8px" }}
                          onClick={() => navigate(`/officer/analysis/${complaint.id}`)}
                        >
                          AI Analysis
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ 
            textAlign: "center", 
            color: "#9ca3af", 
            padding: "40px" 
          }}>
            No cases to display
          </div>
        )}
      </div>
    </div>
  );
}