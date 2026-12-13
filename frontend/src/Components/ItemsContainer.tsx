import type { ItemsContainerProps } from "../types/appTypes";
import ItemCard from "./ItemCard";

export default function ItemsContainer({
  products,
  mode,
  itemsQuantity = [],
  handleAdjustQuantityCounter,
  handleAddToCheckout,
  handleDeleteClothesItem,
  handleEditClothesItem,
}: ItemsContainerProps) {
  return (
    <div className="ItemsContainer">
      {products.map((product) => {
        const itemQuantityObj = itemsQuantity.find(
          (item) => item.id === product.id,
        );
        return (
          <ItemCard
            key={product.id}
            {...product}
            mode={mode}
            itemQuantity={itemQuantityObj?.userQuantity ?? 0}
            remainQuantity={itemQuantityObj?.remainQuantity ?? product.quantity}
            handleAdjustQuantityCounter={handleAdjustQuantityCounter}
            handleAddToCheckout={handleAddToCheckout}
            handleDeleteClothesItem={handleDeleteClothesItem}
            handleEditClothesItem={handleEditClothesItem}
          />
        );
      })}
    </div>
  );
}