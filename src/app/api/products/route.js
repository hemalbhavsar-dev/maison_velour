import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";
import fs from "fs";
import path from "path";

// CREATE PRODUCT (POST with image file)
export async function POST(req) {
  try {
    await connectDB();

    const formData = await req.formData();

    const file = formData.get("product_image");

    let imageUrl = "";

    // If image is uploaded
    if (file && typeof file === "object") {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const fileName = `${Date.now()}-${file.name}`;

      const uploadPath = path.join(
        process.cwd(),
        "public/uploads",
        fileName
      );

      fs.writeFileSync(uploadPath, buffer);

      imageUrl = `/uploads/${fileName}`;
    }

    const newProduct = await Product.create({
      product_name: formData.get("product_name"),
      product_description: formData.get("product_description"),
      product_brand: formData.get("product_brand"),
      product_price: formData.get("product_price"),
      product_color: formData.get("product_color"),
      product_size: formData.get("product_size")?.split(","),
      product_image: imageUrl,
      product_stock: formData.get("product_stock"),
      category: formData.get("category"),
    });

    return Response.json(
      { message: "Product added successfully", product: newProduct },
      { status: 201 }
    );
  } catch (error) {
    return Response.json(
      { message: "Error adding product", error: error.message },
      { status: 500 }
    );
  }
}
export async function GET() {
  try {
    await connectDB();

    const products = await Product.find();

    return Response.json(products, { status: 200 });
  } catch (error) {
    return Response.json(
      { message: "Error fetching products", error: error.message },
      { status: 500 }
    );
  }
}