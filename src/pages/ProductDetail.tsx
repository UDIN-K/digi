import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Shield, Star, Clock, Zap, MessageCircle, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app we'd fetch product by ID
    // Since we mock the API right now, let's just fetch all and find
    fetch("/api/products")
      .then(res => res.json())
      .then(data => {
        const found = data.find((p: any) => p.id === id) || data[0]; // fallback to first
        setProduct(found);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching product:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="pt-32 pb-20 text-center min-h-screen">
        <div className="animate-spin w-10 h-10 border-4 border-primary border-t-transparent rounded-full mx-auto" />
      </div>
    );
  }

  if (!product) {
    return <div className="pt-32 pb-20 text-center min-h-screen">Product not found</div>;
  }

  const handleBuy = () => {
    toast.success("Dialihkan ke Pembayaran", {
      description: "Memproses transaksi aman melalui Escrow..."
    });
    // Normally would route to checkout page
  };

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Image */}
          <div className="rounded-3xl overflow-hidden glass-dark border border-white/5 relative aspect-square md:aspect-auto md:h-[600px]">
            <img 
              src={product.image || "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop"} 
              alt={product.title}
              className="w-full h-full object-cover"
            />
            {product.verified && (
              <div className="absolute top-4 right-4 bg-secondary text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-xl shadow-secondary/20">
                <Shield className="w-4 h-4 fill-white flex-shrink-0" />
                Verified Escrow
              </div>
            )}
            <div className="absolute top-4 left-4 glass px-3 py-1 rounded-lg text-xs font-bold text-white uppercase tracking-wider">
              {product.game}
            </div>
          </div>

          {/* Details */}
          <div>
            <div className="mb-6 border-b border-white/10 pb-6">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{product.title}</h1>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-white/60 mb-6">
                <div className="flex items-center gap-1 text-accent">
                  <Star className="w-4 h-4 fill-accent" />
                  <span className="font-bold text-white">{product.rating || "5.0"}</span>
                  <span>(12 ulasan)</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <ShoppingBag className="w-4 h-4" />
                  <span>Terjual 64</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>Instant Delivery</span>
                </div>
              </div>

              <div className="bg-primary/10 border border-primary/20 rounded-2xl p-6">
                <p className="text-white/60 text-sm mb-1 uppercase tracking-widest font-bold">Harga</p>
                <div className="flex items-end gap-3 text-primary font-bold text-4xl">
                  Rp {product.price?.toLocaleString("id-ID")}
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4">Informasi Penjual</h3>
              <div className="glass-dark border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center font-bold text-lg border border-white/10">
                    {product.seller?.name ? product.seller.name.substring(0, 1) : "P"}
                  </div>
                  <div>
                    <h4 className="font-bold text-white flex items-center gap-1">
                      {product.seller?.name || "ProSeller_ID"}
                      <Shield className="w-4 h-4 text-secondary" />
                    </h4>
                    <p className="text-sm text-green-400">Online saat ini</p>
                  </div>
                </div>
                <button className="bg-white/5 hover:bg-white/10 text-white p-3 rounded-xl transition-colors border border-white/10 cursor-pointer">
                  <MessageCircle className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="mb-10">
              <h3 className="text-xl font-bold mb-4">Deskripsi</h3>
              <div className="text-white/60 leading-relaxed space-y-4 whitespace-pre-wrap text-sm border border-white/5 bg-white/5 p-6 rounded-2xl">
                {product.description || `Akun rawatan pribadi aman 100%. Login moonton sepaket (bisa ganti email).
                
Spesifikasi Singkat:
• Hero: 110
• Skin: 250+ (Ada 3 Legend, 5 Collector)
• Winrate: 65%+ Overall
• Rank Tertinggi: Mythical Immortal

Silakan chat untuk full screenshot dan detail lainnya. Transaksi via escrow DigiSecond dijamin aman.`}
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={handleBuy}
                className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Zap className="w-5 h-5 fill-white" />
                Beli Sekarang (Escrow)
              </button>
              <button 
                onClick={() => {
                  toast.success("Ditambahkan ke Keranjang");
                }}
                className="w-16 h-16 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-bold rounded-xl transition-all flex items-center justify-center cursor-pointer"
              >
                <ShoppingBag className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
