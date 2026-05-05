import { useState } from "react";
import { LINKS } from "../constants";
import MobileMenu from "../assets/mobile-menu.svg";
import CloseIcon from "../assets/close.svg";

export const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);

  const toggleMobileMenu = () => {
    setOpenMenu(!openMenu);
  };


  return (
    <nav className="sticky top-0 bg-white z-50 border-b-2 rounded-br-3xl rounded-bl-3xl md:border-0 md:rounded-none shadow-lg md:shadow-none border-[#e9d5d5]">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-8">
        <div>
          <a href="#" className=" uppercase text-3xl font-bold">
            Avera
          </a>
        </div>

        {/* desktop menu */}
        <div className="hidden md:flex space-x-8 md:space-x-4 pr-2">
          {LINKS.map((menu, index) => (
            <a
              key={index}
              href={menu.link}
              className="uppercase text-sm font-medium transition"
            >
              {menu.name}
            </a>
          ))}
        </div>

        {/* mobile menu */}
        <div className="md:hidden">
          <button
            onClick={toggleMobileMenu}
            className="text-2xl focus:outline-none"
          >
            {openMenu ? (
              <img src={CloseIcon} alt="" />
            ) : (
              <img src={MobileMenu} alt="" />
            )}
          </button>
        </div>

        <div className="hidden md:flex">
          <button className="bg-[#485C11] p-4 rounded-4xl text-white transition-all duration-300 ease-in-out hover:scale-105 hover:bg-[#47580f] cursor-pointer">
            Learn More
          </button>
        </div>
      </div>
      {openMenu && (
        <div className="md:hidden absolute bg-white w-full py-5 shadow-lg transition ease-in-out">
          {LINKS.map((menu, index) => (
            <a
              key={index}
              href={menu.link}
              onClick={() => setOpenMenu(false)}
              className="uppercase text-lg font-medium block p-4 tracking-wide transition border-b-2 border-[#E9E9E9]"
            >
              {menu.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};
