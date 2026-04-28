import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { categories } from "../../utils/constants.js";

const emptyForm = {
  name: "",
  description: "",
  price: "",
  category: "Gold",
  stock: "",
  featured: false,
  imageUrl: "",
};

const ProductModal = ({ open, product, busy, onClose, onSave }) => {
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState(null);

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name || "",
        description: product.description || "",
        price: product.price || "",
        category: product.category || "Gold",
        stock: product.stock ?? "",
        featured: product.featured || false,
        imageUrl: product.imageUrl || "",
      });
      setFile(null);
      return;
    }

    setForm(emptyForm);
    setFile(null);
  }, [product, open]);

  if (!open) {
    return null;
  }

  const handleChange = (key, value) => {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      formData.append(key, value);
    });

    if (file) {
      formData.append("image", file);
    }

    onSave(formData, product?._id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
      <div className="luxury-panel max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[32px] p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#a45a42]">
              {product ? "Edit Product" : "Add Product"}
            </p>
            <h3 className="mt-2 text-4xl font-semibold text-[#4b281b]">
              {product ? product.name : "New Jewellery Piece"}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#ead6c7] p-2 text-[#7b685c]"
          >
            <X size={18} />
          </button>
        </div>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="text-xs uppercase tracking-[0.24em] text-[#987a6a]">Name</span>
              <input
                required
                value={form.name}
                onChange={(event) => handleChange("name", event.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#ead6c7] bg-white px-4 py-3 text-sm text-[#5f4b3f] outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs uppercase tracking-[0.24em] text-[#987a6a]">Category</span>
              <select
                value={form.category}
                onChange={(event) => handleChange("category", event.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#ead6c7] bg-white px-4 py-3 text-sm text-[#5f4b3f] outline-none"
              >
                {categories.filter((item) => item !== "All").map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="block">
            <span className="text-xs uppercase tracking-[0.24em] text-[#987a6a]">Description</span>
            <textarea
              required
              rows={5}
              value={form.description}
              onChange={(event) => handleChange("description", event.target.value)}
              className="mt-2 w-full rounded-2xl border border-[#ead6c7] bg-white px-4 py-3 text-sm text-[#5f4b3f] outline-none"
            />
          </label>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="text-xs uppercase tracking-[0.24em] text-[#987a6a]">Price</span>
              <input
                required
                type="number"
                min="0"
                value={form.price}
                onChange={(event) => handleChange("price", event.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#ead6c7] bg-white px-4 py-3 text-sm text-[#5f4b3f] outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs uppercase tracking-[0.24em] text-[#987a6a]">Stock</span>
              <input
                required
                type="number"
                min="0"
                value={form.stock}
                onChange={(event) => handleChange("stock", event.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#ead6c7] bg-white px-4 py-3 text-sm text-[#5f4b3f] outline-none"
              />
            </label>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="text-xs uppercase tracking-[0.24em] text-[#987a6a]">Image Upload</span>
              <input
                type="file"
                accept="image/*"
                onChange={(event) => setFile(event.target.files?.[0] || null)}
                className="mt-2 block w-full rounded-2xl border border-dashed border-[#ead6c7] bg-white px-4 py-3 text-sm text-[#7b685c] file:mr-4 file:rounded-full file:border-0 file:bg-[#f4e2d3] file:px-4 file:py-2 file:text-[#8f4b34]"
              />
            </label>

            <label className="block">
              <span className="text-xs uppercase tracking-[0.24em] text-[#987a6a]">Image URL (optional)</span>
              <input
                type="url"
                value={form.imageUrl}
                onChange={(event) => handleChange("imageUrl", event.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#ead6c7] bg-white px-4 py-3 text-sm text-[#5f4b3f] outline-none"
              />
            </label>
          </div>

          <label className="flex items-center gap-3 rounded-2xl border border-[#ead6c7] bg-[#fff9f4] px-4 py-3 text-sm text-[#6f564a]">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(event) => handleChange("featured", event.target.checked)}
              className="h-4 w-4 rounded border-[#d7baa5] bg-transparent"
            />
            Feature this product on the storefront
          </label>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#ead6c7] px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#6f564a]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={busy}
              className="rounded-full bg-[#8f4b34] px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy ? "Saving..." : "Save Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;
