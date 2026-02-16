import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";

const HeaderSearchInput = () => {
  return (
    <div className="flex justify-end w-full max-w-2xl">
      <div className="flex items-center  max-w-md">
        <div className="flex-1 flex items-center bg-gray-300 rounded-l-full px-4 h-12 sm:h-14 md:h-16">
          <input
            type="text"
            placeholder="Search..."
            className="w-full bg-gray-300 border-none outline-none text-sm sm:text-base md:text-lg"
          />
        </div>
        <button className="w-12 sm:w-14 md:w-16 h-12 sm:h-14 md:h-16 bg-blue rounded-r-full flex justify-center items-center">
          <FontAwesomeIcon
            icon={faSearch}
            className="text-white text-sm sm:text-base md:text-lg"
          />
        </button>
      </div>
    </div>
  );
};

export default HeaderSearchInput;