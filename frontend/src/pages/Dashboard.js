import Layout from "../components/Layout";

function Dashboard() {
  const role = localStorage.getItem("role");

  return (
    <Layout>

      {/* Cards */}
      <div className="cards">
        {role === "patient" && (
          <>
            <div className="card-box">
              <h4>My Appointments</h4>
              <p>5</p>
            </div>

            <div className="card-box">
              <h4>Available Doctors</h4>
              <p>20</p>
            </div>
          </>
        )}
      </div>

      {/* Table */}
      <div className="table-section">
        <h3>Recent Appointments</h3>
        {/* keep your table */}
      </div>

    </Layout>
  );
}

export default Dashboard;