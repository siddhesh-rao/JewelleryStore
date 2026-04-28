import { Link } from "react-router-dom";

const NotFoundPage = () => (
  <div className="flex min-h-screen items-center justify-center px-5 py-10">
    <div className="luxury-panel gold-border max-w-xl rounded-[36px] p-10 text-center">
      <p className="text-xs uppercase tracking-[0.32em] text-[#a45a42]">404</p>
      <h1 className="mt-4 text-6xl font-semibold text-[#4b281b]">Page not found</h1>
      <p className="mt-4 text-sm leading-7 text-[#6f564a]">
        The jewellery page you're looking for does not exist or may have moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex rounded-full bg-[#8f4b34] px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white"
      >
        Back to home
      </Link>
    </div>
  </div>
);

export default NotFoundPage;
