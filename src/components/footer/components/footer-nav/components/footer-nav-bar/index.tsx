import { Link } from "react-router-dom";
import LogoTextImg from "../../../../../../assets/images/logoText.png";

const FooterNavBar = () => {
   const links = [
    { name: "About", path: "/about" },
    { name: "Work", path: "/ourwork" },
    { name: "Contact", path: "/contact" },
  ];

  return (
  <>
    <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
      <img src={LogoTextImg} alt="Logo" className="w-12 h-12 object-contain" />

      <p className="text-xs sm:text-sm text-gray-700 text-center sm:text-left max-w-xs">
        Bulahubey, Wadajir district Apartment next to Jabuti School Mogadishu,
        Somalia
      </p>
    </div>

        <div className="flex flex-col">
      <nav className="flex items-center gap-4">
        {links.map((item) => (
          <Link key={item.path} to={item.path} className="text-yellow text-sm">
            {item.name}
          </Link>
        ))}
      </nav>

    </div>
  </>
  );
};

export default FooterNavBar;
