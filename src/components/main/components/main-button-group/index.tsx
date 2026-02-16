import React from "react";
import arrow from "../../../../assets/images/arrow.png"

const MainButtonGroup = () => {
  return (
    <div className="flex gap-4 mt-4 ">
      <button className="bg-blue text-orange-400 px-10 py-2 rounded text-sm">
        Contact Us
      </button>
      <button className="flex items-center gap-2 text-blue px-4 py-2  text-sm sm:">
        Our Work
        <img
          src={arrow}
          alt="Arrow"
          className="w-4 h-4 transition-transform duration-1000 group-hover:translate-x-1"
        />
      </button>
    </div>
  );
};

export default MainButtonGroup;
