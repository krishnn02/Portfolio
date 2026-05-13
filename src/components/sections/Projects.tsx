"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ExternalLink, Database, Code, Server } from "lucide-react";

const GithubIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.24c3-.34 6-1.53 6-6.76a5.2 5.2 0 0 0-1.5-3.78 4.8 4.8 0 0 0-.15-3.72s-1.2-.38-3.9 1.44a13.4 13.4 0 0 0-7 0c-2.7-1.82-3.9-1.44-3.9-1.44a4.8 4.8 0 0 0-.15 3.72 5.2 5.2 0 0 0-1.5 3.78c0 5.22 3 6.42 6 6.76a4.8 4.8 0 0 0-1 3.24v4"/><path d="M9 20.5a5.5 5.5 0 0 1-5-2.5"/></svg>);

function ProjectCard({ project, index }: { project: any; index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Icon = project.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`group relative p-8 rounded-3xl bg-background border border-white/10 ${project.border} transition-all duration-500 overflow-hidden perspective-1000`}
    >
      <div 
        style={{ transform: "translateZ(50px)" }}
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} 
      />
      
      <div 
        style={{ transform: "translateZ(75px)" }}
        className="relative z-10 h-full flex flex-col"
      >
        <div className="flex justify-between items-start mb-8">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm shadow-xl">
            <Icon className="w-8 h-8 text-purple-400" />
          </div>
          <div className="flex gap-3">
            <button className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white/70 hover:text-white border border-white/5">
              <GithubIcon />
            </button>
            <button className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
              <ExternalLink className="w-5 h-5 text-white/70 hover:text-white" />
            </button>
          </div>
        </div>

        <div className="mb-4">
          <h3 className="text-3xl font-bold text-white mb-2">{project.title}</h3>
          <p className="text-purple-300 font-medium tracking-wide text-sm uppercase">{project.subtitle}</p>
        </div>

        <p className="text-muted-foreground leading-relaxed mb-6 flex-1">
          {project.description}
        </p>

        <div className="mb-6">
          <span className="inline-block px-3 py-1 rounded-md bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-medium">
            Role: {project.role}
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tech.map((tech: string) => (
            <span key={tech} className="px-3 py-1 rounded-full bg-white/5 text-white/70 text-xs font-medium border border-white/10 backdrop-blur-sm">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const projects = [
    {
      title: "Consilium",
      subtitle: "Review and Assessment Platform",
      description: "Developed a web-based application for managing participant evaluation in contests, including scoring, result processing, and automated certificate generation and distribution. The system streamlines manual workflows.",
      role: "Backend development",
      tech: ["Node.js", "Express", "MongoDB", "Automated Workflows"],
      icon: Server,
      gradient: "from-purple-600/40 via-blue-600/10 to-transparent",
      border: "hover:border-purple-500/50",
    },
    {
      title: "SecureLab",
      subtitle: "Food Lab Management System",
      description: "Built a backend system to manage food lab samples with role-based access, task assignment, and report tracking. Improved workflow efficiency and ensured secure handling of data.",
      role: "Backend development",
      tech: ["Node.js", "SQL/NoSQL", "Role-based Access Control", "REST API"],
      icon: Database,
      gradient: "from-blue-600/40 via-purple-600/10 to-transparent",
      border: "hover:border-blue-500/50",
    }
  ];

  return (
    <section id="projects" className="py-32 relative" ref={containerRef}>
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Showcasing backend architecture, scalable systems, and automated workflows.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
