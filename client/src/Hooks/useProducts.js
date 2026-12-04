import { useCallback, useEffect, useState } from "react";
import api, { getErrorMessage } from "../api";

export default function useProducts(categoryName) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = useCallback(async () => {
    try {
      const url = categoryName
        ? `/products/category/${encodeURIComponent(categoryName)}`
        : "/products";
      const { data } = await api.get(url);
      setProducts(data.products);
      setError("");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [categoryName]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { products, loading, error, refetch: fetchProducts };
}