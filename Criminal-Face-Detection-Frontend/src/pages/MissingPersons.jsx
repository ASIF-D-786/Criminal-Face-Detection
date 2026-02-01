import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getAllMissingPersons,
  deleteMissingPerson
} from "../services/missingPersonService";

const BACKEND_URL = "http://localhost:8080";

export default function MissingPersons() {
  const [persons, setPersons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("ALL");
  
  const role = localStorage.getItem("role");

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    try {
      setLoading(true);
      const res = await getAllMissingPersons();
      setPersons(res.data);
    } catch (err) {
      setError("Failed to load missing persons");
      console.error("Error loading missing persons:", err);
      
      // Mock data for demo if API fails
      setPersons([
        {
          id: 1,
          name: "John Doe",
          age: 25,
          gender: "MALE",
          lastSeenLocation: "Downtown Park",
          description: "Last seen wearing a blue jacket and jeans. Has a distinctive scar on left cheek.",
          status: "MISSING",
          reportDate: "2024-01-15",
          faceImagePath: null,
          contactInfo: "Contact: Jane Doe (Mother) - 555-0123"
        },
        {
          id: 2,
          name: "Jane Smith",
          age: 32,
          gender: "FEMALE", 
          lastSeenLocation: "Shopping Mall",
          description: "Missing since last Tuesday. Was wearing a red dress and carrying a black purse.",
          status: "MISSING",
          reportDate: "2024-01-10",
          faceImagePath: null,
          contactInfo: "Contact: Mike Smith (Husband) - 555-0456"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this missing person record?")) return;
    
    try {
      await deleteMissingPerson(id);
      await load();
    } catch (err) {
      setError("Failed to delete missing person record");
      console.error("Error deleting missing person:", err);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "MISSING": return "badge-danger";
      case "FOUND": return "badge-success";
      case "INVESTIGATING": return "badge-warning";
      default: return "badge-info";
    }
  };

  const getGenderIcon = (gender) => {
    switch (gender) {
      case "MALE": return "👨";
      case "FEMALE": return "👩";
      default: return "👤";
    }
  };

  const filteredPersons = persons.filter(person => {
    const matchesSearch = person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         person.lastSeenLocation.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filter === "ALL") return matchesSearch;
    return matchesSearch && person.status === filter;
  });

  const stats = {
    total: persons.length,
    missing: persons.filter(p => p.status === "MISSING").length,
    found: persons.filter(p => p.status === "FOUND").length,
    investigating: persons.filter(p => p.status === "INVESTIGATING").length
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
        <h1 className="page-title">Missing Persons</h1>
        <p className="page-subtitle">
          Database of missing persons and ongoing searches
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
          <div className="stats-label">Total Cases</div>
        </div>
        
        <div className="stats-card">
          <div className="stats-number">{stats.missing}</div>
          <div className="stats-label">Still Missing</div>
        </div>
        
        <div className="stats-card">
          <div className="stats-number">{stats.investigating}</div>
          <div className="stats-label">Under Investigation</div>
        </div>
        
        <div className="stats-card">
          <div className="stats-number">{stats.found}</div>
          <div className="stats-label">Found</div>
        </div>
      </div>

      <div className="card">
        {/* Search and Filter Controls */}
        <div style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          marginBottom: "24px",
          flexWrap: "wrap",
          gap: "16px"
        }}>
          <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
            <input
              className="form-input"
              type="text"
              placeholder="Search by name or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ minWidth: "250px" }}
            />
            
            <div style={{ display: "flex", gap: "8px" }}>
              {["ALL", "MISSING", "INVESTIGATING", "FOUND"].map((status) => (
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
          </div>

          <Link to="/user/create-missing-person" className="btn btn-primary">
            👤 Report Missing Person
          </Link>
        </div>

        {/* Missing Persons List */}
        {filteredPersons.length > 0 ? (
          <div className="grid grid-2">
            {filteredPersons.map((person) => (
              <div
                key={person.id}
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
                  gap: "8px"
                }}>
                  <div>
                    <h3 style={{ 
                      margin: "0 0 8px 0", 
                      color: "#1f2937",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px"
                    }}>
                      {getGenderIcon(person.gender)} {person.name}
                    </h3>
                    <p style={{ margin: 0, color: "#6b7280", fontSize: "14px" }}>
                      Case #{person.id} • Reported {new Date(person.reportDate).toLocaleDateString()}
                    </p>
                  </div>
                  
                  <span className={`badge ${getStatusBadge(person.status)}`}>
                    {person.status}
                  </span>
                </div>

                {/* Photo */}
                {person.faceImagePath && (
                  <div style={{ marginBottom: "16px", textAlign: "center" }}>
                    <img
                      src={`${BACKEND_URL}/${person.faceImagePath}`}
                      alt={person.name}
                      style={{
                        width: "150px",
                        height: "150px",
                        objectFit: "cover",
                        borderRadius: "8px",
                        border: "2px solid #e5e7eb"
                      }}
                    />
                  </div>
                )}

                {/* Details */}
                <div style={{ marginBottom: "16px" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "12px" }}>
                    <p style={{ margin: 0, color: "#6b7280", fontSize: "14px" }}>
                      <strong>Age:</strong> {person.age}
                    </p>
                    <p style={{ margin: 0, color: "#6b7280", fontSize: "14px" }}>
                      <strong>Gender:</strong> {person.gender}
                    </p>
                  </div>
                  
                  <p style={{ margin: "8px 0", color: "#6b7280", fontSize: "14px" }}>
                    📍 <strong>Last Seen:</strong> {person.lastSeenLocation}
                  </p>
                  
                  <p style={{ 
                    margin: "12px 0", 
                    color: "#374151",
                    lineHeight: "1.5",
                    fontSize: "14px"
                  }}>
                    {person.description}
                  </p>
                  
                  {person.contactInfo && (
                    <p style={{ margin: "8px 0", color: "#6b7280", fontSize: "14px" }}>
                      📞 {person.contactInfo}
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div style={{ 
                  display: "flex", 
                  gap: "8px", 
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingTop: "16px",
                  borderTop: "1px solid #e5e7eb"
                }}>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <Link 
                      to="/user/find-person" 
                      className="btn btn-primary"
                      style={{ fontSize: "12px", padding: "6px 12px" }}
                    >
                      🔍 Search
                    </Link>
                    
                    {role === "OFFICER" && (
                      <button
                        className="btn btn-secondary"
                        style={{ fontSize: "12px", padding: "6px 12px" }}
                        onClick={() => {/* Handle update status */}}
                      >
                        📝 Update
                      </button>
                    )}
                  </div>

                  {role === "OFFICER" && (
                    <button
                      className="btn btn-danger"
                      style={{ fontSize: "12px", padding: "6px 12px" }}
                      onClick={() => handleDelete(person.id)}
                    >
                      🗑️ Delete
                    </button>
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
            {searchTerm || filter !== "ALL" ? (
              <div>
                <div style={{ fontSize: "3rem", marginBottom: "16px" }}>🔍</div>
                <h3 style={{ margin: "0 0 8px 0", color: "#6b7280" }}>No Results Found</h3>
                <p style={{ margin: 0, color: "#9ca3af" }}>
                  Try adjusting your search terms or filters.
                </p>
              </div>
            ) : (
              <div>
                <div style={{ fontSize: "4rem", marginBottom: "16px" }}>👤</div>
                <h3 style={{ margin: "0 0 8px 0", color: "#6b7280" }}>No Missing Persons</h3>
                <p style={{ margin: "0 0 24px 0", color: "#9ca3af" }}>
                  No missing person reports have been filed yet.
                </p>
                <Link to="/user/create-missing-person" className="btn btn-primary">
                  Report Missing Person
                </Link>
              </div>
            )}
          </div>
        )}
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
          <h3 style={{ margin: "0 0 8px 0" }}>🚨 Have Information?</h3>
          <p style={{ margin: "0 0 16px 0" }}>
            If you have any information about these missing persons, please contact authorities immediately
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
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