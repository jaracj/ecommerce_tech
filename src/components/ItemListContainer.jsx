import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProducts, getProductsByCategory } from "../firebase/products";
import ItemList from "./ItemList";
import "./ItemList.css";

function ItemListContainer() {
  const { categoryId } = useParams();
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    let cancelled = false;
    const fetchProducts = async () => {
      try {
        const productsData = categoryId 
          ? await getProductsByCategory(categoryId) 
          : await getProducts();
        if (cancelled) return;
        setItems(productsData);
        setError(null);
      } catch {
        if (cancelled) return;
        setError("No se pudieron cargar los productos. Intente nuevamente más tarde.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchProducts();
    return () => {
      cancelled = true;
    };
  }, [categoryId]);

  const title = categoryId 
    ? `Categoría: ${categoryId.replace(/-/g, " ")}` 
    : "¡Bienvenidos a Tienda Tech! Encontrá la mejor tecnología aquí.";

  return (
    <main className="main-container">
      <h1>{title}</h1>
      
      {loading ? (
        <p>Cargando productos...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : items.length > 0 ? (
        <ItemList items={items} />
      ) : (
        <p>No se encontraron productos en esta categoría.</p>
      )}
    </main>
  );
}

export default ItemListContainer;