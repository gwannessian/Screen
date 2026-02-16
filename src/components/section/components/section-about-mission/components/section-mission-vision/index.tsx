import missionIcon from "../../../../../../assets/images/SVG.png"
import visionIcon from "../../../../../../assets/images/divElementor-icon.png"

const SectionMissionVision = () => {
  return (
    <div className="flex flex-col items-center lg:items-endtext-center lg:text-right">
      <div className="bg-lightGreen p-6 space-y-4 max-w-96">
        <div className="flex justify-center lg:justify-end">
          <img src={missionIcon} alt="Mission" className="w-10" />
        </div>
        <h1 className="text-green text-xl font-bold">Our Mission</h1>
        <p className="text-gray-600 text-sm leading-relaxed">
          To provide foundations for post conflict Somali’s future.
        </p>
      </div>
      <div className="bg-lightGreen p-6 space-y-4 max-w-96">
        <div className="flex justify-center lg:jusatify-end">
          <img src={visionIcon} alt="Vision" className="w-10" />
        </div>
        <h1 className="text-yellow-600 text-xl font-bold">Our Vision</h1>
        <p className="text-gray-600 text-sm leading-relaxed">
          To be the most respected and successfully operated company in our
          industry – creating value for all of our stakeholders.
        </p>
      </div>
    </div>
  );
};

export default SectionMissionVision ;
