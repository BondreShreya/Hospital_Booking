import Layout from "../components/Layout";

function Patients() {
  const data = [
    { id: 1, name: "John Doe", email: "john@gmail.com" },
    { id: 2, name: "Mary Jane", email: "mary@gmail.com" }
  ];

  return (
    <Layout>
      <h2>Patients</h2>

      <div className="table-section">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
            </tr>
          </thead>

          <tbody>
            {data.map(p => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default Patients;