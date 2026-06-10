import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    product_name: String,
    product_description: String,
    product_brand: String,
    product_price: Number,
    product_color: String,
    product_size: [String],
    product_image: String,
    product_stock: Number,
    category: String,
  },
  { timestamps: true }
);

export default mongoose.models.Product ||
  mongoose.model("Product", productSchema);