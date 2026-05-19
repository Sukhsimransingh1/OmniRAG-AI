"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/navbar";
import { 
  FileUp, 
  Scissors, 
  Binary, 
  Database, 
  Search, 
  MessageSquare, 
  Cpu, 
  Server, 
  Cloud, 
  Activity,
  ArrowRight,
  ChevronRight
} from "lucide-react";
import Link from "next/link";

export default function HowItWorks() {
  const steps = [
    {
      title: "Document Upload",
      description: "Secure ingestion of PDF and text documents with high-fidelity extraction.",
      icon: FileUp,
      details: ["OCR Support", "PDF Parsing", "Text Cleaning"],
      color: "emerald"
    },
    {
      title: "Semantic Chunking",
      description: "Breaking documents into meaningful segments while preserving context.",
      icon: Scissors,
      details: ["Recursive Splitting", "Semantic Boundaries", "Overlap Management"],
      color: "cyan"
    },
    {
      title: "Vector Embeddings",
      description: "Converting text into mathematical vectors using state-of-the-art models.",
      icon: Binary,
      details: ["HuggingFace Models", "Multi-lingual Support", "High-dim Vectors"],
      color: "blue"
    },
    {
      title: "Vector Storage",
      description: "Storing embeddings in ChromaDB for ultra-fast semantic retrieval.",
      icon: Database,
      details: ["Persistent Storage", "Metadata Filtering", "Scalable Indexing"],
      color: "emerald"
    },
    {
      title: "Hybrid Retrieval",
      description: "Finding the most relevant context using semantic and keyword search.",
      icon: Search,
      details: ["Vector Similarity", "BM25 Scoring", "Re-ranking Engine"],
      color: "cyan"
    },
    {
      title: "LLM Generation",
      description: "Generating precise answers using context-aware Llama models via Groq.",
      icon: MessageSquare,
      details: ["Conversational Memory", "Source Attribution", "Streaming Output"],
      color: "blue"
    }
  ];

  const architecture = [
    { name: "Frontend", icon: Cloud, desc: "Next.js & Framer Motion" },
    { name: "Backend", icon: Server, desc: "FastAPI & LangChain" },
    { name: "Vector DB", icon: Database, desc: "ChromaDB" },
    { name: "LLM Engine", icon: Cpu, desc: "Groq Llama 3" },
    { name: "Memory", icon: Activity, desc: "Persistent Chat History" },
  ];

  return (
    <main className="min-h-screen bg-brand-bg text-brand-text selection:bg-brand-emerald/30 overflow-x-hidden">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-bold mb-8"
          >
            How <span className="text-gradient">OmniRAG AI</span> Works
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed"
          >
            Explore the advanced Retrieval-Augmented Generation pipeline that powers our intelligent research assistant.
          </motion.p>
        </div>
      </section>

      {/* PIPELINE SECTION */}
      <section className="py-20 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 group hover:border-brand-emerald/30 transition-all duration-500 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <span className="text-8xl font-black italic">0{i + 1}</span>
                </div>
                
                <div className={`w-14 h-14 rounded-2xl bg-brand-${step.color}/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                  <step.icon className={`text-brand-${step.color}`} size={28} />
                </div>
                
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  {step.title}
                  <ChevronRight size={18} className="text-zinc-600 group-hover:translate-x-1 transition-transform" />
                </h3>
                <p className="text-zinc-400 mb-8 leading-relaxed">
                  {step.description}
                </p>
                
                <div className="space-y-3">
                  {step.details.map((detail, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-zinc-500">
                      <div className={`w-1.5 h-1.5 rounded-full bg-brand-${step.color}`} />
                      {detail}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ARCHITECTURE SECTION */}
      <section className="py-32 px-6 bg-white/[0.02] border-y border-white/5 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl aspect-square bg-brand-cyan/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">System Architecture</h2>
            <p className="text-zinc-400">A robust and scalable infrastructure designed for modern AI workloads.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {architecture.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 text-center hover:border-brand-cyan/30 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="text-brand-cyan" size={24} />
                </div>
                <h4 className="font-bold mb-2">{item.name}</h4>
                <p className="text-xs text-zinc-500">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK SECTION */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-16">The Technology Stack</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: "Next.js", desc: "React Framework" },
              { name: "FastAPI", desc: "Python API" },
              { name: "LangChain", desc: "AI Orchestration" },
              { name: "ChromaDB", desc: "Vector Database" },
              { name: "Groq", desc: "Inference Engine" },
              { name: "HuggingFace", desc: "Embedding Models" },
              { name: "TailwindCSS", desc: "Modern Styling" },
              { name: "Framer Motion", desc: "Fluid Animations" }
            ].map((tech, i) => (
              <div key={i} className="glass-card p-8 border-white/5">
                <h4 className="text-xl font-bold mb-1 text-white">{tech.name}</h4>
                <p className="text-xs text-zinc-500 uppercase tracking-widest">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto glass-card p-12 md:p-20 text-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-emerald/10 to-brand-cyan/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <h2 className="text-4xl md:text-6xl font-bold mb-8 relative z-10">Ready to start?</h2>
          <p className="text-xl text-zinc-400 mb-12 relative z-10">
            Experience the power of our RAG pipeline in the interactive workspace.
          </p>
          <Link
            href="/workspace"
            className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-brand-emerald to-brand-cyan text-brand-bg font-black rounded-2xl hover:scale-105 transition-all shadow-2xl relative z-10"
          >
            Launch Workspace
            <ArrowRight size={24} />
          </Link>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-white/5 text-center text-zinc-500 text-sm">
        <p>© 2026 OmniRAG AI. Deep Retrieval Technology.</p>
      </footer>
    </main>
  );
}