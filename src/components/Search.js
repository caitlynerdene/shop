const SearchBar = ({ setChecked, search, setSearch, itemCount }) => {
  return (
    <div
      style={{
        padding: "20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "8px",
            borderRadius: "8px",
            border: "1px solid #eee",
            outline: "none",
            width: "200px",
          }}
        />

        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "13px",
            color: "#888",
            cursor: "pointer",
          }}
        >
          <input
            type="checkbox"
            onChange={(e) => setChecked(e.target.checked)}
          />
          Only show products in stock
        </label>
      </div>

      {itemCount > 0 && (
        <div
          style={{
            backgroundColor: "#ffb6c1",
            color: "white",
            borderRadius: "12px",
            padding: "12px",
            fontSize: "14px",
            fontWeight: "bold",

            display: "flex",
            alignItems: "center",
            gap: "5px",
          }}
        >
          🛍️ {itemCount}
        </div>
      )}
    </div>
  );
};
export default SearchBar;
