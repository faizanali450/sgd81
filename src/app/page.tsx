"use client";
import React from "react";
import Image from "next/image";

const HomePage = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 text-center">
      <h1 className="text-5xl font-extrabold text-orange-600 mb-6">
        Welcome to The Samosa Shop 🥟
      </h1>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
        Crispy, spicy, and golden samosas  fresh from the pan to your plate.  
        Come taste the tradition with us.
      </p>
      <div className="relative w-full w-300 h-400 max-w-5xl h-[500px] mx-auto rounded-2xl overflow-hidden shadow-lg border border-orange-300">
        <img
          src="shpo.jpg"
          alt="w-Full h-400 max-w-5xl h-[500px] mx-auto rounded-2xl overflow-hidden shadow-lg border border-orange-30"
          
          className="object-cover"
          
        />
      </div>

  
      <div className="mt-12 flex flex-wrap justify-center gap-6">
        <button className="bg-orange-600 text-white px-8 py-3 rounded-full font-bold hover:bg-orange-700 transition">
          Order Now
        </button>
        <button className="border border-orange-600 px-8 py-3 rounded-full text-orange-600 hover:bg-orange-600 hover:text-white transition">
          View Menu
        </button>
      </div>
    </section>
  );
};

export default HomePage;
