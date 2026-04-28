import { useEffect, useState } from "react";
import StatusPill from "../components/common/StatusPill.jsx";
import api from "../lib/api.js";
import { bookingStatuses } from "../utils/constants.js";
import { formatCurrency, formatDate } from "../utils/formatters.js";

const AdminBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");

  const loadBookings = () => {
    api.get("/bookings").then((response) => setBookings(response.data.data));
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const updateStatus = async (bookingId, status) => {
    await api.put(`/bookings/${bookingId}`, { status });
    setMessage("Booking status updated.");
    loadBookings();
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.32em] text-[#a45a42]">Booking operations</p>
        <h1 className="mt-3 text-5xl font-semibold text-[#4b281b]">Reservation pipeline</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-[#6f564a]">
          Move bookings through booked, sold, delivered, or cancelled states while inventory updates automatically.
        </p>
      </div>

      {message ? (
        <div className="rounded-2xl border border-[#d7baa5] bg-[#fff4ea] px-4 py-3 text-sm text-[#8f4b34]">
          {message}
        </div>
      ) : null}

      <div className="luxury-panel overflow-hidden rounded-[32px]">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="data-table min-w-[1100px]">
            <thead>
              <tr>
                <th>Booking</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
                <th>Update</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id}>
                  <td>
                    <p className="text-sm font-semibold text-[#4b281b]">{booking.productId}</p>
                    <p className="mt-1 text-sm text-[#8b766b]">{booking.notes || "No note added"}</p>
                  </td>
                  <td>
                    <p className="font-semibold text-[#4b281b]">{booking.customerName}</p>
                    <p className="mt-1 text-sm text-[#8b766b]">{booking.contact}</p>
                  </td>
                  <td>
                    <p className="font-semibold text-[#4b281b]">{booking.product?.name || "Product unavailable"}</p>
                    <p className="mt-1 text-sm text-[#8b766b]">{booking.product?.category}</p>
                  </td>
                  <td className="text-[#4b281b]">{formatCurrency(booking.unitPrice)}</td>
                  <td className="text-[#6f564a]">{formatDate(booking.createdAt)}</td>
                  <td>
                    <StatusPill status={booking.status} />
                  </td>
                  <td>
                    <select
                      value={booking.status}
                      onChange={(event) => updateStatus(booking._id, event.target.value)}
                      className="rounded-full border border-[#ead6c7] bg-white px-4 py-2 text-sm text-[#5f4b3f] outline-none"
                    >
                      {bookingStatuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminBookingsPage;
