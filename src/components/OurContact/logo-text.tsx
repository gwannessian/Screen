import LogoTextImg from "./logoText.png";

const LogoText = () => {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
      <img src={LogoTextImg} alt="Logo" className="w-12 h-12 object-contain" />

      <p className="text-xs sm:text-sm text-gray-700 text-center sm:text-left max-w-xs">
        Bulahubey, Wadajir district Apartment next to Jabuti School Mogadishu,
        Somalia
      </p>
    </div>
  );
};

export default LogoText;
