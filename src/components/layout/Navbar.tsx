import React from "react";
import { ShoppingCart, User, Search, Menu } from "lucide-react";
import { cn } from "@/lib/utils";

export const Navbar = ({ onAction }: { onAction: (name: string) => void }) => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onAction("Brand")}>
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-white italic">
              DS
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              Digi<span className="text-primary">Second</span>
            </span>
          </div>

          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              <a href="#" className="nav-link text-white/80" onClick={() => onAction("Home")}>Home</a>
              <a href="#" className="nav-link text-white/80" onClick={() => onAction("Marketplace")}>Marketplace</a>
              <a href="#" className="nav-link text-white/80" onClick={() => onAction("Escrow")}>Escrow</a>
              <a href="#" className="nav-link text-white/80" onClick={() => onAction("About")}>About</a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center bg-white/5 border border-white/10 rounded-full px-3 py-1 gap-2">
              <Search className="w-4 h-4 text-white/40" />
              <input 
                type="text" 
                placeholder="Search accounts..." 
                className="bg-transparent border-none text-sm text-white focus:ring-0 w-32 focus:w-48 transition-all"
              />
            </div>
            <button className="text-white/80 hover:text-primary transition-colors cursor-pointer" onClick={() => onAction("Cart")}>
              <ShoppingCart className="w-5 h-5" />
            </button>
            <button 
              className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-full text-sm font-medium transition-all shadow-lg shadow-primary/20 cursor-pointer"
              onClick={() => onAction("Login")}
            >
              Login
            </button>
            <button className="md:hidden text-white cursor-pointer" onClick={() => onAction("Menu")}>
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
