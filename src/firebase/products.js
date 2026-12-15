import { collection, doc, getDoc, getDocs, query, where } from "firebase/firestore";
import { db } from "./config";

const productsRef = collection(db, "products");

const mapDocument = (document) => ({ id: document.id, ...document.data() });

export const getProducts = async () => {
  const snapshot = await getDocs(productsRef);
  return snapshot.docs.map(mapDocument);
};

export const getProductsByCategory = async (categoryId) => {
  const categoryQuery = query(productsRef, where("category", "==", categoryId));
  const snapshot = await getDocs(categoryQuery);
  return snapshot.docs.map(mapDocument);
};

export const getProductById = async (productId) => {
  const snapshot = await getDoc(doc(db, "products", productId));
  return snapshot.exists() ? mapDocument(snapshot) : null;
};