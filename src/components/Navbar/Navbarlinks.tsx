import { Link, useLocation } from "react-router-dom";

interface NavLink {
  name: string;
  path: string;
}

export const NavbarLinks: React.FC = () => {
  const location = useLocation();

  const links: NavLink[] = [
    { name: "Home", path: "/" },
    { name: "Features", path: "/#features" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "Contact", path: "/#contact" },
  ];

  return (
    <>
      {links.map((link) => (
        <Link
          key={link.name}
          to={link.path}
          className={`hover:text-blue-500 ${
            location.pathname === link.path ? "text-blue-500 font-semibold" : "text-gray-900 dark:text-white"
          }`}
        >
          {link.name}
        </Link>
      ))}
    </>
  );
};
