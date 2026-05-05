function AppointmentForm({
  date,
  setDate,
  time,
  setTime,
  clientId,
  setClientId,
  createAppointment,
  loading,
  availableSlotsForCreate,
  availableSlots
}) {
  return (
    <div>
      <h2>Create Appointment</h2>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

    
      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        step="3600"
      />

    <select
        value={time}
        onChange={(e) => setTime(e.target.value)}
        disabled={!availableSlots.length}
        >
        <option value="">
            {availableSlots.length
            ? "Select available time"
            : "Select a date first"}
        </option>

        {availableSlots.map((slot, index) => (
            <option key={index} value={slot}>
            {slot}
            </option>
        ))}
    </select>

      <input
        type="number"
        placeholder="Client ID"
        value={clientId}
        onChange={(e) => setClientId(e.target.value)}
      />

      <button
        onClick={createAppointment}
        disabled={loading || !date || !time || !clientId}
        >
        {loading ? "Creating..." : "Create"}
    </button>
    </div>
  );
}

export default AppointmentForm;