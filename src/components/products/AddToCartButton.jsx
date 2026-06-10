"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { useCart } from "@/components/context/CartContext";

export default function AddToCartButton({ product }) {

  const { addToCart } = useCart();

  const [showPopup, setShowPopup] =
    useState(false);

  const handleAddToCart = () => {

    if (
      product.product_stock <= 0
    ) {
      return;
    }

    addToCart(product);

    // SHOW POPUP
    setShowPopup(true);

    // AUTO HIDE
    setTimeout(() => {
      setShowPopup(false);
    }, 2500);

  };

  return (

    <>
      {/* BUTTON */}
      <button
        onClick={handleAddToCart}
        disabled={
          product.product_stock <= 0
        }
        className={`px-10 py-5 uppercase tracking-[4px] text-[11px] transition-all duration-500 ${
          product.product_stock <= 0
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "bg-black text-white hover:bg-[#1a1a1a]"
        }`}
      >

        {product.product_stock <= 0
          ? "Out Of Stock"
          : "Add To Cart"}

      </button>

      {/* LUXURY POPUP */}
      {showPopup && (

        <div className="fixed top-8 right-8 z-[9999] bg-white border border-black/10 shadow-[0_10px_40px_rgba(0,0,0,0.08)] px-6 py-5 min-w-[320px] animate-[slideIn_.4s_ease]">

          <div className="flex items-start gap-4">

            <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center">

              <Check size={16} />

            </div>

            <div>

              <p className="uppercase tracking-[3px] text-[10px] text-gray-400 mb-2">
                Maison Velour
              </p>

              <h3 className="text-[13px] tracking-[1px] uppercase text-black">
                Added To Cart
              </h3>

              <p className="text-[12px] text-gray-500 mt-1">
                {product.product_name}
              </p>

            </div>

          </div>

        </div>

      )}
    </>

  );
}