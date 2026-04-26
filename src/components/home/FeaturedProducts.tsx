import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Star, Shield, Zap, TrendingUp, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const FeaturedProducts = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="py-20 text-center">
        <div className="animate-spin w-10 h-10 border-4 border-primary border-t-transparent rounded-full mx-auto" />
      </div>
    );
  }

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3 italic">
              <TrendingUp className="text-primary w-8 h-8" />
              Rekomendasi Terbaik
            </h2>
            <p className="text-white/60">Produk pilihan dengan rating tertinggi minggu ini.</p>
          </div>
          <div className="flex gap-2">
             <button className="p-2 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all cursor-pointer">
                <Clock className="w-5 h-5" />
             </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((item, i) => (
            <motion.div
              key={item.id}
              onClick={() => navigate(`/product/${item.id}`)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer glass-dark rounded-3xl border border-white/5 overflow-hidden transition-all hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={item.image || "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=400&auto=format&fit=crop"} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-3 left-3 px-2 py-1 glass rounded-lg text-[10px] font-bold text-white uppercase tracking-wider">
                  {item.game}
                </div>
                {item.verified && (
                  <div className="absolute top-3 right-3 p-1.5 glass rounded-full text-secondary">
                    <Shield className="w-4 h-4 fill-secondary/20" />
                  </div>
                )}
              </div>

              <div className="p-5">
                <h3 className="text-white font-bold text-sm mb-2 line-clamp-1 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1 text-accent">
                    <Star className="w-3 h-3 fill-accent" />
                    <span className="text-[10px] font-bold">{item.rating || "5.0"}</span>
                  </div>
                  <span className="text-white/20 text-[10px]">•</span>
                  <span className="text-white/40 text-[10px]">64 Sold</span>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {(item.badgets || ["Verified", "Fast Delivery"]).slice(0, 2).map((b: string) => (
                    <span key={b} className="text-[9px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/60">
                      {b}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div>
                    <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest">Price</p>
                    <p className="text-primary font-bold">Rp {item.price?.toLocaleString("id-ID")}</p>
                  </div>
                  <button className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                    <Zap className="w-4 h-4 fill-white" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
