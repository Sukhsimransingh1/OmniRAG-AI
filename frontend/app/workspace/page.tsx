"use client";

import Sidebar from "@/components/sidebar/sidebar";
import UploadBox from "@/components/upload/upload-box";
import ChatBox from "@/components/chat/chat-box";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import {
  Sparkles,
  LayoutDashboard,
  Menu,
} from "lucide-react";

import { useState } from "react";

export default function WorkspacePage() {

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  return (

    <main className="min-h-screen bg-brand-bg text-brand-text flex relative overflow-y-auto selection:bg-brand-emerald/30">

      {/* BACKGROUND GLOWS */}
      <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-brand-emerald/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-brand-cyan/10 rounded-full blur-[120px] pointer-events-none" />

      {/* MOBILE SIDEBAR OVERLAY */}
      <AnimatePresence>

        {sidebarOpen && (

          <motion.div
            initial={{ opacity: 0 }}

            animate={{ opacity: 1 }}

            exit={{ opacity: 0 }}

            onClick={() =>
              setSidebarOpen(false)
            }

            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          />

        )}

      </AnimatePresence>

      {/* SIDEBAR */}
      <div
        className={`fixed inset-y-0 left-0 z-50 transform ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
        } transition-transform duration-300 ease-in-out md:relative md:translate-x-0`}
      >

        <Sidebar
          onClose={() =>
            setSidebarOpen(false)
          }
        />

      </div>

      {/* MAIN CONTENT */}
      <section className="flex-1 relative z-10 w-full overflow-y-auto">

        {/* HEADER */}
        <header className="border-b border-white/5 px-6 md:px-8 py-4 md:py-6 bg-brand-bg/60 backdrop-blur-2xl flex items-center justify-between sticky top-0 z-20">

          <div className="flex items-center gap-4">

            {/* MOBILE MENU */}
            <button
              onClick={() =>
                setSidebarOpen(true)
              }

              className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors"
            >

              <Menu size={24} />

            </button>

            {/* ICON */}
            <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-emerald to-brand-cyan items-center justify-center shadow-xl shadow-brand-emerald/20">

              <LayoutDashboard
                className="text-brand-bg"
                size={22}
              />

            </div>

            {/* TITLE */}
            <div>

              <h2 className="text-xl md:text-2xl font-black text-white tracking-tight">

                Research Workspace

              </h2>

              <div className="flex items-center gap-2 mt-1">

                <div className="w-1.5 h-1.5 rounded-full bg-brand-emerald animate-pulse" />

                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">

                  System Active

                </span>

              </div>

            </div>

          </div>

          

        </header>

        {/* WORKSPACE BODY */}
        <div className="p-4 md:p-8">

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            className="w-full max-w-7xl mx-auto space-y-8"
          >

            {/* UPLOAD BOX */}
            <UploadBox />

            {/* DIVIDER */}
            <div className="relative py-2">

              <div
                className="absolute inset-0 flex items-center"
                aria-hidden="true"
              >

                <div className="w-full border-t border-white/5"></div>

              </div>

              <div className="relative flex justify-center">

                <span className="bg-brand-bg px-4 text-[10px] font-bold text-zinc-600 uppercase tracking-[0.3em]">

                  AI Intelligence Layer

                </span>

              </div>

            </div>

            {/* CHATBOX */}
            <ChatBox />

          </motion.div>

        </div>

      </section>

    </main>
  );
}