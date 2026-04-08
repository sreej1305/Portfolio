import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Layers, Search, PenTool, Monitor } from 'lucide-react';

const FOCUS_AREAS = [
  { icon: Search, title: 'User Research', desc: 'Understanding user needs through data-driven insights' },
  { icon: PenTool, title: 'Wireframing', desc: 'Structuring intuitive information architecture' },
  { icon: Layers, title: 'Prototyping', desc: 'Building interactive high-fidelity prototypes' },
  { icon: Monitor, title: 'Visual Design', desc: 'Crafting beautiful, accessible interfaces' },
];

export default function AboutSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="relative py-32 z-10">
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <div className="w-12 h-px bg-primary" />
          <span className="font-mono text-xs uppercase tracking-widest text-primary">
            01 — About Me
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - Description */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-heading text-4xl md:text-5xl font-bold text-foreground leading-tight"
            >
              Design with <span className="text-primary">purpose</span>,
              <br />build with precision.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 space-y-4 font-body text-muted-foreground text-lg leading-relaxed"
            >
              <p>
                A B.Tech Computer Science student actively pursuing a Technical Graduate Trainee role or internship opportunity.
              </p>
              <p>
                I demonstrate strong collaboration and communication abilities, along with effective analytical and problem-solving skills. Adaptable and flexible, with a willingness to upskill — a leaning individual with a burning mindset.
              </p>
              <p>
                My coursework spans AI, Machine Learning, Data Structures, Object-Oriented Programming, and Network Security Project Management.
              </p>
            </motion.div>
          </div>

          {/* Right - Focus Areas */}
          <div className="grid grid-cols-2 gap-4">
            {FOCUS_AREAS.map((area, i) => {
              const Icon = area.icon;
              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="group p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 hover:bg-card transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-foreground mb-2">{area.title}</h3>
                  <p className="font-body text-sm text-muted-foreground">{area.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
