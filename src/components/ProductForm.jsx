"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { useRouter, useParams } from "next/navigation";

export default function ProductForm() {
  const formRef = useRef(null);
  const router = useRouter();
  const params = useParams();

  const [form, setForm] = useState({
    product_name: "",
    product_description: "",
    product_brand: "",
    product_price: "",
    product_color: "",
    product_size: "",
    product_stock: "",
    category: "",
  });

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  // ✅ FETCH PRODUCT DATA
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${params.id}`);
        const data = await res.json();

        setForm({
          product_name: data.product_name || "",
          product_description: data.product_description || "",
          product_brand: data.product_brand || "",
          product_price: data.product_price || "",
          product_color: data.product_color || "",

          // ✅ ARRAY TO STRING
          product_size: Array.isArray(data.product_size)
            ? data.product_size.join(", ")
            : data.product_size || "",

          product_stock: data.product_stock || "",
          category: data.category || "",
        });
      } catch (err) {
        console.log("Fetch error:", err);
      }

      setLoading(false);
    };

    fetchProduct();
  }, [params.id]);

  // ✅ GSAP
  useEffect(() => {
    if (!loading && formRef.current) {
      gsap.fromTo(
        formRef.current.children,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.05,
          ease: "power3.out",
        }
      );
    }
  }, [loading]);

  // ✅ INPUT CHANGE
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  // ✅ VALIDATION
  const validate = () => {
    let newErrors = {};

    if (!form.product_name.trim())
      newErrors.product_name = "Name required";

    if (!form.product_description.trim())
      newErrors.product_description = "Description required";

    if (!form.product_brand.trim())
      newErrors.product_brand = "Brand required";

    if (!form.product_color.trim())
      newErrors.product_color = "Color required";

    if (!form.product_size.trim())
      newErrors.product_size = "Size required";

    if (!form.category.trim())
      newErrors.category = "Category required";

    if (
      !form.product_price ||
      isNaN(form.product_price) ||
      Number(form.product_price) <= 0
    ) {
      newErrors.product_price = "Valid price required";
    }

    if (
      !form.product_stock ||
      isNaN(form.product_stock) ||
      Number(form.product_stock) < 0
    ) {
      newErrors.product_stock = "Valid stock required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ✅ UPDATE PRODUCT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);
    setMessage("");

    try {
      const formData = new FormData();

      formData.append("product_name", form.product_name);
      formData.append(
        "product_description",
        form.product_description
      );
      formData.append("product_brand", form.product_brand);
      formData.append("product_price", form.product_price);
      formData.append("product_color", form.product_color);

      // ✅ STRING TO ARRAY
      formData.append(
        "product_size",
        JSON.stringify(
          form.product_size
            .split(",")
            .map((size) => size.trim())
        )
      );

      formData.append("product_stock", form.product_stock);
      formData.append("category", form.category);

      // optional image update
      if (image) {
        formData.append("product_image", image);
      }

      const res = await fetch(`/api/products/${params.id}`, {
        method: "PUT",
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Product updated successfully!");

        setTimeout(() => {
          router.push("/admin/products");
        }, 1200);
      } else {
        setMessage(data.message || "Update failed");
      }
    } catch (err) {
      console.log(err);
      setMessage("Something went wrong");
    }

    setLoading(false);
  };

  const inputClass =
    "w-full px-4 py-3 bg-black/40 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition";

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white bg-black">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-zinc-900 to-black text-white p-6">
      <form
        onSubmit={handleSubmit}
        ref={formRef}
        className="w-full max-w-3xl backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-10 shadow-2xl space-y-6"
      >
        {/* HEADER */}
        <div className="flex justify-between items-center">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-4 py-2 border border-white/20 rounded-lg hover:bg-white/10"
          >
            ← Back
          </button>

          <h2 className="text-xl tracking-widest font-light">
            UPDATE PRODUCT
          </h2>

          <div className="w-16" />
        </div>

        {/* MESSAGE */}
        {message && (
          <p className="text-center text-sm text-white/80">
            {message}
          </p>
        )}

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            "product_name",
            "product_price",
            "product_brand",
            "product_color",
            "product_size",
            "product_stock",
            "category",
          ].map((field) => (
            <div key={field}>
              <input
                name={field}
                value={form[field]}
                onChange={handleChange}
                placeholder={field.replaceAll("_", " ")}
                className={`${inputClass} ${
                  errors[field]
                    ? "border-red-500"
                    : "border-white/10"
                }`}
              />

              {errors[field] && (
                <p className="text-red-400 text-xs mt-1">
                  {errors[field]}
                </p>
              )}
            </div>
          ))}

          {/* IMAGE */}
          <div>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              className="w-full text-sm text-gray-300"
            />
          </div>
        </div>

        {/* DESCRIPTION */}
        <div>
          <textarea
            name="product_description"
            value={form.product_description}
            onChange={handleChange}
            placeholder="Description"
            className={`${inputClass} h-28`}
          />

          {errors.product_description && (
            <p className="text-red-400 text-xs mt-1">
              {errors.product_description}
            </p>
          )}
        </div>

        {/* BUTTON */}
        <div className="flex justify-end gap-4">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-white text-black rounded-xl font-medium hover:bg-zinc-200 disabled:opacity-50"
          >
            {loading ? "Updating..." : "Update Product"}
          </button>
        </div>
      </form>
    </div>
  );
}