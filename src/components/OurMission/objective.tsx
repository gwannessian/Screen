import object from "./Vector.png";

const Objective = () => {
  return (
    <div className="flex flex-col items-center text-center space-y-6">
      <img src={object} alt="Objective" className="w-full max-w-xs mx-auto" />
      <h1 className="text-green-700 text-2xl font-bold">Our Objective</h1>
      <p className="text-gray-600 text-sm leading-relaxed max-w-md">
        (GCECC) Construction Company performs operations across all provinces in
        Somalia and serves the following market areas: Land Development,
        Municipal, Commercial / Industrial and Heavy Civil Construction.
      </p>
    </div>
  );
};

export default Objective;
