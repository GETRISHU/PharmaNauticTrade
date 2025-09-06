import React from "react";
import { GlobalProvider } from "../Context/GlobalContext.jsx";
import MedicineList from "../Components/MedicineList.jsx";

const AllMedicine = () => {
  return (
    <GlobalProvider>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-center mt-6 mb-4 text-blue-500">
          All Medicines
        </h1>
        <MedicineList />
      </div>
    </GlobalProvider>
  );
};


export default AllMedicine