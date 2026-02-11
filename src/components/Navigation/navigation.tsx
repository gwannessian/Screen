import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Services from "./Services";
import Projects from "./Projects";
import Our from "./Our";
import Contact from "./Contact";
import { useState } from "react";

const Navigation = () => {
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
              className="hover:text-yellow-500 text-white px-3 py-2 transition"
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
      <div className="p-0 bg-transparent">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/our" element={<Our />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </div>
  );
};

export default Navigation;
