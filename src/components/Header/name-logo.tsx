import React from "react";
import logo from "./logo.png.png";

const NameLogo = () => {
  return (
    <div className="flex-shrink-0">
      <img
        src={logo}
        alt="Logo"
        className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-20 lg:h-20 object-contain"
      />
    </div>
  );
};

export default NameLogo;
