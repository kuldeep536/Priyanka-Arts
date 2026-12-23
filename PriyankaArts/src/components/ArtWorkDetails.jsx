
import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import GalleryData from "./GalleryData";

const ArtworkDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
 const {data} = GalleryData()
  // Find selected artwork
  const art = data.find(
    (item) => String(item._id || item.id) === id
  );

  if (!art) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#f5f1e9]">
        <h2 className="text-2xl font-semibold">
          Artwork Not Found
        </h2>
        <Link to="/gallery" className="mt-4 underline">
          Back to Gallery
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f1e9] px-4 md:px-8 py-6">

      {/* Navigation */}
      <nav className="max-w-7xl mx-auto flex justify-between items-center border-b border-[#d9d2c7] pb-5">
        <Link to="/" className="text-xl font-semibold tracking-wide">
          PRIYANKA ARTS
        </Link>

        <div className="flex gap-5 text-sm text-gray-600">
          <Link to="/">HOME</Link>
          <Link to="/gallery">GALLERY</Link>
          <Link to="/contact">CONTACT</Link>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto mt-6 mb-5 text-sm text-gray-500">
        <Link to="/">HOME</Link>
        {" / "}
        <Link to="/artworks">GALLERY</Link>
        {" / "}
        <span className="text-gray-800">ARTWORK DETAILS</span>
      </div>

      {/* Artwork Details */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">

        {/* Artwork Image */}
        <div className="w-full h-[450px] md:h-[600px] bg-[#e8e5df] rounded-2xl overflow-hidden">
          <img
            src={art.image}
            alt={art.artName}
            className="w-full h-full object-contain"
            loading="eager"
          />
        </div>

        {/* Artwork Information */}
        <div className="flex flex-col justify-center">

          <span className="text-xs tracking-widest text-[#9a8061] font-semibold mb-4">
            FEATURED ARTWORK
          </span>

          <h1 className="text-3xl md:text-4xl font-semibold !text-[#994a28]">
            {art.artName}
          </h1>

          <p className="text-gray-500 mt-4 leading-relaxed">
            {art.description || "A beautiful expression of creativity and emotions."}
          </p>

          <div className="border-t border-[#d9d2c7] mt-7 pt-6 space-y-5">

            <div>
              <p className="text-xs text-gray-500 tracking-wider mb-2">
                MEDIUM
              </p>
              <p className="text-lg font-medium text-[#29251f]">
                {art.medium || "Not specified"}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500 tracking-wider mb-2">
                ART TYPE
              </p>
              <p className="text-lg font-medium text-[#29251f]">
                {art.type || "Not specified"}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500 tracking-wider mb-2">
                SIZE
              </p>
              <p className="text-lg font-medium text-[#29251f]">
                {art.size || "Not specified"}
              </p>
            </div>

          </div>

          {/* Enquiry Button */}
          <button
            onClick={() =>
              navigate(
                `/contact?artwork=${encodeURIComponent(art.artName)}`
              )
            }
            className="mt-7 w-full bg-[#29251f] hover:bg-[#51483b] text-white py-3 rounded-xl font-semibold transition duration-300"
          >
            Enquire About This Artwork
          </button>

          <button
            onClick={() => navigate("/artworks")}
            className="mt-4 text-sm text-gray-600 hover:text-black"
          >
            ← Back to Gallery
          </button>

        </div>
      </div>
    </div>
  );
};

export default ArtworkDetails;
