import  { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HiOutlineBars3BottomRight } from "react-icons/hi2";
import { RiCloseFill } from "react-icons/ri";

const Header = () => {
  const [open, setOpen] = useState(false);

  const activeLink =
    "border-b-4 px-[2px] mr-[4px] font-bold border-[#ffcc00] text-[#071c48] text-[16px]";
  const normalLink = "text-[#1f2937] hover:text-[#ffcc00] transition-colors";

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#f2f2f2] backdrop-blur-md border-b border-[#e3e8ef]">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo Section */}
        <Link to="/" className="flex items-center space-x-2 cursor-pointer">
          <div className="w-8 h-8 bg-gradient-to-br from-[#0b1120] to-[#ffcc00] rounded-md flex items-center justify-center shadow-sm">
            <span className="text-[#fafafa] font-bold text-sm">SC</span>
          </div>
          <span className="font-bold text-xl text-[#1f2937]">SCCL</span>
        </Link>

        {/* Mobile Menu Toggle */}
        <div
          className="text-2xl md:hidden cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          {open ? <RiCloseFill /> : <HiOutlineBars3BottomRight />}
        </div>

        {/* Navigation Links */}
        <ul
          className={`md:flex md:items-center md:static absolute left-0 w-full md:w-auto 
            bg-[#f2f2f2] md:bg-transparent transition-all duration-500 ease-in 
            md:top-0 px-6 md:px-0 pb-6 md:pb-0 z-[-1] md:z-auto
            ${open ? "top-16" : "top-[-500px]"}`}
        >
          <li className="md:ml-8 my-4 md:my-0">
            <NavLink to="/" className={({ isActive }) => (isActive ? activeLink : normalLink)}>
              Home
            </NavLink>
          </li>

          <li className="md:ml-8 my-4 md:my-0">
            <NavLink to="/about" className={({ isActive }) => (isActive ? activeLink : normalLink)}>
              About
            </NavLink>
          </li>

          <li className="md:ml-8 my-4 md:my-0">
            <NavLink to="/services" className={({ isActive }) => (isActive ? activeLink : normalLink)}>
              Services
            </NavLink>
          </li>

          <li className="md:ml-8 my-4 md:my-0">
            <NavLink to="/team" className={({ isActive }) => (isActive ? activeLink : normalLink)}>
              Team
            </NavLink>
          </li>

          <li className="md:ml-8 my-4 md:my-0">
            <NavLink to="/contact" className={({ isActive }) => (isActive ? activeLink : normalLink)}>
              Contact
            </NavLink>
          </li>

          {/* CTA Button (also visible on mobile menu) */}
          <li className="md:hidden my-4">
            <Link to="/contact">
              <button className="bg-[#071c48] hover:bg-[#3a4a73] text-[#fafafa] px-4 py-2 rounded-md font-medium transition-colors shadow-sm w-full">
                Get Started
              </button>
            </Link>
          </li>
        </ul>

        {/* Desktop CTA Button */}
        <div className="hidden md:flex">
          <Link to="/contact">
            <button className="bg-[#071c48] hover:bg-[#3a4a73] text-[#fafafa] px-4 py-2 rounded-md font-medium transition-colors shadow-sm">
              Get Started
            </button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
