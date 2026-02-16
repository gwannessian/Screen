import Value from "../../../../../../assets/images/div.elementor-icon-wrapper.png"

const SectionCoreValue = () => {
  return (
    <div className="flex  justify-center flex-col items-center text-center space-y-6 w-full">
      <h1 className="text-blue-900 text-3xl md:text-4xl font-bold">
        Core Values
      </h1>
      <img
        src={Value}
        alt="Core Values"
        className="mx-auto w-full max-w-sm md:max-w-md"
      />
    </div>
  );
};

export default SectionCoreValue;
