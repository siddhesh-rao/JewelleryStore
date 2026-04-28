const SectionHeading = ({ eyebrow, title, description, align = "left" }) => (
  <div className={align === "center" ? "text-center" : ""}>
    {eyebrow ? (
      <p className="mb-3 text-xs uppercase tracking-[0.4em] text-[#a45a42]">
        {eyebrow}
      </p>
    ) : null}
    <h2 className="page-title text-4xl font-semibold md:text-5xl">{title}</h2>
    {description ? (
      <p className="page-copy mt-4 max-w-2xl text-sm leading-7 md:text-base">
        {description}
      </p>
    ) : null}
  </div>
);

export default SectionHeading;
