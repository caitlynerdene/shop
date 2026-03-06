import ProductTable from "./ProductTable";
import SearchBar from "./Search";

const FilterableProductTable = ({
  data,
  checked,
  setChecked,
  search,
  setSearch,
  setProducts,
}) => {
  return (
    <div
      style={{
        width: "400px",
        height: "fit-content",
        border: "1px solid grey",
      }}
    >
      <SearchBar
        setChecked={setChecked}
        search={search}
        setSearch={setSearch}
        itemCount={data.length}
      />
      <ProductTable
        info={data}
        checked={checked}
        search={search}
        setProducts={setProducts}
      />
    </div>
  );
};
export default FilterableProductTable;
