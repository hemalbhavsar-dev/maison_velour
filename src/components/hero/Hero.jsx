"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {

  const contentRef = useRef();
  const imageRef = useRef();

  useEffect(() => {

    const ctx = gsap.context(() => {

      gsap.fromTo(
        contentRef.current,
        {
          y: 80,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power4.out",
          clearProps: "all",
        }
      );

      gsap.fromTo(
        imageRef.current,
        {
          scale: 0.9,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 1.4,
          ease: "power4.out",
          clearProps: "all",
        }
      );

    });

    return () => ctx.revert();

  }, []);

  return (
    <section className="relative min-h-screen bg-[#f5f1eb] overflow-hidden">

      {/* BLUR BALL */}
      <div className="absolute top-[-200px] right-[-100px] w-[500px] h-[500px] bg-black/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="grid md:grid-cols-2 min-h-screen">

        {/* LEFT */}
        <div className="flex items-center px-8 md:px-20 pt-20">

          <div
            ref={contentRef}
            className="max-w-xl"
          >

            <h1
              className="text-6xl md:text-8xl font-extralight leading-[0.95] text-black mb-8"
              style={{
                fontFamily:
                  "Bodoni Moda, Cormorant Garamond, serif",
              }}
            >
              Maison <br /> Velour
            </h1>

            <p className="uppercase tracking-[6px] text-[11px] text-gray-500 mb-8">
              Timeless By Design
            </p>

            <button
              onClick={() => {
                document
                  .getElementById("featured")
                  ?.scrollIntoView({
                    behavior: "smooth",
                  });
              }}
              className="bg-black text-white px-10 py-4 uppercase tracking-[4px] text-[11px] hover:bg-transparent hover:text-black border border-black transition-all duration-500"
            >
              Explore Collection
            </button>

          </div>
        </div>

        {/* RIGHT OPTIONAL IMAGE */}
        <div
          ref={imageRef}
          className="hidden md:flex items-center justify-center"
        >
          {/* future luxury image here */}
        </div>

      </div>
    </section>
  );
}