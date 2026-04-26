import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";

export const About = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Misi Kami di Dunia Digital</h1>
            <p className="text-white/60 mb-6 leading-relaxed text-lg">
              DigiSecond hadir untuk menjawab keraguan dan ketakutan para gamers di Indonesia saat melakukan transaksi akun atau aset game.
            </p>
            <p className="text-white/60 mb-12 leading-relaxed text-lg">
              Dengan maraknya penipuan di grup-grup jual beli online, kami membangun platform dengan sistem Escrow (Rekber) otomatis untuk memastikan keamanan 100% baik untuk penjual maupun pembeli.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-white font-bold">Alamat Kantor</h4>
                  <p className="text-white/40 text-sm">Gedung Cyber 2, Jakarta Selatan, Indonesia</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-white font-bold">Email</h4>
                  <p className="text-white/40 text-sm">support@digisecond.id</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-white font-bold">Telepon</h4>
                  <p className="text-white/40 text-sm">+62 811-2233-4455</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
            <img 
              src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop" 
              alt="About DigiSecond"
              className="relative z-10 rounded-3xl border border-white/10 shadow-2xl object-cover h-[600px] w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
