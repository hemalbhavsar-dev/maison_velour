"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProductsAdmin() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const res = await fetch("/api/products");
      const data = await res.json();

      setProducts(data);
    } catch (err) {
      console.log("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ DELETE FIXED
 const deleteProduct = async (id) => {
  try {
    console.log("Deleting ID:", id); // MUST show MongoDB id

    const confirmDelete = confirm("Delete this product?");
    if (!confirmDelete) return;

    const res = await fetch(`/api/products/${id}`, {
      method: "DELETE",
    });

    const data = await res.json();

    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } else {
      alert(data.message || "Delete failed");
      console.log(data); // IMPORTANT
    }
  } catch (err) {
    console.log("Delete error:", err);
  }
};

  return (
    <div className="min-h-screen bg-[#f8f8f8] text-black px-10 py-16">

      {/* HEADER */}
      <div className="mb-12">
        <p className="uppercase tracking-[6px] text-xs text-gray-400">
          Maison Velour
        </p>

        <h1 className="text-4xl font-light mt-3">
          Product Archive
        </h1>

        <div className="w-24 h-[1px] bg-black/20 mt-6"></div>
      </div>

      {/* LOADING */}
      {loading && (
        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-[380px] bg-white animate-pulse border border-black/5"
            />
          ))}
        </div>
      )}

      {/* PRODUCTS */}
      {!loading && (
        <div className="grid md:grid-cols-3 gap-6">

          {products.map((product) => (
            <div
              key={product._id}
              className="group bg-white border border-black/5 hover:shadow-xl transition-all duration-500"
            >

              {/* IMAGE */}
              <div className="overflow-hidden bg-[#fafafa]">
                <img
                  src={product.product_image}
                  alt={product.product_name}
                  className="h-[260px] w-full object-contain group-hover:scale-[1.03] transition-transform duration-700"
                />
              </div>

              {/* CONTENT */}
              <div className="p-4 space-y-2">

                <h2 className="text-sm tracking-[2px] uppercase font-light">
                  {product.product_name}
                </h2>

                <p className="text-gray-500 text-sm">
                  ₹ {product.product_price}
                </p>

                {/* ACTIONS */}
                <div className="flex justify-between items-center pt-3">

                  <button
                    onClick={() =>
                      router.push(
                        `/admin/products/edit/${product._id}`
                      )
                    }
                    className="text-xs tracking-[2px] uppercase border-b border-black/30 hover:border-black transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteProduct(product._id)}
                    className="text-xs tracking-[2px] uppercase text-red-500 hover:text-red-700 transition"
                  >
                    Delete
                  </button>

                </div>

              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
}