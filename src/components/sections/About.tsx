"use client";

import { motion } from "framer-motion";
import { User, Target, Heart, Sparkles } from "lucide-react";
import Image from "next/image";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
              About Me
            </h2>
            <div className="flex-1 h-[1px] bg-white/10" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <motion.div 
              variants={itemVariants} 
              className="lg:col-span-4"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/10 group shadow-2xl">
                <Image
                  src="/profile.jpg"
                  alt="Krishna Khirbadodiya"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <p className="text-white font-medium text-lg">Krishna Khirbadodiya</p>
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <motion.div variants={itemVariants} className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                  <p>
                    My objective is to grow as a Full Stack Developer by creating dynamic and efficient web solutions using both frontend and backend technologies. I thrive in building systems that solve real-world problems.
                  </p>
                  <p>
                    I am a resilient team player who believes in continuous learning. When I'm not coding, you can find me exploring my interests in Agricultural Technology or playing Kabaddi.
                  </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <motion.div variants={itemVariants} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors group">
                    <Target className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
                    <h3 className="text-white font-semibold mb-2">Strengths</h3>
                    <ul className="text-muted-foreground space-y-1">
                      <li>Teamwork</li>
                      <li>Resilient</li>
                      <li>Continuous Learner</li>
                    </ul>
                  </motion.div>

                  <motion.div variants={itemVariants} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-accent/50 transition-colors group">
                    <Sparkles className="w-8 h-8 text-accent mb-4 group-hover:scale-110 transition-transform" />
                    <h3 className="text-white font-semibold mb-2">Interests</h3>
                    <ul className="text-muted-foreground space-y-1">
                      <li>Web Development</li>
                      <li>Agricultural Tech</li>
                      <li>DevOps Infrastructure</li>
                    </ul>
                  </motion.div>

                  <motion.div variants={itemVariants} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-secondary/50 transition-colors group sm:col-span-2">
                    <Heart className="w-8 h-8 text-secondary mb-4 group-hover:scale-110 transition-transform" />
                    <h3 className="text-white font-semibold mb-2">Hobbies</h3>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {["Travelling", "Playing Kabaddi"].map((hobby) => (
                        <span key={hobby} className="px-3 py-1 rounded-full text-sm bg-white/5 border border-white/10">
                          {hobby}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
