import useProducts from "../hooks/useProducts";
import NavBar from "./NavBar";
import ItemsContainer from "./ItemsContainer";

export default function BrowsePage() {
  const { products } = useProducts();
  return (
    <div>
      <NavBar />
      <h1>Browse Our Inventory</h1>
      <ItemsContainer products={products} mode="public" />
    </div>
  );
}