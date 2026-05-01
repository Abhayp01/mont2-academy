import Link from "next/link";
import { BrainCircuit, Code2, MessageSquare, Briefcase } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background pt-16 pb-8">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 group mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center text-white">
                <BrainCircuit size={18} />
              </div>
              <span className="font-bold text-lg tracking-tight">
                MONT2 <span className="text-gradient">ACADEMY</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm mb-6">
              Empowering the next generation of data scientists and AI engineers with real-world skills.
            </p>
            <div className="flex items-center gap-4 text-muted-foreground">
              <Link href="#" className="hover:text-foreground transition-colors">
                <MessageSquare size={20} />
              </Link>
              <Link href="#" className="hover:text-foreground transition-colors">
                <Code2 size={20} />
              </Link>
              <Link href="#" className="hover:text-foreground transition-colors">
                <Briefcase size={20} />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold font-heading mb-4 text-foreground">Programs</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/courses" className="hover:text-foreground transition-colors">Python for Data Science</Link></li>
              <li><Link href="/courses" className="hover:text-foreground transition-colors">Applied Machine Learning</Link></li>
              <li><Link href="/courses" className="hover:text-foreground transition-colors">Deep Learning Specialization</Link></li>
              <li><Link href="/courses" className="hover:text-foreground transition-colors">MLOps & Deployment</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold font-heading mb-4 text-foreground">Resources</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/roadmap" className="hover:text-foreground transition-colors">Data Science Roadmap</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Project Portfolio</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Interview Prep</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold font-heading mb-4 text-foreground">Company</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Contact</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} MONT2 Academy. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-foreground transition-colors">Terms</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
