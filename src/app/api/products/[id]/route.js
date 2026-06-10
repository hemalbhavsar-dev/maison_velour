import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";
import mongoose from "mongoose";
import fs from "fs";
import path from "path";

// ================= DELETE =================
export async function DELETE(req, { params }) {
  await connectDB();

  // 🔥 IMPORTANT FIX: await params
  const { id } = await params;

  console.log("👉 RECEIVED ID:", id);

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return Response.json(
      { message: "Invalid ID", id },
      { status: 400 }
    );
  }

  const deleted = await Product.findByIdAndDelete(id);

  console.log("👉 DELETED RESULT:", deleted);

  if (!deleted) {
    return Response.json(
      {
        message: "Product not found in DB",
        receivedId: id,
      },
      { status: 404 }
    );
  }

  return Response.json({ message: "Deleted successfully" });
}

// ================= GET =================
export async function GET(req, { params }) {
  try {
    await connectDB();

    const { id } = await params;

    const product = await Product.findById(id);

    if (!product) {
      return Response.json(
        { message: "Product not found" },
        { status: 404 }
      );
    }

    return Response.json(product);

  } catch (err) {
    return Response.json(
      { error: err.message },
      { status: 500 }
    );
  }
}

// ================= UPDATE =================
export async function PUT(req, { params }) {
  try {
    await connectDB();

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return Response.json(
        { message: "Invalid ID" },
        { status: 400 }
      );
    }

    const formData = await req.formData();

    const product_name = formData.get("product_name");
    const product_description = formData.get("product_description");
    const product_brand = formData.get("product_brand");
    const product_price = formData.get("product_price");
    const product_color = formData.get("product_color");

    // ✅ ARRAY FIX
    const product_size = JSON.parse(
      formData.get("product_size")
    );

    const product_stock = formData.get("product_stock");
    const category = formData.get("category");

    const image = formData.get("product_image");

    // existing product
    const existingProduct = await Product.findById(id);

    if (!existingProduct) {
      return Response.json(
        { message: "Product not found" },
        { status: 404 }
      );
    }

    let imagePath = existingProduct.product_image;

    // ✅ OPTIONAL IMAGE UPDATE
    if (image && image.name) {
      const bytes = await image.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const filename = `${Date.now()}-${image.name}`;

      const uploadDir = path.join(
        process.cwd(),
        "public/uploads"
      );

      // create folder if not exists
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const filepath = path.join(uploadDir, filename);

      fs.writeFileSync(filepath, buffer);

      imagePath = `/uploads/${filename}`;
    }

    // ✅ UPDATE PRODUCT
    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      {
        product_name,
        product_description,
        product_brand,
        product_price,
        product_color,
        product_size,
        product_stock,
        category,
        product_image: imagePath,
      },
      { new: true }
    );

    return Response.json(
      {
        message: "Product updated successfully",
        product: updatedProduct,
      },
      { status: 200 }
    );

  } catch (err) {
    console.log("PUT ERROR:", err);

    return Response.json(
      {
        message: err.message,
      },
      { status: 500 }
    );
  }
}