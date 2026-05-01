import Layout from "../components/Layout";

function AdminDoctors() {
  const data = [
    { id: 1, name: "Dr. Sharma", specialization: "Cardiology" },
    { id: 2, name: "Dr. Patel", specialization: "Skin" }
  ];

  return (
    <Layout>
      <h2>Doctors</h2>

      <div className="table-section">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Specialization</th>
            </tr>
          </thead>

          <tbody>
            {data.map(d => (
              <tr key={d.id}>
                <td>{d.name}</td>
                <td>{d.specialization}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default AdminDoctors;