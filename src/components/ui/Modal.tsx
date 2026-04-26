import React from "react";
import { X, ShoppingCart, LogIn } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  type: "login" | "cart" | "default";
}

export const Modal = ({ isOpen, onClose, title, type }: ModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md z-[101] p-4"
          >
            <div className="glass-dark border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative">
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  {type === "cart" && <ShoppingCart className="w-5 h-5 text-primary" />}
                  {type === "login" && <LogIn className="w-5 h-5 text-primary" />}
                  {title}
                </h3>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6">
                {type === "login" && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-white/60 mb-1">Email</label>
                      <input
                        type="email"
                        placeholder="admin@digisecond.id"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-white/60 mb-1">Password</label>
                      <input
                        type="password"
                        placeholder="••••••••"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                      />
                    </div>
                    <button 
                      onClick={onClose}
                      className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-xl mt-4 transition-all"
                    >
                      Sign In
                    </button>
                    <p className="text-center text-xs text-white/40 mt-4">
                      Demo mode: Sign in logic is mocked.
                    </p>
                  </div>
                )}

                {type === "cart" && (
                  <div className="text-center py-8">
                    <ShoppingCart className="w-16 h-16 text-white/10 mx-auto mb-4" />
                    <p className="text-white/60 mb-6">Keranjang Anda masih kosong.</p>
                    <button 
                      onClick={onClose}
                      className="bg-white/5 hover:bg-white/10 text-white font-medium py-2 px-6 rounded-xl transition-all border border-white/10"
                    >
                      Mulai Belanja
                    </button>
                  </div>
                )}

                {type === "default" && (
                  <div className="py-8 text-center">
                    <p className="text-white/60">Fitur ini sedang dalam pengembangan.</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
