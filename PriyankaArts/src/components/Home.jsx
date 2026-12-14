
import React from "react";
import '../Home.css'
import Gallery from "./Gallery";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Commission from "./Commision";
import Footer from "./Footer";
import { Link } from "react-router-dom"








export default function Home() {
  return (
    <main className="bg-[#f5f1e9] text-[#24221f] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-16">

        <Navbar />
        <Hero />
        <Gallery />
        <About />
        <Commission />
        <Footer />

      </div>
    </main>
  );
}
