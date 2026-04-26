import React from "react";
import { Hero } from "../components/home/Hero";
import { Categories } from "../components/home/Categories";
import { FeaturedProducts } from "../components/home/FeaturedProducts";
import { ServerStatus } from "../components/home/ServerStatus";

export const Home = ({ onAction }: { onAction: (name: string) => void }) => {
  return (
    <>
      <Hero onAction={onAction} />
      <div className="relative">
        <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
        <Categories />
        <FeaturedProducts />
        <ServerStatus />
      </div>
    </>
  );
};
