"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, Database, Layout, Terminal, Globe } from "lucide-react";

export default function Skills() {
  const categories = [
    {
      title: "Core Engineering",
      icon: Cpu,
      skills: ["C/C++", "Data Structures", "Algorithms", "OOP"],
      color: "from-blue-500/20 to-cyan-500/20",
      textColor: "text-blue-400"
    },
    {
      title: "Backend Systems",
      icon: Database,
      skills: ["Node.js", "Express", "MongoDB", "SQL", "REST APIs"],
      color: "from-green-500/20 to-emerald-500/20",
      textColor: "text-green-400"
    },
    {
      title: "Modern Frontend",
      icon: Layout,
      skills: ["React 19", "Next.js", "Tailwind CSS", "Framer Motion"],
      color: "from-purple-500/20 to-pink-500/20",
      textColor: "text-purple-400"
    },
    {
      title: "Tools & DevOps",
      icon: Terminal,
      skills: ["Git & GitHub", "Docker", "CI/CD", "AWS", "Vercel"],
      color: "from-orange-500/20 to-red-500/20",
      textColor: "text-orange-400"
    }
  ];

  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      {/* Abstract background shapes */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary/30 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/30 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-4 backdrop-blur-md"
          >
            Technical Arsenal
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Powering Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Solutions</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-500 overflow-hidden"
              >
                {/* Gradient Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="relative z-10">
                  <div className={`p-3 rounded-2xl bg-white/5 border border-white/10 w-fit mb-6 ${cat.textColor} shadow-lg backdrop-blur-sm group-hover:scale-110 transition-transform duration-500`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-6 tracking-tight">{cat.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-muted-foreground text-xs font-medium group-hover:border-white/10 group-hover:text-white transition-colors duration-300 backdrop-blur-md"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
