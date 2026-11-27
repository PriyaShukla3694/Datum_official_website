import React, { useEffect, useState } from "react";
import Hero from "../components/Hero";
import { Link } from "react-router-dom";
import VideoCarousel from "../components/VideoCarousel";
import AboutSummary from "../components/AboutSummary";
import { Code2, Users, TrendingUp, BookOpen } from 'lucide-react';
import Reveal from "../components/Reveal";
import MemberSpotlight from "../components/MemberSpotlight";
import PlacedSeniors from "../components/PlacedSeniors";
import FeaturedEvent from "../components/FeaturedEvent";
import { featureService, Feature } from '../services/featureService';

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-6 h-6 text-indigo-400" />,
  BookOpen: <BookOpen className="w-6 h-6 text-blue-400" />,
  Users: <Users className="w-6 h-6 text-emerald-400" />,
  TrendingUp: <TrendingUp className="w-6 h-6 text-rose-400" />,
};

const Home: React.FC = () => {
  const [features, setFeatures] = useState<Feature[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatures = async () => {
      const data = await featureService.getAllFeatures();
      setFeatures(data);
      setLoading(false);
    };
    fetchFeatures();
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300">

      <div className="pt-28 bg-white dark:bg-slate-950">
        <Hero />
      </div>

      <Reveal>
        <FeaturedEvent />
      </Reveal>

      <Reveal>
        <VideoCarousel />
      </Reveal>

      {/* ═══════════ STATS ═══════════ */}
      <Reveal>
        <section className="py-24 bg-white dark:bg-slate-950 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { label: "Active Members", value: "80+", color: "from-indigo-600 to-indigo-400" },
                { label: "Events Hosted", value: "20+",  color: "from-indigo-500 to-purple-500" },
                { label: "Partner Companies", value: "10+", color: "from-purple-600 to-purple-400" },
                { label: "Projects Built", value: "40+", color: "from-indigo-600 to-purple-500" },
              ].map((stat, i) => (
                <div key={i} className="text-center p-8 rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 shadow-sm">
                  <span className={`text-4xl md:text-5xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                    {stat.value}
                  </span>
                  <p className="text-sm font-bold text-slate-500 dark:text-slate-400 mt-2 uppercase tracking-widest">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-slate-50 dark:bg-slate-900/50">
          <PlacedSeniors />
        </section>
      </Reveal>

      <Reveal>
        <MemberSpotlight />
      </Reveal>

      <Reveal>
        <section className="py-28 bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-6">

            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tight">
                Why Join <span className="text-indigo-600">Datum?</span>
              </h2>
              <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-2xl mx-auto text-lg font-medium">
                Everything you need to accelerate your journey from student to data professional.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className="group p-10 rounded-3xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-2 transition-all duration-500"
                >
                  <div className="mb-6 group-hover:scale-110 transition-transform bg-white dark:bg-slate-800 w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg border border-slate-100 dark:border-slate-700">
                    {iconMap[feature.iconName] || <Code2 className="w-6 h-6 text-indigo-400" />}
                  </div>

                  <h3 className="font-black mt-6 text-xl text-slate-900 dark:text-white tracking-tight">
                    {feature.title}
                  </h3>

                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-3 leading-relaxed font-medium">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>
      </Reveal>

      <div className="bg-slate-50 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800">
        <AboutSummary />
      </div>

      <Reveal>
        <section className="py-32 bg-indigo-600 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 opacity-90" />
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent_70%)]" />
          
          <div className="max-w-4xl mx-auto px-6 relative z-10">
            <h2 className="text-5xl md:text-6xl font-black mb-6 tracking-tight">
              Ready to transform your data career?
            </h2>

            <p className="text-indigo-100 text-xl mb-10 font-medium">
              Join the fastest growing student data community.
            </p>

            <Link to="/join">
              <button className="px-10 py-5 bg-white text-indigo-600 font-black rounded-2xl hover:scale-105 transition shadow-2xl shadow-white/20 active:scale-95">
                Join Community
              </button>
            </Link>
          </div>
        </section>
      </Reveal>

    </div>
  );
};

export default Home;