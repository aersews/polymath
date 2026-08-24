import React, { useState } from 'react';
import { FEATURED_LANGWIZZ } from '../data/portfolioData';
import { playClickTone, playHoverTone } from '../utils/sound';
import { 
  Users, 
  Shuffle, 
  MessageSquare, 
  Sparkles, 
  Layers, 
  Clock, 
  Code2, 
  CheckCircle,
  Gamepad2,
  BookOpen,
  ArrowUpRight,
  ShieldAlert
} from 'lucide-react';

export const FeaturedProjectLangwizz: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'narrative' | 'architecture' | 'learnings' | 'interactive-preview'>('narrative');
  const [activePreviewModule, setActivePreviewModule] = useState<'match' | 'chat' | 'quizzes'>('match');

  return (
    <section
      id="langwizz"
      className="relative py-28 px-6 md:px-12 max-w-7xl mx-auto z-10"
    >
      {/* Chapter Marker */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs text-amber-500 tracking-widest uppercase">
          03 / Flagship Engineering Chapter
        </span>
        <div className="h-px bg-white/10 dark:bg-white/10 light:bg-black/10 flex-1" />
      </div>

      {/* Main Chapter Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-mono mb-4">
            <Clock className="w-3.5 h-3.5" />
            <span>{FEATURED_LANGWIZZ.timeframe}</span>
          </div>

          <h2
            id="langwizz-title"
            className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-neutral-100 dark:text-neutral-100 light:text-neutral-900 tracking-tight"
          >
            LANGWIZZ
          </h2>
          <p className="font-sans text-neutral-400 dark:text-neutral-400 light:text-neutral-600 text-lg md:text-xl max-w-3xl mt-2">
            {FEATURED_LANGWIZZ.subtitle}
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-neutral-900/60 dark:bg-neutral-900/60 light:bg-neutral-200/80 border border-white/5 dark:border-white/5 light:border-black/5">
          <button
            onClick={() => {
              setActiveTab('narrative');
              playClickTone();
            }}
            onMouseEnter={() => playHoverTone(480)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'narrative'
                ? 'bg-amber-500 text-neutral-950 shadow-md'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            The Story & Concept
          </button>
          <button
            onClick={() => {
              setActiveTab('interactive-preview');
              playClickTone();
            }}
            onMouseEnter={() => playHoverTone(500)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'interactive-preview'
                ? 'bg-amber-500 text-neutral-950 shadow-md'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            Core Modules
          </button>
          <button
            onClick={() => {
              setActiveTab('architecture');
              playClickTone();
            }}
            onMouseEnter={() => playHoverTone(520)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'architecture'
                ? 'bg-amber-500 text-neutral-950 shadow-md'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            System Architecture
          </button>
          <button
            onClick={() => {
              setActiveTab('learnings');
              playClickTone();
            }}
            onMouseEnter={() => playHoverTone(540)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'learnings'
                ? 'bg-amber-500 text-neutral-950 shadow-md'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            Engineering Takeaways
          </button>
        </div>
      </div>

      {/* Tab 1: The Narrative */}
      {activeTab === 'narrative' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Narrative Journey Cards */}
          <div className="lg:col-span-8 space-y-6">
            <div className="editorial-card p-8 rounded-3xl">
              <span className="font-mono text-xs text-amber-500 uppercase tracking-widest block mb-2">
                Phase I: The Real Problem
              </span>
              <h3 className="font-display text-2xl font-bold text-neutral-100 dark:text-neutral-100 light:text-neutral-900 mb-3">
                Why Do People Study Languages for Years but Freeze in Conversation?
              </h3>
              <p className="text-neutral-300 dark:text-neutral-300 light:text-neutral-700 text-base leading-relaxed mb-4">
                {FEATURED_LANGWIZZ.theProblem}
              </p>
              <div className="p-4 rounded-xl bg-neutral-950/40 dark:bg-neutral-950/40 light:bg-neutral-100 border border-white/5 dark:border-white/5 light:border-black/5 text-xs text-neutral-400 dark:text-neutral-400 light:text-neutral-600 font-mono">
                Observation: Memorizing flashcards stimulates passive recognition, not active neurological retrieval under social time constraints.
              </div>
            </div>

            <div className="editorial-card p-8 rounded-3xl">
              <span className="font-mono text-xs text-amber-500 uppercase tracking-widest block mb-2">
                Phase II: The 18-Month Experiment
              </span>
              <h3 className="font-display text-2xl font-bold text-neutral-100 dark:text-neutral-100 light:text-neutral-900 mb-3">
                Merging Structured Pedagogy with Spontaneous Human Connection
              </h3>
              <p className="text-neutral-300 dark:text-neutral-300 light:text-neutral-700 text-base leading-relaxed">
                {FEATURED_LANGWIZZ.theExperiment}
              </p>
            </div>
          </div>

          {/* Quick Metrics & Tech Stack */}
          <div className="lg:col-span-4 space-y-6">
            <div className="editorial-card p-6 rounded-3xl">
              <h4 className="font-display font-bold text-neutral-100 dark:text-neutral-100 light:text-neutral-900 text-base mb-4 flex items-center gap-2">
                <Code2 className="w-4 h-4 text-amber-400" />
                <span>Full-Stack Foundation</span>
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {FEATURED_LANGWIZZ.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-3 py-1 rounded-lg bg-neutral-800/80 dark:bg-neutral-800/80 light:bg-neutral-100 text-neutral-200 dark:text-neutral-200 light:text-neutral-800 border border-white/5 dark:border-white/5 light:border-black/5"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="editorial-card p-6 rounded-3xl bg-amber-500/5 border-amber-500/20">
              <span className="font-mono text-[10px] text-amber-400 uppercase tracking-widest block mb-1">
                Authentic Milestone Note
              </span>
              <p className="text-neutral-300 dark:text-neutral-300 light:text-neutral-700 text-xs leading-relaxed">
                {FEATURED_LANGWIZZ.liveStatusNote} Every feature was written and stress-tested iteratively to understand multi-user synchronization.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Interactive Core Modules */}
      {activeTab === 'interactive-preview' && (
        <div className="editorial-card p-8 rounded-3xl">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-white/10 dark:border-white/10 light:border-black/10">
            <div>
              <h3 className="font-display text-2xl font-bold text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
                Langwizz Ecosystem Feature Breakdown
              </h3>
              <p className="text-neutral-400 text-xs mt-1">
                Explore the functional mechanics built into the platform.
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  setActivePreviewModule('match');
                  playClickTone();
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  activePreviewModule === 'match'
                    ? 'bg-amber-500 text-neutral-950 font-bold'
                    : 'bg-neutral-800 text-neutral-400'
                }`}
              >
                Random Match
              </button>
              <button
                onClick={() => {
                  setActivePreviewModule('chat');
                  playClickTone();
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  activePreviewModule === 'chat'
                    ? 'bg-amber-500 text-neutral-950 font-bold'
                    : 'bg-neutral-800 text-neutral-400'
                }`}
              >
                Chat Matrix
              </button>
              <button
                onClick={() => {
                  setActivePreviewModule('quizzes');
                  playClickTone();
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  activePreviewModule === 'quizzes'
                    ? 'bg-amber-500 text-neutral-950 font-bold'
                    : 'bg-neutral-800 text-neutral-400'
                }`}
              >
                Gamified Grammar
              </button>
            </div>
          </div>

          {/* Module Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {FEATURED_LANGWIZZ.keyFeatures.map((feat, idx) => (
              <div
                key={feat.title}
                className="p-5 rounded-2xl bg-neutral-900/50 dark:bg-neutral-900/50 light:bg-neutral-100/80 border border-white/5 dark:border-white/5 light:border-black/5"
              >
                <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-3">
                  {idx === 0 && <Users className="w-4 h-4" />}
                  {idx === 1 && <Shuffle className="w-4 h-4" />}
                  {idx === 2 && <MessageSquare className="w-4 h-4" />}
                  {idx === 3 && <Gamepad2 className="w-4 h-4" />}
                </div>
                <h4 className="font-display font-bold text-sm text-neutral-100 dark:text-neutral-100 light:text-neutral-900 mb-2">
                  {feat.title}
                </h4>
                <p className="text-neutral-400 dark:text-neutral-400 light:text-neutral-600 text-xs leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive Interactive Preview Sandbox */}
          <div className="p-6 rounded-2xl bg-neutral-950/80 dark:bg-neutral-950/80 light:bg-neutral-900 text-neutral-100 border border-white/10 font-mono text-xs">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
              <span className="text-amber-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Langwizz Core Engine Simulator: {activePreviewModule.toUpperCase()}
              </span>
              <span className="text-neutral-500 text-[10px]">Real-time Socket Protocol</span>
            </div>

            {activePreviewModule === 'match' && (
              <div className="space-y-3">
                <p className="text-neutral-400">
                  // Matchmaking Engine: Low-latency candidate pairing
                </p>
                <div className="p-3 bg-neutral-900 rounded-lg border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Shuffle className="w-4 h-4 text-amber-400" />
                    <span>Target: English (Intermediate) ↔ Spanish (Native)</span>
                  </div>
                  <span className="text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                    Match Found (42ms)
                  </span>
                </div>
                <p className="text-neutral-500 text-[11px]">
                  Initiated peer-to-peer ephemeral session with randomized icebreaker prompts to break conversational inertia.
                </p>
              </div>
            )}

            {activePreviewModule === 'chat' && (
              <div className="space-y-3">
                <p className="text-neutral-400">
                  // Multi-Channel Communication Matrix
                </p>
                <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                  <div className="p-2 rounded bg-neutral-900 border border-white/5">
                    <span className="text-amber-400 block font-bold">1-on-1 Direct</span>
                    <span className="text-neutral-500">Persistent Sync</span>
                  </div>
                  <div className="p-2 rounded bg-neutral-900 border border-white/5">
                    <span className="text-blue-400 block font-bold">Global Rooms</span>
                    <span className="text-neutral-500">Topic Channels</span>
                  </div>
                  <div className="p-2 rounded bg-neutral-900 border border-white/5">
                    <span className="text-purple-400 block font-bold">Random Chat</span>
                    <span className="text-neutral-500">Instant Practice</span>
                  </div>
                </div>
              </div>
            )}

            {activePreviewModule === 'quizzes' && (
              <div className="space-y-3">
                <p className="text-neutral-400">
                  // Adaptive Pedagogic Ladder: Grammar & Vocabulary
                </p>
                <div className="p-3 bg-neutral-900 rounded-lg border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>Quiz Engine: Subjunctive Verb Conjugation</span>
                  </div>
                  <span className="text-amber-400">+120 XP Reinforcement</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 3: System Architecture */}
      {activeTab === 'architecture' && (
        <div className="editorial-card p-8 rounded-3xl space-y-6">
          <div className="max-w-3xl">
            <span className="font-mono text-xs text-amber-500 uppercase tracking-widest block mb-2">
              Architectural Breakdown
            </span>
            <h3 className="font-display text-2xl font-bold text-neutral-100 dark:text-neutral-100 light:text-neutral-900 mb-3">
              Full-Stack Microservices & Real-Time Sync
            </h3>
            <p className="text-neutral-300 dark:text-neutral-300 light:text-neutral-700 text-sm leading-relaxed">
              {FEATURED_LANGWIZZ.architectureOverview}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            <div className="p-5 rounded-2xl bg-neutral-950/40 dark:bg-neutral-950/40 light:bg-neutral-100 border border-white/5 dark:border-white/5 light:border-black/5">
              <span className="font-mono text-xs text-amber-400 block mb-1">01 / Frontend Clients</span>
              <p className="text-neutral-300 dark:text-neutral-300 light:text-neutral-800 text-xs leading-relaxed">
                React Web + React Native / Expo mobile application with synchronized component state and optimistic message rendering.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-neutral-950/40 dark:bg-neutral-950/40 light:bg-neutral-100 border border-white/5 dark:border-white/5 light:border-black/5">
              <span className="font-mono text-xs text-amber-400 block mb-1">02 / Real-time Message Broker</span>
              <p className="text-neutral-300 dark:text-neutral-300 light:text-neutral-800 text-xs leading-relaxed">
                Node.js & Express websocket handlers managing live presence, room multiplexing, and message delivery guarantees.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-neutral-950/40 dark:bg-neutral-950/40 light:bg-neutral-100 border border-white/5 dark:border-white/5 light:border-black/5">
              <span className="font-mono text-xs text-amber-400 block mb-1">03 / Persistent Data Tier</span>
              <p className="text-neutral-300 dark:text-neutral-300 light:text-neutral-800 text-xs leading-relaxed">
                MongoDB document database structured for fast user profile retrieval, linguistic quiz sets, and indexed conversation histories.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Engineering Learnings */}
      {activeTab === 'learnings' && (
        <div className="editorial-card p-8 rounded-3xl">
          <span className="font-mono text-xs text-amber-500 uppercase tracking-widest block mb-2">
            18+ Months in the Trenches
          </span>
          <h3 className="font-display text-2xl font-bold text-neutral-100 dark:text-neutral-100 light:text-neutral-900 mb-6">
            What 1.5+ Years on Langwizz Taught Chandan
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FEATURED_LANGWIZZ.whatChandanLearned.map((lesson, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-neutral-950/40 dark:bg-neutral-950/40 light:bg-neutral-100/80 border border-white/5 dark:border-white/5 light:border-black/5 flex items-start gap-3"
              >
                <CheckCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <p className="text-neutral-300 dark:text-neutral-300 light:text-neutral-800 text-xs leading-relaxed">
                  {lesson}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
