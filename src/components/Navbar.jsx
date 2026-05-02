import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const links = [
    { path: "/", label: "Home" },
    { path: "/destinations", label: "Destinations" },
    { path: "/itinerary", label: "Itinerary" },
    { path: "/budget", label: "Budget" },
  ];

  return (
    <nav className="flex items-center justify-between px-10 py-4 bg-slate-800 text-white sticky top-0 z-10">
      
      <div className="text-xl font-bold text-orange-400">
        ✈️ Twotickettrials
      </div>

      <ul className="flex gap-8 list-none">
        {links.map((link) => (
          <li key={link.path}>
            <Link
              to={link.path}
              className={`text-sm font-medium no-underline transition-colors duration-200 ${
                location.pathname === link.path
                  ? "text-orange-400 border-b-2 border-orange-400 pb-1"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

    </nav>
  );
}

export default Navbar;