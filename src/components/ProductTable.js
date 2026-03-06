const ProductTable = ({ info, checked, search, setProducts }) => {
  const searchData = info.filter((item) =>
    item.name.toLowerCase().includes(search),
  );

  const data = checked ? searchData.filter((item) => item.stocked) : searchData;

  const fruitData = data.filter((item) => item.category === "Fruits");
  const vegtableData = data.filter((item) => item.category === "Vegetables");
  const noItem = data.length === 0;
  const handleDelete = (id) => {
    console.log(id);
    setProducts((prev) => {
      const updatedData = prev.filter((product) => product.id !== id);
      localStorage.setItem("database", JSON.stringify(updatedData));
      return updatedData;
    });
  };

  if (noItem) {
    return (
      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "12px",

          width: "400px",
          textAlign: "center",
        }}
      >
        <p style={{ color: "#a0aec0" }}>No item found</p>
      </div>
    );
  }

  return (
    <table
      style={{
        backgroundColor: "white",
        padding: "15px",
        borderRadius: "12px",

        width: "400px",
      }}
    >
      <thead>
        <tr>
          <th style={{ padding: "12px", color: "#a0aec0" }}>Name</th>
          <th style={{ padding: "12px", color: "#a0aec0" }}>Price</th>
        </tr>
      </thead>
      <tbody>
        {fruitData.length > 0 && (
          <tr>
            <th
              colSpan="2"
              style={{
                textAlign: "center",
                padding: 12,
                backgroundColor: "f5f7fa",
              }}
            >
              Fruits
            </th>
          </tr>
        )}

        {fruitData.map((rowData, index) => (
          <tr key={index}>
            <td
              style={{
                padding: "12px",
                color: rowData.stocked ? "#555" : "#e57373",
              }}
            >
              {rowData.name}
            </td>
            <td
              align="center"
              style={{
                padding: "12px",
                fontWeight: "600",
                color: "#81a1c1",
              }}
            >
              {rowData.price}
            </td>
            <td align="center">
              <button
                onClick={() => handleDelete(rowData.id)}
                style={{
                  background: "#fff1f1",
                  color: "#ff8a8a",
                  border: "none",
                  padding: "5px 10px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "12px",
                }}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}

        {vegtableData.length > 0 && (
          <tr>
            <th
              colSpan="2"
              style={{
                textAlign: "center",
                padding: 12,
                backgroundColor: "f5f7fa",
              }}
            >
              Vegetables
            </th>
          </tr>
        )}

        {vegtableData.map((rowData, index) => (
          <tr key={index}>
            <td
              style={{
                padding: "12px",
                color: rowData.stocked ? "#555" : "#e57373",
              }}
            >
              {rowData.name}
            </td>
            <td
              align="center"
              style={{ padding: "12px", fontWeight: "600", color: "#81a1c1" }}
            >
              {rowData.price}
            </td>
            <td align="center">
              <button
                onClick={() => handleDelete(rowData.id)}
                style={{
                  background: "#fff1f1",
                  color: "#ff8a8a",
                  border: "none",
                  padding: "5px 10px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "12px",
                }}
              >
                delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
export default ProductTable;
