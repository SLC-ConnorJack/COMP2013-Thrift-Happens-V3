import type { ClothingProduct } from "../data/data";
import type { ItemsContainerProps, ItemsQuantity } from "../types/appTypes";
import ItemCard from "./ItemCard";

export default function ItemsContainer({
  products,
  itemsQuantity,
  handleAdjustQuantityCounter,
  handleAddToCheckout,
  handleDeleteClothesItem,
  handleEditClothesItem,
}: ItemsContainerProps) {
  return (
    <div className="ItemsContainer">
      {products.map((product: ClothingProduct) => {
        const itemQuantityObj: ItemsQuantity = itemsQuantity.find(
          (item) => item.id === product.id,
        ) || { id: -1, userQuantity: 0, remainQuantity: 0 };
        return (
          <ItemCard
            key={product.id}
            {...product}
            itemQuantity={itemQuantityObj.userQuantity}
            remainQuantity={itemQuantityObj.remainQuantity}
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
