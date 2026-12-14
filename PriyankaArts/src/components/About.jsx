function About() {
  return (
    <section
      id="about"
      className="grid md:grid-cols-2 items-center gap-12 py-20"
    >
      <div className="h-[350px] md:h-[420px] overflow-hidden rounded-tr-[120px]">
        <img
          src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1200"
          alt="Artist studio"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-lg">
        <p className="text-xs tracking-[0.35em] mb-5">
          ABOUT THE ARTIST
        </p>

        <h2 className="font-serif text-4xl md:text-5xl leading-tight">
          Not just an artist,
          <br />
          but a dreamer.
        </h2>

        <p className="text-gray-600 leading-7 mt-6">
          I'm Priyanka, an artist who finds beauty in
          simple things and stories in colors.
          Through my work, I try to express emotions,
          imagination and the beauty of everyday life.
        </p>

        <a
          href="#contact"
          className="inline-block mt-8 bg-[#24221f] text-white px-7 py-3 rounded-full text-sm hover:bg-orange-900 transition"
        >
          Know More →
        </a>
      </div>
    </section>
  );
}
export default About