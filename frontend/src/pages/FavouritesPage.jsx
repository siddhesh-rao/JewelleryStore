import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/catalogue/ProductCard.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import { useCustomer } from "../context/CustomerContext.jsx";
import api from "../lib/api.js";

const FavouritesPage = () => {
  const { favourites, clearFavourites, customer } = useCustomer();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (!favourites.length) {
      setProducts([]);
      return;
    }

    api.get("/products", { params: { limit: 48 } }).then((response) => {
      const favouriteProducts = response.data.data.filter((product) =>
        favourites.includes(product.productId)
      );
      setProducts(favouriteProducts);
    });
  }, [favourites]);

  return (
    <div className="px-5 py-16 md:px-8">
      <div className="mx-auto max-w-[1600px]">
        <SectionHeading
          eyebrow="Saved Pieces"
          title="Your favourites shortlist"
          description={
            customer?.name
              ? `A quick personal collection for ${customer.name}, ready to revisit before booking.`
              : "Save products as you browse and keep a personal shortlist ready for later."
          }
        />

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <div className="rose-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em]">
            <Heart size={14} />
            {products.length} saved
          </div>
          {products.length > 0 ? (
            <button
              type="button"
              onClick={clearFavourites}
              className="rounded-full border border-[#d7baa5] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8f4b34]"
            >
              Clear all
            </button>
          ) : null}
        </div>

        <div className="mt-10">
          {products.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div className="luxury-panel rounded-[30px] p-10 text-center">
              <h3 className="text-3xl font-semibold text-[#4b281b]">No favourites saved yet</h3>
              <p className="mt-4 text-sm text-[#7b685c]">
                Tap the heart icon on any product card to keep a shortlist here.
              </p>
              <Link
                to="/catalogue"
                className="mt-6 inline-flex rounded-full bg-[#8f4b34] px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white"
              >
                Browse catalogue
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FavouritesPage;
