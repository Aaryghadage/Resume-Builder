import { Link, useLocation } from 'react-router-dom';
import { FileText, Upload, Home } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Header() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-primary/20">
      <div className="max-w-[100rem] mx-auto px-8 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center border border-primary/30">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <span className="font-heading text-2xl font-bold text-primary">
                ResumeAI
              </span>
            </motion.div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-2">
            <Link to="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                  isActive('/')
                    ? 'bg-primary/10 text-primary border border-primary/30'
                    : 'text-foreground/70 hover:text-primary hover:bg-primary/5'
                }`}
              >
                <Home className="w-5 h-5" />
                <span className="hidden sm:inline">Home</span>
              </motion.button>
            </Link>

            <Link to="/upload">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                  isActive('/upload')
                    ? 'bg-primary/10 text-primary border border-primary/30'
                    : 'text-foreground/70 hover:text-primary hover:bg-primary/5'
                }`}
              >
                <Upload className="w-5 h-5" />
                <span className="hidden sm:inline">Upload</span>
              </motion.button>
            </Link>

            <Link to="/builder">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                  isActive('/builder')
                    ? 'bg-primary/10 text-primary border border-primary/30'
                    : 'text-foreground/70 hover:text-primary hover:bg-primary/5'
                }`}
              >
                <FileText className="w-5 h-5" />
                <span className="hidden sm:inline">Builder</span>
              </motion.button>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
