import React from "react";
import { motion } from "framer-motion";
import { 
  Rocket, 
  Target, 
  Users, 
  Code, 
  Zap, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles 
} from "lucide-react";
import Reveal from "../components/Reveal";
import SectionDivider from "../components/SectionDivider";
import SuggestionForm from "../components/SuggestionForm";

const Join: React.FC = () => {
  const [isApplying, setIsApplying] = React.useState(false);

  const handleApply = () => {
    setIsApplying(true);
    setTimeout(() => {
      setIsApplying(false);
      alert("Application submitted! We will get back to you soon.");
    }, 1500);
  };
  const benefits = [
    {
      icon: <Code className="w-8 h-8 text-indigo-400" />,
      title: "Hands-on AI/ML",
      description: "Build real-world projects using industry-standard tools and datasets. From computer vision to LLMs.",
    },
    {
      icon: <Users className="w-8 h-8 text-blue-400" />,
      title: "Expert Networking",
      description: "Connect with seniors, alumni, and industry professionals from top tech companies.",
    },
    {
      icon: <Zap className="w-8 h-8 text-amber-400" />,
      title: "Exclusive Workshops",
      description: "Get early access to technical bootcamps, AI meetups, and certification tracks.",
    },
    {
      icon: <Target className="w-8 h-8 text-rose-400" />,
      title: "National Hackathons",
      description: "Form teams and participate in high-stakes competitions like Smart India Hackathon.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Join the Discord",
      description: "Our primary hub for announcements, resources, and collaboration.",
    },
    {
      number: "02",
      title: "Fill the Form",
      description: "Complete your profile to get your official membership ID.",
    },
    {
      number: "03",
      title: "Attend a Session",
      description: "Join our next weekly meet or technical workshop to get started.",
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-500 overflow-x-hidden pt-24">
      
      {/* ═══════════ HERO ═══════════ */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-indigo-500/10 dark:bg-indigo-500/15 blur-[120px] rounded-full -z-10" />
        
        <div className="max-w-7xl mx-auto text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-black tracking-widest uppercase mb-8">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Innovate with Us</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter leading-[0.9] mb-6">
              Empowering the <br />
              <span className="bg-gradient-to-r from-indigo-600 to-purple-500 bg-clip-text text-transparent">Data Leaders</span> of Tomorrow
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Join DATUM — the official Data Science society of GLA University. 
              Break into AI, master data analytics, and build the future with a community that cares.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={handleApply}
                disabled={isApplying}
                className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-black rounded-2xl flex items-center gap-2 transition-all hover:shadow-xl hover:shadow-indigo-500/20 hover:scale-105 disabled:opacity-70"
              >
                {isApplying ? "Processing..." : "Apply for Membership"} <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 font-bold rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-700 transition">
                Join Discord
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <SectionDivider />

      {/* ═══════════ WHY JOIN ═══════════ */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50 relative px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-4 italic">
              Why Join DATUM?
            </h2>
            <div className="w-20 h-1.5 bg-indigo-500 mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, i) => (
              <Reveal key={i}>
                <div className="group p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 h-full">
                  <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider flip />

      {/* ═══════════ HOW TO JOIN ═══════════ */}
      <section className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-8 tracking-tight">
                Your Journey <br />
                <span className="text-indigo-600">Starts Here.</span>
              </h2>
              <div className="space-y-10">
                {steps.map((step, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-indigo-600 text-white font-black flex items-center justify-center text-lg shadow-lg shadow-indigo-500/30">
                      {step.number}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                        {step.title}
                      </h3>
                      <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500 to-purple-500 opacity-20 blur-2xl rounded-[3rem] animate-pulse" />
              <div className="relative p-10 rounded-[3rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl">
                <Rocket className="w-12 h-12 text-indigo-500 mb-6" />
                <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-4">
                  Ready to Blast Off?
                </h3>
                <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
                  Membership applications for the 2026-27 session are now open. 
                  Don't miss your chance to be part of something big.
                </p>
                <ul className="space-y-3 mb-10">
                  {["Networking Events", "Research Access", "Mentorship"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm font-bold text-slate-700 dark:text-slate-200">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      {item}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={handleApply}
                  disabled={isApplying}
                  className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-black rounded-2xl transition-all active:scale-95 shadow-lg shadow-indigo-500/25 disabled:opacity-70"
                >
                  {isApplying ? "Processing..." : "Apply Now"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-slate-50 dark:bg-slate-900/30">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-4">
              Have an Idea?
            </h2>
            <p className="text-slate-500 dark:text-slate-400">
              Suggestions for events, improvements, or general feedback — we want to hear it all.
            </p>
          </div>
          <SuggestionForm />
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-slate-900 to-indigo-950 text-white text-center px-6">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-black mb-8">
            Got Questions?
          </h2>
          <p className="text-indigo-100/60 mb-10 max-w-xl mx-auto">
            Not sure if DATUM is for you? Reach out to us on Discord or visit our departmental office in AB1.
          </p>
          <div className="flex justify-center flex-wrap gap-4">
             <a href="mailto:datum@gla.ac.in" className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition">
               Email Us
             </a>
             <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition font-bold">
               FAQs
             </button>
          </div>
        </Reveal>
      </section>

    </div>
  );
};

export default Join;
