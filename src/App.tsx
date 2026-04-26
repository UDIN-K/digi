import React, { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { Navbar } from "./components/layout/Navbar";
import { Home } from "./pages/Home";
import { Marketplace } from "./pages/Marketplace";
import { SellItem } from "./pages/SellItem";
import { Escrow } from "./pages/Escrow";
import { About } from "./pages/About";
import { ProductDetail } from "./pages/ProductDetail";
import { Toaster, toast } from "sonner";
import { Modal } from "./components/ui/Modal";

function AppContent() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"login" | "cart" | "default">("default");
  const [modalTitle, setModalTitle] = useState("");
  const navigate = useNavigate();

  const handleAction = (name: string) => {
    if (name === "Home") {
      navigate("/");
    } else if (name === "Marketplace" || name === "Explore Marketplace") {
      navigate("/marketplace");
    } else if (name === "Sell Item" || name === "Sell Your Item") {
      navigate("/sell");
    } else if (name === "Escrow") {
      navigate("/escrow");
    } else if (name === "About") {
      navigate("/about");
    } else if (name === "Login") {
      setModalType("login");
      setModalTitle("Masuk ke Akun");
      setModalOpen(true);
    } else if (name === "Cart") {
      setModalType("cart");
      setModalTitle("Keranjang Belanja");
      setModalOpen(true);
    } else {
      toast.success(`${name} feature coming soon!`, {
        description: "Our engineers are working hard on this.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white selection:bg-primary/30">
      <Toaster position="top-right" richColors closeButton />
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={modalTitle} type={modalType} />
      <Navbar onAction={handleAction} />
      
      <main>
        <Routes>
          <Route path="/" element={<Home onAction={handleAction} />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/sell" element={<SellItem />} />
          <Route path="/escrow" element={<Escrow />} />
          <Route path="/about" element={<About />} />
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>
      </main>

      <footer className="py-12 border-t border-white/5 bg-black/40 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-white italic cursor-pointer" onClick={() => navigate("/")}>
                  DS
                </div>
                <span className="text-xl font-bold text-white tracking-tight cursor-pointer" onClick={() => navigate("/")}>
                  Digi<span className="text-primary">Second</span>
                </span>
              </div>
              <p className="text-white/40 max-w-md text-sm leading-relaxed mb-6">
                Marketplace barang digital nomor 1 di Indonesia. Aman, terpercaya, dan amanah. Kami hadir untuk memudahkan transaksi aset digital Anda.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer">IG</div>
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer">TW</div>
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary transition-colors cursor-pointer">FB</div>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-sm text-white/40">
                <li><p onClick={() => navigate("/marketplace")} className="hover:text-primary transition-colors cursor-pointer">Marketplace</p></li>
                <li><p onClick={() => navigate("/escrow")} className="hover:text-primary transition-colors cursor-pointer">Sistem Escrow</p></li>
                <li><p onClick={() => toast.success("Cara Transaksi coming soon")} className="hover:text-primary transition-colors cursor-pointer">Cara Transaksi</p></li>
                <li><p onClick={() => toast.success("Pusat Bantuan coming soon")} className="hover:text-primary transition-colors cursor-pointer">Pusat Bantuan</p></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Support</h4>
              <ul className="space-y-4 text-sm text-white/40">
                <li><p onClick={() => toast.success("T&C coming soon")} className="hover:text-primary transition-colors cursor-pointer">Syarat & Ketentuan</p></li>
                <li><p onClick={() => toast.success("Privacy Policy coming soon")} className="hover:text-primary transition-colors cursor-pointer">Kebijakan Privasi</p></li>
                <li><p onClick={() => navigate("/about")} className="hover:text-primary transition-colors cursor-pointer">Hubungi Kami</p></li>
                <li><p onClick={() => toast.success("FAQ coming soon")} className="hover:text-primary transition-colors cursor-pointer">FAQ</p></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/20 text-xs">
              © 2024 DigiSecond Indonesia. All rights reserved. Built on React & Node.js.
            </p>
            <div className="flex items-center gap-6 opacity-30 grayscale hover:grayscale-0 transition-all">
              <span className="text-[10px] font-bold">XENDIT</span>
              <span className="text-[10px] font-bold">VISA</span>
              <span className="text-[10px] font-bold">MASTERCARD</span>
              <span className="text-[10px] font-bold">GO-PAY</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
