import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

export const Categories = () => {
  const [categories, setCategories] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error("Error fetching categories:", err));
  }, []);

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2 italic">Populer Games</h2>
            <p className="text-white/60">Pilih kategori sesuai game favoritmu.</p>
          </div>
          <button onClick={() => navigate('/marketplace')} className="text-primary font-medium hover:underline cursor-pointer">Lihat Semua</button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id || cat.name}
              onClick={() => navigate('/marketplace')}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05, translateY: -5 }}
              className={`group cursor-pointer p-6 rounded-2xl border border-white/5 bg-linear-to-br from-primary/10 to-transparent backdrop-blur-sm transition-all hover:border-primary/30`}
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{cat.icon || "🎮"}</div>
              <h3 className="text-white font-bold mb-1 tracking-tight">{cat.name}</h3>
              <p className="text-white/40 text-xs">{cat.items || "Check Items"}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
