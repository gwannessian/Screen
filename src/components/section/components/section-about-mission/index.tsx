import SectionMissionVision from "./components/section-mission-vision"
import SectionObjective from "./components/section-objective"
import SectionOurServices from "./components/section-our-services"

const SectionAboutMission = () => {
  return (
    <section className="bg-white py-16">
      <div
        className="
          max-w-7xl mx-auto
          px-6
          flex flex-col gap-12
          lg:grid lg:grid-cols-2 lg:gap-20
        "
      >
        <SectionMissionVision />
        <SectionObjective />
      </div>
        <SectionOurServices />
    </section>
  )
}

export default SectionAboutMission
