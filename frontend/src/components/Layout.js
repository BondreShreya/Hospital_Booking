import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Layout({ children }) {
  const navigate = useNavigate();
  const [role, setRole] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    const token = localStorage.getItem("token");
  

    if (!token) {
      navigate("/login");
    }

    setRole(storedRole);
  }, [navigate]);

  return (
    <div className="layout">

      {/* Sidebar */}
      <div className="sidebar">
        <h2>🏥 Hospital</h2>

        <ul>
          <li onClick={() => navigate("/dashboard")}>
            Dashboard ({role})
          </li>

          {/* 👤 PATIENT */}
          {role === "patient" && (
            <>
              <li onClick={() => navigate("/doctors")}>
                Search Doctors
              </li>
              <li onClick={() => navigate("/appointments")}>
                My Appointments
              </li>
            </>
          )}

          {/* 👨‍⚕️ DOCTOR */}
          {role === "doctor" && (
            <>
              <li onClick={() => navigate("/appointments")}>
                Appointments
              </li>
              <li onClick={() => navigate("/schedule")}>
                My Schedule
              </li>
            </>
          )}

          {/* 🛠️ ADMIN */}
          {role === "admin" && (
            <>
              <li onClick={() => navigate("/patients")}>
                Patients
              </li>
              <li onClick={() => navigate("/doctors")}>
                Doctors
              </li>
              <li onClick={() => navigate("/appointments")}>
                Appointments
              </li>
            </>
          )}

        </ul>
      </div>

      {/* Main */}
      <div className="main">

        {/* Navbar */}
        <div className="navbar">
          <h3>
            {role?.charAt(0).toUpperCase() + role?.slice(1)} Panel
          </h3>
          <button onClick={handleLogout}>Logout</button>
        </div>

        {children}
      </div>
    </div>
  );
}

export default Layout;