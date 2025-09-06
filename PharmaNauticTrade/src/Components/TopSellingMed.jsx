import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { GlobalContext } from "../Context/GlobalContext"; 

const TopSellingMed = () => {
  const navigate = useNavigate();

  const { medicines = [], addToCart, applyDiscount } = useContext(GlobalContext);

  return (
    <div className="flex flex-col items-center gap-4 my-16 text-[#262626] md:mx-10">
      <h1 className="text-3xl font-medium">
        Top-Selling Trusted Branded Medicines
      </h1>
      <p className="sm:w-1/3 text-center text-sm">
        Simply browse through our extensive list of trusted medicines.
      </p>
      <div className="w-full grid grid-cols-auto gap-4 pt-5 gap-y-6 px-3 sm:px-0">
        {medicines.slice(0, 10).map((med) => (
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
      <button
        onClick={() => {
          navigate("/all-medicine");
          scrollTo(0, 0);
        }}
        className="bg-[#EAEFFF] text-gray-600 px-12 py-3 rounded-full mt-10"
      >
        more
      </button>
    </div>
  );
};

export default TopSellingMed;
