"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

export default function Marquee() {

  const marqueeRef = useRef();

  useEffect(() => {

    gsap.to(marqueeRef.current, {
      x: "-50%",
      duration: 20,
      repeat: -1,
      ease: "linear",
    });

  }, []);

  return (

    <section className="bg-[#f5f1eb] overflow-hidden py-2 border-y border-black/10">

      <div
        ref={marqueeRef}
        className="flex whitespace-nowrap w-max"
      >

        <h2 className="text-5xl md:text-xl font-light tracking-[6px] text-black px-10">

          MAISON VELOUR

        </h2>

        <h2 className="text-5xl md:text-xl font-light tracking-[6px] text-black px-10">

            TIMELESS BY DESIGN

        </h2>
         <h2 className="text-5xl md:text-xl font-light tracking-[6px] text-black px-10">

         &nbsp;

        </h2>

        <h2 className="text-5xl md:text-xl font-light tracking-[6px] text-black px-10">

            &nbsp;

        </h2>
             <h2 className="text-5xl md:text-xl font-light tracking-[6px] text-black px-10">

          MAISON VELOUR

        </h2>

        <h2 className="text-5xl md:text-xl font-light tracking-[6px] text-black px-10">

            TIMELESS BY DESIGN

        </h2>
      </div>

    </section>
  );
}