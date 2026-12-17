// import hero from '../../img/hero.jpeg'; 



import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">

        {/* Left Content */}
        <div className="hero-content">

          <div className="hero-eyebrow">
            <span></span>
            <p>ARTS · PORTFOLIO</p>
            <span></span>
          </div>

          <h1 className="hero-title">
            Where Emotions
            <br />
            Meet <em>Art.</em>
          </h1>

          <div className="hero-underline"></div>

          <p className="hero-description">
            A collection of artworks that speak, feel and inspire —
            from pencil strokes to vibrant creations.
          </p>

          <a href="/artworks" className="hero-button">
            Explore Gallery <span>→</span>
          </a>

        </div>

        {/* Right Artwork Composition */}
        <div className="hero-artwork">

          <div className="hero-circle"></div>

          <div className="hero-main-image">
            <img
              src="/images/hero-portrait.jpg"
              alt="Featured pencil portrait artwork"
            />
          </div>

          <div className="hero-secondary-image">
            <img
              src="/images/hero-artwork.jpg"
              alt="Featured artwork"
            />
          </div>

          <div className="hero-flower flower-one">✿</div>
          <div className="hero-flower flower-two">✿</div>

          <div className="hero-sparkle sparkle-one">✧</div>
          <div className="hero-sparkle sparkle-two">✦</div>

          <div className="hero-art-caption">
            <span>01 / 02</span>
            <span>ART & EMOTION</span>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;
