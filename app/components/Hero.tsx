"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  SiCss3,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTypescript,
} from "react-icons/si";

const subtitles = [
  "a Full Stack Developer |",
  "a MERN Stack Developer |",
  "a Next JS Developer |",
  "a Front End Developer |",
  "a Web Developer |",
  "a React JS Developer |",
  "a TypeScript Developer |",
  "a Dedicated Learner |",
  "a Technology Enthusiast |",
  "a Backend Developer",
];

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = window.setInterval(() => {
      setDisplayText(subtitles[currentIndex].slice(0, i));
      i++;
      if (i > subtitles[currentIndex].length) {
        clearInterval(interval);
        setTimeout(() => {
          setCurrentIndex((prev) => (prev + 1) % subtitles.length);
        }, 1500);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-12 lg:px-20 pt-20 
    relative bg-linear-to-b from-background via-background to-muted/20 text-foreground overflow-hidden transition-colors duration-500">
      
     
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-primary/10 blur-3xl"
      ></motion.div>

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full bg-accent/10 blur-3xl"
      ></motion.div>

      {/* Left Content */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="md:w-1/2 space-y-6 text-center md:text-left relative z-10"
      >
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
          Hi, I’m{" "}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-500 to-green-500">
            Snu Seam
          </span>
        </h1>

        {/* Animated subtitle */}
        <h2 className="text-lg sm:text-xl lg:text-2xl min-h-8 flex items-center justify-center md:justify-start gap-2 text-muted-foreground">
          {displayText}
          <span className="border-r-2 border-primary animate-pulse ml-1 h-6"></span>
          <span className="ml-1 flex items-center">
            {currentIndex === 0 && <SiJavascript className="text-yellow-500 text-2xl" />}
            {currentIndex === 1 && <SiMongodb className="text-green-600 text-2xl" />}
            {currentIndex === 2 && <SiNextdotjs className="text-foreground text-2xl" />}
            {currentIndex === 3 && <SiHtml5 className="text-orange-500 text-2xl" />}
            {currentIndex === 4 && <SiCss3 className="text-blue-500 text-2xl" />}
            {currentIndex === 5 && <SiReact className="text-blue-400 text-2xl" />}
            {currentIndex === 6 && <SiTypescript className="text-blue-600 text-2xl" />}
            {currentIndex === 7 && <SiJavascript className="text-yellow-500 text-2xl" />}
            {currentIndex === 8 && <SiJavascript className="text-yellow-500 text-2xl" />}
            {currentIndex === 9 && <SiNodedotjs className="text-green-600 text-2xl" />}
          </span>
        </h2>

        <p className="text-muted-foreground max-w-lg mx-auto md:mx-0 text-base sm:text-lg">
          I build modern, scalable, and user-friendly web applications with a
          passion for clean code and great UX.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
          <Link
            href="/projects"
            className="bg-primary text-primary-foreground px-8 py-3 rounded-full shadow-lg font-semibold hover:opacity-90 transition transform hover:scale-105 duration-300 text-center"
          >
            🚀 Get Started
          </Link>
          <Link
            href="/contact"
            className="border-2 border-primary text-primary px-8 py-3 rounded-full font-semibold hover:bg-primary hover:text-primary-foreground transition duration-300 text-center"
          >
            📩 Contact Me
          </Link>
        </div>
      </motion.div>

      {/* Right Content (Profile Image) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2 }}
        className="md:w-1/2 flex justify-center mt-12 md:mt-0 relative z-10"
      >
        <div
          className="relative rounded-full p-1 bg-linear-to-tr from-purple-500 to-green-500 shadow-2xl transition-all duration-500 hover:shadow-purple-500/20"
        >
          <div className="relative rounded-full overflow-hidden w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 bg-card">
            <Image
              src="/profile.png"
              alt="Profile"
              fill
              className="object-cover hover:scale-110 transition-transform duration-500"
              priority
            />
          </div>
         
          <div className="absolute inset-0 rounded-full ring-4 ring-primary/20 animate-ping -z-10"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;