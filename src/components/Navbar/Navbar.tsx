

import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

import { MobileMenu } from "./MobileMenu";
import { gsap } from "gsap";
import { NavbarLinks } from "./Navbarlinks";

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navbarRef = useRef<HTMLDivElement>(null);

  // GSAP animation on mount
  useEffect(() => {
    if (navbarRef.current) {
      gsap.from(navbarRef.current, { y: -50, opacity: 0, duration: 1 });
    }
  }, []);

  return (
    <div
      ref={navbarRef}
      className="fixed w-full bg-white dark:bg-gray-900 shadow-md z-50"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-gray-900 dark:text-white">
          MyShop
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-6">
           <NavbarLinks/>
          <Button variant="outline">Login</Button>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileOpen(true)}
            className="focus:outline-none"
          >
            <svg
              className="w-6 h-6 text-gray-900 dark:text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && <MobileMenu closeMenu={() => setMobileOpen(false)} />}
    </div>
  );
};

