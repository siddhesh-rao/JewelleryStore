import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import FilterSidebar from "../components/catalogue/FilterSidebar.jsx";
import ProductCard from "../components/catalogue/ProductCard.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import api from "../lib/api.js";

const initialFilters = {
  category: "All",
  availability: "All",
  minPrice: "",
  maxPrice: "",
  search: "",
  page: 1,
};

const parseFilters = (searchParams) => ({
  category: searchParams.get("category") || "All",
  availability: searchParams.get("availability") || "All",
  minPrice: searchParams.get("minPrice") || "",
  maxPrice: searchParams.get("maxPrice") || "",
  search: searchParams.get("search") || "",
  page: Number(searchParams.get("page") || 1),
});

const CataloguePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState(() => parseFilters(searchParams));
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState({ total: 0, totalPages: 1, page: 1 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const next = parseFilters(searchParams);

    setFilters((current) => {
      const same = JSON.stringify(current) === JSON.stringify(next);
      return same ? current : next;
    });
  }, [searchParams]);

  useEffect(() => {
    setLoading(true);

    const params = {
      page: filters.page,
      limit: 10,
      sort: "latest",
    };

    if (filters.category !== "All") {
      params.category = filters.category;
    }

    if (filters.availability !== "All") {
      params.availability = filters.availability;
    }

    if (filters.minPrice) {
      params.minPrice = filters.minPrice;
    }

    if (filters.maxPrice) {
      params.maxPrice = filters.maxPrice;
    }

    if (filters.search) {
      params.search = filters.search;
    }

    const nextSearchParams = new URLSearchParams();
    if (filters.category !== "All") nextSearchParams.set("category", filters.category);
    if (filters.availability !== "All") nextSearchParams.set("availability", filters.availability);
    if (filters.minPrice) nextSearchParams.set("minPrice", filters.minPrice);
    if (filters.maxPrice) nextSearchParams.set("maxPrice", filters.maxPrice);
    if (filters.search) nextSearchParams.set("search", filters.search);
    if (filters.page > 1) nextSearchParams.set("page", String(filters.page));

    if (nextSearchParams.toString() !== searchParams.toString()) {
      setSearchParams(nextSearchParams, { replace: true });
    }

    api
      .get("/products", { params })
      .then((response) => {
        setProducts(response.data.data);
        setMeta(response.data.meta);
      })
      .finally(() => setLoading(false));
  }, [filters, searchParams, setSearchParams]);

  const updateFilter = (key, value) => {
    setFilters((current) => ({
      ...current,
      [key]: value,
      page: key === "page" ? value : 1,
    }));
  };

  return (
    <div className="px-5 py-16 md:px-8">
      <div className="mx-auto max-w-[1600px]">
        <SectionHeading
          eyebrow="Catalogue"
          title="Discover the full RaoJewellers collection"
          align="center"
          description="Browse by category, price, and availability. Every piece carries its own identity, stock state, and QR traceability."
        />

        <div className="mt-10 space-y-8">
          <FilterSidebar
            filters={filters}
            onChange={updateFilter}
            onReset={() => setFilters(initialFilters)}
          />

          <div>
            <div className="mb-5 flex flex-col gap-3 rounded-[28px] border border-[#ead6c7] bg-white/80 px-5 py-4 text-sm text-[#6f564a] md:flex-row md:items-center md:justify-between">
              <p>
                Showing <span className="font-semibold text-[#4b281b]">{products.length}</span> products from a collection of{" "}
                <span className="font-semibold text-[#8f4b34]">{meta.total}</span>
              </p>
              <p className="text-xs uppercase tracking-[0.24em] text-[#9d8578]">
                Page {meta.page} of {meta.totalPages}
              </p>
            </div>

            {loading ? (
              <div className="luxury-panel rounded-[28px] p-10 text-center text-[#7b685c]">
                Loading catalogue...
              </div>
            ) : products.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} compact />
                ))}
              </div>
            ) : (
              <div className="luxury-panel rounded-[28px] p-10 text-center text-[#7b685c]">
                No products match your filters yet.
              </div>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                disabled={meta.page <= 1}
                onClick={() => updateFilter("page", meta.page - 1)}
                className="rounded-full border border-[#d7baa5] px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#7f3f2c] disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={meta.page >= meta.totalPages}
                onClick={() => updateFilter("page", meta.page + 1)}
                className="rounded-full bg-[#8f4b34] px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CataloguePage;
