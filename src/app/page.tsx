"use client";

import {
  Github,
  Linkedin,
  Mail,
  Code2,
  Terminal,
  Database,
  Layout,
  Server,
  Cpu,
  Search,
  MapPin,
  BarChart3,
  Globe,
  ShieldCheck,
  Layers,
  Settings,
  Box,
  MousePointer2,
  MessageSquare,
  Send,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const stats = [
    {
      label: "BACKEND ARCHITECTURE",
      value: "LARAVEL / NODE.JS",
      icon: <Server className="w-5 h-5 text-blue-500" />,
    },
    {
      label: "FRONTEND ENGINE",
      value: "NEXT.JS / REACT",
      icon: <Layout className="w-5 h-5 text-purple-500" />,
    },
    {
      label: "SEARCH AUTHORITY",
      value: "TECHNICAL SEO / GMB",
      icon: <Search className="w-5 h-5 text-emerald-500" />,
    },
    {
      label: "CORE SYSTEMS",
      value: "HARDCODE / PHP",
      icon: <Cpu className="w-5 h-5 text-orange-500" />,
    },
  ];

  const allSkills = [
    {
      name: "LARAVEL",
      category: "BACKEND",
      icon: <Settings className="w-4 h-4 text-red-500" />,
    },
    {
      name: "REACT / NEXT.JS",
      category: "FRONTEND",
      icon: <Layers className="w-4 h-4 text-blue-400" />,
    },
    {
      name: "CUSTOM WP",
      category: "CMS",
      icon: <Globe className="w-4 h-4 text-blue-600" />,
    },
    {
      name: "HARDCODE PHP",
      category: "CORE",
      icon: <Code2 className="w-4 h-4 text-indigo-400" />,
    },
    {
      name: "TECHNICAL SEO",
      category: "GROWTH",
      icon: <BarChart3 className="w-4 h-4 text-emerald-400" />,
    },
    {
      name: "GMB DOMINANCE",
      category: "LOCAL SEO",
      icon: <MapPin className="w-4 h-4 text-orange-400" />,
    },
    {
      name: "MYSQL / DB",
      category: "DATABASE",
      icon: <Database className="w-4 h-4 text-cyan-400" />,
    },
    {
      name: "TAILWIND CSS",
      category: "DESIGN",
      icon: <Box className="w-4 h-4 text-sky-400" />,
    },
    {
      name: "GIT / DEVOPS",
      category: "WORKFLOW",
      icon: <Github className="w-4 h-4 text-slate-300" />,
    },
    {
      name: "UI/UX ARCH",
      category: "DESIGN",
      icon: <MousePointer2 className="w-4 h-4 text-pink-400" />,
    },
  ];

  const steps = [
    {
      id: "01",
      title: "STRATEGIC AUDIT",
      desc: "MARKET ANALYSIS AND TECHNICAL ARCHITECTURE DESIGNED FOR MAXIMUM ROI.",
    },
    {
      id: "02",
      title: "CORE DEVELOPMENT",
      desc: "BUILDING ROBUST BACKENDS AND HIGH-CONVERSION INTERFACES USING NEXT.JS.",
    },
    {
      id: "03",
      title: "SEO ACCELERATION",
      desc: "ADVANCED INDEXING STRATEGIES TO DOMINATE US SEARCH RESULTS LOCALLY.",
    },
    {
      id: "04",
      title: "SCALABLE GROWTH",
      desc: "CONTINUOUS MONITORING AND CLOUD SCALING AS YOUR BUSINESS EXPANDS.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-slate-50 selection:bg-blue-500/30 font-sans">
      {/* 1. BACKGROUND LAYER */}<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "name": "ENGINEER.IO",
      "description": "ELITE FULL-STACK ARCHITECTURE AND TECHNICAL SEO FOR US ENTERPRISES.",
      "url": "https://engineer.io",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "US"
      },
      "knowsAbout": ["LARAVEL", "NEXT.JS", "TECHNICAL SEO", "GOOGLE BUSINESS PROFILE"],
      "priceRange": "$$$"
    }),
  }}
