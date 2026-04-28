import {
  CalendarHeart,
  Heart,
  Menu,
  Search,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useCustomer } from "../../context/CustomerContext.jsx";
import { jewelleryTypes } from "../../utils/constants.js";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Catalogue", to: "/catalogue" },
  { label: "My Bookings", to: "/my-bookings" },
  { label: "Favourites", to: "/favourites" },
];

const buildCatalogueLink = (item) => {
  const params = new URLSearchParams();

  if (item.category) {
    params.set("category", item.category);
  }

  if (item.query) {
    params.set("search", item.query);
  }

  return `/catalogue?${params.toString()}`;
};

const Header = () => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const { customer, favourites, logoutCustomer, isCustomerLoggedIn } = useCustomer();

  const submitSearch = (event) => {
    event.preventDefault();

    if (!search.trim()) {
      navigate("/catalogue");
      return;
    }

    navigate(`/catalogue?search=${encodeURIComponent(search.trim())}`);
    setSearch("");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#e7d4c5] bg-[#fffaf5]/95 backdrop-blur-xl">
      <div className="border-b border-[#efdfd0] bg-[#f8eee4]">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-5 py-2 text-[11px] uppercase tracking-[0.28em] text-[#8d5a44] md:px-8">
          <p>Certified craftsmanship for everyday elegance and bridal milestones</p>
          <div className="flex items-center gap-4">
            <span>Book in-store consultations</span>
            <NavLink to="/login?mode=admin" className="font-semibold text-[#6f3521]">
              Admin workflow
            </NavLink>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-5 py-4 md:px-8">
        <NavLink to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e1c4ae] bg-[#f7e6d8] text-[#9b593f]">
            <Sparkles size={18} />
          </div>
          <div>
            <p className="text-xl font-semibold tracking-[0.18em] text-[#542d1e]">
              RaoJewellers
            </p>
            <p className="text-xs uppercase tracking-[0.36em] text-[#9f8678]">
              Fine Jewellery House
            </p>
          </div>
        </NavLink>

        <form
          onSubmit={submitSearch}
          className="hidden flex-1 items-center justify-center px-4 lg:flex"
        >
          <div className="flex w-full max-w-xl items-center gap-3 rounded-full border border-[#ead2c3] bg-white px-4 py-3 shadow-[0_10px_30px_rgba(84,45,30,0.06)]">
            <Search size={17} className="text-[#a1745f]" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full bg-transparent text-sm text-[#5f4b3f] outline-none placeholder:text-[#b69f90]"
              placeholder="Search rings, bridal sets, pendants..."
            />
          </div>
        </form>

        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="rounded-full border border-[#ead2c3] p-2 text-[#774936] md:hidden"
        >
          <Menu size={20} />
        </button>

        <div className="hidden items-center gap-3 lg:flex">
          <NavLink
            to="/favourites"
            className="rose-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em]"
          >
            <Heart size={14} />
            {favourites.length}
          </NavLink>
          <NavLink
            to="/my-bookings"
            className="rose-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em]"
          >
            <CalendarHeart size={14} />
            My Bookings
          </NavLink>
          {isCustomerLoggedIn ? (
            <button
              type="button"
              onClick={logoutCustomer}
              className="inline-flex items-center gap-2 rounded-full border border-[#ead2c3] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#6f3521]"
            >
              <UserRound size={14} />
              {customer?.name?.split(" ")[0]}
            </button>
          ) : (
            <NavLink
              to="/login"
              className="inline-flex items-center gap-2 rounded-full bg-[#7f3f2c] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white"
            >
              <UserRound size={14} />
              Login
            </NavLink>
          )}
          <NavLink
            to="/login?mode=admin"
            className="inline-flex items-center gap-2 rounded-full border border-[#d3b39b] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#7f3f2c]"
          >
            <ShieldCheck size={14} />
            Admin
          </NavLink>
        </div>

        <nav className="hidden items-center gap-6 md:flex lg:hidden">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `nav-link text-sm uppercase tracking-[0.24em] ${
                  isActive ? "active text-[#7f3f2c]" : "text-[#72584c]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="hidden border-t border-[#efdfd0] lg:block">
        <div className="mx-auto flex max-w-[1600px] items-center justify-center gap-3 overflow-x-auto px-5 py-3 md:px-8">
          {jewelleryTypes.map((item) => (
            <NavLink
              key={item.label}
              to={buildCatalogueLink(item)}
              className="whitespace-nowrap rounded-full border border-[#ead6c7] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#775647] transition hover:border-[#b06b53] hover:text-[#8f4b34]"
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>

      {open ? (
        <div className="border-t border-[#efdfd0] bg-[#fffaf5] px-5 py-4 md:hidden">
          <form onSubmit={submitSearch} className="mb-4 flex items-center gap-3 rounded-full border border-[#ead2c3] bg-white px-4 py-3">
            <Search size={16} className="text-[#a1745f]" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full bg-transparent text-sm text-[#5f4b3f] outline-none"
              placeholder="Search jewellery"
            />
          </form>

          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-[0.24em] text-[#5f4b3f]"
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/login"
              onClick={() => setOpen(false)}
              className="text-sm uppercase tracking-[0.24em] text-[#5f4b3f]"
            >
              {isCustomerLoggedIn ? `Hi ${customer?.name}` : "Customer Login"}
            </NavLink>
            <NavLink
              to="/login?mode=admin"
              onClick={() => setOpen(false)}
              className="text-sm uppercase tracking-[0.24em] text-[#8f4b34]"
            >
              Admin Login
            </NavLink>
            <div className="mt-2 flex flex-wrap gap-2">
              {jewelleryTypes.map((item) => (
                <NavLink
                  key={item.label}
                  to={buildCatalogueLink(item)}
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-[#ead6c7] bg-white px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-[#775647]"
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
};

export default Header;
