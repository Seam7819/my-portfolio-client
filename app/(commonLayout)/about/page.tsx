"use client";

import Image from "next/image";
import { FaDownload, FaGithub, FaFolderOpen, FaTools, FaCalendarAlt } from "react-icons/fa";
import { motion } from "framer-motion";

const techStack = [
  "TypeScript", "React", "NextJS", "NodeJS", "ExpressJS", "Prisma", "MongoDB",
];

export default function AboutPage() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 px-6 sm:px-12 lg:px-20 bg-background text-foreground overflow-hidden transition-colors duration-500">
      
      {/* Background Decorative Elements */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-0 right-0 w-80 h-80 bg-primary/10 blur-[120px] rounded-full -z-10"
      />
      <motion.div 
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 blur-[120px] rounded-full -z-10"
      />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 lg:gap-20">
        
        {/* Left Side: Profile Image with Advanced Animations */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="md:w-5/12 flex justify-center relative"
        >
          {/* Floating Animation Wrapper */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative group"
          >
            {/* Spinning Gradient Border */}
            <div className="absolute -inset-2 bg-linear-to-tr from-purple-500 via-primary to-green-500 rounded-full blur-md opacity-40 group-hover:opacity-100 transition duration-1000 group-hover:duration-500 animate-spin-slow"></div>
            
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-background shadow-2xl z-10">
              <Image
                src="/profile.png"
                alt="Snu Seam"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                priority
              />
            </div>

            {/* Pulsing Decorative Ring */}
            <div className="absolute inset-0 rounded-full ring-8 ring-primary/20 animate-pulse z-0"></div>
          </motion.div>
        </motion.div>

        {/* Right Side: Content */}
        <div className="w-full md:w-7/12 flex flex-col items-center md:items-start text-center md:text-left space-y-8">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              About <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-500 to-green-500">Me</span>
            </h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "80px" }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-1.5 bg-primary rounded-full mt-2 mx-auto md:mx-0"
            />
          </motion.div>

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg text-muted-foreground leading-relaxed max-w-2xl"
          >
            I am a passionate <span className="text-foreground font-bold underline underline-offset-4 decoration-primary/50">Full-Stack Developer</span> dedicated to building modern, scalable, and secure web applications. 
          </motion.p>

          

          {/* Stats Strip (colored cards) */}
          <div className="w-full">
            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div className="rounded-2xl p-6 bg-slate-900/80 border border-slate-800/40 shadow-lg">
                <div className="flex flex-col items-start gap-2">
                  <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-blue-600">600+</div>
                  <div className="text-xs uppercase tracking-wider mt-1 text-slate-400">GitHub commits</div>
                </div>
              </div>

              <div className="rounded-2xl p-6 bg-slate-900/80 border border-slate-800/40 shadow-lg">
                <div className="flex flex-col items-start gap-2">
                  <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-green-400 to-green-500">15+</div>
                  <div className="text-xs uppercase tracking-wider mt-1 text-slate-400">Projects completed</div>
                </div>
              </div>

              <div className="rounded-2xl p-6 bg-slate-900/80 border border-slate-800/40 shadow-lg">
                <div className="flex flex-col items-start gap-2">
                  <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-purple-500">25+</div>
                  <div className="text-xs uppercase tracking-wider mt-1 text-slate-400">Technologies</div>
                </div>
              </div>

              <div className="rounded-2xl p-6 bg-slate-900/80 border border-slate-800/40 shadow-lg">
                <div className="flex flex-col items-start gap-2">
                  <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-pink-400 to-rose-500">1+</div>
                  <div className="text-xs uppercase tracking-wider mt-1 text-slate-400">Years experience</div>
                </div>
              </div>
            </div>
          </div>

          {/* Tech Stack Tags */}
          <div className="space-y-4 w-full">
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-primary/70">Technical Prowess</h4>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              
              {techStack.map((tech, index) => (
                <motion.span
                  key={index}
                  whileHover={{ scale: 1.1, backgroundColor: "var(--primary)", color: "var(--primary-foreground)" }}
                  className="px-5 py-2 bg-secondary/50 text-secondary-foreground border border-primary/5 rounded-full text-xs font-bold transition-all cursor-default backdrop-blur-sm"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-4 justify-center md:justify-start pt-6"
          >
            <a
              href="/Resume_seam_Full_Stack_Developer.pdf"
              download="Resume_seam_Full_Stack_Developer.pdf"
              className="flex items-center gap-3 bg-primary text-primary-foreground px-10 py-4 rounded-full font-bold shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all transform hover:-translate-y-1 active:scale-95"
            >
              <FaDownload /> Download Resume
            </a>
            <a
              href="https://github.com/Seam7819"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-secondary/80 text-secondary-foreground border border-primary/20 px-10 py-4 rounded-full font-bold hover:bg-foreground hover:text-background transition-all transform hover:-translate-y-1"
            >
              <FaGithub className="text-xl" /> GitHub
            </a>
          </motion.div>
        </div>

      
      </div>
    </section>
  );
}