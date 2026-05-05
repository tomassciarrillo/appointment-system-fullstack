function Filters({
  filterClientId,
  setFilterClientId,
  filterDate,
  setFilterDate,
  resetFilters,
}) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>Filters</h2>

      <input
        type="number"
        placeholder="Client ID"
        value={filterClientId}
        onChange={(e) => setFilterClientId(e.target.value)}
      />

      <input
        type="date"
        value={filterDate}
        onChange={(e) => setFilterDate(e.target.value)}
      />

      <button onClick={resetFilters}>Reset</button>
    </div>
  );
}

export default Filters;