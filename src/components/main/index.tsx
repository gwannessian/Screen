import React from "react";
import background from "../../assets/images/background.png"
import MainDescriptionLogo from "./components/main-description-logo"
import MainButtonGroup from "./components/main-button-group"
import MainTextCivil from "./components/main-text-civil"


const Main = () => {
  return (
      <main>
      <div
        className="relative h-96 bg-cover bg-center"
        style={{ backgroundImage: `url(${background})` }}
      >
        <div className="max-w-7xl mx-auto h-full flex flex-col justify-center gap-3 p-7">
          <MainDescriptionLogo />
          <MainTextCivil />
          <MainButtonGroup />
        </div>
      </div>
    </main>
  )
}

export default Main
