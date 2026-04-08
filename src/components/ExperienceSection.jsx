import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Award, Users } from 'lucide-react';

const EDUCATION = [
  {
    degree: 'B.Tech in Computer Science',
    school: 'SR University',
    period: 'Nov 2022 — Apr 2026',
    gpa: 'GPA: 8.4 / 10',
    coursework: ['AI', 'Machine Learning', 'Data Structures', 'Object Oriented Programming', 'Network Security Project Management'],
  },
  {
    degree: 'Intermediate (12th Grade)',
    school: 'Kakatiya Junior College',
    period: 'Passout 2022',
    gpa: null,
    coursework: [],
  },
  {
    degree: 'Secondary School (10th Grade)',
    school: 'Montessori Group of Schools',
    period: 'Passout 2020',
    gpa: null,
    coursework: [],
  },
];

const EXTRACURRICULARS = [
  {
    icon: Award,
    title: 'IEEE and CSI Student Chapters',
    desc: 'Organized workshops, facilitated team activities, and managed event logistics.',
  },
  {
    icon: Users,
    title: 'Hackathon Participant',
    desc: 'Engaged with professionals and peers during industrial visits and technical events at Hackathons.',
  },
  {
    icon: GraduationCap,
    title: 'Community Outreach',
    desc: 'Guided community outreach initiatives, mentoring young learners and fostering academic and personal growth.',
  },
];

export default function ExperienceSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="relative py-32 z-10">
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <div className="w-12 h-px bg-primary" />
          <span className="font-mono text-xs uppercase tracking-widest text-primary">
            04 — Education & Activities
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Education Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-12">
              <span className="text-primary">Education</span>.
            </h2>

            <div className="relative pl-8 border-l-2 border-primary/30 space-y-8">
              {EDUCATION.map((edu, i) => (
                <div key={edu.degree} className="relative">
                  <div className="absolute -left-10 top-1 w-4 h-4 rounded-full bg-primary" />
                  <span className="font-mono text-xs uppercase tracking-widest text-accent">
                    {edu.period}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-foreground mt-1">
                    {edu.degree}
                  </h3>
                  <p className="font-body text-muted-foreground">{edu.school}</p>
                  {edu.gpa && (
                    <p className="font-mono text-sm text-primary mt-1">{edu.gpa}</p>
                  )}
                  {edu.coursework.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="px-3 py-1 rounded-full text-xs font-body bg-secondary/50 text-muted-foreground border border-border/30"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="absolute -left-2 bottom-0 w-4 h-4 rounded-full bg-secondary border-2 border-primary/30" />
            </div>
          </motion.div>

          {/* Extracurriculars */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-12">
              <span className="text-primary">Activities</span>.
            </h2>

            <div className="space-y-6">
              {EXTRACURRICULARS.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                    className="group flex gap-4 p-5 rounded-2xl border border-border/50 bg-card/30 backdrop-blur-sm hover:border-primary/30 transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-foreground">{item.title}</h3>
                      <p className="font-body text-sm text-muted-foreground mt-1">{item.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
