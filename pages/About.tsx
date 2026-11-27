import React, { Suspense, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Points, PointMaterial } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";
import { motion } from "framer-motion";
import Reveal from "../components/Reveal";
import NeuralBackground from "../components/NeuralBackground";
import GlowCursor from "../components/GlowCursor";
import { achievementService } from "../services/achievementService";
import { eventService } from "../services/eventService";
import { Achievement, Event } from "../types";

/* ================= 3D DATA SPHERE ================= */

const DataSphere = () => {
  const points = random.inSphere(new Float32Array(6000), { radius: 1.5 });

  return (
    <Points positions={points} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#6366f1"
        size={0.015}
        sizeAttenuation
        depthWrite={false}
      />
    </Points>
  );
};

/* ================= ABOUT PAGE ================= */

import { dashboardService, DashboardStats } from "../services/dashboardService";

const About: React.FC = () => {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const achs = await achievementService.getAllAchievements();
      setAchievements(achs);
      const evs = await eventService.getAllEvents();
      setEvents(evs);
      const s = await dashboardService.getStats();
      setStats(s);
    };
    fetchData();
  }, []);

  const statsData = [
    { value: stats ? `${stats.team.count}+` : '80+',  label: 'Active Members',    icon: '👥', color: 'from-indigo-500 to-purple-500' },
    { value: stats ? `${stats.events.count}+` : '20+',  label: 'Events Hosted',     icon: '🎯', color: 'from-blue-500 to-cyan-500' },
    { value: '5',    label: 'Specialized Teams',  icon: '⚡', color: 'from-emerald-500 to-teal-500' },
    { value: '2017', label: 'Year Founded',       icon: '🏛️', color: 'from-amber-500 to-orange-500' },
  ];

  return (
    <>
      <NeuralBackground />

      {/* ✅ FIXED ROOT */}
      <div className="bg-white text-black dark:bg-slate-950 dark:text-white overflow-hidden">

        {/* ================= HERO ================= */}

        <section className="relative h-screen flex items-center justify-center">
          <Canvas camera={{ position: [0, 0, 3] }}>
            <Suspense fallback={null}>
              <DataSphere />
              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.6} />
            </Suspense>
          </Canvas>

          <div className="absolute text-center px-6">
            <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
              About DATUM
            </h1>

            <p className="mt-6 max-w-2xl mx-auto text-slate-600 dark:text-slate-300 text-lg">
              The official Data Analytics & Data Science society of
              GLA University, empowering students to build the future with data.
            </p>
          </div>
        </section>

        {/* ================= WHO WE ARE ================= */}

        <section className="py-28 max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="text-4xl font-bold mb-8 text-indigo-500"
              >
                Who We Are
              </motion.h2>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="space-y-5 text-slate-600 dark:text-slate-300 text-lg leading-relaxed"
              >
                <p>
                  <strong className="text-slate-900 dark:text-white">DATUM</strong> is the technical wing of the Computer Society <strong className="text-indigo-500">ABACUS</strong>,
                  operating under the Department of Computer Engineering &amp; Applications at
                  <strong className="text-slate-900 dark:text-white"> GLA University, Mathura</strong>.
                </p>
                <p>
                  Founded in <strong className="text-indigo-500">2017</strong>, DATUM is a student-led community dedicated to
                  fostering excellence in Data Analytics, Data Science, Machine Learning, and Artificial Intelligence.
                  We bridge the gap between classroom theory and the complex, fast-paced requirements of the modern data industry.
                </p>
                <p>
                  With <strong className="text-indigo-500">{stats ? `${stats.team.count}+` : '80+'} active members</strong>, <strong className="text-indigo-500">{stats ? `${stats.events.count}+` : '20+'} events hosted</strong>,
                  and partnerships with industry leaders, DATUM has grown into one of the most active technical societies at GLA University.
                </p>
              </motion.div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-5">
              {statsData.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white dark:bg-white/5 backdrop-blur-lg border border-gray-200 dark:border-white/10 p-6 rounded-2xl text-center shadow-lg hover:shadow-xl transition-shadow"
                >
                  <span className="text-3xl mb-2 block">{stat.icon}</span>
                  <span className={`text-3xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                    {stat.value}
                  </span>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= MISSION & VISION ================= */}
        <section className="py-28 px-6">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
            <Reveal>
              <div className="p-10 rounded-[3rem] bg-indigo-600 text-white shadow-2xl shadow-indigo-500/20 relative overflow-hidden group">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
                <h3 className="text-3xl font-black mb-6">Our Mission</h3>
                <p className="text-indigo-100 text-lg leading-relaxed font-medium">
                  To cultivate a vibrant ecosystem where students master the art of data-driven decision-making, 
                  fostering innovation that addresses real-world challenges through technical excellence and collaborative research.
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="p-10 rounded-[3rem] bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl relative overflow-hidden group">
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-500/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
                <h3 className="text-3xl font-black mb-6 text-slate-900 dark:text-white">Our Vision</h3>
                <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed font-medium">
                  To be the global benchmark for student-led technical societies, 
                  pioneering the next generation of AI and Data Science solutions that shape a better, data-empowered future for all.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ================= OUR TEAMS ================= */}

        <section className="py-28 bg-slate-100 dark:bg-slate-900 px-6">
          <h2 className="text-4xl font-bold text-center mb-6 text-indigo-500">
            Our Teams
          </h2>
          <p className="text-center text-slate-500 dark:text-slate-400 mb-16 max-w-2xl mx-auto">
            Five specialized teams working together to drive innovation and community growth.
          </p>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
            {[
              { name: 'Tech Team',                icon: '💻', desc: 'Building products, APIs, and AI-powered solutions' },
              { name: 'Event Management',         icon: '🎪', desc: 'Organizing hackathons, workshops, and meetups' },
              { name: 'Media & Video Editing',    icon: '🎬', desc: 'Visual storytelling and brand communications' },
              { name: 'Design Team',              icon: '🎨', desc: 'UI/UX design, branding, and creative assets' },
              { name: 'PR Team (DACC)',           icon: '🤝', desc: 'Public relations and corporate alumni connect' },
            ].map((team, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-white/5 backdrop-blur-lg border border-gray-200 dark:border-white/10
                p-6 rounded-2xl shadow-lg text-center"
              >
                <span className="text-4xl mb-4 block">{team.icon}</span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
                  {team.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {team.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================= OBJECTIVES ================= */}

        <section className="py-28 px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-indigo-500">
            Our Objectives
          </h2>

          <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
            {[
              {
                icon: '🎓',
                title: "Career Awareness",
                desc: "Organizing workshops, seminars and events to introduce students to exciting careers in Data Science, AI, and Analytics."
              },
              {
                icon: '🔬',
                title: "Practical & Research Exposure",
                desc: "Providing structured guidance, study paths and real-world experience in solving socio-economic and health-based data models."
              },
              {
                icon: '🛠️',
                title: "Skill Development",
                desc: "Enhancing hands-on expertise in Data Mining, Data Wrangling, Visualization, Machine Learning, and Deep Learning."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white dark:bg-white/5 backdrop-blur-lg border border-gray-200 dark:border-white/10
                p-10 rounded-2xl shadow-xl"
              >
                <span className="text-4xl mb-4 block">{item.icon}</span>
                <h3 className="text-xl font-bold mb-4 text-indigo-500">
                  {item.title}
                </h3>

                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================= CORE DOMAINS ================= */}

        <section className="py-28 bg-slate-100 dark:bg-slate-900 px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-indigo-500">
            Core Domains
          </h2>

          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { name: "Data Mining",         icon: '⛏️',  desc: 'Extracting patterns from large datasets' },
              { name: "Data Wrangling",      icon: '🔧', desc: 'Cleaning and transforming raw data' },
              { name: "Data Visualization",  icon: '📊', desc: 'Creating visual representations of data' },
              { name: "Machine Learning",    icon: '🧠', desc: 'Building predictive and intelligent models' },
            ].map((domain, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.08 }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white dark:bg-white/5 backdrop-blur-lg border border-gray-200 dark:border-white/10
                p-8 rounded-xl text-center"
              >
                <span className="text-3xl mb-3 block">{domain.icon}</span>
                <p className="text-lg font-semibold text-slate-700 dark:text-slate-200 mb-2">
                  {domain.name}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{domain.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================= PAST EVENTS HIGHLIGHT ================= */}

        <section className="py-28 px-6 max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-6 text-indigo-500">
            Event Highlights
          </h2>
          <p className="text-center text-slate-500 dark:text-slate-400 mb-16 max-w-2xl mx-auto">
            From hackathons to workshops, here's a glimpse of what we've done.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.slice(0, 6).map((event, i) => (
              <motion.div
                key={event._id || event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                viewport={{ once: true }}
                className="p-6 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <span className="text-3xl">🎯</span>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white">{event.title}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{new Date(event.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</p>
                    <span className="inline-block mt-2 px-3 py-1 bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-bold rounded-full">
                      {event.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================= TIMELINE ================= */}

        <section className="py-28 px-6 max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-4">
              Our Journey
            </h2>
            <p className="text-slate-400 text-lg max-w-md mx-auto">
              A timeline of excellence, growth, and data-driven milestones.
            </p>
            <div className="w-24 h-1.5 bg-indigo-500 mx-auto rounded-full mt-6" />
          </div>

          <div className="space-y-12 max-w-4xl mx-auto">
            {achievements.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="relative group bg-white dark:bg-slate-900/50 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 transition-all shadow-sm hover:shadow-xl"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <div className="text-4xl font-black text-indigo-600 dark:text-indigo-500 opacity-20 group-hover:opacity-100 transition-opacity">
                    {item.year}
                  </div>
                  <div className="h-0.5 md:h-8 w-8 md:w-0.5 bg-indigo-100 dark:bg-indigo-900/50" />
                  <div>
                    <h4 className="text-xl font-black text-slate-900 dark:text-white mb-2">
                      {item.title}
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================= CTA ================= */}

        <section className="py-28 text-center bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800">
          <h2 className="text-4xl font-bold mb-6 text-white">
            Join The Data Revolution
          </h2>

          <p className="text-indigo-100 mb-8 max-w-lg mx-auto">
            Be a part of DATUM — 80+ members strong — and build the future of data-driven innovation at GLA University.
          </p>

          <Link to="/join" className="inline-block px-8 py-4 bg-white text-indigo-600 hover:bg-indigo-50 rounded-xl font-bold transition">
            Become a Member
          </Link>
        </section>

      </div>
    </>
  );
};

export default About;