import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-br from-[#0b1120] to-[#063e5278] text-[#f5f5f5] py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <Link to="/" className="flex items-center space-x-2 mb-8">
          <div className="w-8 h-8 bg-gradient-to-br from-[#0b1120] to-[#ffcc00] rounded-md flex items-center justify-center shadow-sm">
            <span className="text-[#fafafa] font-bold text-sm">SC</span>
          </div>
          <span className="font-bold text-xl text-[#ffffff]">SCCL</span>
        </Link>
          {/* <Link to="/" className="flex items-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">SC</span>
            </div>
            <span className="font-bold text-xl text-background">SCCL</span>
          </Link> */}
          <p className="text-sm leading-relaxed">
            Structured Capital Company Limited provides innovative capital solutions and capacity building services across Africa. Since 2003, we've been empowering businesses and communities through strategic financial partnerships.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-bold text-background mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2">
            <li className="hover:text-[#cda60a] transition">
              <Link to="/">Home</Link>
            </li>
            <li className="hover:text-[#cda60a] transition">
              <Link to="/about">About Us</Link>
            </li>
            <li className="hover:text-[#cda60a] transition">
              <Link to="/services">Our Services</Link>
            </li>
            <li className="hover:text-[#cda60a] transition">
              <Link to="/team">Our Team</Link>
            </li>
            <li className="hover:text-[#cda60a] transition">
              <Link to="/contact">Contact Us</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold text-background mb-4">
            Our Services
          </h3>
          <ul className="space-y-2">
            <li className="hover:text-[#cda60a] transition">
              <Link to="/services">Capital Structuring</Link>
            </li>
            <li className="hover:text-[#cda60a] transition">
              <Link to="/services">Investment Advisory</Link>
            </li>
            <li className="hover:text-[#cda60a] transition">
              <Link to="/services">Capacity Development</Link>
            </li>
            <li className="hover:text-[#cda60a] transition">
              <Link to="/services">Project Financing</Link>
            </li>
            <li className="hover:text-[#cda60a] transition">
              <Link to="/services">Strategic Partnerships</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold text-background mb-4">
            Contact Us
          </h3>
          <div className="space-y-2 text-sm">
            <p>Structured Capital Company Limited</p>
            <p>Africa Regional Office</p>
            <p className="pt-2">
              <a 
                href="mailto:info@sccl-africa.com" 
                className="hover:text-background transition"
              >
                info@sccl-africa.com
              </a>
            </p>
            <p>
              <a 
                href="tel:+1234567890" 
                className="hover:text-background transition"
              >
                +123 456 7890
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8 text-center border-t border-border pt-6">
        <div className="flex justify-center space-x-6 mb-4">
          <Link
            to={"/"}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#cda60a] transition-colors hover:scale-110 transform duration-200"
            aria-label="Facebook"
          >
            <FaFacebookF size={20} />
          </Link>
          <Link
            to={"/"}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#cda60a] transition-colors hover:scale-110 transform duration-200"
            aria-label="Twitter"
          >
            <FaTwitter size={20} />
          </Link>
          <Link
            to={""}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#cda60a] transition-colors hover:scale-110 transform duration-200"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn size={20} />
          </Link>
          <Link
            to={"/"}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#cda60a] transition-colors hover:scale-110 transform duration-200"
            aria-label="Instagram"
          >
            <FaInstagram size={20} />
          </Link>
        </div>
        
        <p className="text-sm opacity-75">
          © {new Date().getFullYear()} Structured Capital Company Limited. All rights reserved.
        </p>
        <p className="text-xs opacity-60 mt-2">
          Structured Capital and Capacity for Africa • Since 2003
        </p>
      </div>

    </footer>
  );
};

export default Footer;