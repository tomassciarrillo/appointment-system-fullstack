import { useEffect , useState } from "react";

import { Routes, Route, Navigate, Link } from "react-router-dom";
import { NavLink } from "react-router-dom";


import AppointmentForm from "./components/AppointmentForm";
import AppointmentList from "./components/AppointmentList";
import Availability from "./components/Availability";
import Filters from "./components/Filters";
import AppointmentDetail from "./components/AppointmentDetail";


import "./App.css";


function App() {
  
  const [appointments, setAppointments] = useState([]);

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [clientId, setClientId] = useState("")

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");

  const [loading, setLoading] = useState(false);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const [filterClientId, setFilterClientId] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const [availableSlotsForCreate, setAvailableSlotsForCreate] = useState([]);

  useEffect( ()=> {
    fetch("http://localhost:8080/appointments")
    .then( (response) => response.json())
    .then ( (data) => {
      console.log(data);
      setAppointments(data);
    });
  }, []);

  useEffect(() => {
    setAvailableSlots([]);
    }, [selectedDate]);


  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        setSuccess("");
      }, 3000);

    return () => clearTimeout(timer);
    }
  }, [success]);


  //delay para los filtros: 
  useEffect(() => {
  const timeout = setTimeout(() => {
    // fetch acá
  }, 500);

  return () => clearTimeout(timeout);
}, [filterClientId, filterDate]);

useEffect(() => {
  const fetchFilteredAppointments = async () => {
    try {
      setError("");

      let url = "http://localhost:8080/appointments";
      let params = [];

      if (filterClientId) {
        params.push(`clientId=${filterClientId}`);
      }

      if (filterDate) {
        params.push(`date=${filterDate}`);
      }

      if (params.length > 0) {
        url += "?" + params.join("&");
      }

      const response = await fetch(url);

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message);
      }

      const data = await response.json();
      setAppointments(data);
    } catch (error) {
      console.error(error);
      setError(error.message);
    }
  };

  fetchFilteredAppointments();
}, [filterClientId, filterDate]);



useEffect(() => {
  const fetchAvailabilityForCreate = async () => {
    if (!date) {
      setAvailableSlotsForCreate([]);
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/appointments/available?date=${date}`
      );

      const data = await response.json();
      setAvailableSlotsForCreate(data);
    } catch (error) {
      console.error(error);
    }
  };

  fetchAvailabilityForCreate();
}, [date]);

const createAppointment = async () => {
  try {
    setError("");
    setLoading(true);
    setSuccess("");

    if (!date || !time || !clientId) {
      setError("All fields are required");
      return;
    }

    const response = await fetch("http://localhost:8080/appointments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        date,
        time,
        clientId: Number(clientId),
      }),
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.message);
    }

    const updated = await fetch("http://localhost:8080/appointments");
    const data = await updated.json();
    setAppointments(data);

    if (selectedDate) {
      const availabilityResponse = await fetch(
        `http://localhost:8080/appointments/available?date=${selectedDate}`
      );
      const slots = await availabilityResponse.json();
    }

    setDate("");
    setTime("");
    setClientId("");
    setSuccess("Appointment created successfully");
  } catch (error) {
    console.error(error);
    setError(error.message);
  } finally {
    setLoading(false);
    //setSuccess("Appointment created successfully");
  }
};
  

const checkAvailability = async () => {
  try {
    setError("");
    setLoadingSlots(true);
    setSuccess("");

    if (!selectedDate) {
      setError("Please select a date");
      return;
    }

    const response = await fetch(
      `http://localhost:8080/appointments/available?date=${selectedDate}`
    );

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.message);
    }

    const data = await response.json();
    setAvailableSlots(data);
  } catch (error) {
    console.error(error);
    setError(error.message);
  } finally {
    setLoadingSlots(false);
  }
};


const selectSlot = (slot) => {
  setTime(slot);
  setDate(selectedDate);
};


const cancelAppointment = async (id) => {
  // 👇 NUEVO
  const confirmDelete = window.confirm("Are you sure you want to cancel this appointment?");

  if (!confirmDelete) return;

  try {
    setError("");
    setSuccess("");

    const response = await fetch(
      `http://localhost:8080/appointments/${id}`,
      {
        method: "DELETE",
      }
    );

    if (!response.ok) {
      let message = "Error cancelling appointment";

      try {
        const err = await response.json();
        message = err.message;
      } catch {}

      throw new Error(message);
    }

    const updated = await fetch("http://localhost:8080/appointments");
    const data = await updated.json();
    setAppointments(data);

    if (selectedDate) {
      const availabilityResponse = await fetch(
        `http://localhost:8080/appointments/available?date=${selectedDate}`
      );
      const slots = await availabilityResponse.json();
      setAvailableSlots(slots);
    }
    setSuccess("Appointment cancelled successfully");
  } catch (error) {
    console.error(error);
    setError(error.message);
  }
};