/>
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-600/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </div>

      {/* 2. NAVIGATION BAR */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/20 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Terminal className="w-5 h-5 text-white" />
            </div>
            <span className="font-black tracking-tighter text-2xl uppercase italic">
              ENGINEER.IO
            </span>
          </div>
          <div className="hidden md:flex items-center gap-10 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
            <a
              href="#skills"
              className="hover:text-white transition-colors uppercase"
            >
              TECH STACK
            </a>
            <a
              href="#process"
              className="hover:text-white transition-colors uppercase"
            >
              PROCESS
            </a>
            <a
              href="#contact"
              className="hover:text-blue-500 transition-colors border border-white/10 px-5 py-2 rounded-full uppercase"
            >
              GET IN TOUCH
            </a>
          </div>
        </div>
      </nav>

      {/* 3. HERO SECTION */}
      <section className="relative z-10 pt-48 pb-24 px-6 text-left">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-[0.85] mb-10 uppercase">
              SCALABLE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-blue-300 to-indigo-500">
                AUTHORITY.
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 max-w-2xl leading-relaxed font-light mb-12 uppercase">
              FROM <span className="text-white font-bold italic">HARDCODE</span>{" "}
              ENGINEERING TO{" "}
              <span className="text-blue-500 font-bold italic">
                SEO DOMINANCE
              </span>
              . I BUILD THE DIGITAL INFRASTRUCTURE THAT CONVERTS VISION INTO
              PROFIT FOR US ENTERPRISES.
            </p>
            <div className="flex flex-wrap gap-6 items-center">
              <button className="bg-blue-600 text-white px-10 py-5 rounded-full font-black uppercase text-xs tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20">
                BOOK TECHNICAL CONSULTATION
              </button>
              <div className="flex gap-4">
                <Github className="w-6 h-6 text-slate-500 hover:text-white cursor-pointer" />
                <Linkedin className="w-6 h-6 text-slate-500 hover:text-white cursor-pointer" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. STATS GRID */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 backdrop-blur-3xl hover:bg-white/[0.05] transition-all group"
            >
              <div className="mb-4 p-3 bg-black/20 rounded-xl w-fit group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">
                {stat.label}
              </div>
              <div className="text-lg font-bold uppercase">{stat.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. SKILLS BENTO GRID */}
      <section
        id="skills"
        className="relative z-10 max-w-7xl mx-auto px-6 py-32 border-t border-white/5"
      >
        <div className="mb-20">
          <h2 className="text-5xl font-black uppercase italic tracking-tighter mb-4">
            CORE <span className="text-blue-600">EXPERTISE.</span>
          </h2>
          <p className="text-slate-500 uppercase tracking-widest text-[10px] font-bold">
            PREMIUM TECHNOLOGIES & STRATEGIES
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {allSkills.map((skill, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 backdrop-blur-3xl transition-all flex flex-col gap-4 group"
            >
              <div className="p-2 bg-black/40 rounded-lg w-fit group-hover:bg-blue-600/20 transition-colors">
                {skill.icon}
              </div>
              <div>
                <div className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">
                  {skill.category}
                </div>
                <div className="text-sm font-bold group-hover:text-blue-400 transition-colors uppercase">
                  {skill.name}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. WORK PROCESS */}
      <section
        id="process"
        className="relative z-10 max-w-7xl mx-auto px-6 py-32 border-t border-white/5"
      >
        <div className="mb-20 text-center">
          <h2 className="text-5xl font-black uppercase italic tracking-tighter mb-4">
            TECHNICAL <span className="text-blue-600">WORKFLOW.</span>
          </h2>
          <p className="text-slate-500 uppercase tracking-widest text-[10px] font-bold">
            TRANSFORMING CODE INTO BUSINESS RESULTS
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div
              key={step.id}
              className="group relative p-10 rounded-[2.5rem] bg-gradient-to-b from-white/[0.05] to-transparent border border-white/10 hover:border-blue-500/50 transition-all"
            >
              <div className="text-6xl font-black text-white/5 group-hover:text-blue-600/20 transition-colors absolute top-6 right-8 uppercase">
                {step.id}
              </div>
              <h4 className="font-black text-lg mb-4 tracking-tighter uppercase">
                {step.title}
              </h4>
              <p className="text-sm text-slate-400 leading-relaxed uppercase">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. GROWTH ENGINE */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-32">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-900 rounded-[4rem] p-12 md:p-24 overflow-hidden relative">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-6xl font-black uppercase italic mb-8 tracking-tighter leading-none">
                DOMINATE US <br /> SEARCH.
              </h2>
              <p className="text-blue-100 text-lg mb-10 font-medium uppercase leading-relaxed">
                WE MERGE HARDCODE PERFORMANCE WITH GOOGLE BUSINESS PROFILE
                STRATEGIES TO SECURE THE #1 SPOT IN YOUR MARKET.
              </p>
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-black/20 rounded-full border border-white/10 backdrop-blur-md">
                <CheckCircle2 className="text-emerald-400 w-5 h-5" />
                <span className="text-xs font-black tracking-widest uppercase">
                  100% LIGHTHOUSE PERFORMANCE SCORE
                </span>
              </div>
            </div>
            <div className="flex-shrink-0 bg-white/10 backdrop-blur-3xl p-12 rounded-[3rem] border border-white/20 text-center shadow-2xl">
              <div className="text-9xl font-black italic mb-2 tracking-tighter uppercase">
                #1
              </div>
              <div className="text-xs font-black uppercase tracking-[0.4em]">
                GOOGLE RANKING
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CONTACT SECTION */}
      <section
        id="contact"
        className="relative z-10 max-w-7xl mx-auto px-6 py-32 border-t border-white/5"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <h2 className="text-5xl font-black uppercase italic tracking-tighter mb-8">
              START THE <br />
              <span className="text-blue-600">PROJECT.</span>
            </h2>
            <p className="text-slate-400 mb-12 uppercase leading-relaxed">
              READY TO SCALE YOUR BUSINESS WITH ELITE DIGITAL INFRASTRUCTURE?
              CONTACT ME FOR A FREE TECHNICAL AUDIT.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-blue-600/20 transition-colors">
                  <Mail className="w-6 h-6 text-blue-500" />
                </div>
                <span className="font-bold tracking-widest uppercase italic">
                  HELLO@ENGINEER.IO
                </span>
              </div>
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-blue-600/20 transition-colors">
                  <MessageSquare className="w-6 h-6 text-blue-500" />
                </div>
                <span className="font-bold tracking-widest uppercase italic">
                  CONNECT VIA WHATSAPP
                </span>
              </div>
            </div>
          </div>
          <div className="p-10 rounded-[3rem] bg-white/[0.02] border border-white/5 backdrop-blur-3xl shadow-2xl shadow-blue-900/10">
            <form className="space-y-6">
              <div>
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-2 mb-2 block">
                  FULL NAME
                </label>
                <input
                  type="text"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 transition-colors uppercase text-sm"
                  placeholder="E.G. JOHN SMITH"
                />
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-2 mb-2 block">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 transition-colors uppercase text-sm"
                  placeholder="EMAIL@COMPANY.COM"
                />
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-2 mb-2 block">
                  PROJECT DETAILS
                </label>
                <textarea
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-500 transition-colors uppercase text-sm"
                  placeholder="BRIEFLY DESCRIBE YOUR GOALS..."
                ></textarea>
              </div>
              <button className="w-full bg-white text-black py-5 rounded-2xl font-black uppercase text-xs tracking-[0.2em] hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center gap-2">
                SEND MESSAGE <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 py-12 border-t border-white/5 text-center">
        <p className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.5em]">
          © 2026 ENGINEER.IO - CODE & STRATEGY FOR GLOBAL DOMINANCE
        </p>
      </footer>
    </div>
  );
}
