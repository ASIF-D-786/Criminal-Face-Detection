import { Link, useLocation, useNavigate } from "react-router-dom";
import { logout as logoutService } from "../services/authService";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // ❌ Hide navbar on login / register or when not logged in
  if (
    !token ||
    location.pathname === "/login" ||
    location.pathname === "/register"
  ) {
    return null;
  }

  const handleLogout = () => {
    logoutService();
    navigate("/login", { replace: true });
  };

  const isActive = (path) => location.pathname === path;

  const navLinkStyle = (path) => ({
    color: isActive(path) ? "#fbbf24" : "white",
    textDecoration: "none",
    padding: "8px 16px",
    borderRadius: "6px",
    transition: "all 0.3s ease",
    fontWeight: isActive(path) ? "600" : "500",
    background: isActive(path) ? "rgba(251, 191, 36, 0.1)" : "transparent"
  });

  return (
    <nav
      style={{
        background: "linear-gradient(135deg, #1f2937 0%, #111827 100%)",
        padding: "12px 0",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)"
      }}
    >
      <div className="container">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px"
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ fontSize: "1.5rem" }}>🔍</span>
            <span style={{ 
              color: "white", 
              fontSize: "1.2rem", 
              fontWeight: "bold" 
            }}>
              CrimeFace
            </span>
          </div>

          {/* Navigation Links */}
          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "8px",
            flexWrap: "wrap"
          }}>
            {/* ================= USER ================= */}
            {role === "USER" && (
              <>
                <Link to="/user/dashboard" style={navLinkStyle("/user/dashboard")}>
                  🏠 Dashboard
                </Link>

                <Link to="/user/create-complaint" style={navLinkStyle("/user/create-complaint")}>
                  📋 File Complaint
                </Link>

                <Link to="/user/complaints" style={navLinkStyle("/user/complaints")}>
                  📊 My Cases
                </Link>

                <Link to="/user/find-person" style={navLinkStyle("/user/find-person")}>
                  🔍 Find Person
                </Link>

                <Link to="/user/missing-persons" style={navLinkStyle("/user/missing-persons")}>
                  👤 Missing Persons
                </Link>
              </>
            )}

            {/* ================= OFFICER ================= */}
            {role === "OFFICER" && (
              <>
                <Link to="/officer/dashboard" style={navLinkStyle("/officer/dashboard")}>
                  🏠 Dashboard
                </Link>

                <Link to="/officer/complaints" style={navLinkStyle("/officer/complaints")}>
                  📋 Cases
                </Link>

                <Link to="/officer/find-person" style={navLinkStyle("/officer/find-person")}>
                  🔍 Find Person
                </Link>

                <Link to="/officer/missing-persons" style={navLinkStyle("/officer/missing-persons")}>
                  👤 Missing Persons
                </Link>
              </>
            )}

            {/* ================= ADMIN ================= */}
            {role === "ADMIN" && (
              <>
                <Link to="/admin/dashboard" style={navLinkStyle("/admin/dashboard")}>
                  👑 Admin Panel
                </Link>
              </>
            )}

            {/* ================= COMMON ================= */}
            <Link to="/notifications" style={navLinkStyle("/notifications")}>
              🔔 Notifications
            </Link>
          </div>

          {/* User Info & Logout */}
          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "12px" 
          }}>
            <span style={{ 
              color: "#d1d5db", 
              fontSize: "14px",
              padding: "6px 12px",
              background: "rgba(255, 255, 255, 0.1)",
              borderRadius: "20px"
            }}>
              {role === "USER" ? "👤" : role === "OFFICER" ? "👮" : "👑"} {role}
            </span>

            <button
              onClick={handleLogout}
              style={{
                padding: "8px 16px",
                background: "#ef4444",
                border: "none",
                borderRadius: "6px",
                color: "white",
                cursor: "pointer",
                fontWeight: "500",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "#dc2626";
                e.target.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "#ef4444";
                e.target.style.transform = "translateY(0)";
              }}
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}