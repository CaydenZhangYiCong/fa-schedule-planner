/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowUpRight, Bot, Sparkles, Flame, Shield, 
  Smartphone, Database, ClipboardList, CheckCircle2, 
  Clock, Award, Activity, Heart, ArrowRight, Layers, HelpCircle
} from 'lucide-react';
import Navbar from './components/Navbar';
import InteractiveSimulator from './components/InteractiveSimulator';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#f5f5f7] font-sans selection:bg-blue-600 selection:text-white overflow-x-hidden relative">
      
      {/* Exquisite Ambient Lighting - Styled like high-end Apple hardware product drops */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[800px] bg-gradient-to-b from-blue-600/10 via-transparent to-transparent blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute top-[2800px] left-[10%] w-[600px] h-[600px] bg-blue-500/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-[4800px] right-[10%] w-[700px] h-[700px] bg-indigo-500/5 blur-[160px] rounded-full pointer-events-none" />

      {/* Premium Apple-Style Sticky Navigation */}
      <Navbar />

      {/* ================= SECTION 1: HERO (THE REVEAL) ================= */}
      <section id="hero" className="relative pt-40 pb-24 md:pt-48 md:pb-36 px-6 sm:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
        
        {/* Sleek Aluminum Border Pill */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900/80 border border-neutral-800 text-neutral-400 text-xs font-mono font-medium tracking-wider uppercase mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
          The New PolyActive Bot Matrix
        </motion.div>

        {/* Cinematic Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight text-white max-w-5xl leading-[1.05]"
        >
          Balance Your Poly Load <br />
          <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-400 bg-clip-text text-transparent">
            Without the Burnout.
          </span>
        </motion.h1>

        {/* Sophisticated Editorial Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-8 text-neutral-400 text-base sm:text-lg md:text-xl max-w-3xl leading-relaxed tracking-normal font-sans"
        >
          An beautifully integrated conversational AI planner engineered for polytechnic students. Seamlessly synchronize heavy school deliverables with athletic training loads in one unified, natural flow.
        </motion.p>

        {/* High-Impact Apple Style CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 flex flex-col sm:flex-row items-center gap-6"
        >
          <a
            href="https://t.me/czyc_schedule_bot"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-sans font-semibold text-base transition-all duration-300 hover:scale-[1.02] shadow-[0_4px_24px_rgba(59,130,246,0.3)]"
          >
            Press Here to Launch Telegram Bot
            <ArrowUpRight className="w-4.5 h-4.5" />
          </a>
          
          <a
            href="#why-we-built"
            className="inline-flex items-center gap-1 text-neutral-400 hover:text-white font-sans text-sm font-medium transition-colors group"
          >
            <span>Learn about the engineering</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

        {/* Hardware Mockup Framing */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-20 w-full max-w-5xl rounded-3xl bg-neutral-900/30 border border-neutral-800 p-2 backdrop-blur-md relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 via-transparent to-transparent pointer-events-none" />
          
          {/* Mock Screen Bezel */}
          <div className="bg-black rounded-2xl p-6 md:p-8 border border-neutral-800/60 text-left">
            <div className="flex items-center justify-between border-b border-neutral-900 pb-5 mb-8">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-neutral-800" />
                <span className="w-3 h-3 rounded-full bg-neutral-800" />
                <span className="w-3 h-3 rounded-full bg-neutral-800" />
                <span className="text-xs font-mono text-neutral-500 ml-2">// PERSISTENT DATA INTERFACE</span>
              </div>
              <div className="px-3 py-1 rounded-full bg-blue-950/40 border border-blue-900/50 text-[10px] font-mono text-blue-400">
                ACTIVE PIPELINE
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-900">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono font-medium text-neutral-500 uppercase tracking-wider">ACADEMICS</span>
                  <Award className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="text-3xl font-display font-bold text-white">C240 SQL</div>
                <p className="text-xs text-neutral-400 mt-2">Parsed, categorized & scheduled for E65C submission</p>
              </div>

              <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-900">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono font-medium text-neutral-500 uppercase tracking-wider">ATHLETICS</span>
                  <Activity className="w-4 h-4 text-blue-400" />
                </div>
                <div className="text-3xl font-display font-bold text-blue-400">Pro Tennis</div>
                <p className="text-xs text-neutral-400 mt-2">Training intensity scheduled around peak recovery sleep</p>
              </div>

              <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-900">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono font-medium text-neutral-500 uppercase tracking-wider">RECOVERY</span>
                  <Heart className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-3xl font-display font-bold text-emerald-400">7.8 Hours</div>
                <p className="text-xs text-neutral-400 mt-2">Downtime padding auto-injected before high priority runs</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ================= SECTION 2: WHY WE BUILT THIS (THE PHILOSOPHY) ================= */}
      <section id="why-we-built" className="py-28 md:py-40 bg-[#08080a] border-y border-neutral-900/60 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left: Beautiful Spacious Typography */}
            <div className="lg:col-span-6 space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/20 border border-blue-500/15 text-blue-400 text-xs font-mono font-semibold tracking-wider uppercase">
                Why We Built This
              </div>
              
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight text-white leading-[1.1]">
                Academics. Athletics.<br />
                <span className="text-neutral-500">Perfectly balanced.</span>
              </h2>

              <p className="text-neutral-400 text-base sm:text-lg leading-relaxed font-sans">
                Polytechnic students constantly struggle to balance rigid daily schedules. Traditional planners and complex calendar software require tedious, manual updates. They simply cannot adapt when real life happens, leading to chronic stress, exhaustion, or late school submissions.
              </p>

              <p className="text-neutral-400 text-base sm:text-lg leading-relaxed font-sans">
                When heavy homework deadlines (like <strong className="text-white font-semibold">C240 SQL labs</strong>) clash directly with elite team sports commitments (like <strong className="text-white font-semibold">Pro Circuit Tennis Training</strong>), standard scheduling breaks. You are left choosing between grade performance or physical fatigue.
              </p>
            </div>

            {/* Right: Immersive Apple Style Feature Cards (Detailed Solutions) */}
            <div className="lg:col-span-6 space-y-6">
              
              <div className="p-8 rounded-3xl bg-neutral-950 border border-neutral-900 relative overflow-hidden group hover:border-neutral-800 transition-colors">
                <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 blur-2xl pointer-events-none" />
                <h3 className="text-lg font-display font-bold text-white mb-2">The Legacy Problem</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  Rigid calendar blocks force you to structure your life around database constraints. When sports practices run late or debugging sessions fail, your schedule falls into disarray, leading directly to sleep deficits.
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-neutral-950 border border-blue-500/10 relative overflow-hidden group hover:border-blue-500/25 transition-colors shadow-lg">
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 blur-2xl pointer-events-none" />
                <h3 className="text-lg font-display font-bold text-white mb-2">The Intelligent Dynamic Solution</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  We use natural language processing (NLP). By letting you log details using the phrases you naturally speak, the AI immediately extracts structural deadlines. It maintains school deliverables while safeguarding deep recovery sleep cycles.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ================= SECTION 3: HOW IT WORKS INTRO ================= */}
      <section id="how-it-works" className="pt-28 md:pt-40 pb-12 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/20 border border-blue-500/15 text-blue-400 text-xs font-mono font-semibold tracking-wider uppercase mb-6">
            Detailed Walkthrough
          </div>
          <h2 className="text-4xl sm:text-6xl font-display font-bold tracking-tight text-white mb-6">
            How It Works
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg max-w-2xl mx-auto font-sans leading-relaxed">
            The transition from spoken word to synchronized schedule, completely automated in four progressive layers.
          </p>
        </div>
      </section>

      {/* ================= SECTION 3.1: HOW IT WORKS STEP 1 (PORTAL) ================= */}
      <section className="py-16 md:py-24 bg-[#070709] border-t border-neutral-950">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono font-bold text-blue-500 tracking-wider">LAYER 01 / PORTAL CONNECTION</span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white tracking-tight">
                Initiate the Bot Interface
              </h3>
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
                Clicking the launcher button on this website opens the secure, dedicated Telegram pipeline. To wake up your active AI scheduling companion, simply hit <strong className="text-white">'Start'</strong> or send a quick greeting like <strong className="text-white">'Hi'</strong>. The bot instantly initiates a personalized session.
              </p>
              <div className="p-4 rounded-2xl bg-black border border-neutral-900/80 text-xs text-neutral-400 flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-blue-500 shrink-0" />
                <span>Compatible with all modern iOS and Android Telegram platforms.</span>
              </div>
            </div>

            <div className="lg:col-span-7 bg-black rounded-3xl p-6 md:p-8 border border-neutral-900 relative overflow-hidden flex justify-center">
              {/* Telegram App Interface Mockup */}
              <div className="w-full max-w-md bg-neutral-950 rounded-2xl border border-neutral-900 overflow-hidden shadow-2xl">
                <div className="bg-neutral-900 px-4 py-3 border-b border-neutral-900 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    <Bot className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white">PolyActive AI Bot</div>
                    <div className="text-[10px] text-neutral-500">bot</div>
                  </div>
                </div>
                <div className="p-4 h-48 flex flex-col justify-end space-y-3 font-sans text-xs">
                  <div className="mr-auto bg-neutral-900 p-3 rounded-2xl rounded-tl-none max-w-[80%] text-neutral-300">
                    Hello! Hit 'Start' or text 'Hi' to wake me up.
                  </div>
                  <div className="ml-auto bg-blue-600 text-white p-3 rounded-2xl rounded-tr-none max-w-[80%] font-semibold shadow-md">
                    /start
                  </div>
                  <div className="mr-auto bg-neutral-900 p-3 rounded-2xl rounded-tl-none max-w-[80%] text-neutral-300">
                    ⚡ Connected to your SP scheduler database! Send a natural statement to parse your first task.
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= SECTION 3.2: HOW IT WORKS STEP 2 (NLP) ================= */}
      <section className="py-16 md:py-24 bg-[#050505] border-t border-neutral-900/40">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 bg-black rounded-3xl p-6 md:p-8 border border-neutral-900 relative overflow-hidden">
              
              {/* Interactive Parsed Message Breakdown Box */}
              <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-900 font-mono text-xs">
                <div className="text-neutral-500 mb-4">// INPUT STATEMENT NLP EXTRACTION</div>
                <div className="p-4 rounded-xl bg-neutral-900/40 text-neutral-200 border border-neutral-900 mb-6 leading-relaxed">
                  "Log a <span className="text-red-400 font-bold bg-red-950/40 px-1.5 py-0.5 rounded border border-red-900/40">High</span> urgency <span className="text-indigo-400 font-bold bg-indigo-950/40 px-1.5 py-0.5 rounded border border-indigo-900/40">C240 SQL Lab</span> assignment due <span className="text-cyan-400 font-bold bg-cyan-950/40 px-1.5 py-0.5 rounded border border-cyan-900/40">tomorrow</span>. I am <span className="text-white font-bold bg-neutral-800 px-1.5 py-0.5 rounded">Cayden</span> from class <span className="text-yellow-400 font-bold bg-yellow-950/40 px-1.5 py-0.5 rounded border border-yellow-900/40">E65C</span>."
                </div>
                
                <div className="space-y-2 text-[11px] text-neutral-400">
                  <div className="flex justify-between border-b border-neutral-900 pb-1">
                    <span>NAME ENTITY</span>
                    <span className="text-white font-semibold">"Cayden"</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-900 pb-1">
                    <span>CLASS GROUP</span>
                    <span className="text-yellow-400 font-semibold">"E65C"</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-900 pb-1">
                    <span>MODULE TARGET</span>
                    <span className="text-indigo-400 font-semibold">"C240 SQL"</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-900 pb-1">
                    <span>URGENCY CODE</span>
                    <span className="text-red-400 font-semibold">"High"</span>
                  </div>
                  <div className="flex justify-between">
                    <span>DUE DATE</span>
                    <span className="text-cyan-400 font-semibold">"Tomorrow"</span>
                  </div>
                </div>
              </div>

            </div>

            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono font-bold text-blue-500 tracking-wider">LAYER 02 / NLP PROCESSING</span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white tracking-tight">
                Log Your Tasks in Plain English
              </h3>
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
                Forget rigid calendar layouts and time trackers. Simply type out exactly how you'd say it to a teammate. Provide your <strong>Name</strong>, <strong>Class Group</strong>, <strong>Module</strong>, <strong>Urgency Level</strong>, and <strong>Due Date</strong>. The AI instantly extracts variables, structuring everything accurately.
              </p>
              <div className="p-4 rounded-2xl bg-neutral-900/40 border border-neutral-800 text-xs text-neutral-400">
                💡 <span className="text-white font-semibold">Example:</span> "Log high urgency Pro Circuit Tennis Training session due Friday. I am Cayden."
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= SECTION 3.3: HOW IT WORKS STEP 3 (SYNC) ================= */}
      <section className="py-16 md:py-24 bg-[#070709] border-t border-neutral-900/40">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono font-bold text-blue-500 tracking-wider">LAYER 03 / PERSISTENT BACKEND SYNC</span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white tracking-tight">
                Real-Time Google Sheets Synchronization
              </h3>
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
                The moment the AI interprets your text, it securely processes and pushes the parsed data into your centralized <strong>Google Sheets matrix</strong> in the background. It appends the data instantly to active rows, ensuring the spreadsheet remains a perfectly structured database of all academic obligations.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-950 border border-emerald-800 flex items-center justify-center text-emerald-400">
                  <Database className="w-4 h-4" />
                </div>
                <span className="text-xs font-mono text-neutral-400">Secure API Credentials Protection Active</span>
              </div>
            </div>

            <div className="lg:col-span-7 bg-black rounded-3xl p-6 md:p-8 border border-neutral-900 relative overflow-hidden">
              
              {/* Simulated Database Writing Animation */}
              <div className="space-y-3 font-mono text-xs text-neutral-500">
                <div className="flex justify-between items-center text-[11px] border-b border-neutral-900 pb-2">
                  <span>API TRANSACTION LOG</span>
                  <span className="text-emerald-400 font-semibold">// WRITE_SUCCESS</span>
                </div>
                <div className="p-3.5 bg-neutral-950 border border-neutral-900 rounded-xl space-y-1">
                  <div className="text-[11px] text-neutral-300">HTTP/1.1 POST https://sheets.googleapis.com/v4/spreadsheets</div>
                  <div className="text-[10px] text-neutral-500">{"{"}</div>
                  <div className="text-[10px] text-neutral-500">&nbsp;&nbsp;"range": "Sheet1!A15:G15",</div>
                  <div className="text-[10px] text-neutral-400">&nbsp;&nbsp;"values": ["TASK-102", "Cayden", "E65C", "C240 SQL Lab", "High", "Academic", "Tomorrow"]</div>
                  <div className="text-[10px] text-neutral-500">{"}"}</div>
                </div>
                <div className="text-[10px] text-emerald-500 font-semibold flex items-center gap-1.5 animate-pulse">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Google Matrix spreadsheet populated successfully.
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ================= SECTION 3.4: HOW IT WORKS STEP 4 (RETRIEVE) ================= */}
      <section className="py-16 md:py-24 bg-[#050505] border-t border-neutral-900/40">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 bg-black rounded-3xl p-6 md:p-8 border border-neutral-900 relative overflow-hidden flex justify-center">
              
              {/* Quick schedule recall screen */}
              <div className="w-full max-w-md bg-neutral-950 rounded-2xl border border-neutral-900 p-5 font-sans text-xs">
                <div className="text-neutral-500 font-mono text-[10px] mb-3 uppercase">// CHAT INTERFACES SCHEDULER</div>
                <div className="bg-neutral-900/40 border border-neutral-900 rounded-xl p-3 text-neutral-300 mb-4 italic">
                  "What work do I have due today?"
                </div>
                <div className="space-y-2 bg-neutral-900 p-4 rounded-xl border border-neutral-800 text-neutral-200">
                  <p className="font-semibold text-blue-400 mb-2">📋 Today's commitments for Cayden:</p>
                  <p className="border-b border-neutral-950 pb-1.5 text-neutral-300">📚 **C240 SQL**: Complete lab questions [🚨 HIGH urgency]</p>
                  <p className="text-neutral-300">🎾 **Tennis**: Drills & cardio coaching [⏰ 5:30 PM]</p>
                </div>
              </div>

            </div>

            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono font-bold text-blue-500 tracking-wider">LAYER 04 / CONVERSATIONAL READOUT</span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white tracking-tight">
                Instantly Recall Your Schedule
              </h3>
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
                When deadlines are closing in and training dates get complex, just text the bot to retrieve your structured records. Prompt queries like <strong className="text-white">"What work do I have due today?"</strong> or <strong className="text-white">"How many assignments are left for C240?"</strong>. The AI scans the sheet rows instantly, drafting an elegant, clean list of obligations.
              </p>
              <div className="p-4 rounded-2xl bg-neutral-900/40 border border-neutral-800 text-xs text-neutral-400">
                ✨ <span className="text-white font-semibold">Instant Response:</span> Dynamic query results retrieved in under 400 milliseconds.
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= SECTION 4: THE LIVE SIMULATOR ================= */}
      <section className="py-24 md:py-32 bg-[#08080a] border-y border-neutral-900/60">
        <InteractiveSimulator />
      </section>

      {/* ================= FAQ SECTION FOR TRUST ================= */}
      <section className="py-24 md:py-32 bg-[#050505] scroll-mt-24">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 font-mono mt-2 tracking-wider">QUICK DIRECT CODES FOR INTEGRATION</p>
          </div>
          
          <div className="space-y-6">
            
            <div className="p-6 md:p-8 rounded-3xl bg-neutral-950 border border-neutral-900">
              <h4 className="font-display font-bold text-white text-base md:text-lg mb-2">How does it keep my performance data safe?</h4>
              <p className="text-sm text-neutral-400 leading-relaxed font-sans">
                All scheduled logs are processed using secure Google Service accounts before being committed to your private Google Spreadsheet. Neither your class group records nor training histories are ever exposed to the public.
              </p>
            </div>
            
            <div className="p-6 md:p-8 rounded-3xl bg-neutral-950 border border-neutral-900">
              <h4 className="font-display font-bold text-white text-base md:text-lg mb-2">Can I customize my student/class name profile?</h4>
              <p className="text-sm text-neutral-400 leading-relaxed font-sans">
                Yes! When logging commands, simply state your identity (e.g. "I am Cayden from class E65C"). The AI parses your identification variables, ensuring row entries align perfectly with your profile columns.
              </p>
            </div>

            <div className="p-6 md:p-8 rounded-3xl bg-neutral-950 border border-neutral-900">
              <h4 className="font-display font-bold text-white text-base md:text-lg mb-2">Is there any manual programming needed?</h4>
              <p className="text-sm text-neutral-400 leading-relaxed font-sans">
                Zero. The bot is fully deployed and configured to connect to our central sheets matrix immediately upon clicking launch. There are no API keys or spreadsheet formulas you need to manage.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ================= SECTION 5: FINAL CTA BANNER ================= */}
      <section id="get-started" className="py-24 md:py-36 relative overflow-hidden bg-black border-t border-neutral-900">
        
        {/* Deep ambient circular backdrop */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 blur-[130px] rounded-full pointer-events-none" />
        
        <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 md:p-16 rounded-3xl bg-neutral-950 border border-blue-500/15 backdrop-blur-md relative overflow-hidden shadow-2xl"
          >
            {/* Minimalist Apple Style Accent Stripe */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent" />

            <Flame className="w-10 h-10 text-blue-500 mx-auto mb-6 animate-pulse" />

            <h2 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white mb-6">
              Take Control of Your Time.
            </h2>
            
            <p className="text-sm sm:text-base text-neutral-400 max-w-2xl mx-auto leading-relaxed mb-10 font-sans">
              Don't let rigid calendar interfaces and continuous updates exhaust you. Coordinate C240 SQL labs, sports drills, and your recovery sleep cycle dynamically with the power of natural conversation.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <a
                href="https://t.me/czyc_schedule_bot"
                target="_blank"
                rel="noopener noreferrer"
                className="animate-pulse-glow inline-flex items-center gap-3 px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-sans font-bold text-base transition-all duration-300 shadow-[0_0_25px_rgba(59,130,246,0.4)]"
              >
                Open Telegram Bot Now
                <ArrowUpRight className="w-4.5 h-4.5" />
              </a>
            </div>

            <p className="mt-6 text-[10px] font-mono text-neutral-500 uppercase tracking-[0.2em]">
              ⚡ Optimizing Singapore Polytechnic student routines instantly
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="py-16 bg-[#040405] border-t border-neutral-900/60 text-center relative z-10 text-neutral-500 font-mono text-xs">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-sm">
              PA
            </div>
            <span className="font-display font-bold text-white text-base tracking-tight">PolyActive</span>
          </div>

          <div>
            <p className="text-neutral-500 font-sans">© 2026 PolyActive Schedule Planner. Crafted with precision for athlete-students.</p>
          </div>

          <div className="flex items-center gap-6 text-[11px] font-mono">
            <a href="https://t.me/czyc_schedule_bot" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              TELEGRAM BOT
            </a>
            <span className="text-neutral-800">|</span>
            <span className="text-[10px] bg-blue-950 text-blue-400 px-2.5 py-1 rounded-full border border-blue-900/30">
              V1.2.0-STABLE
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
