import useProducts from "../hooks/useProducts";
import useCart from "../hooks/useCart";
import NavBar from "./NavBar";
import ItemsContainer from "./ItemsContainer";
import CheckoutContainer from "./CheckoutContainer";

export default function CustomerPage() {
  const { products } = useProducts();
  const { itemsQuantity, checkoutItems, checkoutTotal,
    handleAdjustQuantityCounter, handleAddToCheckout,
    handleRemoveFromCheckout, handleEmptyCheckout
  } = useCart(products);
  return (
    <div>
      <NavBar />
      <h1>Welcome to Thrift Happens</h1>
      <div className="MainAppBody">
        <ItemsContainer products={products} mode="customer"
          itemsQuantity={itemsQuantity}
          handleAdjustQuantityCounter={handleAdjustQuantityCounter}
          handleAddToCheckout={handleAddToCheckout} />
        <CheckoutContainer checkoutItems={checkoutItems}
          checkoutTotal={checkoutTotal}
          handleRemoveFromCheckout={handleRemoveFromCheckout}
          handleEmptyCheckout={handleEmptyCheckout} />
      </div>
    </div>
  );
}