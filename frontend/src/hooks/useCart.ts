import { useState } from "react";
import type { ClothingProduct } from "../data/data";
import type { ItemsQuantity, CheckoutItem } from "../types/appTypes";

export default function useCart(products: ClothingProduct[]) {
  function createQuantities() {
    return products.map((product) => ({
      id: product.id,
      userQuantity: 0,
      remainQuantity: product.quantity,
    }));
  }

  const [itemsQuantity, setItemsQuantity] =
    useState<ItemsQuantity[]>(() => createQuantities());
  const [checkoutItems, setCheckoutItems] = useState<CheckoutItem[]>([]);
  const [previousProducts, setPreviousProducts] = useState(products);
  if (products !== previousProducts) {
    setPreviousProducts(products);
    setItemsQuantity(createQuantities());
  }

  function handleAdjustQuantityCounter(
    id: number,
    delta: number,
    remainQuantity: number,
  ) {
    setItemsQuantity((prevData) =>
      prevData.map((prev) =>
        prev.id === id
          ? {
              ...prev,
              userQuantity: Math.max(
                prev.userQuantity + delta <= remainQuantity
                  ? prev.userQuantity + delta
                  : prev.userQuantity,
                0,
              ),
            }
          : { ...prev },
      ),
    );
  }

  function handleAddToCheckout(
    id: number,
    image: string,
    name: string,
    quantity: number,
    userQuantity: number,
    price: number,
  ) {
    // 6.6/6.7: reject zero or too many
    if (userQuantity <= 0 || userQuantity > quantity) return;

    setCheckoutItems((prevCheckout) => {
      const exists = prevCheckout.some((item) => item.id === id);
      if (exists) {
        return prevCheckout.map((item) =>
          item.id === id
            ? { ...item, userQuantity: item.userQuantity + userQuantity }
            : item,
        );
      }
      return [
        ...prevCheckout,
        { id, image, name, quantity, userQuantity, price },
      ];
    });
    setItemsQuantity((prevItems) =>
      prevItems.map((prev) =>
        prev.id === id
          ? {
              ...prev,
              userQuantity: 0,
              remainQuantity: prev.remainQuantity - prev.userQuantity,
            }
          : { ...prev },
      ),
    );
  }

  function handleRemoveFromCheckout(id: number) {
    // 6.6: restore original stock and reset the selected quantity
    const returnProduct = products.find((prod) => prod.id === id);
    if (!returnProduct) return;
    setCheckoutItems((prevItems) => prevItems.filter((item) => item.id !== id));
    setItemsQuantity((prevItems) =>
      prevItems.map((item) =>
        item.id === id
          ? { ...item, userQuantity: 0, remainQuantity: returnProduct.quantity }
          : { ...item },
      ),
    );
  }

  function handleEmptyCheckout() {
    // 6.6: reset all stock without re-fetching
    setItemsQuantity(createQuantities());
    setCheckoutItems([]);
  }

  const checkoutTotal = checkoutItems.reduce(
    (total, item) => total + item.price * item.userQuantity,
    0,
  );

  return {
    itemsQuantity, checkoutItems, checkoutTotal,
    handleAdjustQuantityCounter, handleAddToCheckout,
    handleRemoveFromCheckout, handleEmptyCheckout,
  };
}