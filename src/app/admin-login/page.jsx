"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";

export default function AdminLoginPage() {

  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");

    try {

      const res = await fetch("/api/admin-login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {

        router.push("/admin");

      } else {

        setError(data.message);

      }

    } catch (err) {

      setError("Something went wrong");

    }

  };

  return (

    <div className="min-h-screen bg-[#f5f1eb] flex items-center justify-center px-6 relative overflow-hidden">

      {/* BLUR */}
      <div className="absolute top-[-180px] right-[-100px] w-[450px] h-[450px] bg-black/5 rounded-full blur-3xl"></div>

      {/* CARD */}
      <div className="w-full max-w-[420px] bg-white/85 backdrop-blur-xl border border-black/5 shadow-[0_20px_80px_rgba(0,0,0,0.06)] px-8 py-10 relative z-10">

        {/* BRAND */}
        <div className="text-center mb-8">

          <p className="uppercase tracking-[5px] text-[10px] text-gray-400 mb-3">
            Maison Velour
          </p>

          <h1
            className="text-4xl font-light text-black"
            style={{
              fontFamily: "Bodoni Moda, serif",
            }}
          >
            Admin Login
          </h1>

        </div>

        {/* ICON */}
        <div className="flex justify-center mb-7">

          <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center">

            <Lock
              size={18}
              strokeWidth={1.5}
            />

          </div>

        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            type="email"
            placeholder="Admin Email"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
            className="w-full h-[48px] border border-black/10 bg-white px-4 outline-none text-black text-[11px] tracking-[2px] placeholder:text-gray-300 focus:border-black transition"
          />

          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
            className="w-full h-[48px] border border-black/10 bg-white px-4 outline-none text-black text-[11px] tracking-[2px] placeholder:text-gray-300 focus:border-black transition"
          />

          {error && (

            <p className="text-red-500 text-[11px] tracking-[1px] mt-1">
              {error}
            </p>

          )}

          <button
            type="submit"
            className="w-full h-[48px] bg-black text-white uppercase tracking-[4px] text-[10px] hover:bg-[#1a1a1a] transition-all duration-500 mt-2"
          >

            Enter Admin Panel

          </button>

        </form>

      </div>

    </div>

  );
}