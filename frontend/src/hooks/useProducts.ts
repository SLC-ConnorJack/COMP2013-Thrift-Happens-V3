import { useState, useEffect, useCallback } from "react";
import type { ClothingProduct } from "../data/data";
import axios from "axios";

export default function useProducts() {
  const [products, setProducts] = useState<ClothingProduct[]>([]);
  const getProductsFromDB = useCallback(async () => {
    try {
      const { data } = await axios.get<ClothingProduct[]>(
        "http://localhost:3000/data"
      );
      setProducts(data.sort((a, b) => b.id - a.id));
    } catch (error) { console.log(error); }
  }, []);
  useEffect(() => { void getProductsFromDB(); }, [getProductsFromDB]);
  return { products, getProductsFromDB };
}