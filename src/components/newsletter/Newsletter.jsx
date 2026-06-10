export default function Newsletter() {

  return (

    <section className="bg-black text-white px-6 md:px-16 py-32 text-center">

      <p className="uppercase tracking-[4px] text-sm text-gray-500 mb-8">

        Maison Velour

      </p>

      <h2 className="text-5xl md:text-7xl font-light leading-tight mb-10">

        Join The World <br />
        Of Maison Velour.

      </h2>

      <p className="text-gray-400 max-w-2xl mx-auto leading-[2] mb-12">

        Receive exclusive drops, editorial collections,
        and timeless releases directly from Maison Velour.

      </p>

      {/* INPUT */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 max-w-2xl mx-auto">

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full bg-transparent border border-white/20 px-6 py-5 outline-none placeholder:text-gray-500"
        />

        <button
          className="border border-white px-10 py-5 uppercase tracking-[3px] text-sm hover:bg-white hover:text-black transition-all duration-500"
        >

          Subscribe

        </button>

      </div>

    </section>
  );
}