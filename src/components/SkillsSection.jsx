import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const SKILL_CATEGORIES = [
  {
    label: 'Design Tools',
    skills: [
      { name: 'Figma', level: 90 },
      { name: 'Adobe XD', level: 75 },
      { name: 'Sketch', level: 65 },
      { name: 'Canva', level: 85 },
    ],
  },
  {
    label: 'Programming',
    skills: [
      { name: 'Python', level: 85 },
      { name: 'JavaScript', level: 75 },
      { name: 'HTML/CSS', level: 90 },
      { name: 'C/C++', level: 70 },
    ],
  },
  {
    label: 'Frameworks & Libraries',
    skills: [
      { name: 'React', level: 70 },
      { name: 'NumPy', level: 75 },
      { name: 'Pandas', level: 75 },
      { name: 'Matplotlib', level: 70 },
    ],
  },
  {
    label: 'Data & Research',
    skills: [
      { name: 'Machine Learning', level: 70 },
      { name: 'Data Structures', level: 80 },
      { name: 'SQL', level: 75 },
      { name: 'User Research', level: 85 },
    ],
  },
];

export default function SkillsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className="relative py-32 z-10">
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <div className="w-12 h-px bg-primary" />
          <span className="font-mono text-xs uppercase tracking-widest text-primary">
            02 — Skills & Tools
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-16"
        >
          My <span className="text-primary">skills</span>.
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {SKILL_CATEGORIES.map((category, catIdx) => (
            <motion.div
              key={category.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + catIdx * 0.1 }}
              className="p-6 rounded-2xl border border-border/50 bg-card/30 backdrop-blur-sm"
            >
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent mb-6">
                {category.label}
              </h3>
              <div className="space-y-5">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="font-body text-sm text-foreground">{skill.name}</span>
                      <span className="font-mono text-xs text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.5 + catIdx * 0.1, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Languages & Tools Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-12 p-6 rounded-2xl border border-border/50 bg-card/30 backdrop-blur-sm"
        >
          <h3 className="font-mono text-xs uppercase tracking-widest text-accent mb-4">
            Languages & Tools
          </h3>
          <div className="flex flex-wrap gap-3">
            {['English', 'Hindi', 'Telugu', 'Git', 'VS Code', 'Jupyter Notebook', 'TensorFlow', 'ScikitLearn', 'Seaborn'].map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 rounded-full text-sm font-body bg-secondary/50 text-muted-foreground border border-border/30 hover:border-primary/30 hover:text-foreground transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
