import type { ChangeEvent, SubmitEvent } from "react";
import type { ClothingProduct } from "../data/data";
export type CardMode = "public" | "admin" | "customer";

export interface ItemsContainerProps {
  products: ClothingProduct[];
  mode: CardMode;
  itemsQuantity?: ItemsQuantity[];
  handleAdjustQuantityCounter?: (
    id: number,
    delta: number,
    quantity: number,
  ) => void;
  handleAddToCheckout?: (
    id: number,
    image: string,
    name: string,
    quantity: number,
    userQuantity: number,
    price: number,
  ) => void;
  handleDeleteClothesItem?: (id: number) => void;
  handleEditClothesItem?: (id: number) => void;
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