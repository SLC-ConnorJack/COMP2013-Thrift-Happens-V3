import useInventory from "../hooks/useInventory";
import NavBar from "./NavBar";
import ItemsContainer from "./ItemsContainer";
import FormComponent from "./FormComponent";

export default function AdminPage() {
  const { products, clothesArticle, responseMessage, handleOnChange,
    handleOnSubmit, handleDeleteClothesItem, handleEditClothesItem
  } = useInventory();
  return (
    <div>
      <NavBar />
      <h1>Inventory Management</h1>
      <div className="MainAppBody">
        <ItemsContainer products={products} mode="admin"
          handleDeleteClothesItem={handleDeleteClothesItem}
          handleEditClothesItem={handleEditClothesItem} />
        <FormComponent clothesArticle={clothesArticle}
          responseMessage={responseMessage}
          handleOnChange={handleOnChange}
          handleOnSubmit={handleOnSubmit} />
      </div>
    </div>
  );
}