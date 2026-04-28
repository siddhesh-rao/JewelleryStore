import clsx from "clsx";

const styles = {
  Available: "bg-emerald-500/12 text-emerald-300 ring-emerald-400/30",
  Booked: "bg-amber-500/12 text-amber-200 ring-amber-300/30",
  "Sold Out": "bg-rose-500/12 text-rose-200 ring-rose-400/30",
  Sold: "bg-sky-500/12 text-sky-200 ring-sky-400/30",
  Delivered: "bg-violet-500/12 text-violet-200 ring-violet-400/30",
  Cancelled: "bg-stone-500/12 text-stone-300 ring-stone-300/20",
};

const StatusPill = ({ status }) => (
  <span
    className={clsx(
      "inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ring-1",
      styles[status] || "bg-white/5 text-stone-200 ring-white/10"
    )}
  >
    {status}
  </span>
);

export default StatusPill;

