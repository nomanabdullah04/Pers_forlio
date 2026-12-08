import React, { useState } from 'react';
import { skillCategories } from '../data/portfolioData';
import {
  Code2,
  BrainCircuit,
  Sparkles,
  Cpu,
  Activity,
  GitBranch,
  Boxes,
  Database,
  Atom,
  Server,
  Box,
  Workflow,
  Terminal,
  Cloud,
  ArrowRight,
  ChevronRight,
  Layers,
  CheckCircle2
} from 'lucide-react';

const iconMap = {
  Code2,
  BrainCircuit,
  Sparkles,
  Cpu,
  Activity,
  GitBranch,
  Boxes,
  Database,
  Atom,
  Server,
  Box,
  Workflow,
  Terminal,
  Cloud,
  Layers
};

const stageIconMap = {
  'data-retrieval': Database,
  'ai-ml': BrainCircuit,
  'mlops': Workflow,
  'fullstack': Layers
};

export default function SkillsMatrix() {
  const [activeStageId, setActiveStageId] = useState(skillCategories[1]?.id || skillCategories[0].id);

  const activeStage = skillCategories.find((s) => s.id === activeStageId) || skillCategories[0];
  const ActiveStageIcon = stageIconMap[activeStage.id] || Cpu;

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#0C0C0E] via-[#09090B] to-[#0C0C0E]">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/4 -right-24 w-[460px] h-[460px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-24 w-[460px] h-[460px] bg-orange-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-950/60 border border-amber-400/25 text-amber-300 font-mono text-xs">
            <Workflow className="w-3.5 h-3.5 text-amber-400" />
            <span>02. ENGINEERING PIPELINE &amp; STACK</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Interactive AI &amp; Web <span className="text-gradient">Pipeline</span>
          </h2>

          <p className="text-slate-400 max-w-2xl text-xs sm:text-sm md:text-base leading-relaxed">
            An end-to-end systems architecture view — select any stage in the pipeline to inspect the frameworks, protocols, and production projects behind it.
          </p>
        </div>

        {/* Interactive 4-Stage Pipeline Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 relative">
          {skillCategories.map((stage, idx) => {
            const StageIcon = stageIconMap[stage.id] || Cpu;
            const isActive = stage.id === activeStageId;
            const hasNext = idx < skillCategories.length - 1;

            return (
              <div key={stage.id} className="relative flex items-stretch">
                <button
                  type="button"
                  onClick={() => setActiveStageId(stage.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between gap-3 cursor-pointer ${
                    isActive
                      ? 'bg-[#19150C] border-amber-400/60 shadow-[0_0_28px_rgba(245,158,11,0.18)] -translate-y-0.5'
                      : 'bg-[#12100B]/80 border-stone-800/90 hover:border-amber-500/35 hover:bg-[#16130D]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-md border ${
                        isActive
                          ? 'bg-amber-500/20 text-amber-300 border-amber-400/40'
                          : 'bg-stone-900 text-stone-400 border-stone-800'
                      }`}
                    >
                      STAGE {stage.stage}
                    </span>

                    <div
                      className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-amber-500/15 border-amber-400/50 text-amber-300'
                          : 'bg-stone-900 border-stone-800 text-stone-400'
                      }`}
                    >
                      <StageIcon className="w-4 h-4" />
                    </div>
                  </div>

                  <div>
                    <h3 className={`text-sm sm:text-base font-bold tracking-tight ${isActive ? 'text-white' : 'text-stone-200'}`}>
                      {stage.shortTitle}
                    </h3>
                    <p className="text-[11px] font-mono text-stone-400 mt-1 line-clamp-1">
                      {stage.badge}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-stone-800/80 text-[11px] font-mono">
                    <span className={isActive ? 'text-amber-400' : 'text-stone-500'}>
                      {isActive ? 'Inspecting stage' : 'Click to inspect'}
                    </span>
                    <ChevronRight
                      className={`w-3.5 h-3.5 transition-transform ${
                        isActive ? 'text-amber-400 translate-x-0.5' : 'text-stone-500'
                      }`}
                    />
                  </div>
                </button>

                {hasNext && (
                  <div className="hidden lg:flex items-center justify-center px-1 text-amber-500/40 pointer-events-none">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Active Stage Architecture Panel */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border-stone-800/90 space-y-6">
          {/* Stage Top Header + Data Flow Strip */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-stone-800/80">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-400/35 flex items-center justify-center text-amber-400 flex-shrink-0">
                <ActiveStageIcon className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono font-bold text-amber-400">
                    STAGE {activeStage.stage}
                  </span>
                  <span className="text-stone-600">•</span>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-stone-400">
                    {activeStage.badge}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {activeStage.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {activeStage.description}
                </p>
              </div>
            </div>

            {/* Stage Pipeline I/O Flow */}
            {activeStage.flowIO && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 lg:max-w-lg w-full font-mono text-[11px]">
                <div className="p-3 rounded-xl bg-stone-950/80 border border-stone-800/90">
                  <span className="text-[10px] text-stone-500 uppercase block mb-0.5">Input</span>
                  <span className="text-stone-300 leading-snug block">{activeStage.flowIO.input}</span>
                </div>
                <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/25">
                  <span className="text-[10px] text-amber-400 uppercase block mb-0.5">Process</span>
                  <span className="text-amber-100 leading-snug block">{activeStage.flowIO.process}</span>
                </div>
                <div className="p-3 rounded-xl bg-stone-950/80 border border-stone-800/90">
                  <span className="text-[10px] text-emerald-400 uppercase block mb-0.5">Output</span>
                  <span className="text-stone-200 leading-snug block">{activeStage.flowIO.output}</span>
                </div>
              </div>
            )}
          </div>

          {/* Stage Capabilities Grid (Zero Percentages / Zero Tier Labels) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeStage.skills.map((skill, idx) => {
              const Icon = iconMap[skill.icon] || Code2;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-stone-950/70 border border-stone-800/90 hover:border-amber-400/40 transition-all duration-200 flex flex-col justify-between gap-4 group"
                >
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-center text-amber-400 flex-shrink-0 group-hover:border-amber-400/40 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-amber-300 transition-colors">
                          {skill.name}
                        </h4>
                        {skill.appliedIn && (
                          <p className="text-xs text-stone-400 mt-1 flex items-start gap-1.5 leading-relaxed">
                            <CheckCircle2 className="w-3.5 h-3.5 text-amber-400/80 flex-shrink-0 mt-0.5" />
                            <span>
                              <span className="text-stone-500 font-mono">Applied in:</span>{' '}
                              <span className="text-stone-300">{skill.appliedIn}</span>
                            </span>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {skill.tags && skill.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-stone-900">
                      {skill.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-stone-900/90 border border-stone-800 text-stone-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Compact Production Tech Stack Strip */}
        <div className="mt-8 p-6 rounded-2xl bg-[#12100B]/90 border border-stone-800/90 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xs font-mono text-amber-300 flex-shrink-0">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="uppercase tracking-wider font-semibold">Core Stack</span>
          </div>

          <div className="flex flex-wrap justify-center md:justify-end gap-2">
            {[
              'Python 3.13',
              'LangChain & LangGraph',
              'MCP Servers',
              'FAISS / RAG',
              'PyTorch & TensorFlow',
              'Transformers',
              'MLflow & DVC',
              'BentoML & Docker',
              'Next.js 16 & React',
              'Django 5 REST',
              'PostgreSQL & Prisma',
              'Streamlit',
              'C++'
            ].map((tech, i) => (
              <span key={i} className="tech-tag text-[11px] py-1 px-2.5">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
