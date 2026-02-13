"use client";

import { motion } from "framer-motion";
import { Film, Sparkles, Play, TrendingUp } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-12 md:pt-32 md:pb-20">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent-red/5 rounded-full blur-[120px]" />
        <div className="absolute top-40 right-20 w-96 h-96 bg-accent-purple/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-10 left-1/2 w-64 h-64 bg-accent-indigo/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-red/10 border border-accent-red/20 text-accent-red text-sm font-medium mb-6"
          >
            <Sparkles className="w-4 h-4" />
            Premium Entertainment Hub
          </motion.div>

          {/* Main Title */}
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-wider text-glow mb-4">
            <span className="bg-gradient-to-r from-white via-white to-text-secondary bg-clip-text text-transparent">
              DILLZY
            </span>{" "}
            <span className="bg-gradient-to-r from-accent-red to-accent-purple bg-clip-text text-transparent">
              MOVIES
            </span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="font-heading text-lg sm:text-xl md:text-2xl text-text-secondary max-w-2xl mx-auto mb-8 font-light"
          >
            Your ultimate destination for{" "}
            <span className="text-white font-medium">Hollywood</span>,{" "}
            <span className="text-white font-medium">Bollywood</span>,{" "}
            <span className="text-accent-red font-medium">Netflix</span> &{" "}
            <span className="text-accent-blue font-medium">Prime Video</span>{" "}
            content
          </motion.p>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-6 md:gap-10"
          >
            {[
              { icon: Film, label: "Movies", value: "500+" },
              { icon: Play, label: "Series", value: "200+" },
              { icon: TrendingUp, label: "Qualities", value: "4K" },
            ].map((stat, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-5 py-3 rounded-xl glass-card"
              >
                <stat.icon className="w-5 h-5 text-accent-red" />
                <div className="text-left">
                  <div className="text-lg font-bold font-heading">
                    {stat.value}
                  </div>
                  <div className="text-xs text-text-muted">{stat.label}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
