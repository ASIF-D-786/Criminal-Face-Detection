import { useEffect, useState } from "react";
import { getNotifications, markAsRead, markAllAsRead } from "../services/notificationService";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("ALL");

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      setLoading(true);
      const res = await getNotifications();
      setNotifications(res.data);
    } catch (err) {
      setError("Failed to load notifications");
      console.error("Failed to load notifications:", err);
      
      // Mock data for demo if API fails
      setNotifications([
        {
          id: 1,
          message: "Your complaint #1234 has been assigned to Officer Johnson",
          type: "COMPLAINT_UPDATE",
          read: false,
          createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          priority: "HIGH"
        },
        {
          id: 2,
          message: "Missing person report for John Doe has been updated",
          type: "MISSING_PERSON_UPDATE",
          read: false,
          createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
          priority: "MEDIUM"
        },
        {
          id: 3,
          message: "Your complaint #1233 has been resolved",
          type: "COMPLAINT_RESOLVED",
          read: true,
          createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
          priority: "LOW"
        },
        {
          id: 4,
          message: "System maintenance scheduled for tonight at 2 AM",
          type: "SYSTEM_ALERT",
          read: true,
          createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
          priority: "LOW"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleRead = async (id) => {
    try {
      await markAsRead(id);
      setNotifications((prev) =>
        prev.map((n) =>
          n.id === id ? { ...n, read: true } : n
        )
      );
    } catch (err) {
      console.error("Failed to mark notification as read");
      // Optimistically update UI even if API fails
      setNotifications((prev) =>
        prev.map((n) =>
          n.id === id ? { ...n, read: true } : n
        )
      );
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await markAllAsRead();
      setNotifications((prev) =>
        prev.map((n) => ({ ...n, read: true }))
      );
    } catch (err) {
      console.error("Failed to mark all notifications as read");
      // Optimistically update UI even if API fails
      setNotifications((prev) =>
        prev.map((n) => ({ ...n, read: true }))
      );
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case "COMPLAINT_UPDATE": return "📋";
      case "COMPLAINT_RESOLVED": return "✅";
      case "MISSING_PERSON_UPDATE": return "👤";
      case "SYSTEM_ALERT": return "⚠️";
      case "AI_ANALYSIS": return "🤖";
      default: return "🔔";
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case "HIGH": return "badge-danger";
      case "MEDIUM": return "badge-warning";
      case "LOW": return "badge-info";
      default: return "badge-info";
    }
  };

  const getTimeAgo = (dateString) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));
    
    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    return date.toLocaleDateString();
  };

  const filteredNotifications = notifications.filter(notification => {
    if (filter === "ALL") return true;
    if (filter === "UNREAD") return !notification.read;
    if (filter === "READ") return notification.read;
    return notification.type === filter;
  });

  const stats = {
    total: notifications.length,
    unread: notifications.filter(n => !n.read).length,
    read: notifications.filter(n => n.read).length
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
        <h1 className="page-title">Notifications</h1>
        <p className="page-subtitle">
          Stay updated with your cases and system alerts
        </p>
      </div>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-3" style={{ marginBottom: "32px" }}>
        <div className="stats-card">
          <div className="stats-number">{stats.total}</div>
          <div className="stats-label">Total Notifications</div>
        </div>
        
        <div className="stats-card">
          <div className="stats-number">{stats.unread}</div>
          <div className="stats-label">Unread</div>
        </div>
        
        <div className="stats-card">
          <div className="stats-number">{stats.read}</div>
          <div className="stats-label">Read</div>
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
            {["ALL", "UNREAD", "READ", "COMPLAINT_UPDATE", "MISSING_PERSON_UPDATE", "SYSTEM_ALERT"].map((filterType) => (
              <button
                key={filterType}
                className={`btn ${filter === filterType ? "btn-primary" : "btn-secondary"}`}
                onClick={() => setFilter(filterType)}
                style={{ fontSize: "14px", padding: "8px 16px" }}
              >
                {filterType === "ALL" ? "All" : 
                 filterType === "UNREAD" ? "Unread" :
                 filterType === "READ" ? "Read" :
                 filterType.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase())}
              </button>
            ))}
          </div>

          {stats.unread > 0 && (
            <button 
              className="btn btn-primary"
              onClick={handleMarkAllAsRead}
            >
              Mark All as Read
            </button>
          )}
        </div>

        {/* Notifications List */}
        {filteredNotifications.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                style={{
                  border: `2px solid ${notification.read ? "#e5e7eb" : "#667eea"}`,
                  borderRadius: "12px",
                  padding: "20px",
                  background: notification.read ? "#f9fafb" : "#eff6ff",
                  transition: "all 0.3s ease",
                  position: "relative"
                }}
              >
                {/* Unread indicator */}
                {!notification.read && (
                  <div
                    style={{
                      position: "absolute",
                      top: "16px",
                      right: "16px",
                      width: "12px",
                      height: "12px",
                      background: "#667eea",
                      borderRadius: "50%"
                    }}
                  />
                )}

                {/* Header */}
                <div style={{ 
                  display: "flex", 
                  justifyContent: "space-between", 
                  alignItems: "start",
                  marginBottom: "12px",
                  flexWrap: "wrap",
                  gap: "8px"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontSize: "20px" }}>
                      {getNotificationIcon(notification.type)}
                    </span>
                    <span className={`badge ${getPriorityBadge(notification.priority)}`}>
                      {notification.priority}
                    </span>
                  </div>
                  
                  <span style={{ fontSize: "12px", color: "#6b7280" }}>
                    {getTimeAgo(notification.createdAt)}
                  </span>
                </div>

                {/* Content */}
                <p style={{ 
                  margin: "0 0 16px 0", 
                  color: "#374151",
                  lineHeight: "1.6",
                  fontSize: "16px"
                }}>
                  {notification.message}
                </p>

                {/* Actions */}
                <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  {!notification.read && (
                    <button
                      className="btn btn-primary"
                      style={{ fontSize: "14px", padding: "6px 12px" }}
                      onClick={() => handleRead(notification.id)}
                    >
                      Mark as Read
                    </button>
                  )}
                  
                  <span style={{ 
                    fontSize: "12px", 
                    color: "#6b7280",
                    textTransform: "capitalize"
                  }}>
                    {notification.type.replace(/_/g, ' ').toLowerCase()}
                  </span>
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
                <div style={{ fontSize: "4rem", marginBottom: "16px" }}>🔔</div>
                <h3 style={{ margin: "0 0 8px 0", color: "#6b7280" }}>No Notifications</h3>
                <p style={{ margin: 0, color: "#9ca3af" }}>
                  You're all caught up! No notifications to display.
                </p>
              </div>
            ) : (
              <div>
                <div style={{ fontSize: "3rem", marginBottom: "16px" }}>🔍</div>
                <h3 style={{ margin: "0 0 8px 0", color: "#6b7280" }}>
                  No {filter.toLowerCase().replace(/_/g, ' ')} notifications
                </h3>
                <p style={{ margin: 0, color: "#9ca3af" }}>
                  Try selecting a different filter to view other notifications.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}