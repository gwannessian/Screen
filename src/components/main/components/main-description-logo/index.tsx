import React from "react";
import worker from "../../../../assets/images/worker.png"


const MainDescriptionLogo = () => {
  return (
    <div className="flex items-center justify-between w-full ">
      <h1 className="text-green text-3xl md:text-4xl font-bold max-w-xl">
        Golo Civil Engineering & Consulting Company
      </h1>
      <div className="hidden md:block">
        <img src={worker} alt="Logo" className="w-40 h-40 object-contain" />
      </div>
    </div>
  );
};

export default MainDescriptionLogo;
