
import React, { useState } from "react";
import { Link } from "react-router-dom";
import GalleryData from "./components/GalleryData";
const artworks = [
  {
    id: 1,
    title: "Portrait Study",
    category: "Portraits",
    medium: "Graphite",
    image: "/images/portrait.jpg",
  },
  {
    id: 2,
    title: "Joker",
    category: "Sketches",
    medium: "Graphite & Charcoal",
    image: "/images/joker.jpg",
  },
  {
    id: 3,
    title: "Landscape",
    category: "Paintings",
    medium: "Oil on Canvas",
    image: "/images/landscape.jpg",
  },
  {
    id: 4,
    title: "Floral Study",
    category: "Paintings",
    medium: "Acrylic",
    image: "/images/floral.jpg",
  },
  {
    id: 5,
    title: "Urban Life",
    category: "Sketches",
    medium: "Watercolor",
    image: "/images/urban.jpg",
  },
];

const categories = ["All", "Portraits", "Sketches", "Paintings"];

 function AllArtworks() {
    const {data} = GalleryData()
    console.log(data)
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredArtworks =
    activeCategory === "All"
      ? data
      : data.filter(
          (artwork) => artwork.category === activeCategory
        );

  return (
    <main className="min-h-screen bg-[#F8F5EF] text-stone-900">

      {/* Header */}
      <header className="px-6 md:px-16 py-7 flex justify-between items-center border-b border-stone-300">
        <Link to="/" className="text-sm tracking-widest uppercase">
          ← Back to Home
        </Link>

        <span className="font-serif italic text-xl">
          Art Portfolio
        </span>
      </header>

      {/* Page title */}
      <section className="px-6 md:px-16 pt-16 pb-10">
        <p className="uppercase tracking-[0.3em] text-xs text-orange-800 mb-4">
          A Collection of Creativity
        </p>

        <h1 className="font-serif text-5xl md:text-7xl">
          All Artworks<span className="italic text-orange-800">.</span>
        </h1>

        <p className="mt-5 text-stone-600 max-w-xl leading-7">
          Explore a collection of portraits, sketches and paintings.
          Each artwork represents a different idea, emotion and story.
        </p>
      </section>

      {/* Category filters */}
      <section className="px-6 md:px-16 pb-10">
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full border text-sm transition ${
                activeCategory === category
                  ? "bg-stone-900 text-white border-stone-900"
                  : "border-stone-400 text-stone-700 hover:bg-stone-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Artwork gallery */}
      <section className="px-6 md:px-16 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
          {filteredArtworks.map((artwork) => (
            <article key={artwork.id} className="group">
              <div className="overflow-hidden bg-stone-200 aspect-[4/5]">
                <img
                  src={artwork.image}
                  alt={artwork.title}
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="pt-4 flex justify-between items-start gap-3">
                <div>
                  <h2 className="font-serif text-xl">
                    {artwork.title}
                  </h2>
                  <p className="text-sm text-stone-500 mt-1">
                    {artwork.medium}
                  </p>
                </div>

                <span className="text-xs text-orange-800 uppercase tracking-wider">
                  {artwork.category}
                </span>
              </div>
            </article>
          ))}
        </div>

        {filteredArtworks.length === 0 && (
          <p className="text-center py-16 text-stone-500">
            No artworks found in this category.
          </p>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-300 px-6 md:px-16 py-8 text-center text-sm text-stone-500">
        © 2026 Art Portfolio. All rights reserved.
      </footer>

    </main>
  );
}

export default AllArtworks