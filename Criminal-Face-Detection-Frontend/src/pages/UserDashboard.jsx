import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function UserDashboard() {
  const [stats, setStats] = useState({
    myComplaints: 0,
    pendingComplaints: 0,
    resolvedComplaints: 0,
    missingPersonsReported: 0
  });

  const [recentActivity, setRecentActivity] = useState([]);
  const [quickActions] = useState([
    {
      title: "File New Complaint",
      description: "Report a crime or incident",
      icon: "📋",
      link: "/user/create-complaint",
      color: "#667eea"
    },
    {
      title: "Search Missing Person",
      description: "Use AI to find missing persons",
      icon: "🔍",
      link: "/user/find-person",
      color: "#10b981"
    },
    {
      title: "Report Missing Person",
      description: "Add a missing person report",
      icon: "👤",
      link: "/user/create-missing-person",
      color: "#f59e0b"
    },
    {
      title: "View My Cases",
      description: "Check status of your complaints",
      icon: "📊",
      link: "/user/complaints",
      color: "#8b5cf6"
    }
  ]);

  useEffect(() => {
    // Simulate loading user data
    // In real app, fetch from API
    setStats({
      myComplaints: 5,
      pendingComplaints: 2,
      resolvedComplaints: 3,
      missingPersonsReported: 1
    });

    setRecentActivity([
      {
        id: 1,
        type: "complaint",
        message: "Your complaint #1234 has been assigned to Officer Johnson",
        timestamp: "2 hours ago",
        status: "updated"
      },
      {
        id: 2,
        type: "missing_person",
        message: "Missing person report for John Doe is under investigation",
        timestamp: "1 day ago",
        status: "active"
      },
      {
        id: 3,
        type: "complaint",
        message: "Complaint #1233 has been resolved",
        timestamp: "3 days ago",
        status: "resolved"
      }
    ]);
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case "updated": return "badge-info";
      case "active": return "badge-warning";
      case "resolved": return "badge-success";
      default: return "badge-info";
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Welcome Back!</h1>
        <p className="page-subtitle">
          Manage your complaints and missing person reports
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-4" style={{ marginBottom: "32px" }}>
        <div className="stats-card">
          <div className="stats-number">{stats.myComplaints}</div>
          <div className="stats-label">Total Complaints</div>
        </div>
        
        <div className="stats-card">
          <div className="stats-number">{stats.pendingComplaints}</div>
          <div className="stats-label">Pending</div>
        </div>
        
        <div className="stats-card">
          <div className="stats-number">{stats.resolvedComplaints}</div>
          <div className="stats-label">Resolved</div>
        </div>
        
        <div className="stats-card">
          <div className="stats-number">{stats.missingPersonsReported}</div>
          <div className="stats-label">Missing Persons</div>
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

        {/* Recent Activity */}
        <div className="card">
          <h2 style={{ marginBottom: "20px", color: "#374151" }}>Recent Activity</h2>
          
          {recentActivity.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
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
                    <span className={`badge ${getStatusBadge(activity.status)}`}>
                      {activity.type.replace('_', ' ')}
                    </span>
                    <span style={{ fontSize: "12px", color: "#6b7280" }}>
                      {activity.timestamp}
                    </span>
                  </div>
                  <p style={{ margin: 0, color: "#374151" }}>
                    {activity.message}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ 
              textAlign: "center", 
              color: "#9ca3af", 
              padding: "40px" 
            }}>
              No recent activity
            </div>
          )}

          <div style={{ marginTop: "20px", textAlign: "center" }}>
            <Link to="/notifications" className="btn btn-secondary">
              View All Notifications
            </Link>
          </div>
        </div>
      </div>

      {/* Emergency Contact */}
      <div className="card" style={{ marginTop: "32px" }}>
        <div style={{ 
          background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
          color: "white",
          padding: "20px",
          borderRadius: "8px",
          textAlign: "center"
        }}>
          <h3 style={{ margin: "0 0 8px 0" }}>🚨 Emergency?</h3>
          <p style={{ margin: "0 0 16px 0" }}>
            For immediate emergencies, call local authorities directly
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
            <a 
              href="tel:911" 
              className="btn"
              style={{ 
                background: "white", 
                color: "#ef4444",
                textDecoration: "none"
              }}
            >
              📞 Call 911
            </a>
            <Link 
              to="/user/create-complaint" 
              className="btn"
              style={{ 
                background: "rgba(255,255,255,0.2)", 
                color: "white",
                textDecoration: "none"
              }}
            >
              📋 File Report
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}