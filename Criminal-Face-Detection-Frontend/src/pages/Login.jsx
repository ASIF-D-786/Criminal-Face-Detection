import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../services/authService";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // login() RETURNS ROLE ONLY
      const role = await login(username, password);

      if (role === "USER") {
        navigate("/user/dashboard");
      } else if (role === "OFFICER") {
        navigate("/officer/dashboard");
      } else if (role === "ADMIN") {
        navigate("/admin/dashboard");
      } else {
        setError("Unknown role");
      }
    } catch (err) {
      setError("Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: "100vh", 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center",
      padding: "20px"
    }}>
      <div className="card" style={{ maxWidth: "400px", width: "100%" }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <h1 style={{ 
            fontSize: "2.5rem", 
            fontWeight: "bold", 
            color: "#1f2937",
            marginBottom: "8px"
          }}>
            🔍 CrimeFace
          </h1>
          <p style={{ color: "#6b7280", fontSize: "1.1rem" }}>
            Criminal Face Detection System
          </p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">Username</label>
            <input
              className="form-input"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              className="form-input"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}

          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
            style={{ width: "100%", marginBottom: "20px" }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div style={{ textAlign: "center" }}>
          <p style={{ color: "#6b7280" }}>
            Don't have an account?{" "}
            <Link 
              to="/register" 
              style={{ 
                color: "#667eea", 
                textDecoration: "none", 
                fontWeight: "600" 
              }}
            >
              Register here
            </Link>
          </p>
        </div>

        <div style={{ 
          marginTop: "24px", 
          padding: "16px", 
          background: "#f9fafb", 
          borderRadius: "8px",
          fontSize: "14px",
          color: "#6b7280"
        }}>
          <strong>Demo Accounts:</strong>
          <br />
          👤 User: user/password
          <br />
          👮 Officer: officer/password
          <br />
          👑 Admin: admin/password
        </div>
      </div>
    </div>
  );
}