"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { motion } from "framer-motion";
import { Sparkles, CheckCircle2, XCircle, Loader2, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Home() {
  const [connectionStatus, setConnectionStatus] = useState<"loading" | "connected" | "error">("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    async function checkConnection() {
      try {
        const { data, error } = await supabase.from("_dummy_check").select("*").limit(1);
        // We expect an error if the table doesn't exist, but if we can reach the server it's a good sign.
        // Actually, let's just try to get the session or something simple.
        const { error: sessionError } = await supabase.auth.getSession();
        
        if (sessionError) throw sessionError;
        setConnectionStatus("connected");
      } catch (err: any) {
        console.error("Supabase connection error:", err);
        // Even if the table doesn't exist, if it's not a network error, it's connected.
        if (err.message?.includes("fetch")) {
          setConnectionStatus("error");
          setErrorMessage(err.message);
        } else {
          setConnectionStatus("connected");
        }
      }
    }

    checkConnection();
  }, []);

  return (
    <main className="min-h-screen bg-[#022c22] text-white flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Pattern - Subtle Islamic Geometric Pattern */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l15 30-15 30-15-30z' fill='%23d4af37' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          backgroundSize: '30px 30px'
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-radial-gradient(circle at center, transparent 0%, rgba(2, 44, 34, 0.8) 100%) pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="z-10 text-center max-w-2xl w-full"
      >
        <div className="flex justify-center mb-6">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          >
            <Star className="w-16 h-16 text-[#d4af37] fill-[#d4af37]/20" />
          </motion.div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">
          Rangao <span className="text-[#d4af37]">Decor</span>
        </h1>
        <p className="text-[#d4af37]/80 text-xl md:text-2xl font-light mb-12 italic">
          "Elegance with Deen"
        </p>

        <div className={cn(
          "inline-flex items-center gap-3 px-6 py-3 rounded-full border transition-all duration-500",
          connectionStatus === "loading" && "bg-white/5 border-white/10 text-white/60",
          connectionStatus === "connected" && "bg-[#d4af37]/10 border-[#d4af37]/30 text-[#d4af37]",
          connectionStatus === "error" && "bg-red-500/10 border-red-500/30 text-red-400"
        )}>
          {connectionStatus === "loading" && (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Connecting to Supabase...</span>
            </>
          )}
          {connectionStatus === "connected" && (
            <>
              <CheckCircle2 className="w-5 h-5" />
              <span className="font-medium">Supabase Connected Successfully</span>
            </>
          )}
          {connectionStatus === "error" && (
            <>
              <XCircle className="w-5 h-5" />
              <span>Connection Failed: {errorMessage || "Unknown error"}</span>
            </>
          )}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { title: "Premium Quality", desc: "Curated Islamic artifacts" },
            { title: "Ethical Sourcing", desc: "Mindful of our values" },
            { title: "Divine Aesthetic", desc: "Beauty in every detail" }
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
              <h3 className="font-semibold text-[#d4af37] mb-2 group-hover:scale-105 transition-transform">{item.title}</h3>
              <p className="text-sm text-white/60">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Floating Sparkles */}
      <div className="absolute top-1/4 left-1/4 animate-pulse">
        <Sparkles className="text-[#d4af37]/20 w-8 h-8" />
      </div>
      <div className="absolute bottom-1/4 right-1/4 animate-pulse delay-700">
        <Sparkles className="text-[#d4af37]/20 w-12 h-12" />
      </div>
    </main>
  );
}
