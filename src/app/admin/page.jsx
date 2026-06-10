"use client";

import { useRouter } from "next/navigation";

export default function AdminPage() {
  const router = useRouter();

  return (
    <section className="min-h-screen bg-white text-black p-10">
      <div className="mb-16">
        <p className="uppercase tracking-[4px] text-sm text-gray-400 mb-4">
          Maison Velour
        </p>

        <h1 className="text-5xl font-light">Admin Dashboard</h1>
      </div>

      <div className="grid md:grid-cols-3 gap-8">

        {/* ADD PRODUCT */}
        <div className="border border-black/10 p-10">
          <h2 className="text-2xl mb-4">Add Product</h2>
          <p className="text-gray-500 mb-8">Upload new luxury products.</p>

          <button
            onClick={() => router.push("/admin/add-product")}
            className="border border-black px-6 py-3 hover:bg-black hover:text-white transition"
          >
            Open
          </button>
        </div>

        {/* ORDERS */}
        <div className="border border-black/10 p-10">
          <h2 className="text-2xl mb-4">Orders</h2>
          <p className="text-gray-500 mb-8">Manage customer orders.</p>

          <button className="border border-black px-6 py-3">
            Open
          </button>
        </div>

        {/* PRODUCTS (EDIT / DELETE) */}
        <div className="border border-black/10 p-10">
          <h2 className="text-2xl mb-4">Products</h2>

          <p className="text-gray-500 mb-8">
            Edit or remove products.
          </p>

          <button
            onClick={() => router.push("/admin/products")}
            className="border border-black px-6 py-3 hover:bg-black hover:text-white transition"
          >
            Open
          </button>
        </div>

      </div>
    </section>
  );
}
