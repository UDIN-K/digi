import React from "react";
import { ShieldCheck, CheckCircle2, LockKeyhole, ArrowRightLeft } from "lucide-react";

export const Escrow = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-medium mb-6">
            <ShieldCheck className="w-5 h-5" />
            100% Aman & Terpercaya
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Sistem Escrow DigiSecond</h1>
          <p className="text-white/60 text-lg leading-relaxed">
            DigiSecond bertindak sebagai pihak ketiga (rekber) untuk mengamankan uang Anda sampai Anda menerima akun/item yang sesuai deskripsi.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {[
            {
              icon: <LockKeyhole className="w-8 h-8 text-blue-400" />,
              title: "1. Uang Ditahan",
              desc: "Pembeli mentransfer dana ke rekening resmi DigiSecond. Dana akan ditahan sementara."
            },
            {
              icon: <ArrowRightLeft className="w-8 h-8 text-yellow-400" />,
              title: "2. Serah Terima Aset",
              desc: "Penjual memberikan data akun/item ke pembeli untuk diamankan dan diverifikasi."
            },
            {
              icon: <CheckCircle2 className="w-8 h-8 text-green-400" />,
              title: "3. Transaksi Selesai",
              desc: "Setelah pembeli konfirmasi bahwa aset sesuai, dana diteruskan ke penjual."
            }
          ].map((step, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:scale-150 transition-transform duration-500">
                {step.icon}
              </div>
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/10">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>
              <p className="text-white/60 leading-relaxed text-sm">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
