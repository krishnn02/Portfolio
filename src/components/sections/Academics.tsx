"use client";

import { motion } from "framer-motion";
import { GraduationCap, BookOpen, School } from "lucide-react";

export default function Academics() {
  const education = [
    {
      degree: "B.Tech in Computer Science and IT",
      institution: "Acropolis Institute of Technology & Research, Indore",
      year: "2023 - 2027",
      score: "Average: 75.10%",
      icon: GraduationCap,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
      border: "border-purple-500/20",
    },
    {
      degree: "Class XII (MPBSE)",
      institution: "Lord Krishna Public School, Indore",
      year: "2023",
      score: "82.20%",
      icon: BookOpen,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
    },
    {
      degree: "Class X (CBSE)",
      institution: "Chameli Devi Public School, Indore",
      year: "2021",
      score: "91.20%",
      icon: School,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
    },
  ];

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 mb-4"
          >
            Academic Journey
          </motion.h2>
        </div>

        <div className="relative border-l-2 border-white/10 ml-6 md:ml-0 md:pl-0">
          {education.map((edu, index) => {
            const Icon = edu.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="mb-12 relative pl-10 md:pl-0 md:flex md:justify-between md:items-center group"
              >
                {/* Timeline Node */}
                <div className={`absolute left-[-9px] md:left-1/2 md:-translate-x-1/2 top-0 w-4 h-4 rounded-full ${edu.bg} border-2 ${edu.border} shadow-[0_0_15px_rgba(139,92,246,0.5)] group-hover:scale-150 transition-transform duration-300 z-10`} />

                {/* Content */}
                <div className={`md:w-[45%] ${index % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12 md:ml-auto"}`}>
                  <div className={`inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full ${edu.bg} ${edu.border} border text-sm font-medium ${edu.color}`}>
                    <Icon className="w-4 h-4" />
                    {edu.year}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{edu.degree}</h3>
                  <h4 className="text-muted-foreground mb-3">{edu.institution}</h4>
                  <div className="inline-block px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-semibold text-white/80">
                    {edu.score}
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