const filterAppointments = async () => {
  try {
    setError("");
    setSuccess("");

    let url = "http://localhost:8080/appointments";
    let params = [];

    if (filterClientId) {
      params.push(`clientId=${filterClientId}`);
    }

    if (filterDate) {
      params.push(`date=${filterDate}`);
    }

    if (params.length > 0) {
      url += "?" + params.join("&");
    }

    const response = await fetch(url);

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.message);
    }

    const data = await response.json();
    setAppointments(data);
  } catch (error) {
    console.error(error);
    setError(error.message);
  }
};


const resetFilters = () => {
  setFilterClientId("");
  setFilterDate("");
};


const sortAppointments = (appointments) => {
  return [...appointments].sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.time}`);
    const dateB = new Date(`${b.date}T${b.time}`);

    return sortOrder === "asc"
      ? dateA - dateB
      : dateB - dateA;
  });
};





  return (

  <div style={styles.app}>
  {/* NAVBAR SIMPLE */}
  <nav style={styles.navbar}>
    <NavLink
      to="/appointments"
      style={({ isActive }) => ({
        ...styles.link,
        color: isActive ? "#007bff" : "#333",
        borderBottom: isActive ? "2px solid #007bff" : "none",
        paddingBottom: "2px",
      })}
    >
      Appointments
    </NavLink>

    <NavLink
      to="/new-appointment"
      style={({ isActive }) => ({
        ...styles.link,
        color: isActive ? "#007bff" : "#333",
        borderBottom: isActive ? "2px solid #007bff" : "none",
        paddingBottom: "2px",
      })}
    >
      New Appointment
    </NavLink>
  </nav>

  {error && (
    <div style={{
      background: "#f8d7da",
      color: "#721c24",
      padding: "10px",
      borderRadius: "5px",
      marginBottom: "15px"
    }}>
      {error}
    </div>
  )}

  {success && (
    <div style={{
      background: "#d4edda",
      color: "#155724",
      padding: "10px",
      borderRadius: "5px",
      marginBottom: "15px"
    }}>
      {success}
    </div>
  )}

  <Routes>
    {/* REDIRECCIÓN INICIAL */}
    <Route path="/" element={<Navigate to="/appointments" />} />

    {/* LISTA + FILTROS */}
    <Route
  path="/appointments"
  element={
    <>
    <div style={styles.card}>
      <Filters
        filterClientId={filterClientId}
        setFilterClientId={setFilterClientId}
        filterDate={filterDate}
        setFilterDate={setFilterDate}
        resetFilters={resetFilters}
      />
    </div>
      <div style={{ marginBottom: "10px" }}>
        <label>Sort: </label>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>

    <div style={styles.card}>
      <AppointmentList
        appointments={appointments}
        cancelAppointment={cancelAppointment}
        sortAppointments={sortAppointments}
        styles={styles}
      />
    </div>
    </>
    
  }
/>

    {/* CREAR + DISPONIBILIDAD */}
    <Route
      path="/new-appointment"
      element={
        <>
        <div style={styles.card}>
          <AppointmentForm
            date={date}
            setDate={setDate}
            time={time}
            setTime={setTime}
            clientId={clientId}
            setClientId={setClientId}
            createAppointment={createAppointment}
            loading={loading}
            availableSlots={availableSlotsForCreate}
          />
        </div>
        <div style={styles.card}>
          <Availability
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
            checkAvailability={checkAvailability}
            availableSlots={availableSlots}
            selectSlot={selectSlot}
            loadingSlots={loadingSlots}
          />
        </div>  
        </>
      }
    />

    <Route
      path="/appointments/:id"
      element={<AppointmentDetail styles={styles}/>}
    />
  </Routes>
</div>


  );
}

const styles = {
  app: {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "20px",
  },

  navbar: {
    display: "flex",
    gap: "15px",
    marginBottom: "20px",
    borderBottom: "1px solid #ddd",
    paddingBottom: "10px",
  },

  link: {
    textDecoration: "none",
    color: "#333",
    fontWeight: "bold",
  },

  card: {
    background: "white",
    padding: "15px",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    marginBottom: "20px",
  },

  button: {
    padding: "8px 12px",
    borderRadius: "5px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#007bff",
    color: "white",
  },

  dangerButton: {
    padding: "6px 10px",
    borderRadius: "5px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#dc3545",
    color: "white",
    marginLeft: "10px",
  }
};

export default App;