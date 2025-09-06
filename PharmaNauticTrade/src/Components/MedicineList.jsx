import React, { useContext } from "react";
import { medicines } from "../assets/all-medicinesets/medicines.js";
import { GlobalContext } from "../Context/GlobalContext.jsx";

const MedicineList = () => {
  const { addToCart, applyDiscount } = useContext(GlobalContext);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-6">
      {medicines.map((med) => (
        <div key={med.id} className="border p-4 rounded-lg shadow-md text-center">
          <img src={med.image} alt={med.name} className="w-24 h-24 mx-auto mb-4" />
          <h2 className="text-lg font-bold">{med.name}</h2>
          <p className="text-sm text-gray-500">{med.company}</p>
          <p className="mt-2 text-blue-600 font-semibold">
            ₹{applyDiscount(med.price).toFixed(2)}{" "}
            {med.price > 100 && <span className="line-through text-gray-400">₹{med.price}</span>}
          </p>
          <button
            onClick={() => addToCart(med)}
            className="mt-3 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default MedicineList;
