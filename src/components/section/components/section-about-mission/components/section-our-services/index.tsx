import elector from "../../../../../../assets/images/elector.png";
import pizza from "../../../../../../assets/images/pizza.png";
import square from "../../../../../../assets/images/square.png";
import water from "../../../../../../assets/images/water.png";
import headphone from "../../../../../../assets/images/headphone.png";

const SectionOurServices = () => {
  return (
    <div className="py-16">
      <h1 className="text-green text-3xl md:text-4xl font-bold text-center mb-12">
        Our Services
      </h1>
      <div
        className="
          max-w-7xl mx-auto px-6
          grid grid-cols-1 gap-6
          md:grid-cols-2
          lg:grid-cols-3 lg:gap-8
        "
      >
        <div className="bg-lime-100 rounded p-4 md:p-5 lg:p-6 flex flex-col justify-center text-center space-y-4 lg:aspect-square">
          <img src={water} alt="Water Solutions" className="w-10 mx-auto" />
          <h2 className="text-purple-950 font-bold">
            Water & Wastewater Solutions
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed line-clamp-4">
            Water and Wastewater Solutions (WWS) division specializes in
            electro-mechanical contracting for environmental pollution control.
          </p>
        </div>

        <div className="bg-purple-100 rounded p-4 md:p-5 lg:p-6 flex flex-col justify-center text-center space-y-4 lg:aspect-square">
          <img src={square} alt="Metafabrication" className="w-10 mx-auto" />
          <h2 className="text-green font-bold">Metafabrication Works</h2>
          <p className="text-sm text-gray-600 leading-relaxed line-clamp-4">
            Experienced fabricators and designers producing metal structures
            from small supports to steel hangers.
          </p>
        </div>
        <div className="bg-lime-100 rounded p-4 md:p-5 lg:p-6 flex flex-col justify-center text-center space-y-4 lg:aspect-square">
          <img
            src={elector}
            alt="Electro Mechanical"
            className="w-10 mx-auto"
          />
          <h2 className="text-purple-950 font-bold">Electro – Mechanical</h2>
          <p className="text-sm text-gray-600 leading-relaxed line-clamp-4">
            Repair and maintenance services for office automation and electronic
            equipment.
          </p>
        </div>
        <div className="bg-purple-100 rounded p-4 md:p-5 lg:p-6 flex flex-col justify-center text-center space-y-4 lg:aspect-square">
          <img src={pizza} alt="Food Supply" className="w-10 mx-auto" />
          <h2 className="text-green font-bold">
            Supplying of Food & Non-Food Items
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed line-clamp-4">
            Supplying essential items to support communities in Somalia during
            rebuilding and development phases.
          </p>
        </div>
        <div className="bg-lime-100 rounded p-4 md:p-5 lg:p-6 flex flex-col justify-center text-center space-y-4 lg:aspect-square">
          <img src={headphone} alt="IT Services" className="w-10 mx-auto" />
          <h2 className="text-purple-950 font-bold">Information Technology</h2>
          <p className="text-sm text-gray-600 leading-relaxed line-clamp-4">
            Maintenance and repair services for computers, printers, UPS,
            scanners, and IT systems.
          </p>
        </div>
        <div className="flex items-center justify-center lg:aspect-square">
          <button className="bg-yellow text-white px-6 py-3 rounded font-semibold hover:bg-orange-700 transition">
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
};

export default SectionOurServices;
