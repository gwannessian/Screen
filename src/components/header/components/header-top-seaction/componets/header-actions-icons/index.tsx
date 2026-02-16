import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faLinkedin,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";

const HeaderActionsIcons = () => {
  return (
    <div className="flex gap-2">
      <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-11 lg:h-11 rounded-full bg-green flex justify-center items-center">
        <FontAwesomeIcon
          icon={faFacebook}
          className="text-white text-sm sm:text-base md:text-lg lg:text-xl"
        />
      </div>
      <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-11 lg:h-11 rounded-full bg-green flex justify-center items-center">
        <FontAwesomeIcon
          icon={faLinkedin}
          className="text-white text-sm sm:text-base md:text-lg lg:text-xl"
        />
      </div>
      <div
        className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-11 lg:h-11 rounded-full bg-green
       flex justify-center items-center"
      >
        <FontAwesomeIcon
          icon={faInstagram}
          className="text-white text-sm sm:text-base md:text-lg lg:text-xl"
        />
      </div>
    </div>
  );
};

export default HeaderActionsIcons;