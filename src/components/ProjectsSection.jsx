import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowUpRight } from 'lucide-react';

const PROJECTS = [
  {
    title: 'QuerySense — Intelligent SQL Workload Platform',
    description: 'Developed an AI-integrated analytical system monitoring 10,000+ daily queries, reducing execution time by 40% through automated indexing, caching, and query restructuring recommendations.',
    image: 'https://media.base44.com/images/public/69d67fb33c7ad2391312b1a5/91ebb0eaa_generated_4cde6d03.png',
    tags: ['SQL', 'Python', 'AI/ML', 'Data Analytics'],
    kpi: '40% Faster Execution',
    link: 'https://github.com/sreejapariveda',
    date: 'Sep 2023',
  },
  {
    title: 'Concert Ticket Success Predictor',
    description: 'Engineered machine learning model predicting high-demand events with 58% accuracy by analyzing historical data. Created 2D and 3D analytical visualizations across 300+ scenarios.',
    image: 'https://media.base44.com/images/public/69d67fb33c7ad2391312b1a5/2a7c1601f_generated_4a1895c9.png',
    tags: ['Machine Learning', 'Python', 'Jupyter', 'Data Viz'],
    kpi: '58% Prediction Accuracy',
    link: 'https://github.com/sreejapariveda',
    date: 'Mar 2024',
  },
  {
    title: 'ReasonaAI — NLP Library',
    description: 'Built an AI-driven dynamic support system for 500+ queries, improving accuracy by 35% and reliability from 65 to 88% through prompt engineering workflows.',
    image: 'https://media.base44.com/images/public/69d67fb33c7ad2391312b1a5/df42c9964_generated_af63d05d.png',
    tags: ['NLP', 'Python', 'AI', 'Prompt Engineering'],
    kpi: '+35% Query Accuracy',
    link: 'https://github.com/sreejapariveda',
    date: 'May 2024',
  },
  {
    title: 'Figma Design Portfolio & Case Studies',
    description: 'A comprehensive collection of user-centered design work including wireframes, prototypes, and design system components built in Figma.',
    image: 'https://media.base44.com/images/public/69d67fb33c7ad2391312b1a5/f87afab38_generated_2a8fad58.png',
    tags: ['Figma', 'UI/UX', 'Prototyping', 'Design Systems'],
    kpi: 'Full Case Studies',
    link: 'https://www.figma.com/files/team/1491352792745327340',
    date: '2024',
  },
];

function ProjectCard({ project, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const isEven = index % 2 === 0;

  // 3D Tilt Logic
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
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

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="group grid lg:grid-cols-2 gap-8 items-center"
      style={{ perspective: 1000 }}
    >
      {/* 3D Interactive Card wrapper */}
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d"
        }}
        className={`relative overflow-hidden rounded-2xl cursor-pointer ${!isEven ? 'lg:order-2' : ''}`}
      >
        <div 
          className="aspect-video relative"
          style={{ transform: "translateZ(30px)" }} // Pop-out effect
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-75 rounded-2xl"
          />
          {/* KPI overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
            <div className="px-6 py-3 rounded-xl bg-background/80 backdrop-blur-md border border-border/50">
              <span className="font-mono text-sm text-accent">{project.kpi}</span>
            </div>
          </div>
        </div>
        {/* Grid overlay on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none">
          <div className="w-full h-full grid grid-cols-6 grid-rows-4">
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} className="border border-foreground" />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <div className={`${!isEven ? 'lg:order-1 lg:text-right' : ''}`}>
        <span className="font-mono text-xs uppercase tracking-widest text-primary mb-3 block">
          {project.date}
        </span>
        <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4 leading-snug">
          {project.title}
        </h3>
        <p className="font-body text-muted-foreground leading-relaxed mb-6">
          {project.description}
        </p>
        <div className={`flex flex-wrap gap-2 mb-6 ${!isEven ? 'lg:justify-end' : ''}`}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs font-mono bg-secondary/50 text-muted-foreground border border-border/30"
            >
              {tag}
            </span>
          ))}
        </div>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 text-sm font-body text-primary hover:text-accent transition-colors ${!isEven ? 'lg:flex-row-reverse' : ''}`}
        >
          <span>View Project</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="projects" className="relative py-32 z-10">
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <div className="w-12 h-px bg-primary" />
          <span className="font-mono text-xs uppercase tracking-widest text-primary">
            03 — Selected Work
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-20"
        >
          The <span className="text-primary">evidence</span> grid.
        </motion.h2>

        <div className="space-y-24">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
