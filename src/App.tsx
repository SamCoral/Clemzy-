/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { 
  Music, 
  Mic2, 
  Disc, 
  Facebook, 
  MessageCircle, 
  Instagram, 
  Twitter,
  ChevronDown,
  ExternalLink
} from "lucide-react";

const Section = ({ children, id, className = "" }: { children: React.ReactNode; id?: string; className?: string }) => (
  <section id={id} className={`py-20 px-6 md:px-12 lg:px-24 ${className}`}>
    {children}
  </section>
);

export default function App() {
  const whatsapp1 = "08109285369";
  const whatsapp2 = "09161262817";

  return (
    <div className="min-h-screen font-sans selection:bg-orange-500 selection:text-white">
      {/* Header / Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
        <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-2xl font-display font-bold tracking-tighter uppercase">Big Clemzy</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-medium">Singer • Instrumentalist • Dancer</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest text-white/70">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#socials" className="hover:text-white transition-colors">Socials</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <Section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden pt-20">
        {/* Background Decorative Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[120px] -z-10" />
        <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-purple-500/10 rounded-full blur-[100px] -z-10" />

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold tracking-tighter leading-none mb-6">
            Feel the <span className="text-orange-500">Rhythm.</span><br />
            Live the <span className="text-purple-500">Vibe.</span>
          </h1>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 font-light">
            Experience the soulful melodies and electric energy of Big Clemzy.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="#contact" 
              className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300 uppercase tracking-widest text-sm"
            >
              Book Now
            </a>
            <a 
              href="#about" 
              className="px-8 py-4 border border-white/20 rounded-full hover:bg-white/5 transition-all duration-300 uppercase tracking-widest text-sm"
            >
              Learn More
            </a>
          </div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
        >
          <ChevronDown size={32} />
        </motion.div>
      </Section>

      {/* About Section */}
      <Section id="about" className="bg-[#0f0f0f]">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h2 className="text-4xl font-display font-bold mb-6 uppercase tracking-tight">The Artist</h2>
              <div className="w-20 h-1 bg-orange-500 mb-8" />
              <p className="text-lg text-white/70 leading-relaxed mb-6">
                Big Clemzy is a versatile and energetic performer who seamlessly blends the roles of a soulful singer, a skilled instrumentalist, and a dynamic dancer.
              </p>
              <p className="text-lg text-white/70 leading-relaxed">
                With a passion for rhythm and a commitment to delivering unforgettable experiences, Clemzy brings a unique professional music brand feel to every stage. Whether it's the smooth notes of an instrument or the high-energy moves on the dance floor, the vibe is always authentic.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square bg-white/5 rounded-2xl flex flex-col items-center justify-center p-6 border border-white/10 hover:border-orange-500/50 transition-colors">
                <Mic2 className="text-orange-500 mb-4" size={32} />
                <span className="text-xs uppercase tracking-widest font-bold">Singer</span>
              </div>
              <div className="aspect-square bg-white/5 rounded-2xl flex flex-col items-center justify-center p-6 border border-white/10 hover:border-purple-500/50 transition-colors">
                <Music className="text-purple-500 mb-4" size={32} />
                <span className="text-xs uppercase tracking-widest font-bold">Player</span>
              </div>
              <div className="aspect-square bg-white/5 rounded-2xl flex flex-col items-center justify-center p-6 border border-white/10 hover:border-blue-500/50 transition-colors">
                <Disc className="text-blue-500 mb-4" size={32} />
                <span className="text-xs uppercase tracking-widest font-bold">Vibe</span>
              </div>
              <div className="aspect-square bg-white/5 rounded-2xl flex flex-col items-center justify-center p-6 border border-white/10 hover:border-green-500/50 transition-colors">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }}>
                  <Disc className="text-green-500" size={32} />
                </motion.div>
                <span className="text-xs uppercase tracking-widest font-bold mt-4">Dancer</span>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Social Media Section */}
      <Section id="socials">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-display font-bold mb-16 uppercase tracking-tight">Connect with Clemzy</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.a 
              whileHover={{ scale: 1.02 }}
              href="https://facebook.com" 
              target="_blank"
              className="group p-10 bg-white/5 rounded-3xl border border-white/10 flex items-center justify-between hover:bg-white/10 transition-all"
            >
              <div className="flex items-center gap-6 text-left">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center">
                  <Facebook size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Facebook</h3>
                  <p className="text-white/50">Clement Anyebe</p>
                </div>
              </div>
              <ExternalLink className="text-white/20 group-hover:text-white transition-colors" />
            </motion.a>

            <motion.a 
              whileHover={{ scale: 1.02 }}
              href="https://tiktok.com" 
              target="_blank"
              className="group p-10 bg-white/5 rounded-3xl border border-white/10 flex items-center justify-between hover:bg-white/10 transition-all"
            >
              <div className="flex items-center gap-6 text-left">
                <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center border border-white/20">
                  <svg 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="w-8 h-8"
                  >
                    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold">TikTok</h3>
                  <p className="text-white/50">Big Clemzy</p>
                </div>
              </div>
              <ExternalLink className="text-white/20 group-hover:text-white transition-colors" />
            </motion.a>
          </div>
        </div>
      </Section>

      {/* Contact Section */}
      <Section id="contact" className="bg-orange-500 text-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 uppercase tracking-tighter">Get in Touch</h2>
          <p className="text-xl mb-12 font-medium opacity-80">Available for bookings, collaborations, and performances.</p>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <a 
              href={`https://wa.me/${whatsapp1.replace(/\s/g, '')}`} 
              target="_blank"
              className="flex items-center justify-center gap-3 px-8 py-6 bg-black text-white rounded-2xl font-bold text-lg hover:scale-105 transition-transform"
            >
              <MessageCircle />
              WhatsApp: {whatsapp1}
            </a>
            <a 
              href={`https://wa.me/${whatsapp2.replace(/\s/g, '')}`} 
              target="_blank"
              className="flex items-center justify-center gap-3 px-8 py-6 bg-black text-white rounded-2xl font-bold text-lg hover:scale-105 transition-transform"
            >
              <MessageCircle />
              WhatsApp: {whatsapp2}
            </a>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center text-white/40 text-sm tracking-widest uppercase font-medium">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start">
            <span className="text-white font-bold text-lg font-display tracking-tighter">BIG CLEMZY</span>
            <span>Singer • Instrumentalist • Dancer</span>
          </div>
          <p>© {new Date().getFullYear()} Big Clemzy. All rights reserved.</p>
          <div className="flex gap-6">
            <Facebook size={18} className="hover:text-white cursor-pointer transition-colors" />
            <Instagram size={18} className="hover:text-white cursor-pointer transition-colors" />
            <Twitter size={18} className="hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
      </footer>
    </div>
  );
}
