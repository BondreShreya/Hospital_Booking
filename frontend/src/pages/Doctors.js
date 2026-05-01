import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import API from "../api/api";

function Doctors() {
  const [search, setSearch] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [doctors, setDoctors] = useState([]);

  // ✅ NEW STATES
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await API.get("/doctors");
      setDoctors(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const filtered = doctors.filter(doc =>
    doc.name.toLowerCase().includes(search.toLowerCase())
  );

  // ✅ BOOK APPOINTMENT FUNCTION
  const bookAppointment = async () => {
    if (!date || !time) {
      alert("Please select date and time");
      return;
    }

    try {
      await API.post("/appointments", {
        doctor_id: selectedDoctor.id,
        date: date,
        time: time
      });

      alert("Appointment Booked Successfully!");

      // reset
      setSelectedDoctor(null);
      setDate("");
      setTime("");

    } catch (error) {
      console.error(error);
      alert("Booking failed");
    }
  };

  return (
    <Layout>
      <h2 style={{ textAlign: "center" }}>Search Doctors</h2>

      {/* 🔍 Search */}
      <div style={{ textAlign: "center", margin: "20px" }}>
        <input
          type="text"
          placeholder="Search doctor..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "10px", width: "300px" }}
        />
      </div>

      {/* Doctors List */}
      <div className="cards">
        {filtered.map(doc => (
          <div className="card-box" key={doc.id}>
            <h4>{doc.name}</h4>
            <p>{doc.specialization || "General Doctor"}</p>

            <button onClick={() => setSelectedDoctor(doc)}>
              Book Appointment
            </button>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {selectedDoctor && (
        <div className="modal">
          <div className="modal-content">
            <h3>{selectedDoctor.name}</h3>

            {/* ✅ Controlled Inputs */}
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />

            <button onClick={bookAppointment}>
              Confirm
            </button>

            <button onClick={() => setSelectedDoctor(null)}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
}

export default Doctors;