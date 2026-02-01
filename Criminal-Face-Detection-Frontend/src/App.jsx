import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";

import MyComplaints from "./pages/MyComplaints";
import CreateComplaint from "./pages/CreateComplaint";
import UserDashboard from "./pages/UserDashboard";
import FindPerson from "./pages/FindPerson";

import OfficerDashboard from "./pages/OfficerDashboard";
import OfficerAiResults from "./pages/OfficerAiResults";
import AdminDashboard from "./pages/AdminDashboard";

import Notifications from "./pages/Notifications";

// ===== MISSING PERSONS =====
import MissingPersons from "./pages/MissingPersons";
import CreateMissingPerson from "./pages/CreateMissingPerson";

import ProtectedRoute from "./components/ProtectedRoute";
import { isAuthenticated, getRole } from "./services/authService";

function App() {
  const userRole = getRole();

  return (
    <BrowserRouter>

      {/* ✅ NAVBAR: visible only when logged in */}
      {isAuthenticated() && <Navbar />}

      <Routes>

        {/* ================= PUBLIC ================= */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ================= USER ================= */}
        <Route
          path="/user/dashboard"
          element={
            <ProtectedRoute role="USER">
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/complaints"
          element={
            <ProtectedRoute role="USER">
              <MyComplaints />
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/create-complaint"
          element={
            <ProtectedRoute role="USER">
              <CreateComplaint />
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/find-person"
          element={
            <ProtectedRoute role="USER">
              <FindPerson />
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/missing-persons"
          element={
            <ProtectedRoute role="USER">
              <MissingPersons />
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/create-missing-person"
          element={
            <ProtectedRoute role="USER">
              <CreateMissingPerson />
            </ProtectedRoute>
          }
        />

        {/* ================= OFFICER ================= */}
        <Route
          path="/officer/dashboard"
          element={
            <ProtectedRoute role="OFFICER">
              <OfficerDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/officer/analysis/:complaintId"
          element={
            <ProtectedRoute role="OFFICER">
              <OfficerAiResults />
            </ProtectedRoute>
          }
        />

        <Route
          path="/officer/complaints"
          element={
            <ProtectedRoute role="OFFICER">
              <MyComplaints />
            </ProtectedRoute>
          }
        />

        <Route
          path="/officer/create-complaint"
          element={
            <ProtectedRoute role="OFFICER">
              <CreateComplaint />
            </ProtectedRoute>
          }
        />

        <Route
          path="/officer/find-person"
          element={
            <ProtectedRoute role="OFFICER">
              <FindPerson />
            </ProtectedRoute>
          }
        />

        <Route
          path="/officer/missing-persons"
          element={
            <ProtectedRoute role="OFFICER">
              <MissingPersons />
            </ProtectedRoute>
          }
        />

        <Route
          path="/officer/create-missing-person"
          element={
            <ProtectedRoute role="OFFICER">
              <CreateMissingPerson />
            </ProtectedRoute>
          }
        />

        {/* ================= ADMIN ================= */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="ADMIN">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* ================= NOTIFICATIONS ================= */}
        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <Notifications />
            </ProtectedRoute>
          }
        />

        {/* ================= DEFAULT ================= */}
        <Route
          path="*"
          element={
            isAuthenticated()
              ? <Navigate to={
                  userRole === "USER" ? "/user/dashboard" :
                  userRole === "OFFICER" ? "/officer/dashboard" :
                  userRole === "ADMIN" ? "/admin/dashboard" :
                  "/notifications"
                } replace />
              : <Navigate to="/login" replace />
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;