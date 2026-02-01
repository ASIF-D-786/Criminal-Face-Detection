import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalOfficers: 0,
    totalComplaints: 0,
    totalMissingPersons: 0,
    pendingComplaints: 0,
    resolvedComplaints: 0,
    activeSearches: 0,
    systemAlerts: 0
  });

  const [recentActivity, setRecentActivity] = useState([]);
  const [systemHealth, setSystemHealth] = useState({
    aiService: "online",
    database: "online",
    storage: "online",
    notifications: "online"
  });

  useEffect(() => {
    // Simulate loading dashboard data
    // In real app, fetch from API
    setStats({
      totalUsers: 1247,
      totalOfficers: 89,
      totalComplaints: 342,
      totalMissingPersons: 156,
      pendingComplaints: 23,
      resolvedComplaints: 319,
      activeSearches: 12,
      systemAlerts: 3
    });

    setRecentActivity([
      {
        id: 1,
        type: "complaint",
        message: "New complaint filed by John Doe",
        timestamp: "2 minutes ago",
        priority: "high"
      },
      {
        id: 2,
        type: "missing_person",
        message: "Missing person report updated - Jane Smith",
        timestamp: "15 minutes ago",
        priority: "medium"
      },
      {
        id: 3,
        type: "user",
        message: "New officer registered - Officer Wilson",
        timestamp: "1 hour ago",
        priority: "low"
      },
      {
        id: 4,
        type: "system",
        message: "AI analysis completed for Case #1234",
        timestamp: "2 hours ago",
        priority: "medium"
      }
    ]);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "online": return "#10b981";
      case "warning": return "#f59e0b";
      case "offline": return "#ef4444";
      default: return "#6b7280";
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case "high": return "badge-danger";
      case "medium": return "badge-warning";
      case "low": return "badge-info";
      default: return "badge-info";
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Admin Dashboard</h1>
        <p className="page-subtitle">
          System overview and management controls
        </p>
      </div>

      {/* System Health */}
      <div className="card" style={{ marginBottom: "32px" }}>
        <h2 style={{ marginBottom: "20px", color: "#374151" }}>System Health</h2>
        <div className="grid grid-4">
          {Object.entries(systemHealth).map(([service, status]) => (
            <div
              key={service}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "16px",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                background: "#f9fafb"
              }}
            >
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  background: getStatusColor(status)
                }}
              ></div>
              <div>
                <div style={{ fontWeight: "600", textTransform: "capitalize" }}>
                  {service.replace(/([A-Z])/g, ' $1')}
                </div>
                <div style={{ fontSize: "14px", color: "#6b7280", textTransform: "capitalize" }}>
                  {status}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-4" style={{ marginBottom: "32px" }}>
        <div className="stats-card">
          <div className="stats-number">{stats.totalUsers}</div>
          <div className="stats-label">Total Users</div>
        </div>
        
        <div className="stats-card">
          <div className="stats-number">{stats.totalOfficers}</div>
          <div className="stats-label">Officers</div>
        </div>
        
        <div className="stats-card">
          <div className="stats-number">{stats.totalComplaints}</div>
          <div className="stats-label">Total Complaints</div>
        </div>
        
        <div className="stats-card">
          <div className="stats-number">{stats.totalMissingPersons}</div>
          <div className="stats-label">Missing Persons</div>
        </div>
      </div>

      <div className="grid grid-2">
        {/* Recent Activity */}
        <div className="card">
          <h2 style={{ marginBottom: "20px", color: "#374151" }}>Recent Activity</h2>
          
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
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "8px" }}>
                  <span className={`badge ${getPriorityBadge(activity.priority)}`}>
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
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h2 style={{ marginBottom: "20px", color: "#374151" }}>Quick Actions</h2>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <Link to="/admin/users" className="btn btn-primary">
              👥 Manage Users
            </Link>
            
            <Link to="/admin/officers" className="btn btn-primary">
              👮 Manage Officers
            </Link>
            
            <Link to="/admin/complaints" className="btn btn-primary">
              📋 View All Complaints
            </Link>
            
            <Link to="/admin/missing-persons" className="btn btn-primary">
              🔍 Manage Missing Persons
            </Link>
            
            <Link to="/admin/analytics" className="btn btn-secondary">
              📊 View Analytics
            </Link>
            
            <Link to="/admin/settings" className="btn btn-secondary">
              ⚙️ System Settings
            </Link>
          </div>
        </div>
      </div>

      {/* Alerts Section */}
      {stats.systemAlerts > 0 && (
        <div className="card" style={{ marginTop: "32px" }}>
          <h2 style={{ marginBottom: "20px", color: "#374151" }}>System Alerts</h2>
          
          <div className="alert alert-warning">
            <strong>⚠️ {stats.systemAlerts} system alert(s) require attention</strong>
            <ul style={{ marginTop: "8px", marginLeft: "20px" }}>
              <li>High server load detected</li>
              <li>AI service response time increased</li>
              <li>Storage usage at 85%</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}