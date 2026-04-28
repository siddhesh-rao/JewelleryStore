import { useEffect, useState } from "react";
import AnalyticsCharts from "../components/admin/AnalyticsCharts.jsx";
import StatCard from "../components/admin/StatCard.jsx";
import StatusPill from "../components/common/StatusPill.jsx";
import api from "../lib/api.js";
import { formatCurrency } from "../utils/formatters.js";

const AdminDashboardPage = () => {
  const [dashboard, setDashboard] = useState(null);
  const [monthly, setMonthly] = useState([]);
  const [yearly, setYearly] = useState([]);

  useEffect(() => {
    Promise.all([
      api.get("/analytics/dashboard"),
      api.get("/analytics/monthly"),
      api.get("/analytics/yearly"),
    ]).then(([dashboardResponse, monthlyResponse, yearlyResponse]) => {
      setDashboard(dashboardResponse.data.data);
      setMonthly(monthlyResponse.data.data);
      setYearly(yearlyResponse.data.data);
    });
  }, []);

  if (!dashboard) {
    return <div className="text-[#7b685c]">Loading dashboard...</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.32em] text-[#a45a42]">Dashboard overview</p>
        <h1 className="mt-3 text-5xl font-semibold text-[#4b281b]">Business pulse</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-[#6f564a]">
          Track inventory volume, bookings, revenue, and low-stock pressure from one admin overview.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total products"
          value={dashboard.totalProducts}
          accent="text-[#4b281b]"
          helper="Active catalogue items"
        />
        <StatCard
          label="Total bookings"
          value={dashboard.totalBookings}
          accent="text-[#8f4b34]"
          helper="Customer reservations and order states"
        />
        <StatCard
          label="Revenue"
          value={formatCurrency(dashboard.totalRevenue)}
          accent="text-emerald-700"
          helper={`${dashboard.totalUnitsSold} sold units tracked`}
        />
        <StatCard
          label="Low stock alerts"
          value={dashboard.lowStockProducts.length}
          accent="text-rose-700"
          helper="Products below the configured threshold"
        />
      </div>

      <AnalyticsCharts monthlyData={monthly} yearlyData={yearly} />

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="luxury-panel rounded-[30px] p-5">
          <div className="mb-5">
            <p className="text-xs uppercase tracking-[0.3em] text-[#a45a42]">Low stock</p>
            <h3 className="mt-2 text-3xl font-semibold text-[#4b281b]">Immediate attention items</h3>
          </div>
          <div className="space-y-4">
            {dashboard.lowStockProducts.length > 0 ? (
              dashboard.lowStockProducts.map((item) => (
                <div
                  key={item._id}
                  className="rounded-[24px] border border-[#ead6c7] bg-white/80 p-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.24em] text-[#a45a42]">{item.productId}</p>
                      <h4 className="mt-2 text-2xl font-semibold text-[#4b281b]">{item.name}</h4>
                    </div>
                    <StatusPill status={item.availabilityStatus} />
                  </div>
                  <p className="mt-3 text-sm text-[#6f564a]">
                    Stock: {item.stock} | Booked: {item.bookedCount} | Sold: {item.soldCount}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-sm text-[#6f564a]">No low-stock items right now.</p>
            )}
          </div>
        </div>

        <div className="luxury-panel rounded-[30px] p-5">
          <div className="mb-5">
            <p className="text-xs uppercase tracking-[0.3em] text-[#a45a42]">Top performers</p>
            <h3 className="mt-2 text-3xl font-semibold text-[#4b281b]">Best-selling jewellery</h3>
          </div>
          <div className="space-y-4">
            {dashboard.topProducts.length > 0 ? (
              dashboard.topProducts.map((item) => (
                <div
                  key={item.productId}
                  className="rounded-[24px] border border-[#ead6c7] bg-white/80 p-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.24em] text-[#a45a42]">{item.productId}</p>
                      <h4 className="mt-2 text-2xl font-semibold text-[#4b281b]">{item.name}</h4>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-emerald-700">
                        {formatCurrency(item.revenue)}
                      </p>
                      <p className="text-xs uppercase tracking-[0.2em] text-[#8b766b]">
                        {item.unitsSold} units
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-[#6f564a]">Sales analytics will appear here once orders move to sold or delivered.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
