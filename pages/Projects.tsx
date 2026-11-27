import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Github, 
  ExternalLink, 
  Search, 
  Filter, 
  Code2, 
  User, 
  Sparkles,
  ArrowUpRight
} from "lucide-react";
import { projectService, Project } from "../services/projectService";
import Reveal from "../components/Reveal";

const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState("All");

  useEffect(() => {
    const fetchProjects = async () => {
      const data = await projectService.getAllProjects();
      setProjects(data);
      setFilteredProjects(data);
    };
    fetchProjects();
  }, []);

  useEffect(() => {
    const filtered = projects.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           p.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTag = selectedTag === "All" || p.tags.includes(selectedTag);
      return matchesSearch && matchesTag;
    });
    setFilteredProjects(filtered);
  }, [searchTerm, selectedTag, projects]);

  const allTags = ["All", ...new Set(projects.flatMap(p => p.tags))];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-500 pt-32 pb-24">
      {/* Background Decor */}
      <div className="fixed top-0 right-0 w-[800px] h-[800px] bg-indigo-500/5 blur-[150px] rounded-full -z-10" />
      <div className="fixed bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/5 blur-[120px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="max-w-3xl mb-16">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-black tracking-widest uppercase mb-6 ring-1 ring-indigo-100 dark:ring-indigo-500/20">
              <Code2 className="w-3.5 h-3.5" />
              <span>Innovation Lab</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter mb-6 leading-[0.9]">
              Advanced <span className="text-indigo-600 dark:text-indigo-500">Project</span> Showcase
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 font-medium max-w-2xl leading-relaxed">
              Explore the cutting-edge solutions built by our community members using AI, Machine Learning, and Data Science.
            </p>
          </Reveal>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row gap-6 mb-16 items-center justify-between">
          <Reveal>
            <div className="relative w-full md:w-[400px]">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
              <input 
                type="text" 
                placeholder="Search projects..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium shadow-sm"
              />
            </div>
          </Reveal>

          <Reveal>
            <div className="flex flex-wrap gap-2 justify-center">
              {allTags.slice(0, 6).map(tag => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 ${
                    selectedTag === tag 
                      ? "bg-indigo-600 text-white shadow-xl shadow-indigo-600/30 ring-2 ring-indigo-600/20"
                      : "bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border border-slate-100 dark:border-slate-800 hover:border-indigo-500/50"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                key={project._id}
                className="group relative bg-white dark:bg-slate-900/50 rounded-[2.5rem] overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:border-indigo-500/50 hover:-translate-y-2 transition-all duration-500"
              >
                {/* Project Image */}
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  {project.featured && (
                    <div className="absolute top-4 right-4 px-4 py-1.5 bg-indigo-600 text-white text-[10px] font-black rounded-full uppercase tracking-widest flex items-center gap-1.5 shadow-xl">
                      <Sparkles className="w-3 h-3" />
                      Featured
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-8">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-400 px-3 py-1 bg-indigo-50 dark:bg-indigo-500/10 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-3 group-hover:text-indigo-600 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed mb-6 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                        <User className="w-4 h-4 text-slate-500" />
                      </div>
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                        {project.author}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      {project.githubUrl && (
                        <a 
                          href={project.githubUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl hover:bg-slate-900 hover:text-white dark:hover:bg-indigo-600 dark:hover:text-white transition-all shadow-sm"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                      {project.demoUrl && (
                        <a 
                          href={project.demoUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="p-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-600/20"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-24">
            <Reveal>
              <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">No projects found</h3>
              <p className="text-slate-500 dark:text-slate-400">Try adjusting your search or filters.</p>
            </Reveal>
          </div>
        )}

        {/* Submision CTA */}
        <Reveal>
          <div className="mt-24 p-12 bg-gradient-to-br from-indigo-600/10 to-purple-600/10 border border-indigo-200/50 dark:border-indigo-500/20 rounded-[3rem] text-center relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">Have an amazing project?</h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10 font-medium">
                We're always looking to showcase the hard work of our members. Suggest your project to be featured!
              </p>
              <button className="px-10 py-5 bg-indigo-600 text-white font-black rounded-2xl hover:scale-105 transition shadow-2xl shadow-indigo-600/30">
                Submit Your Project
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
};

export default Projects;
