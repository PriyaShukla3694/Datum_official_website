import React, { useState, useEffect } from "react";
import { Linkedin, Github, Users, X } from "lucide-react";
import { TEAMS } from "../constants";
import { teamService, TeamMember } from "../services/teamService";
import Reveal from "../components/Reveal";

/* ─────────────────────────────────────────
   Previous Council data
───────────────────────────────────────── */
// Previous Council data will be fetched from teamService and filtered by isActive: false

/* ─────────────────────────────────────────
   Floating dots — static data outside component
───────────────────────────────────────── */
const DOT_DATA = [
  { id:0,  w:8,  l:"4%",  t:"8%",  dur:"12s", del:"0s",   x:40,  y:30  },
  { id:1,  w:4,  l:"12%", t:"22%", dur:"9s",  del:"1.2s", x:-25, y:45  },
  { id:2,  w:6,  l:"23%", t:"60%", dur:"14s", del:"0.5s", x:35,  y:-40 },
  { id:3,  w:3,  l:"35%", t:"15%", dur:"10s", del:"2s",   x:-30, y:20  },
  { id:4,  w:9,  l:"48%", t:"75%", dur:"16s", del:"0s",   x:20,  y:-50 },
  { id:5,  w:4,  l:"58%", t:"35%", dur:"11s", del:"3s",   x:-40, y:35  },
  { id:6,  w:6,  l:"70%", t:"55%", dur:"13s", del:"1s",   x:30,  y:40  },
  { id:7,  w:3,  l:"82%", t:"20%", dur:"8s",  del:"2.5s", x:-20, y:-30 },
  { id:8,  w:7,  l:"90%", t:"80%", dur:"15s", del:"0.8s", x:25,  y:-25 },
  { id:9,  w:4,  l:"6%",  t:"45%", dur:"10s", del:"1.5s", x:50,  y:20  },
  { id:10, w:5,  l:"18%", t:"85%", dur:"12s", del:"3.5s", x:-35, y:-45 },
  { id:11, w:3,  l:"30%", t:"40%", dur:"9s",  del:"0.3s", x:20,  y:55  },
  { id:12, w:8,  l:"42%", t:"10%", dur:"17s", del:"2.2s", x:-45, y:30  },
  { id:13, w:4,  l:"55%", t:"90%", dur:"11s", del:"1s",   x:30,  y:-35 },
  { id:14, w:6,  l:"65%", t:"25%", dur:"13s", del:"4s",   x:-25, y:45  },
  { id:15, w:3,  l:"75%", t:"70%", dur:"10s", del:"0.7s", x:40,  y:-20 },
  { id:16, w:9,  l:"88%", t:"45%", dur:"14s", del:"2s",   x:-30, y:35  },
  { id:17, w:4,  l:"50%", t:"50%", dur:"8s",  del:"1.8s", x:25,  y:25  },
  { id:18, w:5,  l:"95%", t:"15%", dur:"11s", del:"3s",   x:-20, y:-40 },
  { id:19, w:3,  l:"2%",  t:"70%", dur:"9s",  del:"0.4s", x:45,  y:30  },
  { id:20, w:7,  l:"38%", t:"95%", dur:"15s", del:"1.3s", x:-40, y:-30 },
  { id:21, w:4,  l:"62%", t:"5%",  dur:"12s", del:"2.8s", x:30,  y:50  },
  { id:22, w:5,  l:"78%", t:"88%", dur:"10s", del:"0.6s", x:-35, y:20  },
  { id:23, w:3,  l:"15%", t:"50%", dur:"13s", del:"3.2s", x:20,  y:-45 },
  { id:24, w:6,  l:"45%", t:"30%", dur:"9s",  del:"1.7s", x:-25, y:35  },
];

const FloatingDots: React.FC = () => (
  <div style={{ position:"absolute", inset:0, overflow:"hidden", pointerEvents:"none", zIndex:0 }}>
    {DOT_DATA.map((d) => (
      <div key={d.id} style={{
        position: "absolute",
        width: d.w,
        height: d.w,
        left: d.l,
        top: d.t,
        borderRadius: "50%",
        background: "#818cf8",
        opacity: d.w >= 8 ? 0.55 : d.w >= 6 ? 0.4 : d.w >= 4 ? 0.28 : 0.18,
        animation: `dot${d.id} ${d.dur} ${d.del} ease-in-out infinite alternate`,
      }} />
    ))}
    <style>{DOT_DATA.map((d) =>
      `@keyframes dot${d.id}{0%{transform:translate(0,0)}100%{transform:translate(${d.x}px,${d.y}px)}}`
    ).join("")}</style>
  </div>
);

