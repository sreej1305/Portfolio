import React from 'react';
import { Sparkles, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/30 bg-card/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="font-heading font-bold text-foreground">
              Sreeja Pariveda
            </span>
          </div>

          <p className="font-body text-sm text-muted-foreground flex items-center gap-1.5">
            Designed & Built with <Heart className="w-3.5 h-3.5 text-primary fill-primary" /> in 2024
          </p>

          <div className="flex items-center gap-6">
            <a
              href="mailto:sreejapariveda305@gmail.com"
              className="font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
            >
              Email
            </a>
            <a
              href="https://in.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/sreejapariveda"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
