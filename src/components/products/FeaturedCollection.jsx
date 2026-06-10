"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function FeaturedCollection() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();

        // optional: only featured or latest 3
        setProducts(data);
      } catch (err) {
        console.log("Error fetching products", err);
      }

      setLoading(false);
    };

    fetchProducts();
  }, []);

  return (
    <section className="bg-[#ffffff] py-24 px-10 mb-[-100px]">
      {/* Heading */}
      <div className="mb-4" id="featured">
        <p className="uppercase tracking-[4px] text-[10px] mb-4 text-gray-500">
          Maison Velour
        </p>

        <h2 className="text-4xl font-light text-black">Featured Collection</h2>
      </div>

      <div className="bg-white rounded-sm p-6 mt-[-70px]">
        <div className="bg-white px-6 md:px-16 py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* LOADING STATE */}
            {loading &&
              [1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="animate-pulse bg-gray-100 h-[500px] rounded"
                />
              ))}

            {/* PRODUCTS */}
            {!loading &&
  products.map((product) => (
    <Link
      key={product._id}
      href={`/products/${product._id}`}
    >
      <div className="group cursor-pointer">
        <div className="overflow-hidden bg-white">
          <img
            src={product.product_image}
            alt={product.product_name}
            className="w-full h-[500px] object-contain transition-transform duration-700 group-hover:scale-[1.02]"
          />
        </div>

        <div className="text-black">
          <div className="items-center">
            <h3 className="text-[15px] tracking-[2px] uppercase mb-1">
              {product.product_name}
            </h3>

            <p className="text-[14px] text-gray-700">
              ₹{product.product_price}
            </p>
          </div>
        </div>
      </div>
    </Link>
  ))}
          </div>
        </div>
      </div>
    </section>
  );
}
