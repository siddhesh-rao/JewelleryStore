import { Heart, QrCode, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import StatusPill from "../components/common/StatusPill.jsx";
import { useCustomer } from "../context/CustomerContext.jsx";
import api from "../lib/api.js";
import { formatCurrency } from "../utils/formatters.js";

const ProductDetailsPage = () => {
  const { productId } = useParams();
  const { customer, rememberCustomer, isFavourite, toggleFavourite } = useCustomer();
  const [product, setProduct] = useState(null);
  const [form, setForm] = useState({
    customerName: customer?.name || "",
    contact: customer?.contact || "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const loadProduct = () => {
    api.get(`/products/${productId}`).then((response) => setProduct(response.data.data));
  };

  useEffect(() => {
    loadProduct();
  }, [productId]);

  useEffect(() => {
    setForm((current) => ({
      ...current,
      customerName: customer?.name || current.customerName,
      contact: customer?.contact || current.contact,
    }));
  }, [customer]);

  const handleBooking = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      await api.post("/book", {
        ...form,
        productId,
      });

      rememberCustomer({
        name: form.customerName,
        contact: form.contact,
        email: customer?.email || "",
      });
      setForm({
        customerName: form.customerName,
        contact: form.contact,
        notes: "",
      });
      setMessage("Booking placed successfully. The admin dashboard now reflects the reservation.");
      loadProduct();
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to complete booking right now.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!product) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-5 py-16 text-[#6f564a]">
        Loading product details...
      </div>
    );
  }

  return (
    <div className="px-5 py-16 md:px-8">
      <div className="mx-auto grid max-w-[1600px] gap-10 xl:grid-cols-[1fr_420px]">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr]">
          <div className="luxury-panel gold-border overflow-hidden rounded-[36px] p-5">
            <img
              src={
                product.imageUrl ||
                "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=80"
              }
              alt={product.name}
              className="h-full min-h-[520px] w-full rounded-[28px] object-cover"
            />
          </div>

          <div className="luxury-panel rounded-[36px] p-6">
            <div className="flex flex-wrap items-center gap-3">
              <StatusPill status={product.availabilityStatus} />
              <span className="rounded-full border border-[#dcbca7] bg-[#f8eee5] px-4 py-2 text-xs uppercase tracking-[0.24em] text-[#8f4b34]">
                {product.category}
              </span>
              <button
                type="button"
                onClick={() => toggleFavourite(product.productId)}
                className="inline-flex items-center gap-2 rounded-full border border-[#dcbca7] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8f4b34]"
              >
                <Heart size={14} className={isFavourite(product.productId) ? "fill-[#b65d46]" : ""} />
                {isFavourite(product.productId) ? "Saved" : "Save"}
              </button>
            </div>

            <p className="mt-6 text-xs uppercase tracking-[0.32em] text-[#a45a42]">{product.productId}</p>
            <h1 className="mt-3 text-5xl font-semibold text-[#4b281b]">{product.name}</h1>
            <p className="mt-5 text-3xl font-semibold text-[#8f4b34]">{formatCurrency(product.price)}</p>

            <p className="mt-6 text-sm leading-8 text-[#6f564a]">{product.description}</p>

            <div className="mt-8 grid gap-4 rounded-[28px] border border-[#ead6c7] bg-white/80 p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-1 text-[#a45a42]" size={18} />
                <div>
                  <p className="text-sm font-semibold text-[#4b281b]">Inventory state</p>
                  <p className="mt-2 text-sm text-[#6f564a]">
                    Available: {product.inventorySummary?.availableUnits ?? product.stock} | Booked:{" "}
                    {product.inventorySummary?.bookedUnits ?? product.bookedCount} | Sold:{" "}
                    {product.inventorySummary?.soldUnits ?? product.soldCount}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <QrCode className="mt-1 text-[#a45a42]" size={18} />
                <div>
                  <p className="text-sm font-semibold text-[#4b281b]">Product QR identity</p>
                  <p className="mt-2 text-sm text-[#6f564a]">
                    This QR code opens this exact product page for showroom lookup or sales floor verification.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-[28px] border border-[#ead6c7] bg-[#fff9f4] p-5">
              <p className="text-xs uppercase tracking-[0.28em] text-[#a45a42]">Product QR</p>
              <img
                src={product.qrCodeUrl}
                alt={`QR code for ${product.name}`}
                className="mt-4 h-44 w-44 rounded-2xl bg-white p-3"
              />
            </div>
          </div>
        </div>

        <aside className="luxury-panel rounded-[36px] p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-[#a45a42]">
            {product.stock > 0 ? "Book this piece" : "Enquiry status"}
          </p>
          <h2 className="mt-3 text-4xl font-semibold text-[#4b281b]">
            {product.stock > 0 ? "Reserve this jewellery item" : "Currently unavailable"}
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#6f564a]">
            {product.stock > 0
              ? "Capture customer intent instantly. Each booking updates inventory and becomes visible in the admin panel."
              : "This design is presently unavailable for booking. You can still keep the product visible for showcase and future restocking."}
          </p>

          <form className="mt-8 space-y-4" onSubmit={handleBooking}>
            <input
              required
              disabled={product.stock <= 0}
              value={form.customerName}
              onChange={(event) => setForm((current) => ({ ...current, customerName: event.target.value }))}
              className="w-full rounded-2xl border border-[#ead6c7] bg-white px-4 py-3 text-sm text-[#5f4b3f] outline-none disabled:opacity-50"
              placeholder="Customer name"
            />
            <input
              required
              disabled={product.stock <= 0}
              value={form.contact}
              onChange={(event) => setForm((current) => ({ ...current, contact: event.target.value }))}
              className="w-full rounded-2xl border border-[#ead6c7] bg-white px-4 py-3 text-sm text-[#5f4b3f] outline-none disabled:opacity-50"
              placeholder="Phone or email"
            />
            <textarea
              rows={4}
              disabled={product.stock <= 0}
              value={form.notes}
              onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))}
              className="w-full rounded-2xl border border-[#ead6c7] bg-white px-4 py-3 text-sm text-[#5f4b3f] outline-none disabled:opacity-50"
              placeholder="Optional notes"
            />

            <button
              type="submit"
              disabled={submitting || product.stock <= 0}
              className="w-full rounded-full bg-[#8f4b34] px-5 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? "Submitting..." : product.stock > 0 ? "Book Product" : "Booking Unavailable"}
            </button>
          </form>

          {message ? <p className="mt-4 text-sm text-[#8f4b34]">{message}</p> : null}
        </aside>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
