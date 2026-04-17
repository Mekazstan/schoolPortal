"use client";
import { useState } from "react";
import { FiChevronDown, FiMenu, FiX } from "react-icons/fi";

const NAV_LINKS = [
  { label: "HOME", href: "#", dropdown: false },
  { label: "ABOUT US", href: "#", dropdown: false },
  { label: "OUR COURSES", href: "#", dropdown: true },
  { label: "PAGE LAYOUTS", href: "#", dropdown: true },
  { label: "OUR TEAM", href: "#", dropdown: true },
  { label: "BLOGS", href: "#", dropdown: false },
  { label: "SHORTCODES", href: "#", dropdown: true },
  { label: "SHOP", href: "#", dropdown: true },
  { label: "CONTACT US", href: "#", dropdown: false },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#0A4275] text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between lg:justify-start">
        
        {/* Mobile Toggle */}
        <div className="lg:hidden w-full flex justify-end">
          <button className="p-4 hover:bg-white/10 transition-colors" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center w-full px-4 md:px-8">
          {NAV_LINKS.map(({ label, href, dropdown }, i) => (
            <li key={label} className="group relative">
              <a 
                href={href} 
                className={`flex items-center gap-1 py-5 px-3 lg:px-4 text-[11px] lg:text-xs font-bold tracking-wider hover:bg-white/10 transition-colors ${i === 0 ? "bg-[#0F6CBD]" : ""}`}
              >
                {label}
                {dropdown && <FiChevronDown size={14} className="opacity-70" />}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="lg:hidden flex flex-col bg-[#0A4275] border-t border-white/10">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a href={href} className="block py-4 px-6 text-sm font-semibold border-b border-white/5">
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
