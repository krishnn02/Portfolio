"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Cloud, Code2, Database, ExternalLink } from "lucide-react";

export default function Certifications() {
  const certifications = [
    {
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "2026",
      icon: Cloud,
      color: "from-[#FF9900]/20 to-transparent",
      iconColor: "text-[#FF9900]",
      link: "https://www.credly.com/users/krishna-khirbadodiya.3107e7d4",
    },
    {
      title: "Database Management Systems",
      issuer: "NPTEL",
      date: "2025",
      icon: Database,
      color: "from-emerald-500/20 to-transparent",
      iconColor: "text-emerald-500",
      link: "https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS145S53720061409170132",
    },
    {
      title: "Fundamentals of Object-Oriented Programming",
      issuer: "NPTEL",
      date: "2025",
      icon: Code2,
      color: "from-blue-500/20 to-transparent",
      iconColor: "text-blue-500",
      link: "https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS34S54720103004309467",
    }
  ];

  return (
    <section className="py-24 relative" id="certifications">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 mb-4"
            >
              Certifications
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-lg"
            >
              Official recognitions of technical proficiency.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <motion.a
                key={index}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="group relative p-1 rounded-2xl bg-gradient-to-br from-white/10 to-transparent cursor-pointer"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl`} />
                <div className="relative h-full p-6 rounded-xl bg-background flex flex-col justify-between overflow-hidden">
                  <div className="flex justify-between items-start mb-6 z-10">
                    <Icon className={`w-12 h-12 ${cert.iconColor}`} />
                    <div className="flex gap-2">
                      <ExternalLink className="w-5 h-5 text-white/30 group-hover:text-white/60 transition-colors" />
                      <BadgeCheck className="w-6 h-6 text-emerald-400" />
                    </div>
                  </div>
                  <div className="z-10">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{cert.title}</h3>
                    <p className="text-muted-foreground">{cert.issuer}</p>
                    <p className="text-sm font-medium text-white/50 mt-4">{cert.date}</p>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
