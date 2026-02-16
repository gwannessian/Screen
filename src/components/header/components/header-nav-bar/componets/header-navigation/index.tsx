import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { useState } from "react";

const HeaderNavbarnavigation = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "Our", path: "/our" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="flex flex-col">
      <nav className="bg-green text-white h-20 flex justify-around items-center">
        <div
          className="cursor-pointer block md:hidden"
          onClick={() => setOpen(!open)}
        >
          <FontAwesomeIcon icon={faBars} />
        </div>
        <div className="hidden md:flex gap-8 items-center">
          {links.map((items) => (
            <Link
              key={items.path}
              to={items.path}
              className="hover:text-yellow text-white px-3 py-2 transition"
            >
              {items.name}
            </Link>
          ))}
        </div>
      </nav>
      {open && (
        <div className="bg-green text-white flex flex-col md:hidden p-4 gap-2">
          {links.map((items) => (
            <Link
              key={items.path}
              to={items.path}
              className="px-3 py-2 rounded transition"
              onClick={() => setOpen(false)}
            >
              {items.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default HeaderNavbarnavigation;
