"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Link from "next/link";
import { Search, ShoppingBag, User, Menu } from "lucide-react";

export default function Navbar() {
  const navRef = useRef();
  const [showSearch, setShowSearch] = useState(false);

  const [query, setQuery] = useState("");

  const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");

        const data = await res.json();

        setProducts(data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchProducts();
  }, []);
const filteredProducts = products.filter((product) => {

  const search = query.toLowerCase();

  return (
    product.product_name
      ?.toLowerCase()
      .includes(search) ||

    product.product_color
      ?.toLowerCase()
      .includes(search) ||

    product.category
      ?.toLowerCase()
      .includes(search)
  );
});

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        {
          y: -80,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          clearProps: "all",
        },
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 w-full z-[999] text-black px-6 md:px-10 py-6 bg-[#f7f5f2]/80 backdrop-blur-md"
    >
      <div className="flex items-center justify-between relative">
        {/* SEARCH DROPDOWN */}

        {showSearch && (
          <div className="absolute top-16 right-0 w-[350px] bg-white border border-black/5 shadow-[0_10px_40px_rgba(0,0,0,0.08)] p-3 z-[100] rounded-sm">
            <input
              type="text"
              placeholder="Search MV Product"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full border-b border-black/10 pb-3 outline-none text-sm tracking-[3px] uppercase bg-transparent"
            />

            <div className="mt-6 max-h-[400px] overflow-y-auto">
              {query &&
                filteredProducts.map((product) => (
                  <Link
                    key={product._id}
                    href={`/products/${product._id}`}
                    onClick={() => {
                      setShowSearch(false);
                      setQuery("");
                    }}
                    className="flex items-center gap-4 py-3 border-b border-black/5 hover:bg-[#fafafa] transition"
                  >
                    <img
                      src={product.product_image}
                      alt={product.product_name}
                      className="w-16 h-20 object-contain bg-[#fafafa]"
                    />

                    <div>
                      <h3 className="uppercase tracking-[3px] text-[11px]">
                        {product.product_name}
                      </h3>

                      <p className="text-gray-400 mt-1 text-xs tracking-[2px]">
                        ₹ {product.product_price}
                      </p>
                    </div>
                  </Link>
                ))}

              {query && filteredProducts.length === 0 && (
                <p className="text-gray-400 uppercase tracking-[2px] text-sm py-6">
                  No Products Found
                </p>
              )}
            </div>
          </div>
        )}
        {/* LEFT */}
        <div className="hidden md:flex items-center gap-8 uppercase text-[11px] tracking-[3px]">
          <button className="hover:text-gray-500 transition cursor-pointer">
            About
          </button>

          <button className="hover:text-gray-500 transition cursor-pointer">
            Contact
          </button>
        </div>

        {/* CENTER */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <h1
            className="text-[15px] md:text-lg tracking-[8px] font-light cursor-pointer"
            style={{
              fontFamily: "Bodoni Moda, Cormorant Garamond, serif",
            }}
          >
            MAISON VELOUR
          </h1>
        </div>

        {/* RIGHT */}
        <div className="ml-auto flex items-center gap-5">
          <Search
            size={15}
            onClick={() => setShowSearch(!showSearch)}
            className="cursor-pointer hover:text-gray-500 transition"
          />

          <User
            size={15}
            className="cursor-pointer hover:text-gray-500 transition"
          />

          <Link href="/cart">
            <ShoppingBag
              size={15}
              className="cursor-pointer hover:text-gray-500 transition"
            />
          </Link>

          <Menu
            size={17}
            className="cursor-pointer hover:text-gray-500 transition"
          />
        </div>
      </div>
    </nav>
  );
}
