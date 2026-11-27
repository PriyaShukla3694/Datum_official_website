import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { placedSeniorService, PlacedSenior } from '../services/placedSeniorService';

const PlacedSeniors: React.FC = () => {
  const [seniors, setSeniors] = useState<PlacedSenior[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSeniors = async () => {
      const data = await placedSeniorService.getAllPlacedSeniors();
      setSeniors(data);
      setLoading(false);
    };
    fetchSeniors();
  }, []);

  // Duplicate the list to create a seamless infinite scroll effect
  const extendedSeniors = [...seniors, ...seniors];

  if (loading) return null;

  return (
    <section className="py-20 overflow-hidden relative">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-indigo-500/10 rounded-xl">
            <GraduationCap className="w-6 h-6 text-indigo-500" />
          </div>
          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-500">
            Success Stories
          </h4>
        </div>
        <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          Our Placed <span className="text-indigo-600">Seniors</span>
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-2xl">
          Celebrating the achievements of our members who have secured placements and internships at top companies.
        </p>
      </div>

      <div className="relative marquee-container">
        <div className="flex animate-marquee whitespace-nowrap gap-6 py-4">
          {extendedSeniors.map((senior, index) => (
            <div
              key={index}
              className="inline-flex flex-col items-center p-8 rounded-[3rem] bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-2 transition-all duration-300 min-w-[280px] md:min-w-[320px]"
            >
              <div className="relative w-36 h-36 md:w-44 md:h-44 mb-8 p-1 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500">
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-white dark:border-slate-900 bg-slate-100 dark:bg-slate-800">
                  <img
                    src={senior.image}
                    alt={senior.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white mb-3">
                {senior.name}
              </h3>
              
              <div className="flex items-center gap-2.5 px-5 py-2 rounded-full bg-indigo-500/5 border border-indigo-500/10">
                <Briefcase className="w-4 h-4 text-indigo-500" />
                <span className="text-sm font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                  {senior.company}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlacedSeniors;
