import { useEffect, useState, type ChangeEvent, type SubmitEvent } from "react";
import type { ClothingProduct } from "../data/data";
import ItemsContainer from "./ItemsContainer";
import NavBar from "./NavBar";
import CheckoutContainer from "./CheckoutContainer";
import axios from "axios";
import FormComponent from "./FormComponent";
import getAuthHeader from "../utils/getAuthHeaders";

// interface ThriftHappensAppProps {
//   products: ClothingProduct[];
// }

export interface ItemsContainerProps {
  products: ClothingProduct[];
  itemsQuantity: ItemsQuantity[];
  handleAdjustQuantityCounter: (
    id: number,
    delta: number,
    quantity: number,
  ) => void;
  handleAddToCheckout: (
    id: number,
    image: string,
    name: string,
    quantity: number,
    userQuantity: number,
    price: number,
  ) => void;
  handleDeleteClothesItem: (id: number) => void;
  handleEditClothesItem: (id: number) => void;
}

export interface ItemsQuantity {
  id: number;
  userQuantity: number;
  remainQuantity: number;
}

export interface CheckoutItem {
  id: number;
  name: string;
  price: number;
  userQuantity: number;
  quantity: number;
  image: string;
}

export interface CheckoutContainerProps {
  checkoutItems: CheckoutItem[];
  checkoutTotal: number;
  handleRemoveFromCheckout: (id: number) => void;
  handleEmptyCheckout: () => void;
}

export interface FormComponentProps {
  clothesArticle: ClothingProduct;
  responseMessage: string;
  handleOnChange: (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => void;
  handleOnSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
}

export default function ThriftHappensApp() {
  const [products, setProducts] = useState<ClothingProduct[]>([]);
  const [itemsQuantity, setItemsQuantity] = useState<ItemsQuantity[]>([]);
  const [checkoutItems, setCheckoutItems] = useState<CheckoutItem[]>([]);
  const [responseMessage, setResponseMessage] = useState<string>("");
  const [clothesArticle, setClothesArticle] = useState<ClothingProduct>({
    id: -1,
    name: "",
    image: "",
    fit: "men",
    category: "t-shirt",
    size: "M",
    color: "",
    description: "",
    price: 0,
    quantity: 0,
    itemQuantity: 0,
  });
  async function getProductsFromDB() {
    try {
      const { data } = await axios.get("http://localhost:3000/data");
      setProducts(
        data.sort((a: ClothingProduct, b: ClothingProduct) => b.id - a.id),
      );
      setItemsQuantity(
        data.map((prod: ClothingProduct) => ({
          id: prod.id,
          userQuantity: 0,
          remainQuantity: prod.quantity,
        })),
      );
      setCheckoutItems([]);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    async function getProductsFromDB() {
      try {
        const { data } = await axios.get("http://localhost:3000/data");
        setProducts(
          data.sort((a: ClothingProduct, b: ClothingProduct) => b.id - a.id),
        );
        setItemsQuantity(
          data.map((prod: ClothingProduct) => ({
            id: prod.id,
            userQuantity: 0,
            remainQuantity: prod.quantity,
          })),
        );
        setCheckoutItems([]);
      } catch (error) {
        console.log(error);
      }
    }
    getProductsFromDB();
  }, []);

  function handleOnChange(
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;
    const numericFields = ["id", "price", "quantity", "itemQuantity"];

    setClothesArticle((prevArticle) => ({
      ...prevArticle,
      [name]: numericFields.includes(name) ? Number(value) : value,
    }));
  }

  async function handleOnSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (clothesArticle.id === -1) {
      const newId = Math.max(-1, ...products.map((product) => product.id)) + 1;
      try {
        await axios
          .post("http://localhost:3000/data", {
            ...clothesArticle,
            id: newId,
          }, getAuthHeader())
          .then((response) => setResponseMessage(response.data.message));
      } catch (error) {
        console.log(error);
        setResponseMessage("Unable to save the article.");
        return;
      }
    } else {
      try {
        await axios
          .patch(`http://localhost:3000/data/${clothesArticle.id}`, {
            clothesArticle,
          }, getAuthHeader())
          .then((response) => setResponseMessage(response.data.message));
      } catch (error) {
        console.log(error);
        setResponseMessage("Unable to save the article.");
        return;
      }
    }
    setClothesArticle({
      id: -1,
      name: "",
      image: "",
      fit: "men",
      category: "t-shirt",
      size: "M",
      color: "",
      description: "",
      price: 0,
      quantity: 0,
      itemQuantity: 0,
    });
    await getProductsFromDB();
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
              // remainQuantity: Math.max(
              //   prev.remainQuantity - delta <= remainQuantity
              //     ? prev.remainQuantity - delta
              //     : prev.remainQuantity,
              //   0,
              // ),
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
    if (userQuantity <= 0 || userQuantity > quantity) {
      return;
    }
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
    const returnProduct = products.find((prod) => prod.id === id);
    if (!returnProduct) return;
    setCheckoutItems((prevItems) => prevItems.filter((item) => item.id !== id));
    setItemsQuantity((prevItems) =>
      prevItems.map((item) => {
        return item.id === id
          ? { ...item, userQuantity: 0, remainQuantity: returnProduct.quantity }
          : { ...item };
      }),
    );
  }

  function handleEmptyCheckout() {
    getProductsFromDB();
    setCheckoutItems([]);
  }

  const checkoutTotal = checkoutItems.reduce(
    (total, item) => total + item.price * item.userQuantity,
    0,
  );

  async function handleDeleteClothesItem(id: number) {
    try {
      await axios
        .delete(`http://localhost:3000/data/${id}`, getAuthHeader())
        .then((response) => setResponseMessage(response.data.message))
        .then(() => getProductsFromDB());
    } catch (error) {
      console.log(error);
    }
  }

  function handleEditClothesItem(id: number) {
    const articleToEdit = products.find((item) => item.id === id);
    if (!articleToEdit) return;
    setClothesArticle({ ...articleToEdit });
  }

  return (
    <div>
      <NavBar />
      <div className="MainAppBody">
        <ItemsContainer
          products={products}
          itemsQuantity={itemsQuantity}
          handleAdjustQuantityCounter={handleAdjustQuantityCounter}
          handleAddToCheckout={handleAddToCheckout}
          handleDeleteClothesItem={handleDeleteClothesItem}
          handleEditClothesItem={handleEditClothesItem}
        />
        <CheckoutContainer
          checkoutItems={checkoutItems}
          checkoutTotal={checkoutTotal}
          handleRemoveFromCheckout={handleRemoveFromCheckout}
          handleEmptyCheckout={handleEmptyCheckout}
        />
        <FormComponent
          clothesArticle={clothesArticle}
          responseMessage={responseMessage}
          handleOnChange={handleOnChange}
          handleOnSubmit={handleOnSubmit}
        />
      </div>
    </div>
  );
}