/* ─────────────────────────────────────────
   Main component
───────────────────────────────────────── */
const Team: React.FC = () => {
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [councilView, setCouncilView] = useState<'current' | 'previous'>('current');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  useEffect(() => {
    const fetchTeam = async () => {
      const data = await teamService.getAllTeamMembers();
      setTeamMembers(data);
    };
    fetchTeam();
  }, []);

  const toggleCard = (id: string) => {
    setActiveCard((prev) => (prev === id ? null : id));
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300">

      {/* ── Hero header ── */}
      <Reveal>
        <section className="py-24 text-center border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4">

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full 
            bg-indigo-100 dark:bg-indigo-500/10 
            text-indigo-600 dark:text-indigo-400 
            text-xs font-bold mb-6">
              <Users className="w-3 h-3" />
              Core Collective
            </div>

            <h1 className="text-5xl font-black text-slate-900 dark:text-white mb-4">
              Meet The DATUM Team
            </h1>

            <p className="text-slate-600 dark:text-slate-300 mb-10">
              The innovators, builders and community leaders behind DATUM.
            </p>

            {/* ── Council Tab Toggle ── */}
            <div className="inline-flex items-center gap-1 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
              <button
                onClick={() => setCouncilView('current')}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                  councilView === 'current'
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Current Council 2025
              </button>
              <button
                onClick={() => setCouncilView('previous')}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                  councilView === 'previous'
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Previous Council 2024
              </button>
            </div>

          </div>
        </section>
      </Reveal>

      {/* ── CURRENT COUNCIL ── */}
      {councilView === 'current' && (
        <div className="relative">
          <FloatingDots />

          {/* Leadership */}
          <Reveal>
            <section className="relative py-20 bg-slate-50 dark:bg-slate-900" style={{ zIndex: 1 }}>
              <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-14">
                  <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                    Leadership
                  </h2>
                  <div className="mt-3 mx-auto w-16 h-1 rounded-full bg-indigo-500" />
                </div>

                <div className="flex flex-wrap justify-center gap-8">
                  {teamMembers.filter(m => m.team === 'Core' && m.isHead && m.isActive).map((leader) => (
                    <div
                      key={leader._id || leader.name}
                      className="bg-white dark:bg-slate-800 rounded-3xl shadow-lg p-6 
                      flex flex-col items-center text-center w-full max-w-[260px]"
                    >
                      <img
                        src={leader.photoUrl}
                        alt={leader.name}
                        className="w-28 h-28 rounded-xl object-cover shadow mb-4"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            `https://ui-avatars.com/api/?name=${encodeURIComponent(leader.name)}&background=6366f1&color=fff&size=200`;
                        }}
                      />
                      <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                        {leader.name}
                      </h3>
                      <p className="text-indigo-600 dark:text-indigo-400 text-sm mb-2">
                        {leader.role}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-3">
                        {leader.bio}
                      </p>
                      <div className="flex justify-center gap-4 mt-4">
                        <a href={leader.linkedin} target="_blank" rel="noreferrer" className="hover:scale-110 transition text-slate-400 hover:text-indigo-500">
                          <Linkedin className="w-5 h-5" />
                        </a>
                        <a href={leader.github} target="_blank" rel="noreferrer" className="hover:scale-110 transition text-slate-400 hover:text-indigo-500">
                          <Github className="w-5 h-5" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </Reveal>

          {/* Teams sections */}
          {TEAMS.map((teamName) => {
            const heads = teamMembers.filter(
              (m) => m.team === teamName && m.isHead && m.isActive
            );
            const members = teamMembers.filter(
              (m) => m.team === teamName && !m.isHead && m.isActive
            );

            return (
              <Reveal key={teamName}>
                <section className="relative py-20 odd:bg-white even:bg-slate-50 dark:odd:bg-slate-950 dark:even:bg-slate-900" style={{ zIndex: 1 }}>
                  <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-14">
                      <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                        {teamName}
                      </h2>
                      <div className="mt-3 mx-auto w-16 h-1 rounded-full bg-indigo-500" />
                    </div>

                    {heads.length > 0 && (
                      <>
                        <p className="text-center text-xs font-bold uppercase tracking-widest text-indigo-500 mb-6">
                          Head &amp; Co‑Head
                        </p>
                        <div
                          className={`flex flex-wrap justify-center gap-8 mb-12 ${
                            heads.length === 1 ? "max-w-xs mx-auto" : ""
                          }`}
                        >
                          {heads.map((member) => (
                            <MemberCard
                              key={member._id || member.name}
                              member={member}
                              active={activeCard === (member._id || member.name)}
                              onToggle={toggleCard}
                            />
                          ))}
                        </div>
                      </>
                    )}

                    {members.length > 0 && (
                      <>
                        <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
                          Members
                        </p>
                        <div className="flex flex-wrap justify-center gap-8">
                          {members.map((member) => (
                            <MemberCard
                              key={member._id || member.name}
                              member={member}
                              active={activeCard === (member._id || member.name)}
                              onToggle={toggleCard}
                            />
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </section>
              </Reveal>
            );
          })}
        </div>
      )}

      {/* ── PREVIOUS COUNCIL 2024 ── */}
      {councilView === 'previous' && (
        <Reveal>
          <section className="py-20 bg-slate-50 dark:bg-slate-900 relative overflow-hidden">
            {/* Ambient glow */}
            <div className="absolute top-20 left-1/4 w-72 h-72 bg-indigo-600/8 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-20 right-1/4 w-72 h-72 bg-purple-600/8 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 relative z-10">
              <div className="text-center mb-16">
                <span className="inline-block px-4 py-1.5 rounded-full bg-amber-100 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 text-xs font-bold tracking-widest uppercase mb-4">
                  🏛️ Legacy
                </span>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">
                  Datum Council{' '}
                  <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                    2024
                  </span>
                </h2>
                <p className="text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
                  The leaders who built the foundation of Datum and set the stage for everything that followed.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {teamMembers.filter(m => !m.isActive).map((member) => (
                  <div
                    key={member._id || member.id}
                    className="council-card cursor-pointer rounded-2xl overflow-hidden shadow-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/50 group"
                    onClick={() => setLightboxImage(member.photoUrl || '')}
                  >
                    <div className="relative aspect-[3/4] overflow-hidden">
                      <img
                        src={member.photoUrl}
                        alt={member.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      {/* Name & role overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <h3 className="text-white font-bold text-sm md:text-base">{member.name}</h3>
                        <p className="text-indigo-300 text-xs font-medium">{member.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </Reveal>
      )}

      {/* ── Lightbox Modal ── */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
          onClick={() => setLightboxImage(null)}
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-6 right-6 z-10 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={lightboxImage}
            alt="Council Member"
            className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

    </div>
  );
};

/* ─────────────────────────────────────────
   MemberCard — ORIGINAL, UNTOUCHED
───────────────────────────────────────── */
type MemberCardProps = {
  member: TeamMember;
  active: boolean;
  onToggle: (id: string) => void;
};

const MemberCard: React.FC<MemberCardProps> = ({ member, active, onToggle }) => (
  <div
    className={`flip-card perspective cursor-pointer w-full max-w-[260px] ${
      active ? "active" : ""
    }`}
    onClick={() => onToggle(member._id || member.name)}
  >
    <div className="flip-inner relative h-[420px]">

      {/* Front */}
      <div className="flip-front absolute inset-0 bg-white dark:bg-slate-800 
      rounded-3xl shadow-lg p-6 flex flex-col items-center text-center">

        <img
          src={member.photoUrl}
          alt={member.name}
          className="w-28 h-28 rounded-xl object-cover shadow mb-4"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=6366f1&color=fff&size=200`;
          }}
        />

        <h3 className="font-bold text-lg text-slate-900 dark:text-white">
          {member.name}
        </h3>

        <p className="text-indigo-600 dark:text-indigo-400 text-sm mb-2">
          {member.role}
        </p>

        <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-3">
          {member.bio}
        </p>

        <span className="text-xs mt-auto text-slate-400">
          Tap / Hover to flip
        </span>
      </div>

      {/* Back */}
      <div className="flip-back absolute inset-0 bg-indigo-600 
      text-white rounded-3xl shadow-lg p-6 flex flex-col justify-center text-center">

        <h3 className="font-bold mb-4">Skills</h3>

        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {member.skills.map((skill: string, i: number) => (
            <span key={i} className="bg-white/20 px-3 py-1 rounded-full text-xs">
              {skill}
            </span>
          ))}
        </div>

        <div className="flex justify-center gap-4">
          <a
            href={member.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:scale-110 transition"
          >
            <Linkedin />
          </a>
          <a
            href={member.github}
            target="_blank"
            rel="noreferrer"
            className="hover:scale-110 transition"
          >
            <Github />
          </a>
        </div>

      </div>
    </div>
  </div>
);

export default Team;