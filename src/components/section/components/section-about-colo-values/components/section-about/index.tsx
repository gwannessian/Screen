import Picture from "../../../../../../assets/images/golo.jpg"

const SectionAbout = () => {
  return (
    <div className="space-y-6">
      <p className="text-green text-3xl md:text-4xl font-bold">About Golo</p>
      <div>
        <img src={Picture} alt="About Golo" className="w-full" />
        <div className="bg-green text-white p-4 text-sm  ">
          Established in 2007, (GCECC) is proud of its 13 years of achievement
          in the field of civil and related construction works. In the earlier
          years, the business activities in the last years its construction
          projects were expanded to Somalia.
        </div>
      </div>
      <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
        <p>
          During the recent years (GCECC) made joint ventures to expand the
          areas of expertise and has become one the established construction
          company in Somali outstanding Company. The reason for growth is
          expansion in its management structure, major investments in
          construction, equipment that helped in rising the annual turnover of
          the company.
        </p>
        <p>
          During this period, (GCECC) delivered several projects; some of the
          key projects included are in Building and Villas in Mogadishu in the
          specialized fields and expanded business areas in water and wastewater
          treatment plants and information technology. Also established a metal
          fabrication workshops.
        </p>
        <p>
          With the professional, experienced & devoted workforce, possession of
          construction equipment and a progressive management the (GCECC) is
          moving towards a better future.
        </p>
      </div>
    </div>
  );
};

export default SectionAbout;
