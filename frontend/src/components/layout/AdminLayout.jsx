import { LogOut, ShieldCheck } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { adminNavItems } from "../../utils/constants.js";

const AdminLayout = () => {
  const { logout, user } = useAuth();

  return (
    <div className="admin-shell min-h-screen">
      <div className="mx-auto grid min-h-screen max-w-[1600px] lg:grid-cols-[280px_1fr]">
        <aside className="border-b border-[#ead6c7] px-5 py-6 lg:border-b-0 lg:border-r lg:px-6">
          <div className="rounded-3xl border border-[#e4ccb9] bg-white/70 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f4e2d3] text-[#9b593f]">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-[#9d8578]">
                  Admin Suite
                </p>
                <h1 className="text-3xl font-semibold text-[#4b281b]">RaoJewellers</h1>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-[#ead6c7] bg-[#fff9f4] p-4 text-sm text-[#6f564a]">
              <p className="text-xs uppercase tracking-[0.28em] text-[#a45a42]">
                Signed in as
              </p>
              <p className="mt-2 font-medium text-[#4b281b]">{user?.email}</p>
              <p className="mt-1 capitalize text-[#8b766b]">{user?.role}</p>
            </div>
          </div>

          <nav className="mt-8 flex flex-col gap-2">
            {adminNavItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-3 text-sm font-semibold uppercase tracking-[0.22em] transition ${
                    isActive
                      ? "bg-[#f4e2d3] text-[#7f3f2c]"
                      : "text-[#6f564a] hover:bg-white/70 hover:text-[#4b281b]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={logout}
            className="mt-10 inline-flex items-center gap-2 rounded-full border border-[#ead6c7] px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#6f564a] hover:border-[#d3b39b] hover:text-[#4b281b]"
          >
            <LogOut size={16} />
            Logout
          </button>
        </aside>

        <div className="px-5 py-6 lg:px-8 lg:py-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
