import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Trophy, Quote, ArrowRight, ExternalLink, Award } from "lucide-react";
import { spotlightService, Spotlight } from "../services/spotlightService";
import Reveal from "./Reveal";

const MemberSpotlight: React.FC = () => {
  const [spotlight, setSpotlight] = useState<Spotlight | null>(null);

  useEffect(() => {
    const fetchSpotlight = async () => {
      const data = await spotlightService.getSpotlight();
      setSpotlight(data);
    };
    fetchSpotlight();
  }, []);

  if (!spotlight) return null;

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 blur-[120px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2.5 bg-amber-500/10 rounded-xl">
              <Trophy className="w-6 h-6 text-amber-500" />
            </div>
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-500 mb-1">
                Spotlight
              </h4>
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tighter">
                Member of <span className="text-indigo-600">the Month</span>
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Image & Achievement Card */}
          <div className="lg:col-span-5 relative group">
            <Reveal>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500 to-purple-500 opacity-20 blur-2xl rounded-[3rem] group-hover:opacity-30 transition-opacity" />
                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl bg-white dark:bg-slate-900">
                  <img
                    src={spotlight.image}
                    alt={spotlight.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-6 left-6">
                    <div className="px-4 py-2 bg-black/40 backdrop-blur-md border border-white/20 rounded-full text-white text-[10px] font-black uppercase tracking-widest">
                      {spotlight.month}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Details & Content */}
          <div className="lg:col-span-7 space-y-8">
            <Reveal>
              <div className="space-y-4">
                <h3 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tight">
                  {spotlight.name}
                </h3>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-bold text-sm">
                  <Award className="w-4 h-4" />
                  {spotlight.role}
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="relative p-8 rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl group">
                <Quote className="absolute -top-4 -left-4 w-12 h-12 text-indigo-500/20 rotate-180" />
                <p className="text-xl md:text-2xl font-bold text-slate-700 dark:text-slate-300 leading-relaxed italic">
                  "{spotlight.quote}"
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-4 ml-1">
                    Major Achievement
                  </h4>
                  <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                    {spotlight.achievement}
                  </p>
                </div>

                <div className="flex gap-4 pt-4">
                  <button className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black rounded-2xl flex items-center gap-2 hover:scale-105 transition active:scale-95 shadow-xl">
                    Full Profile <ArrowRight className="w-5 h-5" />
                  </button>
                  <button className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition shadow-lg">
                    <ExternalLink className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MemberSpotlight;
