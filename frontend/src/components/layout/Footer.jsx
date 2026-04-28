import { NavLink } from "react-router-dom";
import { footerGroups } from "../../utils/constants.js";

const Footer = () => (
  <footer className="mt-16 border-t border-[#ead6c7] bg-[#f8eee4]">
    <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-12 md:grid-cols-[1.15fr_1fr_1fr_1fr] md:px-8">
      <div>
        <p className="text-xs uppercase tracking-[0.36em] text-[#a45a42]">RaoJewellers</p>
        <h3 className="mt-4 text-4xl font-semibold text-[#4b281b]">
          Jewellery journeys designed for modern customers and smooth admin workflows.
        </h3>
        <p className="mt-4 max-w-md text-sm leading-7 text-[#775f51]">
          Inspired by premium Indian jewellery storefronts, refined for bookings, favourites,
          catalogue discovery, and inventory clarity.
        </p>
      </div>

      {footerGroups.map((group) => (
        <div key={group.title}>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#7f3f2c]">
            {group.title}
          </p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-[#6f564a]">
            {group.links.map((link) => (
              <NavLink key={link.label} to={link.to} className="transition hover:text-[#a45a42]">
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      ))}
    </div>

    <div className="border-t border-[#ead6c7]">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-3 px-5 py-5 text-sm text-[#7c665a] md:flex-row md:items-center md:justify-between md:px-8">
        <p>Bright, category-led commerce experience with customer and admin journeys in sync.</p>
        <p>Inventory-aware bookings, shared login, favourites, analytics, and QR-linked products.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
