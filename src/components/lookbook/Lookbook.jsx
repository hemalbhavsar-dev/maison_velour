export default function Lookbook() {

  return (

    <section className="bg-white text-black px-6 md:px-16 py-32">

      {/* TOP */}
      <div className="grid md:grid-cols-2 gap-16 items-center mb-32">

        {/* IMAGE */}
        <div className="overflow-hidden">

          <img
            src="/black-polo.png"
            alt=""
            className="w-full h-[700px] object-contain bg-[#ffffff]"
          />

        </div>

        {/* TEXT */}
        <div>

          <p className="uppercase tracking-[4px] text-sm text-gray-400 mb-8">

            Editorial Collection

          </p>

          <h2 className="text-5xl md:text-7xl font-light leading-tight mb-10">

            Elevated <br />
            Everyday Wear.

          </h2>

          <p className="text-gray-500 leading-[2] max-w-md">

            Minimal silhouettes crafted with refined
            detailing and timeless structure.

          </p>

        </div>

      </div>

      {/* BOTTOM */}
      <div className="grid md:grid-cols-2 gap-16 items-center">

        {/* TEXT */}
        <div>

          <p className="uppercase tracking-[4px] text-sm text-gray-400 mb-8">

            Maison Velour

          </p>

          <h2 className="text-5xl md:text-7xl font-light leading-tight mb-10">

            Timeless <br />
            By Design.

          </h2>

          <p className="text-gray-500 leading-[2] max-w-md">

            Designed with understated luxury
            for modern minimal wardrobes.

          </p>

        </div>

        {/* IMAGE */}
        <div className="overflow-hidden">

          <img
            src="/white-polo.png"
            alt=""
            className="w-full h-[700px] object-contain bg-[#ffffff] mix-blend-multiply"
          />

        </div>

      </div>

    </section>
  );
}