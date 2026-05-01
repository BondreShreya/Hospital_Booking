import Layout from "../components/Layout";

function AdminAppointments() {
  const data = [
    { id: 1, patient: "John", doctor: "Dr. Sharma", status: "Pending" },
    { id: 2, patient: "Mary", doctor: "Dr. Patel", status: "Completed" }
  ];

  return (
    <Layout>
      <h2>All Appointments</h2>

      <div className="table-section">
        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {data.map(a => (
              <tr key={a.id}>
                <td>{a.patient}</td>
                <td>{a.doctor}</td>
                <td>{a.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default AdminAppointments;