"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  Rocket, 
  Cpu, 
  Database, 
  ShieldCheck, 
  Zap, 
  Layers, 
  Globe, 
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Search,
  MessageSquare,
  FileText
} from "lucide-react";
import Navbar from "@/components/layout/navbar";

export default function Home() {
  const features = [
    {
      title: "Hybrid RAG Engine",
      description: "Combines semantic vector search with keyword-based BM25 for pinpoint accuracy.",
      icon: Search,
      color: "emerald"
    },
    {
      title: "Multi-Domain Intelligence",
      description: "Specialized models for legal, financial, healthcare, and technical research.",
      icon: Globe,
      color: "cyan"
    },
    {
      title: "Contextual Memory",
      description: "Advanced conversation tracking that understands long-term research context.",
      icon: MessageSquare,
      color: "blue"
    },
    {
      title: "Instant Ingestion",
      description: "Upload PDFs and documents for immediate semantic indexing and retrieval.",
      icon: Zap,
      color: "emerald"
    }
  ];

  const techStack = [
    { name: "Next.js", icon: "/logo.png" }, // Using logo as placeholder if specific icons aren't available
    { name: "FastAPI", icon: "/logo.png" },
    { name: "LangChain", icon: "/logo.png" },
    { name: "ChromaDB", icon: "/logo.png" },
    { name: "Groq", icon: "/logo.png" },
    { name: "Tailwind", icon: "/logo.png" },
  ];

  return (
    <main className="min-h-screen bg-brand-bg text-brand-text selection:bg-brand-emerald/30 overflow-x-hidden">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6">
        {/* Background Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] opacity-20 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-emerald/40 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-brand-cyan/30 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md"
          >
            <Sparkles size={16} className="text-brand-emerald" />
            <span className="text-xs md:text-sm font-medium tracking-wide text-zinc-300 uppercase">
              The Future of AI Research is Here
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-8xl font-bold tracking-tight mb-8"
          >
            Unlock Knowledge with <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-emerald via-brand-cyan to-brand-blue animate-gradient">
              OmniRAG AI
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            A premium multi-domain research platform powered by advanced RAG technology. 
            Transform your static documents into an interactive, intelligent knowledge base.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link
              href="/workspace"
              className="group relative px-8 py-4 bg-white text-black font-bold rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] flex items-center gap-2"
            >
              Start Researching
              <Rocket size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
            <Link
              href="/how-it-works"
              className="px-8 py-4 bg-white/5 text-white border border-white/10 font-bold rounded-2xl transition-all duration-300 hover:bg-white/10 backdrop-blur-md"
            >
              See How It Works
            </Link>
          </motion.div>
        </div>

        {/* Hero Image / Dashboard Preview */}
        <div className="py-12 md:py-20" />
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Powerful Features</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Built with state-of-the-art AI technologies to provide the most accurate research results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 group hover:border-brand-emerald/30 transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl bg-brand-${feature.color}/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`text-brand-${feature.color}`} size={24} />
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS PREVIEW */}
      <section className="py-32 px-6 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">Visual RAG Pipeline</h2>
            <p className="text-zinc-400 mb-10 text-lg">
              Understand how your documents are processed, indexed, and retrieved using our advanced architecture.
            </p>
            <ul className="space-y-6">
              {[
                "PDF & Document Ingestion",
                "Recursive Semantic Chunking",
                "HuggingFace Vector Embeddings",
                "ChromaDB Persistent Storage"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-emerald/20 flex items-center justify-center">
                    <CheckCircle2 size={14} className="text-brand-emerald" />
                  </div>
                  <span className="font-medium text-zinc-200">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-12">
              <Link href="/how-it-works" className="inline-flex items-center gap-2 text-brand-emerald font-bold hover:gap-4 transition-all">
                Learn more about the architecture <ArrowRight size={20} />
              </Link>
            </div>
          </div>
          <div className="flex-1 w-full max-w-md">
            <div className="relative glass-card aspect-square p-8 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-emerald/5 to-brand-cyan/5" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-full h-full border-2 border-dashed border-white/10 rounded-full flex items-center justify-center"
              >
                <div className="w-2/3 h-2/3 border-2 border-dashed border-white/10 rounded-full flex items-center justify-center">
                  <div className="w-1/2 h-1/2 border-2 border-dashed border-white/10 rounded-full" />
                </div>
              </motion.div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 bg-brand-bg border border-white/10 rounded-2xl flex items-center justify-center shadow-2xl z-10 neon-glow-emerald">
                  <Database size={40} className="text-brand-emerald" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* USE CASES PREVIEW */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-16">Built for Every Industry</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {[
              { title: "Legal AI", icon: ShieldCheck, desc: "Analyze contracts and policies instantly." },
              { title: "Research Assistant", icon: FileText, desc: "Navigate thousands of academic papers." },
              { title: "Financial Analysis", icon: Zap, desc: "Process quarterly reports and statements." }
            ].map((useCase, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="glass-card p-8 border-white/5 hover:border-brand-cyan/30 transition-all"
              >
                <useCase.icon className="text-brand-cyan mb-6" size={32} />
                <h3 className="text-xl font-bold mb-2">{useCase.title}</h3>
                <p className="text-zinc-400 text-sm mb-6">{useCase.desc}</p>
                <Link href="/use-cases" className="text-xs font-bold uppercase tracking-widest text-brand-cyan hover:text-white transition-colors">
                  Explore Use Case
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section className="py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-zinc-500 mb-12">Powered by Industry Leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all">
             <span className="text-xl font-bold text-white">Next.js</span>
             <span className="text-xl font-bold text-white">FastAPI</span>
             <span className="text-xl font-bold text-white">LangChain</span>
             <span className="text-xl font-bold text-white">ChromaDB</span>
             <span className="text-xl font-bold text-white">Groq</span>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] bg-brand-emerald/10 blur-[100px] rounded-full" />
        <div className="max-w-4xl mx-auto text-center relative z-10 glass-card p-12 md:p-20 border-white/10">
          <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to evolve your research?</h2>
          <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
            Join the elite researchers using OmniRAG AI to unlock insights hidden in their documents.
          </p>
          <Link
            href="/workspace"
            className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-brand-emerald to-brand-cyan text-brand-bg font-black rounded-2xl hover:scale-105 transition-all shadow-2xl"
          >
            Launch Workspace Now
            <Rocket size={24} />
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/5 py-20 px-6 bg-black">
  <div className="max-w-7xl mx-auto">

    {/* Brand Section */}
    <div className="flex flex-col gap-8">

      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-emerald to-brand-cyan flex items-center justify-center shadow-lg shadow-brand-emerald/20">
          <Image
            src="/logo.png"
            alt="OmniRAG AI"
            width={34}
            height={34}
            className="rounded-xl"
          />
        </div>

        <div>
          <h2 className="text-4xl font-black tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
            OmniRAG AI
          </h2>

          <p className="text-brand-emerald text-xs font-bold uppercase tracking-[0.3em] mt-1">
            Premium Research Platform
          </p>
        </div>
      </div>

      {/* Description */}
      <p className="max-w-4xl text-lg md:text-2xl leading-relaxed text-zinc-400">
        OmniRAG AI is an advanced multi-domain research assistant that transforms
        documents into intelligent, contextual conversations using
        Retrieval-Augmented Generation (RAG).
      </p>

    </div>

    {/* Divider */}
    <div className="border-t border-white/5 my-12" />

    {/* Bottom */}
    <div className="flex justify-center">
      <p className="text-zinc-500 text-sm md:text-base text-center">
        © 2026 OmniRAG AI. Built by{" "}
        <span className="text-brand-emerald font-bold">
          Sukhsimran Singh
        </span>
      </p>
    </div>

  </div>
</footer>
    </main>
  );
}