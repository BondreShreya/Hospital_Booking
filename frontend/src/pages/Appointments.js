import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import API from "../api/api";

function Appointments() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await API.get("/appointments");
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Layout>
      <h2>My Appointments</h2>

      <div className="table-section">
        <table>
          <thead>
            <tr>
              <th>Doctor</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {data.map(a => (
              <tr key={a.id}>
                <td>{a.doctor}</td>
                <td>{a.date}</td>
                <td>{a.time}</td>
                <td>{a.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default Appointments;