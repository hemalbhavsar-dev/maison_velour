"use client";

import { useCart } from "@/components/context/CartContext";
import Navbar from "@/components/navbar/Navbar";
import Link from "next/link";

export default function CartPage() {
  const { cartItems, removeFromCart, increaseQty, decreaseQty } = useCart();

  const total = cartItems.reduce(
    (acc, item) => acc + item.product_price * item.quantity,
    0,
  );

  return (
    <div className="min-h-screen bg-[#fafafa] px-6 md:px-20 py-32 text-black">
      <Navbar />

      {/* HEADING */}
      <div className="mb-16">
        <h1 className="text-3xl md:text-3xl font-light tracking-[6px]">
          Shopping Cart
        </h1>
      </div>

      {/* EMPTY CART */}
      {cartItems.length === 0 ? (
        <div className="space-y-8">
          <p className="uppercase tracking-[3px] text-gray-500">
            Your cart is empty
          </p>

          <Link
            href="/"
            className="inline-block border border-black px-8 py-4 uppercase tracking-[3px] text-sm hover:bg-black hover:text-white transition"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-[1fr_380px] gap-20">
          {/* LEFT SIDE */}
          <div className="space-y-10">
            {cartItems.map((item, i) => (
              <div
                key={i}
                className="flex flex-col md:flex-row gap-8 border-b border-black/10 pb-10"
              >
                {/* IMAGE */}
                <div className="w-full md:w-[220px] h-[260px] bg-white p-4 flex items-center justify-center">
                  <img
                    src={item.product_image}
                    alt={item.product_name}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* INFO */}
                <div className="flex flex-col justify-center flex-1">
                  <h2 className="text-xl uppercase font-light tracking-[2px]">
                    {item.product_name}
                  </h2>

                  <p className="mt-4 text-gray-500 uppercase tracking-[2px] text-sm">
                    {item.product_color}
                  </p>

                  <p className="text-gray-500 uppercase tracking-[2px] text-sm">
                    Size:{" "}
                    {Array.isArray(item.product_size)
                      ? item.product_size.join(", ")
                      : item.product_size}
                  </p>

                  {/* QUANTITY */}
                  <div className="flex items-center gap-4 mt-8">
                    <button
                      onClick={() => decreaseQty(item._id)}
                      disabled={item.quantity <= 1}
                      className="w-10 h-10 border border-black disabled:opacity-30"
                    >
                      -
                    </button>

                    <span className="text-lg min-w-[20px] text-center">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increaseQty(item._id)}
                      disabled={item.quantity >= item.product_stock}
                      className="w-10 h-10 border border-black disabled:opacity-30"
                    >
                      +
                    </button>
                  </div>

                  {/* REMOVE */}
                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="mt-6 text-red-500 uppercase tracking-[2px] text-xs text-left"
                  >
                    Remove
                  </button>
                </div>

                {/* PRICE */}
                <div className="flex items-center">
                  <p
                    className="text-2xl font-extralight tracking-[2px]"
                    style={{
                      fontFamily: "Cormorant Garamond, serif",
                    }}
                  >
                    ₹ {item.product_price * item.quantity}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* SUMMARY */}
          <div className="h-fit sticky top-32">

  <div className="bg-white border border-black/10 p-10 shadow-[0_10px_40px_rgba(0,0,0,0.04)]">

    {/* TITLE */}
    <h2 className="text-[15px] uppercase tracking-[5px] font-extralight mb-10">

      Summary

    </h2>

    {/* DETAILS */}
    <div className="space-y-6 text-[13px] uppercase tracking-[3px] text-gray-500">

      <div className="flex justify-between items-center">

        <span>
          Subtotal
        </span>

        <span className="text-black tracking-[1px]">

          ₹ {total}

        </span>

      </div>

      <div className="flex justify-between items-center">

        <span>
          Shipping
        </span>

        <span className="text-black tracking-[1px]">

          Free

        </span>

      </div>

    </div>

    {/* TOTAL */}
    <div className="flex justify-between items-center border-t border-black/10 pt-8 mt-10">

      <span className="uppercase tracking-[3px] text-[13px] text-gray-500">

        Total

      </span>

      <span className="text-2xl font-extralight tracking-[1px]">

        ₹ {total}

      </span>

    </div>

    {/* BUTTON */}
    <button className="w-full mt-12 bg-black text-white py-5 uppercase tracking-[4px] text-[11px] hover:opacity-90 transition-all duration-500">

      Checkout

    </button>

  </div>

</div>
        </div>
      )}
    </div>
  );
}
