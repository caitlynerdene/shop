import FilterableProductTable from "./components/FilterableProductTable";
import AddProductForm from "./components/AddProductForm";
import { useState } from "react";
const initialDatabase = JSON.parse(localStorage.getItem("database")) || [];
const App = () => {
  const [checked, setChecked] = useState(false);
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState(initialDatabase);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "30px",
        padding: "50px",
        backgroundColor: "#fcf8f9",
        height: "100vh",
        fontFamily: "'Segoe UI', Roboto, Helvetica, sans-serif",
        color: "#444",
      }}
    >
      <AddProductForm setProducts={setProducts} />

      <FilterableProductTable
        data={products}
        checked={checked}
        setChecked={setChecked}
        search={search}
        setSearch={setSearch}
        setProducts={setProducts}
      />
    </div>
  );
};

export default App;
