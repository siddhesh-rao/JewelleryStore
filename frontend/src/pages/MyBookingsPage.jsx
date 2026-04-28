import { CalendarHeart } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import StatusPill from "../components/common/StatusPill.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import { useCustomer } from "../context/CustomerContext.jsx";
import api from "../lib/api.js";
import { formatCurrency, formatDate } from "../utils/formatters.js";

const MyBookingsPage = () => {
  const { customer, isCustomerLoggedIn } = useCustomer();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isCustomerLoggedIn) {
      setBookings([]);
      return;
    }

    setLoading(true);
    api
      .get("/bookings/lookup", {
        params: { contact: customer.contact },
      })
      .then((response) => setBookings(response.data.data))
      .finally(() => setLoading(false));
  }, [customer, isCustomerLoggedIn]);

  return (
    <div className="px-5 py-16 md:px-8">
      <div className="mx-auto max-w-[1600px]">
        <SectionHeading
          eyebrow="My Bookings"
          title="Track your jewellery reservations"
          description="A customer-friendly view of reserved, sold, delivered, or cancelled bookings linked to your shared login contact."
        />

        {!isCustomerLoggedIn ? (
          <div className="luxury-panel mt-10 rounded-[30px] p-10 text-center">
            <h3 className="text-3xl font-semibold text-[#4b281b]">Sign in to view your bookings</h3>
            <p className="mt-4 text-sm text-[#7b685c]">
              Use the shared customer login so we can connect your saved pieces and bookings.
            </p>
            <Link
              to="/login"
              className="mt-6 inline-flex rounded-full bg-[#8f4b34] px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white"
            >
              Go to login
            </Link>
          </div>
        ) : loading ? (
          <div className="luxury-panel mt-10 rounded-[30px] p-10 text-center text-[#7b685c]">
            Loading your bookings...
          </div>
        ) : bookings.length > 0 ? (
          <div className="mt-10 grid gap-5 xl:grid-cols-2">
            {bookings.map((booking) => (
              <article key={booking._id} className="luxury-panel rounded-[30px] p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-[#a45a42]">
                      {booking.productId}
                    </p>
                    <h3 className="mt-2 text-3xl font-semibold text-[#4b281b]">
                      {booking.product?.name || "Reserved piece"}
                    </h3>
                  </div>
                  <StatusPill status={booking.status} />
                </div>
                <div className="mt-5 grid gap-4 md:grid-cols-[130px_1fr]">
                  <img
                    src={
                      booking.product?.imageUrl ||
                      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=600&q=80"
                    }
                    alt={booking.product?.name || booking.productId}
                    className="h-32 w-full rounded-[22px] object-cover"
                  />
                  <div className="space-y-2 text-sm text-[#6f564a]">
                    <p>
                      <span className="font-semibold text-[#4b281b]">Category:</span>{" "}
                      {booking.product?.category}
                    </p>
                    <p>
                      <span className="font-semibold text-[#4b281b]">Booked On:</span>{" "}
                      {formatDate(booking.createdAt)}
                    </p>
                    <p>
                      <span className="font-semibold text-[#4b281b]">Amount:</span>{" "}
                      {formatCurrency(booking.unitPrice)}
                    </p>
                    <p>
                      <span className="font-semibold text-[#4b281b]">Contact:</span> {booking.contact}
                    </p>
                    <p>
                      <span className="font-semibold text-[#4b281b]">Notes:</span>{" "}
                      {booking.notes || "No notes shared"}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="luxury-panel mt-10 rounded-[30px] p-10 text-center">
            <CalendarHeart size={24} className="mx-auto text-[#a45a42]" />
            <h3 className="mt-4 text-3xl font-semibold text-[#4b281b]">No bookings found yet</h3>
            <p className="mt-4 text-sm text-[#7b685c]">
              Start from the catalogue, reserve a product, and it will appear here automatically.
            </p>
            <Link
              to="/catalogue"
              className="mt-6 inline-flex rounded-full bg-[#8f4b34] px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white"
            >
              Explore catalogue
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookingsPage;
