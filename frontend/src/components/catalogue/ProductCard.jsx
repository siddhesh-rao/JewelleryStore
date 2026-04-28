import { ArrowUpRight, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useCustomer } from "../../context/CustomerContext.jsx";
import StatusPill from "../common/StatusPill.jsx";
import { formatCurrency } from "../../utils/formatters.js";

const ProductCard = ({ product, compact = false }) => {
  const { isFavourite, toggleFavourite } = useCustomer();

  return (
    <article
      className={`group luxury-panel gold-border overflow-hidden ${
        compact ? "rounded-[22px]" : "rounded-[28px]"
      }`}
    >
    <div className="relative overflow-hidden">
      <img
        src={
          product.imageUrl ||
          "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=80"
        }
        alt={product.name}
        className={`w-full object-cover transition duration-700 group-hover:scale-105 ${
          compact ? "h-48" : "h-72"
        }`}
      />
      <div
        className={`absolute inset-x-0 top-0 flex items-center justify-between ${
          compact ? "p-3" : "p-5"
        }`}
      >
        <StatusPill status={product.availabilityStatus} />
        <div className="flex items-center gap-2">
          <span
            className={`rounded-full bg-white/85 uppercase tracking-[0.18em] text-[#6f4737] ${
              compact ? "px-2.5 py-1 text-[10px]" : "px-3 py-1 text-xs"
            }`}
          >
            {product.category}
          </span>
          <button
            type="button"
            onClick={() => toggleFavourite(product.productId)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#8f4b34] shadow-sm"
            aria-label={isFavourite(product.productId) ? "Remove favourite" : "Add favourite"}
          >
            <Heart
              size={16}
              className={isFavourite(product.productId) ? "fill-[#b65d46]" : ""}
            />
          </button>
        </div>
      </div>
    </div>

    <div className={compact ? "p-3.5" : "p-5"}>
      <p
        className={`uppercase tracking-[0.24em] text-[#a45a42] ${
          compact ? "text-[10px]" : "text-xs"
        }`}
      >
        {product.productId}
      </p>
      <div className={`flex items-start justify-between ${compact ? "mt-2 gap-2" : "mt-3 gap-4"}`}>
        <div>
          <h3 className={`font-semibold text-[#4b281b] ${compact ? "text-xl leading-tight" : "text-3xl"}`}>
            {product.name}
          </h3>
          <p
            className={`line-clamp-2 text-[#775f51] ${
              compact ? "mt-1.5 text-xs leading-5" : "mt-2 text-sm leading-7"
            }`}
          >
            {product.description}
          </p>
        </div>
        <ArrowUpRight
          className={`shrink-0 text-[#b15b42] transition group-hover:translate-x-1 group-hover:-translate-y-1 ${
            compact ? "mt-0.5 h-4 w-4" : "mt-1"
          }`}
        />
      </div>

      <div className={`flex items-center justify-between ${compact ? "mt-4 gap-2" : "mt-6"}`}>
        <p className={`font-semibold text-[#7f3f2c] ${compact ? "text-base" : "text-2xl"}`}>
          {formatCurrency(product.price)}
        </p>
        <Link
          to={`/products/${product.productId}`}
          className={`rounded-full border border-[#d8baa4] font-semibold uppercase text-[#7f3f2c] transition hover:bg-[#f5e1d5] ${
            compact
              ? "px-3 py-1.5 text-[10px] tracking-[0.16em]"
              : "px-4 py-2 text-sm tracking-[0.2em]"
          }`}
        >
          View Piece
        </Link>
      </div>
    </div>
    </article>
  );
};

export default ProductCard;
