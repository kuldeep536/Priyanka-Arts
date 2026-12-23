import { useState , useEffect} from "react";
import GalleryData from "./GalleryData";
import { Link } from "react-router-dom"

useState


function Gallery() {
  const {data} = GalleryData()
    const newData = data.slice(0 , 5)   
   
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

        {newData.map((art, index) => (
             
          <Link 
            key={art._id || art.id || index}
          to={`/artwork/${art._id || art.id || index}`}
          className="block">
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
              loading="lazy"
              decoding="async"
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
          </div></Link>       
        ))}

      </div>       
    </section>
  );
}

export default Gallery