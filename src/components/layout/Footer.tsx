"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import Image from "next/image";

const GithubIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.24c3-.34 6-1.53 6-6.76a5.2 5.2 0 0 0-1.5-3.78 4.8 4.8 0 0 0-.15-3.72s-1.2-.38-3.9 1.44a13.4 13.4 0 0 0-7 0c-2.7-1.82-3.9-1.44-3.9-1.44a4.8 4.8 0 0 0-.15 3.72 5.2 5.2 0 0 0-1.5 3.78c0 5.22 3 6.42 6 6.76a4.8 4.8 0 0 0-1 3.24v4"/><path d="M9 20.5a5.5 5.5 0 0 1-5-2.5"/></svg>);
const LinkedinIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>);

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-background pt-16 pb-8 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-primary/40 via-background to-background" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-white/10">
              <Image
                src="/profile.jpg"
                alt="Krishna Khirbadodiya"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
                Krishna Khirbadodiya
              </h2>
              <p className="text-muted-foreground mt-1 max-w-sm text-sm">
                Building scalable digital experiences with modern web technologies.
              </p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <a href="https://github.com/krishnn02" target="_blank" rel="noreferrer" className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors">
              <GithubIcon />
            </a>
            <a href="https://www.linkedin.com/in/krishna-khirbadodiya" target="_blank" rel="noreferrer" className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors">
              <LinkedinIcon />
            </a>
            <a href="mailto:krishnakhirbadodiya@gmail.com" className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors">
              <Mail className="w-5 h-5 text-foreground" />
            </a>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Krishna Khirbadodiya. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
