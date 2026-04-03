/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Instagram, ExternalLink, Github, Globe, Twitter, Youtube } from "lucide-react";
import type { ReactNode } from "react";

// Custom TikTok icon since Lucide doesn't have a perfect one
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

interface LinkItem {
  title: string;
  url: string;
  icon?: ReactNode;
}

const mainLinks: LinkItem[] = [
  { title: "Meu Site Oficial", url: "https://example.com", icon: <Globe className="w-5 h-5" /> },
  { title: "Canal no YouTube", url: "https://youtube.com", icon: <Youtube className="w-5 h-5" /> },
  { title: "Portfólio GitHub", url: "https://github.com", icon: <Github className="w-5 h-5" /> },
  { title: "Twitter / X", url: "https://twitter.com", icon: <Twitter className="w-5 h-5" /> },
];

const socialLinks = [
  { icon: <Instagram className="w-6 h-6" />, url: "https://instagram.com", label: "Instagram" },
  { icon: <TikTokIcon className="w-6 h-6" />, url: "https://tiktok.com", label: "TikTok" },
];

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col items-center px-6 py-16">
      {/* Profile Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center mb-10"
      >
        <div className="relative mb-4">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-xl bg-white">
            <img 
              src="https://picsum.photos/seed/bio-avatar/200/200" 
              alt="Profile Logo" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-neutral-900 mb-1">@seuusuario</h1>
        <p className="text-neutral-500 text-center max-w-xs">
          Criador de conteúdo & Desenvolvedor. Bem-vindo ao meu espaço digital.
        </p>
      </motion.div>

      {/* Social Icons Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="flex gap-6 mb-12"
      >
        {socialLinks.map((social, index) => (
          <motion.a
            key={index}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="text-neutral-400 hover:text-neutral-900 transition-colors"
            aria-label={social.label}
          >
            {social.icon}
          </motion.a>
        ))}
      </motion.div>

      {/* Main Links Section */}
      <div className="w-full max-w-md space-y-4">
        {mainLinks.map((link, index) => (
          <motion.a
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.02, backgroundColor: "#ffffff" }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center justify-between p-4 bg-white/50 backdrop-blur-sm border border-neutral-200 rounded-2xl shadow-sm hover:shadow-md transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="p-2 bg-neutral-100 rounded-xl text-neutral-600 group-hover:bg-neutral-900 group-hover:text-white transition-colors">
                {link.icon}
              </div>
              <span className="font-medium text-neutral-800">{link.title}</span>
            </div>
            <ExternalLink className="w-4 h-4 text-neutral-300 group-hover:text-neutral-500 transition-colors" />
          </motion.a>
        ))}
      </div>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="mt-auto pt-16 text-neutral-400 text-xs tracking-widest uppercase"
      >
        BioLinks &copy; 2026
      </motion.footer>
    </div>
  );
}
