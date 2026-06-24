import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PROJECTS } from "../data";
import { ArrowUpRight, CheckCircle, Tag, Wallet, Sparkles } from "lucide-react";

export default function Projects() {
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Extract all tags for filtering
  const allTags = ["All", "Fintech", "Web App", "Automation", "Offline-first"];

  const filteredProjects = selectedTag === "All"
    ? PROJECTS
    : PROJECTS.filter(p => p.tags.some(t => t.toLowerCase() === selectedTag.toLowerCase()) || p.category.toLowerCase().includes(selectedTag.toLowerCase()));

  return (
    <section id="projects" className="py-24 px-4 md:px-8 bg-black text-white relative">
      {/* Background visual accents */}
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-neutral-900/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-neutral-900 pb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DEDBC8] animate-ping" />
              <span className="font-mono text-xs text-[#DEDBC8] uppercase tracking-widest">Recent Case Studies</span>
            </div>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-[#E1E0CC]">
              Our Digital <span className="font-serif italic font-normal text-[#DEDBC8]">Craft</span>
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm max-w-xl">
              We focus on building flawless interfaces with custom-tailored database design, delivering maximum value at minimal cost.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`text-xs font-sans px-4 py-2 rounded-full border transition-all duration-300 cursor-pointer ${
                  selectedTag === tag
                    ? "bg-[#DEDBC8] text-black border-[#DEDBC8] font-semibold"
                    : "bg-transparent text-gray-400 border-neutral-900 hover:text-white hover:border-neutral-700"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group bg-[#101010] border border-neutral-900/80 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-500 hover:border-neutral-800 hover:shadow-2xl hover:shadow-black"
            >
              
              {/* Geometric visual generator for mockup / image replacement */}
              <div className={`relative h-64 sm:h-72 w-full bg-gradient-to-br ${project.imageColor} p-6 flex flex-col justify-between overflow-hidden border-b border-neutral-900/60`}>
                
                {/* Real image background if provided */}
                {project.imageUrl && (
                  <img 
                    src={project.imageUrl}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity duration-700 z-0"
                    referrerPolicy="no-referrer"
                  />
                )}

                {/* Dark gradient shadow to preserve typography readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-0 pointer-events-none" />

                {/* Overlay grid lines for aesthetic tech feeling */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none z-10" />
                <div className="bg-noise absolute inset-0 opacity-[0.05] pointer-events-none z-10" />

                {/* Top of project card: Category & Year */}
                <div className="flex justify-between items-center z-20">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-black bg-[#DEDBC8] px-2.5 py-1 rounded-md">
                    {project.category}
                  </span>
                  <span className="text-[11px] font-mono text-[#E1E0CC]/80 bg-black/60 px-2 py-1 rounded border border-neutral-800">
                    {project.year}
                  </span>
                </div>

                {/* Simulated Web Application GUI Mockup inside the placeholder */}
                <div className="absolute bottom-4 left-6 right-6 h-36 bg-black/85 rounded-t-xl border-t border-x border-neutral-800/80 p-4 space-y-3 shadow-2xl transition-transform duration-500 group-hover:translate-y-2 z-20">
                  <div className="flex items-center justify-between border-b border-neutral-900 pb-2">
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-red-500/60" />
                      <span className="w-2 h-2 rounded-full bg-yellow-500/60" />
                      <span className="w-2 h-2 rounded-full bg-green-500/60" />
                    </div>
                    <span className="text-[8px] font-mono text-gray-500">{project.id}.cstack.ng</span>
                  </div>
                  
                  {/* Mock content */}
                  <div className="space-y-2">
                    <div className="h-3 w-3/4 bg-neutral-900 rounded" />
                    <div className="grid grid-cols-3 gap-2">
                      <div className="h-8 bg-neutral-900/60 rounded flex items-center justify-center">
                        <span className="text-[8px] font-mono text-emerald-500/90 font-bold">₦ SUCCESS</span>
                      </div>
                      <div className="h-8 bg-neutral-900/60 rounded flex items-center justify-center">
                        <span className="text-[8px] font-mono text-[#DEDBC8]">99.8% Speed</span>
                      </div>
                      <div className="h-8 bg-neutral-900/60 rounded flex items-center justify-center">
                        <span className="text-[8px] font-mono text-gray-500">API ACTIVE</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Huge savings banner (Highlight Cstack savings) */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black/90 border border-[#DEDBC8]/40 px-4 py-2.5 rounded-xl z-30 flex items-center gap-2 shadow-2xl backdrop-blur-md">
                  <Wallet className="w-4 h-4 text-[#DEDBC8]" />
                  <span className="text-xs font-bold text-[#E1E0CC] font-mono tracking-tight">
                    {project.savings}
                  </span>
                </div>
              </div>

              {/* Bottom Project details */}
              <div className="p-6 md:p-8 space-y-4 flex-grow flex flex-col justify-between">
                <div className="space-y-2">
                  {project.projectUrl ? (
                    <a 
                      href={project.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/title inline-block w-full"
                    >
                      <h4 className="text-xl sm:text-2xl font-sans font-bold text-[#E1E0CC] group-hover/title:text-white transition-colors flex items-center justify-between">
                        {project.title}
                        <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover/title:text-[#DEDBC8] group-hover/title:translate-x-1 group-hover/title:-translate-y-1 transition-all" />
                      </h4>
                    </a>
                  ) : (
                    <h4 className="text-xl sm:text-2xl font-sans font-bold text-[#E1E0CC] group-hover:text-white transition-colors flex items-center justify-between">
                      {project.title}
                      <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-[#DEDBC8] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                    </h4>
                  )}
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="text-[10px] font-mono text-gray-400 bg-neutral-900 border border-neutral-950 px-2.5 py-1 rounded">
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Key Deliverables highlights */}
                <div className="border-t border-neutral-900/80 mt-4 pt-4 grid grid-cols-2 gap-2 text-[11px] text-gray-400">
                  {project.features.map((feat, i) => (
                    <div key={i} className="flex gap-1.5 items-center">
                      <CheckCircle className="w-3.5 h-3.5 text-[#DEDBC8] shrink-0" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Explore live project link button if present */}
                {project.projectUrl && (
                  <div className="border-t border-neutral-900/60 pt-4 mt-2 flex justify-between items-center">
                    <a
                      href={project.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#DEDBC8] hover:text-white transition-colors group/link cursor-pointer"
                    >
                      <span>Explore Live System</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </a>
                    <span className="text-[10px] font-mono text-gray-500 uppercase">{project.id}.cstack</span>
                  </div>
                )}

              </div>
            </motion.div>
          ))}
        </div>

        {/* Global standards banner */}
        <div className="rounded-2xl border border-neutral-900 bg-gradient-to-r from-black via-zinc-950 to-[#101010] p-6 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="p-2.5 bg-neutral-900 rounded-lg border border-neutral-800">
              <Sparkles className="w-5 h-5 text-[#DEDBC8]" />
            </div>
            <div>
              <h5 className="text-sm font-bold text-[#E1E0CC]">Have a Custom System in Mind?</h5>
              <p className="text-xs text-gray-500">We construct customized fintech ledgers, secure APIs, and robust mobile layouts.</p>
            </div>
          </div>
          <button 
            onClick={() => {
              const el = document.getElementById("contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-xs font-mono tracking-wider font-semibold uppercase bg-neutral-900 hover:bg-neutral-800 text-[#E1E0CC] border border-neutral-800 hover:border-neutral-700 px-5 py-2.5 rounded-lg shrink-0 cursor-pointer"
          >
            Consult Our Team
          </button>
        </div>

      </div>
    </section>
  );
}
