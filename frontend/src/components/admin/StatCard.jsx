const StatCard = ({ label, value, accent, helper }) => (
  <div className="luxury-panel rounded-[28px] p-5">
    <p className="text-xs uppercase tracking-[0.32em] text-[#987a6a]">{label}</p>
    <p className={`mt-4 text-4xl font-semibold ${accent}`}>{value}</p>
    {helper ? <p className="mt-3 text-sm text-[#7b685c]">{helper}</p> : null}
  </div>
);

export default StatCard;
