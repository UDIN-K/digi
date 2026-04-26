import React from "react";
import { motion } from "motion/react";
import { Server, Activity, Globe, Cpu } from "lucide-react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const chartData = {
  labels: ["12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"],
  datasets: [
    {
      label: "Traffic (Req/min)",
      data: [450, 520, 480, 610, 590, 720, 680],
      borderColor: "rgb(59, 130, 246)",
      backgroundColor: "rgba(59, 130, 246, 0.5)",
      tension: 0.4,
    },
  ],
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: { mode: "index" as const, intersect: false },
  },
  scales: {
    y: { display: false },
    x: { display: false },
  },
};

export const ServerStatus = () => {
  return (
    <section className="py-20 bg-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-dark rounded-[2.5rem] p-8 md:p-12 border border-white/5 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Server className="w-64 h-64" />
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <div className="flex items-center gap-2 text-primary font-bold mb-4 italic">
                <Activity className="w-5 h-5 animate-pulse" />
                SYSTEM INFRASTRUCTURE
              </div>
              <h2 className="text-4xl font-bold text-white mb-6 leading-tight">
                Backend Tangguh, <br />
                Transaksi Tanpa <span className="text-primary italic">Lag</span>.
              </h2>
              <p className="text-white/60 mb-8 leading-relaxed">
                Platform kami berjalan di kluster server Ubuntu berperforma tinggi dengan optimasi Nginx Enterprise. Keamanan data dan kecepatan transaksi adalah prioritas utama kami.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <Cpu className="w-8 h-8 text-secondary mb-3" />
                  <h4 className="text-white font-bold">99.9% Uptime</h4>
                  <p className="text-white/40 text-xs">Ubuntu Server LTS</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <Globe className="w-8 h-8 text-primary mb-3" />
                  <h4 className="text-white font-bold">&lt; 100ms Latency</h4>
                  <p className="text-white/40 text-xs">Optimized Nginx Proxy</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="glass-dark rounded-3xl p-6 border border-white/10 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-white font-bold">Node Monitor</h3>
                    <p className="text-white/40 text-xs">Cluster: SG-01 (Singapore)</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-secondary">
                    <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                    Operational
                  </div>
                </div>

                <div className="h-48 relative mb-6">
                  <Line data={chartData} options={chartOptions} />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-sm">CPU Usage</span>
                    <span className="text-white font-medium text-sm">24%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "24%" }}
                      className="h-full bg-primary" 
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-sm">RAM Usage</span>
                    <span className="text-white font-medium text-sm">3.4 GB / 8 GB</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "42%" }}
                      className="h-full bg-secondary" 
                    />
                  </div>
                </div>
              </div>
              
              {/* Decorative Glow */}
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
