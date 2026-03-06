import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

const AddProductForm = ({ setProducts }) => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stocked, setStocked] = useState(false);
  const [category, setCategory] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !price) return alert("Please enter both name and price.");

    const newProduct = {
      id: uuidv4(),
      category: category,
      price: `$${price}`,
      stocked: stocked,
      name: name,
    };

    setProducts((prev) => {
      const updatedData = [...prev, newProduct];
      localStorage.setItem("database", JSON.stringify(updatedData));
      return updatedData;
    });

    setName("");
    setPrice("");
    setCategory("");
    setStocked(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        padding: "25px",
        backgroundColor: "white",
        borderRadius: "12px",
        width: "280px", // Slightly wider for better balance
        border: "1px solid #f0e4e4",
        height: "fit-content", // Box ends exactly after the button
        boxShadow: "0 10px 25px rgba(200, 150, 150, 0.1)",
      }}
    >
      <h3
        style={{ color: "#d4a3a3", margin: "0 0 5px 0", textAlign: "center" }}
      >
        Add New Product
      </h3>

      <div>
        <label style={{ display: "block", fontSize: "14px", color: "#666" }}>
          Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            boxSizing: "border-box", // Aligns length
            borderRadius: "6px",
            border: "1px solid #ddd",
          }}
        />
      </div>

      <div>
        <label style={{ display: "block", fontSize: "14px", color: "#666" }}>
          Price ($)
        </label>
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            boxSizing: "border-box", // Aligns length
            borderRadius: "6px",
            border: "1px solid #ddd",
          }}
        />
      </div>

      <div>
        <label style={{ display: "block", fontSize: "14px", color: "#666" }}>
          Category
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            boxSizing: "border-box", // Aligns length
            borderRadius: "6px",
            border: "1px solid #ddd",
            backgroundColor: "white",
          }}
        >
          <option value="">Select Category</option>
          <option value="Fruits">Fruits</option>
          <option value="Vegetables">Vegetables</option>
        </select>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <input
          type="checkbox"
          checked={stocked}
          onChange={(e) => setStocked(e.target.checked)}
        />
        <label style={{ fontSize: "14px", color: "#666" }}>In Stock</label>
      </div>

      <button
        type="submit"
        style={{
          width: "100%", // Matches inputs perfectly
          padding: "12px",
          boxSizing: "border-box",
          backgroundColor: "#d4eadd",
          color: "#4a6354",
          border: "none",
          borderRadius: "8px",
          fontWeight: "600",
          cursor: "pointer",
          marginTop: "5px",
        }}
      >
        Add Item
      </button>
    </form>
  );
};

export default AddProductForm;
