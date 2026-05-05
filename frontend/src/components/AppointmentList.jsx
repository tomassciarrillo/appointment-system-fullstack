import { Link } from "react-router-dom";


function AppointmentList({ appointments , cancelAppointment , sortAppointments, styles}) {
  return (
    <div>
      <h2>Appointments</h2>

      <ul className="appointment-list">
        {sortAppointments(appointments).map((appointment) => (
        <li key={appointment.id}
            style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "8px",
            borderBottom: "1px solid #eee",
        }}>
            <Link to={`/appointments/${appointment.id}`}>
                {appointment.date} - {appointment.time} - {appointment.clientName}
            </Link>

            <button onClick={() => cancelAppointment(appointment.id)} style={styles.dangerButton}>
                Cancel
            </button>
        </li>
        ))}
      </ul>
    </div>
  );
}

export default AppointmentList;