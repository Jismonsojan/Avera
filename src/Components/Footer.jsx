import { LINKS } from "../constants";
import FooterLogo from "../assets/footer-man.png";

export const Footer = () => {
  return (
    <footer className="max-w-7xl mx-auto px-4 py-10 md:py-16 overflow-hidden">
      <div className="flex flex-col gap-10">
        <div className="flex gap-4 flex-wrap">
          {LINKS.map((menu, index) => (
            <a
              key={index}
              href={menu.link}
              className="uppercase text-sm font-semibold transition"
            >
              {menu.name}
            </a>
          ))}
        </div>
        <div className="flex flex-row justify-between items-center">
          <div className="flex flex-row justify-center items-center gap-4">
            <img
              src={FooterLogo}
              alt="footer logo"
              className="w-24 h-24 object-contain"
            />
            <p>© 2026 Avera. </p>
          </div>
          <div>
            <p>All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
