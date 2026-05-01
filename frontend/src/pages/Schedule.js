import { useState } from "react";
import Layout from "../components/Layout";

function Schedule() {
  const [slots, setSlots] = useState([]);
  const [time, setTime] = useState("");

  const addSlot = () => {
    if (time) {
      setSlots([...slots, time]);
      setTime("");
    }
  };

  return (
    <Layout>
      <h2>My Schedule</h2>

      <div className="card-box">
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
        <button onClick={addSlot}>Add Slot</button>
      </div>

      <div className="cards">
        {slots.map((slot, i) => (
          <div key={i} className="card-box">
            {slot}
          </div>
        ))}
      </div>
    </Layout>
  );
}

export default Schedule;