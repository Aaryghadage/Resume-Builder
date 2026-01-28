import { FileText } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-background border-t border-primary/20">
      <div className="max-w-[100rem] mx-auto px-8 py-12">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center border border-primary/30">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <span className="font-heading text-2xl font-bold text-primary">
                ResumeAI
              </span>
            </div>
            <p className="text-foreground/60 leading-relaxed">
              Transform your career data into polished, professional resumes with cutting-edge technology.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-semibold text-foreground">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="/" className="text-foreground/60 hover:text-primary transition-colors duration-300">
                  Home
                </a>
              </li>
              <li>
                <a href="/upload" className="text-foreground/60 hover:text-primary transition-colors duration-300">
                  Upload Resume
                </a>
              </li>
              <li>
                <a href="/builder" className="text-foreground/60 hover:text-primary transition-colors duration-300">
                  Resume Builder
                </a>
              </li>
            </ul>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-semibold text-foreground">
              Features
            </h3>
            <ul className="space-y-3">
              <li className="text-foreground/60">PDF Upload & Parsing</li>
              <li className="text-foreground/60">Manual Resume Builder</li>
              <li className="text-foreground/60">Template Selection</li>
              <li className="text-foreground/60">Live Preview</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-foreground/60 text-sm">
            © {currentYear} Resume Parser & Builder. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-foreground/60 text-sm">
              Built with cutting-edge technology
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
