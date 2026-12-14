import hero from '../../img/hero.jpeg'; 


function Hero() {
  return (
    <section className="grid md:grid-cols-2 items-center gap-10 py-16 md:py-20">

      <div>
        <p className="text-xs tracking-[0.4em] mb-7">
          ART · EMOTION · STORIES
        </p>

        <h1 style={{ color: "orange" }} className="font-serif text-6xl md:text-7xl leading-[1.08]   ">
          Turning
          <br />
          Ideas into
          <span className="italic text-orange-800"> Art.</span>
        </h1>

        <p className="text-gray-600 mt-7 max-w-md leading-7">
          A journey through colors, emotions and endless
          imagination. Welcome to my creative world.
        </p>

        <a
          href="#gallery"
          className="inline-block bg-[#24221f] text-white rounded-full px-8 py-4 mt-8 text-sm hover:bg-orange-900 transition"
        >
          Explore Gallery →
        </a>
      </div>

      <div className="h-[350px] md:h-[510px] overflow-hidden rounded-t-full">
        <img
          src={hero}
          alt="Featured artwork"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}

export default Hero

