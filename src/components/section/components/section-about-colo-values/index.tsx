import SectionAbout from "./components/section-about";
import SectionCoreValue from "./components/section-core-value";

const SectionAboutColoValues = () => {
  return (
      <div className="bg-gradient-to-b from-yellow to-white">
        <div className="
            max-w-7xl mx-auto
            px-6 py-16
            flex flex-col
            gap-12
            lg:grid lg:grid-cols-2 lg:gap-16"
        >
          <SectionAbout  />
          <SectionCoreValue />
        </div>
        </div>
  );
};

export default SectionAboutColoValues;
