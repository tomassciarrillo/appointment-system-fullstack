import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function AppointmentDetail(styles) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [appointment, setAppointment] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAppointment = async () => {
      try {
        const response = await fetch(
          `http://localhost:8080/appointments/${id}`
        );

        if (!response.ok) {
          const err = await response.json();
          throw new Error(err.message);
        }

        const data = await response.json();
        setAppointment(data);
      } catch (error) {
        console.error(error);
        setError(error.message);
      }
    };

    fetchAppointment();
  }, [id]);

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  if (!appointment) {
    return <p>Loading...</p>;
  }

  return (
    <div style={styles.card}>

    <button onClick={() => navigate("/appointments")}>
        ← Back
    </button>

      <h2>Appointment Detail</h2>

      <p><strong>Date:</strong> {appointment.date}</p>
      <p><strong>Time:</strong> {appointment.time}</p>
      <p><strong>Client:</strong> {appointment.clientName}</p>
    </div>
  );
}



export default AppointmentDetail;