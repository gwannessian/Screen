import { Routes, Route, Link } from "react-router-dom";

import About from "./About";
import Work from "./OurWork";
import Contact from "./Contact";

const Navlogo = () => {
  const links = [
    { name: "About", path: "/about" },
    { name: "Work", path: "/ourwork" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="flex flex-col">
      <nav className="flex items-center gap-4">
        {links.map((item) => (
          <Link key={item.path} to={item.path} className="text-yellow text-sm">
            {item.name}
          </Link>
        ))}
      </nav>

      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/work" element={<Work />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
};

export default Navlogo;
