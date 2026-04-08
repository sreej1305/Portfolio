import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Link as Linkedin, GitBranch as Github, Phone, ArrowUpRight, Send } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const CONTACT_LINKS = [
  { icon: Mail, label: 'Email', value: 'sreejapariveda305@gmail.com', href: 'mailto:sreejapariveda305@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+91-6305529913', href: 'tel:+916305529913' },
  { icon: Linkedin, label: 'LinkedIn', value: 'LinkedIn', href: 'https://in.linkedin.com' },
  { icon: Github, label: 'GitHub', value: 'GitHub', href: 'https://github.com/sreejapariveda' },
];

export default function ContactSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    // Simulate send
    await new Promise(r => setTimeout(r, 1000));
    toast.success('Message sent! I\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
    setSending(false);
  };

  return (
    <section id="contact" className="relative py-32 z-10">
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <div className="w-12 h-px bg-primary" />
          <span className="font-mono text-xs uppercase tracking-widest text-primary">
            05 — Contact
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-heading text-4xl md:text-6xl font-bold text-foreground leading-tight"
            >
              Initiate<br />
              <span className="text-primary">Collaboration</span>.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-6 font-body text-lg text-muted-foreground max-w-md"
            >
              I'm actively seeking internship opportunities. Let's create something meaningful together.
            </motion.p>

            {/* Availability indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="mt-8 inline-flex items-center gap-3 px-5 py-3 rounded-full border border-accent/30 bg-accent/5"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-widest text-accent">
                Available for Internship
              </span>
            </motion.div>

            {/* Contact Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="mt-10 space-y-4"
            >
              {CONTACT_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 p-4 rounded-xl border border-border/50 bg-card/30 hover:border-primary/30 hover:bg-card/50 transition-all"
                  >
                    <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    <div className="flex-1">
                      <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                        {link.label}
                      </span>
                      <p className="font-body text-sm text-foreground">{link.value}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6 p-8 rounded-2xl border border-border/50 bg-card/30 backdrop-blur-sm">
              <div>
                <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2 block">
                  Name
                </label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  required
                  className="bg-secondary/30 border-border/50 focus:border-primary text-foreground placeholder:text-muted-foreground/50"
                />
              </div>
              <div>
                <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2 block">
                  Email
                </label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your@email.com"
                  required
                  className="bg-secondary/30 border-border/50 focus:border-primary text-foreground placeholder:text-muted-foreground/50"
                />
              </div>
              <div>
                <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2 block">
                  Message
                </label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about the opportunity..."
                  required
                  rows={5}
                  className="bg-secondary/30 border-border/50 focus:border-primary text-foreground placeholder:text-muted-foreground/50 resize-none"
                />
              </div>
              <Button
                type="submit"
                disabled={sending}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-body font-medium h-12 rounded-xl"
              >
                {sending ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    Sending...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="w-4 h-4" />
                    Send Message
                  </span>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
