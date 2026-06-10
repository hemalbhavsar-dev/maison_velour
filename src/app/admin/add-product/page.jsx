"use client";
import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { useRouter } from "next/navigation";

export default function AddProduct() {
  const formRef = useRef(null);
  const router = useRouter();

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
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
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
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // clear error on typing
  };

  // 🔥 VALIDATION
  const validate = () => {
    let newErrors = {};

    if (!form.product_name.trim()) newErrors.product_name = "Name required";
    if (!form.product_description.trim()) newErrors.product_description = "Description required";
    if (!form.product_brand.trim()) newErrors.product_brand = "Brand required";
    if (!form.product_color.trim()) newErrors.product_color = "Color required";
    if (!form.product_size.trim()) newErrors.product_size = "Size required";
    if (!form.category.trim()) newErrors.category = "Category required";

    if (!form.product_price.trim() || isNaN(form.product_price) || Number(form.product_price) <= 0) {
      newErrors.product_price = "Valid price required";
    }

    if (!form.product_stock.trim() || isNaN(form.product_stock) || Number(form.product_stock) < 0) {
      newErrors.product_stock = "Valid stock required";
    }

    if (!image) newErrors.image = "Image required";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const resetForm = () => {
    setForm({
      product_name: "",
      product_description: "",
      product_brand: "",
      product_price: "",
      product_color: "",
      product_size: "",
      product_stock: "",
      category: "",
    });
    setImage(null);
    setErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    // ❌ STOP IF INVALID
    if (!validate()) {
      setMessage("Fill the Details");
      setLoading(false);
      return;
    }

    try {
      const formData = new FormData();

      Object.keys(form).forEach((key) => {
        formData.append(key, form[key]);
      });

      formData.append("product_image", image);

      const res = await fetch("/api/products", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        setMessage("Product added successfully!");
        resetForm();
      } else {
        setMessage("Failed to add product");
      }
    } catch (err) {
      setMessage("Something went wrong");
    }

    setLoading(false);
  };

  const inputClass =
    "w-full px-4 py-3 bg-black/40 border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition";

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
            ADD PRODUCT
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
                  errors[field] ? "border-red-500" : "border-white/10"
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
              onChange={(e) => {
                setImage(e.target.files[0]);
                setErrors({ ...errors, image: "" });
              }}
              className="w-full text-sm text-gray-300"
            />
            {errors.image && (
              <p className="text-red-400 text-xs mt-1">
                {errors.image}
              </p>
            )}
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

        {/* BUTTONS */}
        <div className="flex justify-end gap-4">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-white text-black rounded-xl font-medium hover:bg-zinc-200 disabled:opacity-50"
          >
            {loading ? "Adding..." : "Add Product"}
          </button>
        </div>
      </form>
    </div>
  );
}