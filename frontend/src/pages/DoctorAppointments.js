import Layout from "../components/Layout";

function DoctorAppointments() {
  const data = [
    { id: 1, patient: "John", date: "25 Apr", status: "Pending" },
    { id: 2, patient: "Mary", date: "26 Apr", status: "Completed" }
  ];

  return (
    <Layout>
      <h2>My Appointments</h2>

      <div className="table-section">
        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {data.map(a => (
              <tr key={a.id}>
                <td>{a.patient}</td>
                <td>{a.date}</td>
                <td>{a.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default DoctorAppointments;