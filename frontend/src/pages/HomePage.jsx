import { ArrowRight, CheckCircle2, Shield, Sparkles, Truck } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/catalogue/ProductCard.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import api from "../lib/api.js";
import { jewelleryTypes } from "../utils/constants.js";

const featurePoints = [
  {
    icon: Shield,
    title: "Certified craftsmanship",
    description: "Fine detailing, trusted sourcing, and transparent product identity.",
  },
  {
    icon: Sparkles,
    title: "Curated luxury catalogue",
    description: "Gold, diamond, bridal, and custom pieces presented with boutique polish.",
  },
  {
    icon: Truck,
    title: "Inventory-aware bookings",
    description: "Every piece is tracked across available, booked, sold, and delivered states.",
  },
];

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    api
      .get("/products", {
        params: { featured: true, limit: 4 },
      })
      .then((response) => setFeaturedProducts(response.data.data))
      .catch(() => setFeaturedProducts([]));
  }, []);

  return (
    <div className="section-shell">
      <section className="overflow-hidden px-5 py-16 md:px-8 md:py-20">
        <div className="mx-auto grid max-w-[1600px] items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.45em] text-[#a45a42]">Bright luxury storefront</p>
            <h1 className="page-title mt-5 max-w-4xl text-6xl font-semibold leading-none md:text-7xl">
              Discover jewellery by mood, occasion, and craftsmanship with a calmer, brighter shopping journey.
            </h1>
            <p className="page-copy mt-6 max-w-2xl text-base leading-8 md:text-lg">
              Inspired by premium Indian jewellery experiences, RaoJewellers now blends airy discovery,
              shared customer login, favourites, live bookings, and admin-side control in one workflow.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/catalogue"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#8f4b34] px-6 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-[#7a3f2d]"
              >
                Explore Catalogue
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-full border border-[#d6b8a1] px-6 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-[#7f3f2c] transition hover:bg-white"
              >
                Shared Login
              </Link>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:max-w-2xl">
              {[
                "Curated categories for rings, earrings, necklaces, bridal, and daily wear",
                "Customer favourites and booking history linked through a shared login",
                "Inventory-aware admin workflow for bookings, products, and analytics",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-[22px] border border-[#ead6c7] bg-white/70 px-4 py-4 text-sm text-[#6f564a]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="luxury-panel gold-border animate-float rounded-[36px] p-6">
              <img
                src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=80"
                alt="Luxury jewellery showcase"
                className="h-[520px] w-full rounded-[28px] object-cover"
              />
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[24px] border border-[#ead6c7] bg-white/85 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-[#a45a42]">Real-time</p>
                  <p className="mt-2 text-2xl font-semibold text-[#4b281b]">Stock & booking sync</p>
                </div>
                <div className="rounded-[24px] border border-[#ead6c7] bg-white/85 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-[#a45a42]">Built-in</p>
                  <p className="mt-2 text-2xl font-semibold text-[#4b281b]">QR identity for each piece</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto max-w-[1600px]">
          <SectionHeading
            eyebrow="Shop by Type"
            title="Jewellery categories tailored for how customers actually browse"
            align="center"
            description="More like a modern jewellery storefront: clear product families, occasion-led entry points, and quick jumps into the catalogue."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {jewelleryTypes.map((item) => (
              <Link
                key={item.label}
                to={`/catalogue?${item.category ? `category=${item.category}` : `search=${item.query}`}`}
                className="luxury-panel gold-border overflow-hidden rounded-[30px] transition hover:-translate-y-1"
              >
                <img src={item.image} alt={item.label} className="h-52 w-full object-cover" />
                <div className="p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-[#a45a42]">{item.label}</p>
                  <h3 className="mt-3 text-3xl font-semibold text-[#4b281b]">{item.label}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#775f51]">{item.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto max-w-[1600px]">
          <SectionHeading
            eyebrow="Why RaoJewellers"
            title="A storefront with boutique presence and back-office discipline"
            description="The customer experience feels premium, while the admin experience stays fast, measurable, and inventory-aware."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featurePoints.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="luxury-panel rounded-[28px] p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f4e2d3] text-[#9b593f]">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-5 text-3xl font-semibold text-[#4b281b]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#775f51]">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Featured Pieces"
              title="Hero products ready for your landing page"
              description="Curated selections can be promoted directly from the admin product form."
            />
            <Link
              to="/catalogue"
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-[#8f4b34]"
            >
              View full catalogue
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featuredProducts.length > 0 ? (
              featuredProducts.map((product) => <ProductCard key={product._id} product={product} />)
            ) : (
              <div className="luxury-panel col-span-full rounded-[28px] p-8 text-center text-[#7b685c]">
                Feature a few products from the admin dashboard and they will appear here.
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 md:px-8">
        <div className="mx-auto max-w-[1600px] rounded-[36px] border border-[#e6cfc0] bg-white/80 px-6 py-8">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              "Unique product IDs generated automatically",
              "Customer bookings tracked from enquiry to delivery",
              "Monthly and yearly revenue analytics for management",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 text-[#6f564a]">
                <CheckCircle2 size={20} className="text-[#a45a42]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
