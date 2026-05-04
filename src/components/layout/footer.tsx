import Link from "next/link";
import { Code2, MessageSquare, Briefcase, Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background pt-16 pb-8">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 group mb-4">
              <Image 
                src="/logo_dark.png" 
                alt="Mont2 Academy Logo" 
                width={100} 
                height={100} 
                className="object-contain dark:hidden transition-all duration-300" 
              />
              <Image 
                src="/logo.png" 
                alt="Mont2 Academy Logo" 
                width={100} 
                height={100} 
                className="object-contain hidden dark:block transition-all duration-300" 
              />
            </Link>
            <p className="text-muted-foreground text-sm mb-6">
              Empowering minds for tomorrow's challenges. Our curriculum blends theory and practice, equipping students with the tools to navigate the data-rich landscape.
            </p>
            <div className="space-y-4 text-sm text-muted-foreground mb-6">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 flex-shrink-0 text-mont-orange" />
                <span>FIRST FLOOR, LIC BUILDING, NEAR MEHRAULI BUS STAND, OPP. TO SARVODAYA KANYA</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="flex-shrink-0 text-mont-orange" />
                <span>+91 9821721889</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="flex-shrink-0 text-mont-orange" />
                <span>contact2mont2@gmail.com</span>
              </div>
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
