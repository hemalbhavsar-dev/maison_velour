export default function BrandStory() {

  return (

    <section className="bg-black text-white px-8 md:px-20 py-32">

      <div className="grid md:grid-cols-2 gap-20 items-center">

        {/* LEFT */}
        <div>

          <p className="uppercase tracking-[4px] text-sm text-gray-400 mb-8">
            Maison Velour
          </p>

          <h2 className="text-6xl md:text-8xl font-light leading-none">

  Timeless <br />
  By Design.

</h2>

        </div>

        {/* RIGHT */}
        <div>

          <p className="text-gray-300 text-lg leading-[2]">

            Maison Velour represents timeless luxury through
            refined silhouettes, elevated essentials, and
            minimalist craftsmanship.

            Designed for individuals who value presence,
            elegance, and understated sophistication.

          </p>

        </div>

      </div>

    </section>
  );
}