// GlobalContext.jsx
import React, { createContext, useState } from "react";
import { medicines as medicineData } from "../assets/all-medicinesets/medicines.js";

export const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const medicines = medicineData || [];

  const addToCart = (medicine) => setCart((prev) => [...prev, medicine]);
  const applyDiscount = (price) => (price > 100 ? price * 0.9 : price);

  return (
    <GlobalContext.Provider value={{ cart, addToCart, applyDiscount, medicines }}>
      {children}
    </GlobalContext.Provider>
  );
};
