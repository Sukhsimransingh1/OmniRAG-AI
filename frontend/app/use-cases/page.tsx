"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/navbar";
import { 
  ShieldCheck, 
  FileText, 
  TrendingUp, 
  Stethoscope, 
  Settings, 
  GraduationCap,
  Zap,
  Target,
  Clock,
  LayoutGrid,
  ArrowRight,
  Sparkles
} from "lucide-react";
import Link from "next/link";

export default function UseCases() {
  const cases = [
    {
      title: "Legal AI",
      icon: ShieldCheck,
      description: "Automate contract review, identify potential risks, and ensure regulatory compliance with precision.",
      features: ["Contract Summarization", "Clause Extraction", "Policy Analysis"],
      color: "emerald"
    },
    {
      title: "Research Assistant",
      icon: FileText,
      description: "Synthesize thousands of academic papers and technical documents into coherent research summaries.",
      features: ["Literature Review", "Data Extraction", "Citation Tracking"],
      color: "cyan"
    },
    {
      title: "Financial Analysis",
      icon: TrendingUp,
      description: "Process quarterly reports, financial statements, and market analysis documents for deeper insights.",
      features: ["Trend Detection", "Risk Assessment", "Statement Comparison"],
      color: "blue"
    },
    {
      title: "Healthcare",
      icon: Stethoscope,
      description: "Analyze clinical summaries, medical documents, and research papers while maintaining privacy.",
      features: ["Clinical Summaries", "Patient Data Insights", "Research Synthesis"],
      color: "emerald"
    },
    {
      title: "Technical Docs",
      icon: Settings,
      description: "Navigate complex API documentation, architecture manuals, and engineering guides effortlessly.",
      features: ["API Documentation", "Architecture Search", "Bug Report Analysis"],
      color: "cyan"
    },
    {
      title: "Education",
      icon: GraduationCap,
      description: "Transform study materials and academic PDFs into interactive learning modules and summaries.",
      features: ["Study Material Synthesis", "Flashcard Generation", "Concept Explanation"],
      color: "blue"
    }
  ];

  const benefits = [
    { title: "Faster Research", icon: Clock, desc: "Reduce research time from hours to seconds." },
    { title: "Contextual Retrieval", icon: Target, desc: "Get answers that understand the full context." },
    { title: "Memory-Aware AI", icon: Zap, desc: "AI that remembers your research journey." },
    { title: "Intelligent Summarization", icon: LayoutGrid, desc: "Extract key points from massive datasets." }
  ];

  return (
    <main className="min-h-screen bg-brand-bg text-brand-text selection:bg-brand-emerald/30 overflow-x-hidden">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 mb-8"
          >
            <Sparkles size={16} className="text-brand-cyan" />
            <span className="text-sm font-bold text-brand-cyan uppercase tracking-widest">Industry Solutions</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-bold mb-8"
          >
            AI Research Across <br />
            <span className="text-gradient">Every Domain</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed"
          >
            OmniRAG AI adapts to your specific field, providing domain-aware intelligence for your most critical documents.
          </motion.p>
        </div>
      </section>

      {/* USE CASE GRID */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cases.map((useCase, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="glass-card p-8 group border-white/5 hover:border-brand-emerald/30 transition-all duration-500"
              >
                <div className={`w-16 h-16 rounded-2xl bg-brand-${useCase.color}/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 shadow-2xl shadow-brand-${useCase.color}/20`}>
                  <useCase.icon className={`text-brand-${useCase.color}`} size={32} />
                </div>
                
                <h3 className="text-2xl font-bold mb-4">{useCase.title}</h3>
                <p className="text-zinc-400 mb-8 leading-relaxed">
                  {useCase.description}
                </p>
                
                <div className="space-y-4">
                  {useCase.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-sm font-medium text-zinc-300">
                      <div className={`w-1.5 h-1.5 rounded-full bg-brand-${useCase.color}`} />
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="mt-10 pt-8 border-t border-white/5">
                  <Link href="/workspace" className={`text-sm font-bold uppercase tracking-widest text-brand-${useCase.color} flex items-center gap-2 hover:gap-4 transition-all`}>
                    Try this use case <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="py-32 px-6 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Industry Benefits</h2>
            <p className="text-zinc-400">Why leading organizations choose OmniRAG AI for their research needs.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl border border-white/5 bg-brand-bg hover:bg-white/5 transition-colors text-center"
              >
                <div className="w-12 h-12 rounded-full bg-brand-emerald/10 flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="text-brand-emerald" size={24} />
                </div>
                <h4 className="font-bold mb-3">{benefit.title}</h4>
                <p className="text-sm text-zinc-500 leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-brand-emerald to-brand-cyan rounded-[40px] blur opacity-20" />
          <div className="relative glass-card p-12 md:p-24 text-center overflow-hidden">
            <h2 className="text-4xl md:text-6xl font-black mb-8">Start Using <br /> OmniRAG AI Today</h2>
            <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
              Ready to transform your document research workflow? Launch our interactive workspace and see the difference.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                href="/workspace"
                className="w-full sm:w-auto px-10 py-5 bg-white text-black font-black rounded-2xl hover:scale-105 transition-all shadow-2xl"
              >
                Launch Workspace
              </Link>
              <Link
                href="/how-it-works"
                className="w-full sm:w-auto px-10 py-5 bg-white/5 text-white border border-white/10 font-black rounded-2xl hover:bg-white/10 transition-all"
              >
                View Pipeline
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-white/5 text-center text-zinc-500 text-sm">
        <p>© 2026 OmniRAG AI. Built for domain-specific intelligence.</p>
      </footer>
    </main>
  );
}