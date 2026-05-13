"use client";

import { motion } from "framer-motion";
import { Award, Presentation, Trophy, Users } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      title: "Technical Track Lead",
      organization: "RAMSITA 2026 Conference",
      icon: Users,
      description: "Appreciated for leading the Technical Track Team during RAMSITA 2026 international level conference, utilized for review and assessment of participants.",
      color: "from-primary/20 to-primary/5",
      borderColor: "group-hover:border-primary/50",
      iconColor: "text-primary",
    },
    {
      title: "Outside Promotion Team Coordinator",
      organization: "Techotsav-2025",
      icon: Presentation,
      description: "Worked as a Coordinator in the Outside Promotion Team for the technical fest Techotsav-2025 organized at AITR.",
      color: "from-secondary/20 to-secondary/5",
      borderColor: "group-hover:border-secondary/50",
      iconColor: "text-secondary",
    },
    {
      title: "Winner, Robo Race",
      organization: "Tech-o-tsav 2024 & IIST Technical Fest 2025",
      icon: Trophy,
      description: "Secured first place in the Robo Race competition across two major technical festivals.",
      color: "from-accent/20 to-accent/5",
      borderColor: "group-hover:border-accent/50",
      iconColor: "text-accent",
    },
    {
      title: "CPS & IoT Training Workshop",
      organization: "IIT Ropar",
      icon: Award,
      description: "Attended a 2-day intensive training workshop on Cyber-Physical Systems and Internet of Things by IIT Ropar in 2025.",
      color: "from-white/20 to-white/5",
      borderColor: "group-hover:border-white/50",
      iconColor: "text-white",
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 mb-4">
            Experience & Accolades
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            My journey beyond the code—leadership, events, and continuous learning.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group relative p-8 rounded-3xl bg-gradient-to-br ${exp.color} border border-white/10 ${exp.borderColor} transition-colors backdrop-blur-sm`}
              >
                <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                  <Icon className="w-32 h-32" />
                </div>
                
                <Icon className={`w-10 h-10 mb-6 ${exp.iconColor} group-hover:scale-110 transition-transform`} />
                <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                <h4 className="text-sm font-medium text-white/60 uppercase tracking-wider mb-4">{exp.organization}</h4>
                <p className="text-muted-foreground leading-relaxed relative z-10">
                  {exp.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
