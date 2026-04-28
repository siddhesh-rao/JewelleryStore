import { Search } from "lucide-react";
import { availabilityOptions, categories } from "../../utils/constants.js";

const FilterSidebar = ({ filters, onChange, onReset }) => (
  <section className="luxury-panel mx-auto max-w-6xl rounded-[30px] p-5 md:p-6">
    <div className="text-center">
      <p className="text-xs uppercase tracking-[0.36em] text-[#a45a42]">Catalogue controls</p>
      <h3 className="mt-3 text-3xl font-semibold text-[#4b281b]">Refine Collection</h3>
      <p className="mt-3 text-sm text-[#7a6659]">
        Explore jewellery by category, availability, and budget with a lighter browsing flow.
      </p>
    </div>

    <div className="mt-6 grid gap-4 lg:grid-cols-[1.35fr_repeat(4,minmax(0,1fr))_auto]">
      <label className="block">
        <span className="text-[11px] uppercase tracking-[0.24em] text-[#987a6a]">Search</span>
        <div className="mt-2 flex items-center gap-3 rounded-2xl border border-[#ead2c3] bg-white px-4 py-3">
          <Search size={16} className="text-[#a1745f]" />
          <input
            value={filters.search}
            onChange={(event) => onChange("search", event.target.value)}
            className="w-full bg-transparent text-sm text-[#5f4b3f] outline-none placeholder:text-[#baa394]"
            placeholder="Ring, bridal, pendant, JWL-0001"
          />
        </div>
      </label>

      <label className="block">
        <span className="text-[11px] uppercase tracking-[0.24em] text-[#987a6a]">Category</span>
        <select
          value={filters.category}
          onChange={(event) => onChange("category", event.target.value)}
          className="mt-2 w-full rounded-2xl border border-[#ead2c3] bg-white px-4 py-3 text-sm text-[#5f4b3f] outline-none"
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="text-[11px] uppercase tracking-[0.24em] text-[#987a6a]">Availability</span>
        <select
          value={filters.availability}
          onChange={(event) => onChange("availability", event.target.value)}
          className="mt-2 w-full rounded-2xl border border-[#ead2c3] bg-white px-4 py-3 text-sm text-[#5f4b3f] outline-none"
        >
          {availabilityOptions.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="text-[11px] uppercase tracking-[0.24em] text-[#987a6a]">Min Price</span>
        <input
          type="number"
          value={filters.minPrice}
          onChange={(event) => onChange("minPrice", event.target.value)}
          className="mt-2 w-full rounded-2xl border border-[#ead2c3] bg-white px-4 py-3 text-sm text-[#5f4b3f] outline-none"
          placeholder="10000"
        />
      </label>

      <label className="block">
        <span className="text-[11px] uppercase tracking-[0.24em] text-[#987a6a]">Max Price</span>
        <input
          type="number"
          value={filters.maxPrice}
          onChange={(event) => onChange("maxPrice", event.target.value)}
          className="mt-2 w-full rounded-2xl border border-[#ead2c3] bg-white px-4 py-3 text-sm text-[#5f4b3f] outline-none"
          placeholder="500000"
        />
      </label>

      <div className="flex items-end">
        <button
          type="button"
          onClick={onReset}
          className="w-full rounded-full border border-[#d7baa5] px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#8f4b34]"
        >
          Reset
        </button>
      </div>
    </div>
  </section>
);

export default FilterSidebar;
