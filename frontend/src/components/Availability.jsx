function Availability({
  selectedDate,
  setSelectedDate,
  checkAvailability,
  availableSlots,
  selectSlot,
  loadingSlots,
}) {
  return (
    <div style={{ marginTop: "60px" }}>
      <h2>Check Availability</h2>

      <input
        type="date"
        value={selectedDate}
        onChange={(e) => setSelectedDate(e.target.value)}
      />

      <button onClick={checkAvailability} disabled={loadingSlots}>
        {loadingSlots ? "Loading..." : "Check"}
      </button>

      {availableSlots.length > 0 && (
        <ul>
          {availableSlots.map((slot, index) => (
            <li
              key={index}
              onClick={() => selectSlot(slot)}
              className="slot"
              style={{ cursor: "pointer", marginTop: "5px" }}
            >
              {slot}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


export default Availability;