"use client";

import { motion } from "framer-motion";
import { User, Code2, Briefcase, Mail } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
  const links = [
    { name: "About", icon: User, href: "#about" },
    { name: "Skills", icon: Code2, href: "#skills" },
    { name: "Projects", icon: Briefcase, href: "#projects" },
    { name: "Contact", icon: Mail, href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50"
    >
      <div className="flex items-center gap-2 md:gap-4 px-4 py-2 md:px-6 md:py-3 rounded-full bg-background/50 backdrop-blur-md border border-white/10 shadow-lg">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <a
              key={link.name}
              href={link.href}
              className="group relative flex flex-col items-center p-2 text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              <Icon className="w-5 h-5 mb-1" />
              <span className="text-[10px] font-medium uppercase tracking-widest hidden md:block">
                {link.name}
              </span>
              <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-primary -translate-x-1/2 transition-all duration-300 group-hover:w-full" />
            </a>
          );
        })}
        
        <div className="w-[1px] h-6 bg-white/10 mx-2 hidden md:block" />
        
        <div className="relative w-8 h-8 rounded-full overflow-hidden border border-white/20 ml-2 hidden md:block">
          <Image
            src="/profile.jpg"
            alt="Krishna"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </motion.nav>
  );
}
