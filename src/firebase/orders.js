import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "./config";

export const createOrder = async ({ user, buyer, items, total }) => {
  const order = {
    userId: user.uid,
    userEmail: user.email,
    buyer,
    items: items.map(({ id, name, price, quantity }) => ({
      id,
      name,
      price,
      quantity,
    })),
    total,
    createdAt: serverTimestamp(),
  };

  const orderRef = await addDoc(collection(db, "orders"), order);
  return orderRef.id;
};