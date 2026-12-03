'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Download, Mail } from 'lucide-react';

export function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="home" className="hero relative isolate min-h-[min(900px,100svh)] overflow-hidden pt-28">
      {/* Background Image: Headshot positioned gracefully on the right half */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-full sm:w-[75%] md:w-[62%] lg:w-[52%]">
          <Image
            src="/headshot.jpg"
            alt="Panyam Lakshmi Narasimhudu"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 55vw"
            className="object-cover object-top opacity-90 transition-opacity"
          />
          {/* Subtle gradient feathering the left edge of the photo into the hero background */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#f0f8fb] via-[#f0f8fb]/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#f0f8fb] via-transparent to-transparent opacity-80" />
        </div>
        {/* Left side soft tint for crystal-clear readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#f0f8fb] via-[#f0f8fb]/90 via-40% to-transparent sm:via-48% md:via-45%" />
      </div>

      <div className="section relative z-10 flex min-h-[min(780px,calc(100svh-7rem))] items-center pb-36 lg:pb-40">
        <div className="w-full max-w-2xl lg:max-w-3xl">
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75 }}>
            <h1 className="text-2xl font-extrabold leading-snug tracking-tight text-[#18324A] sm:text-3xl md:text-4xl lg:text-[2.65rem] lg:leading-[1.18]">
              Hey, I&apos;m <span className="text-[#168DAB]">Panyam Lakshmi Narasimhudu</span>
            </h1>
            <p className="mt-4 text-base font-semibold tracking-wide text-[#28566c] sm:text-lg">
              Full Stack Developer <span className="text-[#E76F51]">•</span> AI Enthusiast <span className="text-[#E76F51]">•</span> Creative Problem Solver
            </p>
            <p className="mt-4 max-w-2xl text-base leading-8 text-[#35566a] sm:text-lg">
              MCA student and developer building modern web applications and AI-powered solutions. I enjoy turning ambitious ideas into useful products with clean architecture, thoughtful interfaces, and practical problem-solving.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="button-primary">
                Explore My Projects <ArrowDownRight size={17} />
              </a>
              <a href="/resume.pdf" download="Panyam_Lakshmi_Narasimhudu_Resume.pdf" className="button-secondary">
                <Download size={16} /> Download Resume
              </a>
              <a href="#contact" className="button-secondary">
                <Mail size={16} /> Contact Me
              </a>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-[#42677a]">
              <span>06 featured projects</span>
              <span>MCA · CGPA 9.1</span>
              <span>Web · AI · Mobile</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Ocean waves transition to next section */}
      <div className="ocean" aria-hidden="true">
        <div className="wave wave-back" />
        <div className="wave wave-front" />
        <div className="ocean-line" />
      </div>
      <a
        href="#about"
        className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2 rounded-full border border-white/75 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[.18em] text-[#31586c] shadow-sm backdrop-blur-sm transition-all hover:bg-white hover:shadow-md"
      >
        Begin the journey
      </a>
    </section>
  );
}
