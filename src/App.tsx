import { BrowserRouter } from "react-router-dom";
import SearchInput from "./components/Header/SearchInput";
import NameLogo from "./components/Header/name-logo";
import ActionsIcons from "./components/Header/actionsIcons";
import Navigation from "./components/Navigation/navigation";
import background from "./components/Main/background.png";
import DescriptionLogo from "./components/Main/description-logo";
import Textcilvil from "./components/Main/textcilvil";
import CtaButton from "./components/Main/cta-button-group";
import AboutSection from "./components/About-golo/about-section";
import CoreValue from "./components/About-golo/core-value";
import MissinVision from "./components/OurMission/objective";
import Objective from "./components/OurMission/missin-vision";
import Services from "./components/Our-Services/services";
import EmailInput from "./components/Inputs/email-input";
import MessageInput from "./components/Inputs/message-input";
import NameInput from "./components/Inputs/name-input";
import SendButton from "./components/Inputs/send-button";
import LogoText from "./components/OurContact/logo-text";
import NavSocial from "./components/OurContact/nav-social";
import SocialIcons from "./components/OurContact/socialIcons";
import AboutCopyrighted from "./components/Footer/aboutCopyrighted";

function App() {
  return (
    <div className="container mx-auto px-4 ">
      <div className="flex justify-around items-center gap-20 px-3 py-2.5">
        <NameLogo />
        <SearchInput />
        <ActionsIcons />
      </div>
      <BrowserRouter>
        <Navigation />
      </BrowserRouter>

      <div
        className="relative h-96 bg-cover"
        style={{ backgroundImage: `url(${background})` }}
      >
        <div className="max-w-7xl mx-auto h-full flex flex-col justify-center gap-3 p-7">
          <DescriptionLogo />
          <Textcilvil />
          <CtaButton />
        </div>
      </div>
      <div className="bg-gradient-to-b from-yellow to-white">
        <div
          className="
            max-w-7xl mx-auto
            px-6 py-16
            flex flex-col
            gap-12
            lg:grid lg:grid-cols-2 lg:gap-16"
        >
          <AboutSection />
          <CoreValue />
        </div>
      </div>
      <div className="bg-white py-16">
        <div
          className="
            max-w-7xl mx-auto
            px-6
            flex flex-col gap-12
            lg:grid lg:grid-cols-2 lg:gap-20"
        >
          <MissinVision />
          <Objective />
        </div>
      </div>
      <div>
        <Services />
      </div>
      <div
        className="
          bg-gray-100
          p-6
          flex flex-col justify-center gap-4
          lg:flex-row lg:items-center lg:gap-6
        "
      >
        <NameInput />
        <EmailInput />
        <MessageInput />
        <SendButton />
      </div>
      <div className="max-w-7xl mx-auto w-full py-4 flex flex-col gap-9 sm:flex sm:flex-col sm:items-center sm:justify-between">
        <LogoText />
        <div className="flex justify-center items-center gap-6">
          <BrowserRouter>
            <NavSocial />
          </BrowserRouter>
          <SocialIcons />
        </div>
      </div>
      <div className="bg-green h-20 flex justify-around sm:flex-col items-center">
        <AboutCopyrighted />
      </div>
    </div>
  );
}

export default App;
