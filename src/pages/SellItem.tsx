import React, { useState } from "react";
import { toast } from "sonner";
import { Upload } from "lucide-react";

export const SellItem = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast.success("Produk berhasil ditambahkan!", {
        description: "Produk Anda sekarang tersedia di marketplace."
      });
    }, 1500);
  };

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Jual Item Anda</h1>
          <p className="text-white/60">Isi detail aset digital yang ingin Anda jual.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">Game / Kategori</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 [&>option]:bg-gray-900">
                <option value="mlbb">Mobile Legends</option>
                <option value="genshin">Genshin Impact</option>
                <option value="ff">Free Fire</option>
                <option value="pubg">PUBG Mobile</option>
                <option value="valo">Valorant</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">Judul Produk</label>
              <input 
                type="text" 
                placeholder="Misal: Akun MLBB Mythical Glory Full Skin"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">Harga (Rp)</label>
              <input 
                type="number" 
                placeholder="0"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">Deskripsi Detail</label>
              <textarea 
                rows={5}
                placeholder="Deskripsikan spesifikasi aset Anda secara lengkap..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 resize-none"
                required
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">Upload Gambar (Screenshot)</label>
              <div className="border-2 border-dashed border-white/20 rounded-2xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer group">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <Upload className="w-6 h-6 text-white/60 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-sm font-medium text-white/80 mb-1">Klik untuk upload atau drag and drop</p>
                <p className="text-xs text-white/40">PNG, JPG up to 5MB</p>
              </div>
            </div>

            <div className="pt-4">
              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Memproses...
                  </>
                ) : (
                  "Listing Produk ke Marketplace"
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
