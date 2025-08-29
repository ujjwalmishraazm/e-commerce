import type { FC } from "react";

import { Button } from "@/components/ui/button";
import { NavbarLinks } from "./Navbarlinks";

interface MobileMenuProps {
  closeMenu: () => void;
}

export const MobileMenu: FC<MobileMenuProps> = ({ closeMenu }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
      <div className="fixed top-0 right-0 w-64 h-full bg-white dark:bg-gray-900 p-6 shadow-lg">
        <div className="flex justify-end mb-6">
          <button onClick={closeMenu}>
            <svg
              className="w-6 h-6 text-gray-900 dark:text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex flex-col space-y-4">
          <NavbarLinks/>
          <Button variant="outline">Login</Button>
        </div>
      </div>
    </div>
  );
};
