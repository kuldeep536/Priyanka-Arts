import { useState , useEffect} from "react";
import GalleryData from "./GalleryData";
import { Link } from "react-router-dom"

useState
const artworks = [
  {
    title: "Landscape",
    category: "Oil on Canvas",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000",
    className: "gallery-large",
  },
  {
    title: "Sketches",
    category: "Charcoal",
    image:
      "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800",
    className: "gallery-small",
  },
  {
    title: "Urban Life",
    category: "Watercolor",
    image:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=800",
    className: "gallery-small",
  },
  {
    title: "Floral Study",
    category: "Acrylic",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800",
    className: "gallery-tall",
  },
];


function Gallery() {
  const {data} = GalleryData()
  console.log(data)
  console.log(data.item)
  return (
    <section id="gallery" className="py-16">

      <div className="flex items-end justify-between mb-9">
        <div>
          <p className="text-xs tracking-[0.35em] mb-3">
            MY ARTWORK
          </p>
          <h2 className="font-serif text-5xl">
            Gallery
          </h2>
        </div>
  <Link to="/artworks">
  View All Works →
</Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {data.map((art, index) => (
          <div
            key={art.title}
            className={`group relative overflow-hidden bg-gray-200 ${
              index === 0
                ? "md:row-span-2 min-h-[300px] md:min-h-[520px]"
                : index === 3
                ? "md:row-span-2 min-h-[300px] md:min-h-[520px]"
                : "min-h-[250px] md:min-h-[250px]"
            }`}
          >
            <img
              src={art.image}
              alt={art.title}
              className="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 p-5 text-white">
              <h3 className="font-serif text-2xl">
                {art.title}
              </h3>
              <p className="text-xs mt-1 opacity-80">
                {art.category}
              </p>
            </div>

            <span className="absolute bottom-5 right-5 text-xs text-white">
              0{index + 1} / 04
            </span>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Gallery