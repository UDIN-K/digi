import React from "react";
import { motion } from "motion/react";
import { ArrowRight, ShieldCheck, Zap } from "lucide-react";

export const Hero = ({ onAction }: { onAction: (name: string) => void }) => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-x text-primary font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              #1 Digital Marketplace in Indonesia
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
              Tingkatkan <span className="text-gradient">Gaming</span> Experience-mu.
            </h1>
            <p className="text-lg text-white/60 mb-8 max-w-xl leading-relaxed">
              Platform jual beli akun game, item, dan aset digital paling aman dengan sistem escrow terpercaya. Transaksi lancar, hati pun tenang.
            </p>

            <div className="flex flex-wrap gap-4">
              <button 
                className="group relative bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 transition-all shadow-xl shadow-primary/30 cursor-pointer"
                onClick={() => onAction("Explore Marketplace")}
              >
                Explore Marketplace
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                className="bg-white/5 hover:bg-white/10 text-white px-8 py-4 rounded-full font-bold border border-white/10 transition-all backdrop-blur-sm cursor-pointer"
                onClick={() => onAction("Sell Item")}
              >
                Sell Your Item
              </button>
            </div>

            <div className="mt-12 flex items-center gap-8">
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-white">50k+</span>
                <span className="text-xs text-white/40 uppercase tracking-widest">Active Users</span>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-white">120k+</span>
                <span className="text-xs text-white/40 uppercase tracking-widest">Transactions</span>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10">
                <ShieldCheck className="w-5 h-5 text-secondary" />
                <span className="text-sm font-medium text-white/80 italic">Verified Escrow</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-white/10 aspect-video lg:aspect-square">
              <img 
                src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop" 
                alt="Gaming Experience" 
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-gray-900 via-transparent to-transparent opacity-60" />
              
              {/* Floating Cards */}
              <div className="absolute bottom-6 left-6 right-6 p-4 glass rounded-2xl border border-white/20">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-bold">Mythical Glory Account</h4>
                    <p className="text-white/60 text-xs">Mobile Legends • 120 Skins</p>
                  </div>
                  <div className="text-right">
                    <p className="text-secondary font-bold">Rp 2.500.000</p>
                    <p className="text-white/40 text-[10px]">Instant Delivery</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-secondary/30 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 p-4 glass rounded-2xl border border-white/20 z-20 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">Transfer Sukses!</p>
                <p className="text-white/60 text-[10px]">Dana diteruskan ke penjual.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
