import React, { useEffect, useState } from "react";
import { FeaturedProducts } from "../components/home/FeaturedProducts";

export const Marketplace = () => {
  return (
    <div className="pt-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-4">Marketplace</h1>
        <p className="text-white/60 mb-8">Jelajahi berbagai aset digital dengan harga terbaik.</p>
        
        {/* We can re-use FeaturedProducts here for now, or build a more comprehensive grid */}
        <div className="-mx-4 sm:-mx-6 lg:-mx-8">
          <FeaturedProducts />
        </div>
      </div>
    </div>
  );
};
