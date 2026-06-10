export default function Footer() {

  return (

    <footer className="bg-black text-white px-6 md:px-16 py-12 border-t border-white/10">

      <div className="flex flex-col md:flex-row justify-between gap-10">

        {/* LEFT */}
        <div>

          <h2 className="text-2xl tracking-[6px] mb-4">
            MAISON VELOUR
          </h2>

          <p className="text-gray-500 max-w-sm leading-[2]">

            Timeless luxury apparel crafted
            for modern minimal wardrobes.

          </p>

        </div>

        {/* RIGHT */}
        <div className="flex gap-16">

          <div>

            <p className="uppercase tracking-[3px] text-sm mb-5 text-gray-400">
              Navigation
            </p>

            <ul className="space-y-3 text-gray-500">

              <li>Home</li>
              <li>Shop</li>
              <li>About</li>
              <li>Contact</li>

            </ul>

          </div>

          <div>

            <p className="uppercase tracking-[3px] text-sm mb-5 text-gray-400">
              Social
            </p>

            <ul className="space-y-3 text-gray-500">

              <li>Instagram</li>
              <li>Pinterest</li>
              <li>X</li>

            </ul>

          </div>

        </div>

      </div>

      {/* BOTTOM */}
      <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between text-gray-500 text-sm">

        <p>
          © 2026 Maison Velour
        </p>

        <p>
          Timeless By Design.
        </p>

      </div>

    </footer>
  );
}