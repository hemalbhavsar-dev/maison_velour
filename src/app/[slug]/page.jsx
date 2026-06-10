export default function ProductPage() {

  return (

    <section className="bg-white min-h-screen px-6 md:px-20 py-32">

      <div className="grid md:grid-cols-2 gap-20">

        {/* IMAGE */}
        <div className="bg-[#f8f8f8] flex items-center justify-center">

          <img
            src="/black-polo.png"
            alt=""
            className="w-full h-[700px] object-contain"
          />

        </div>

        {/* INFO */}
        <div className="text-black">

          <p className="uppercase tracking-[3px] text-sm text-gray-400 mb-6">

            Maison Velour

          </p>

          <h1 className="text-5xl font-light mb-6">

            Black Polo

          </h1>

          <p className="text-2xl text-gray-700 mb-10">

            ₹4,999

          </p>

          {/* SIZES */}
          <div className="mb-10">

            <p className="uppercase tracking-[3px] text-sm mb-5">
              Size
            </p>

            <div className="flex gap-4">

              <button className="border border-black px-5 py-3">
                S
              </button>

              <button className="border border-black px-5 py-3">
                M
              </button>

              <button className="border border-black px-5 py-3">
                L
              </button>

            </div>

          </div>

          {/* BUTTON */}
          <button className="bg-black text-white px-12 py-5 uppercase tracking-[3px] text-sm hover:bg-transparent hover:text-black border border-black transition-all duration-500">

            Add To Bag

          </button>

          {/* DESCRIPTION */}
          <div className="mt-20 border-t border-black/10 pt-10">

            <p className="text-gray-500 leading-[2]">

              Crafted from premium cotton with
              refined minimal detailing and a timeless silhouette.

            </p>

          </div>

        </div>

      </div>

    </section>
  );
}