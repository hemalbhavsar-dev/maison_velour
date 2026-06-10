
import AddToCartButton from "@/components/products/AddToCartButton";
import { useCart } from "@/components/context/CartContext";
import Navbar from "@/components/navbar/Navbar";
import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";
import mongoose from "mongoose";

export default async function ProductPage({ params }) {
  await connectDB();

  const { id } = await params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return (
      <div className="min-h-screen bg-[#f7f5f2] text-black flex items-center justify-center">
        Invalid Product ID
      </div>
    );
  }

  const product = await Product.findById(id).lean();

  if (!product) {
    return (
      <div className="min-h-screen bg-[#f7f5f2] text-black flex items-center justify-center">
        Product Not Found
      </div>
    );
  }

  return (
    <>
      {/* NAVBAR */}
      <Navbar />

      <div className="min-h-screen bg-[#f7f5f2] text-black px-6 md:px-20 py-14">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 mt-5 items-start ">
          {/* IMAGE */}
          <div className="bg-blend-color flex items-center justify-center h-[520px] ">
            <img
              src={product.product_image}
              alt={product.product_name}
              className="w-full max-w-[360px] h-[420px] object-contain hover:scale-[1.02] transition duration-700 "
            />
          </div>

          {/* CONTENT */}
          <div className="pt-4 mt-6">
            {/* TITLE */}
            <h1
              className="text-[38px] md:text-[52px] leading-[1.05] font-extralight"
              style={{
                fontFamily: "Bodoni Moda, Cormorant Garamond, serif",
              }}
            >
              {product.product_name}
            </h1>

            {/* PRICE */}
            <p
              className="text-[23px] mt-8 font-extralight tracking-wide"
              style={{
                fontFamily: "Cormorant Garamond, Bodoni Moda, serif",
              }}
            >
              ₹ {product.product_price}
            </p>

            {/* DIVIDER */}
            <div className="w-20 h-[1px] bg-gray-600 mt-6 mb-6" />

            {/* DESCRIPTION */}
            <p className="text-[12px] leading-6 text-gray-700 max-w-xl font-light whitespace-pre-line">
              {product.product_description}
            </p>

            {/* SIZE */}
            <div className="mt-14">
              <p className="uppercase tracking-[4px] text-[11px] mb-5 text-gray-500">
                Select Size
              </p>

              <div className="flex gap-3 flex-wrap">
                {Array.isArray(product.product_size) ? (
                  product.product_size.map((size, i) => (
                    <button
                      key={i}
                      className="border border-black px-6 py-3 text-[11px] tracking-[3px] uppercase hover:bg-black hover:text-white transition"
                    >
                      {size}
                    </button>
                  ))
                ) : (
                  <button className="border border-black px-6 py-3 text-[11px] tracking-[3px] uppercase">
                    {product.product_size}
                  </button>
                )}
              </div>
            </div>

            {/* STOCK */}
            <div className="mt-10">
              {product.product_stock > 0 ? (
                <p className="text-[11px] tracking-[3px] uppercase text-green-700">
                  In Stock
                </p>
              ) : (
                <p className="text-[11px] tracking-[3px] uppercase text-red-500">
                  Out Of Stock
                </p>
              )}
            </div>

            {/* BUTTONS */}
            <div className="flex flex-col md:flex-row gap-4 mt-14">
             <AddToCartButton
  product={JSON.parse(JSON.stringify(product))}
/>
              <button className="border border-black px-10 py-5 uppercase tracking-[4px] text-[11px] hover:bg-black hover:text-white transition">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
