import { PencilLine, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import ProductModal from "../components/admin/ProductModal.jsx";
import StatusPill from "../components/common/StatusPill.jsx";
import api from "../lib/api.js";
import { formatCurrency } from "../utils/formatters.js";

const AdminProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const loadProducts = () => {
    api
      .get("/products", {
        params: { limit: 48 },
      })
      .then((response) => setProducts(response.data.data));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSave = async (formData, productId) => {
    setBusy(true);
    setMessage("");

    try {
      if (productId) {
        await api.put(`/products/${productId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setMessage("Product updated successfully.");
      } else {
        await api.post("/products", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setMessage("Product created successfully.");
      }

      setOpen(false);
      setSelectedProduct(null);
      loadProducts();
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to save product right now.");
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (productId) => {
    const confirmed = window.confirm("Archive this product from the catalogue?");

    if (!confirmed) {
      return;
    }

    await api.delete(`/products/${productId}`);
    setMessage("Product archived successfully.");
    loadProducts();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.32em] text-[#a45a42]">Product management</p>
          <h1 className="mt-3 text-5xl font-semibold text-[#4b281b]">Catalogue control</h1>
        </div>

        <button
          type="button"
          onClick={() => {
            setSelectedProduct(null);
            setOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#8f4b34] px-5 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white"
        >
          <Plus size={18} />
          Add product
        </button>
      </div>

      {message ? (
        <div className="rounded-2xl border border-[#d7baa5] bg-[#fff4ea] px-4 py-3 text-sm text-[#8f4b34]">
          {message}
        </div>
      ) : null}

      <div className="luxury-panel overflow-hidden rounded-[32px]">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="data-table min-w-[980px]">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Inventory</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td>
                    <div className="flex items-center gap-4">
                      <img
                        src={
                          product.imageUrl ||
                          "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=400&q=80"
                        }
                        alt={product.name}
                        className="h-16 w-16 rounded-2xl object-cover"
                      />
                      <div>
                        <p className="text-xs uppercase tracking-[0.24em] text-[#a45a42]">{product.productId}</p>
                        <p className="mt-1 font-semibold text-[#4b281b]">{product.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="text-[#6f564a]">{product.category}</td>
                  <td className="text-[#4b281b]">{formatCurrency(product.price)}</td>
                  <td className="text-[#6f564a]">
                    Stock {product.stock} / Booked {product.bookedCount} / Sold {product.soldCount}
                  </td>
                  <td>
                    <StatusPill status={product.availabilityStatus} />
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedProduct(product);
                          setOpen(true);
                        }}
                        className="inline-flex items-center gap-2 rounded-full border border-[#ead6c7] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#6f564a]"
                      >
                        <PencilLine size={14} />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(product._id)}
                        className="inline-flex items-center gap-2 rounded-full border border-rose-300/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-rose-700"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ProductModal
        open={open}
        product={selectedProduct}
        busy={busy}
        onClose={() => {
          setOpen(false);
          setSelectedProduct(null);
        }}
        onSave={handleSave}
      />
    </div>
  );
};

export default AdminProductsPage;
