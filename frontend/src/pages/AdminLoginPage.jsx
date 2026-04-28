import { LockKeyhole, ShieldCheck, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useCustomer } from "../context/CustomerContext.jsx";

const AdminLoginPage = () => {
  const { login } = useAuth();
  const { loginCustomer } = useCustomer();
  const navigate = useNavigate();
  const location = useLocation();
  const [mode, setMode] = useState("customer");
  const [adminForm, setAdminForm] = useState({
    email: "",
    password: "",
  });
  const [customerForm, setCustomerForm] = useState({
    name: "",
    contact: "",
    email: "",
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const from = location.state?.from?.pathname || "/admin/dashboard";

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const forcedMode = params.get("mode");
    setMode(forcedMode === "admin" || location.pathname.includes("/admin/") ? "admin" : "customer");
  }, [location.pathname, location.search]);

  const handleAdminSubmit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");

    try {
      await login(adminForm.email, adminForm.password);
      navigate(from, { replace: true });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to sign in with those credentials.");
    } finally {
      setBusy(false);
    }
  };

  const handleCustomerSubmit = (event) => {
    event.preventDefault();
    setError("");
    loginCustomer(customerForm);
    navigate("/my-bookings", { replace: true });
  };

  return (
    <div className="flex min-h-[calc(100vh-11rem)] items-center justify-center px-5 py-10 md:px-8">
      <div className="luxury-panel gold-border grid w-full max-w-[76rem] overflow-hidden rounded-[34px] lg:grid-cols-[0.92fr_1.08fr]">
        <div className="relative hidden min-h-full bg-[url('https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center lg:block">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-7">
            <p className="text-[11px] uppercase tracking-[0.32em] text-gold-200">Protected admin entry</p>
            <h1 className="mt-3 text-[3.35rem] font-semibold leading-[0.96] text-white">
              One shared entry for customer discovery and admin control.
            </h1>
          </div>
        </div>

        <div className="p-6 md:p-8 lg:p-9">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f4e2d3] text-[#9b593f]">
            <LockKeyhole size={20} />
          </div>

          <p className="mt-7 text-[11px] uppercase tracking-[0.32em] text-[#a45a42]">Shared access</p>
          <h2 className="mt-3 text-[4rem] font-semibold leading-[0.95] text-[#4b281b] md:text-[4.25rem]">
            Welcome in
          </h2>
          <p className="mt-4 max-w-xl text-[0.95rem] leading-7 text-[#6f564a]">
            Customers can save favourites and track bookings, while admins can jump into inventory,
            bookings, and analytics from the same login destination.
          </p>

          <div className="mt-7 inline-flex rounded-full border border-[#e2c9b8] bg-[#fbf2ea] p-1">
            <button
              type="button"
              onClick={() => setMode("customer")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] ${
                mode === "customer" ? "bg-white text-[#7f3f2c] shadow-sm" : "text-[#8f7365]"
              }`}
            >
              <UserRound size={14} />
              Customer
            </button>
            <button
              type="button"
              onClick={() => setMode("admin")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] ${
                mode === "admin" ? "bg-white text-[#7f3f2c] shadow-sm" : "text-[#8f7365]"
              }`}
            >
              <ShieldCheck size={14} />
              Admin
            </button>
          </div>

          {mode === "customer" ? (
            <form className="mt-7 space-y-[1.125rem]" onSubmit={handleCustomerSubmit}>
              <label className="block">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#987a6a]">Name</span>
                <input
                  required
                  value={customerForm.name}
                  onChange={(event) =>
                    setCustomerForm((current) => ({ ...current, name: event.target.value }))
                  }
                  className="mt-2 w-full rounded-[1.35rem] border border-[#ead2c3] bg-white px-4 py-3 text-[0.95rem] text-[#5f4b3f] outline-none"
                />
              </label>

              <label className="block">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#987a6a]">Phone or email</span>
                <input
                  required
                  value={customerForm.contact}
                  onChange={(event) =>
                    setCustomerForm((current) => ({ ...current, contact: event.target.value }))
                  }
                  className="mt-2 w-full rounded-[1.35rem] border border-[#ead2c3] bg-white px-4 py-3 text-[0.95rem] text-[#5f4b3f] outline-none"
                />
              </label>

              <label className="block">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#987a6a]">Email (optional)</span>
                <input
                  type="email"
                  value={customerForm.email}
                  onChange={(event) =>
                    setCustomerForm((current) => ({ ...current, email: event.target.value }))
                  }
                  className="mt-2 w-full rounded-[1.35rem] border border-[#ead2c3] bg-white px-4 py-3 text-[0.95rem] text-[#5f4b3f] outline-none"
                />
              </label>

              <button
                type="submit"
                className="w-full rounded-full bg-[#8f4b34] px-5 py-3.5 text-[0.95rem] font-semibold uppercase tracking-[0.2em] text-white"
              >
                Continue as customer
              </button>
            </form>
          ) : (
            <form className="mt-7 space-y-[1.125rem]" onSubmit={handleAdminSubmit}>
              <label className="block">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#987a6a]">Email</span>
                <input
                  required
                  type="email"
                  value={adminForm.email}
                  onChange={(event) =>
                    setAdminForm((current) => ({ ...current, email: event.target.value }))
                  }
                  className="mt-2 w-full rounded-[1.35rem] border border-[#ead2c3] bg-white px-4 py-3 text-[0.95rem] text-[#5f4b3f] outline-none"
                />
              </label>

              <label className="block">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#987a6a]">Password</span>
                <input
                  required
                  type="password"
                  value={adminForm.password}
                  onChange={(event) =>
                    setAdminForm((current) => ({ ...current, password: event.target.value }))
                  }
                  className="mt-2 w-full rounded-[1.35rem] border border-[#ead2c3] bg-white px-4 py-3 text-[0.95rem] text-[#5f4b3f] outline-none"
                />
              </label>

              {error ? (
                <div className="rounded-2xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-700">
                  {error}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-full bg-[#8f4b34] px-5 py-3.5 text-[0.95rem] font-semibold uppercase tracking-[0.2em] text-white disabled:opacity-60"
              >
                {busy ? "Signing in..." : "Enter Admin Panel"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;
