"use client";

import { motion } from "framer-motion";
import { BrainCircuit, BookOpen, Map, Trophy, Settings, LogOut, Bell, Search, PlayCircle } from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";

const ENROLLED_COURSES = [
  {
    id: "ds-python",
    title: "Python for Data Science Masterclass",
    instructor: "Dr. Sarah Chen",
    progress: 65,
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bfce8?q=80&w=800&auto=format&fit=crop",
    lastAccessed: "2 hours ago"
  },
  {
    id: "ml-applied",
    title: "Applied Machine Learning with Scikit-Learn",
    instructor: "James Wilson",
    progress: 12,
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=800&auto=format&fit=crop",
    lastAccessed: "3 days ago"
  }
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* SIDEBAR */}
      <aside className="w-full md:w-64 border-r border-border bg-card/50 hidden md:flex flex-col">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2 group mb-10">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center text-white shadow-lg">
              <BrainCircuit size={18} />
            </div>
            <span className="font-bold text-lg tracking-tight">
              MONT2 <span className="text-gradient">ACADEMY</span>
            </span>
          </Link>

          <nav className="space-y-2">
            <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 text-primary font-medium">
              <BookOpen size={20} />
              My Learning
            </Link>
            <Link href="/roadmap" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors">
              <Map size={20} />
              My Roadmap
            </Link>
            <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors">
              <Trophy size={20} />
              Certificates
            </Link>
          </nav>
        </div>

        <div className="mt-auto p-6 space-y-2">
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors">
            <Settings size={20} />
            Settings
          </Link>
          <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-500/10 transition-colors">
            <LogOut size={20} />
            Sign Out
          </Link>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* TOPBAR */}
        <header className="h-20 border-b border-border bg-background/80 backdrop-blur-md flex items-center justify-between px-8 z-10">
          <div className="flex items-center gap-4 flex-1">
            {/* Mobile menu trigger could go here */}
            <div className="relative w-full max-w-md hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input 
                placeholder="Search your courses..." 
                className="pl-10 bg-card border-border rounded-xl h-10 w-full focus-visible:ring-mont-violet"
              />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <button className="relative text-muted-foreground hover:text-foreground transition-colors">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-mont-orange rounded-full" />
            </button>
            <div className="flex items-center gap-3 border-l border-border pl-6">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-bold text-foreground">John Doe</p>
                <p className="text-xs text-muted-foreground">Premium Member</p>
              </div>
              <Avatar className="h-10 w-10 border-2 border-mont-violet cursor-pointer hover:opacity-80 transition-opacity">
                <AvatarImage src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=150&auto=format&fit=crop" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        {/* SCROLLABLE CONTENT */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="max-w-5xl mx-auto">
            <div className="mb-10">
              <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, John! 👋</h1>
              <p className="text-muted-foreground">Ready to continue your data science journey?</p>
            </div>

            {/* CONTINUE LEARNING */}
            <h2 className="text-xl font-bold text-foreground mb-6">Continue Learning</h2>
            
            <div className="grid lg:grid-cols-2 gap-6 mb-12">
              {ENROLLED_COURSES.map((course, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={course.id}
                  className="glass-card rounded-2xl overflow-hidden group cursor-pointer border border-border hover:border-mont-violet/30 transition-all flex flex-col sm:flex-row"
                >
                  <div className="relative w-full sm:w-48 h-40 sm:h-auto shrink-0">
                    <Image src={course.image} alt={course.title} fill className="object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <PlayCircle className="text-white w-12 h-12" />
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col flex-1">
                    <div className="text-xs text-muted-foreground mb-2">Last accessed {course.lastAccessed}</div>
                    <h3 className="font-bold text-foreground line-clamp-2 mb-1 group-hover:text-mont-violet transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">{course.instructor}</p>
                    
                    <div className="mt-auto">
                      <div className="flex justify-between text-xs mb-2">
                        <span className="font-medium text-foreground">{course.progress}% Complete</span>
                      </div>
                      <Progress value={course.progress} className="h-2 bg-muted [&>div]:bg-gradient-primary" />
                      
                      <Link href={`/learn/${course.id}`}>
                        <Button className="w-full mt-4 bg-white/5 hover:bg-white/10 text-foreground border border-border group-hover:border-mont-violet/50 transition-colors">
                          Resume Course
                        </Button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* RECOMMENDED FOR YOU */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">Recommended For You</h2>
              <Link href="/courses" className="text-sm text-mont-violet hover:underline font-medium">Browse All</Link>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="glass-card p-6 rounded-2xl border border-border text-center flex flex-col items-center justify-center h-48 border-dashed">
                <Trophy className="w-12 h-12 text-muted-foreground mb-3 opacity-50" />
                <h4 className="font-bold text-foreground mb-1">Deep Learning</h4>
                <p className="text-xs text-muted-foreground mb-4">Complete ML first to unlock</p>
                <Button variant="outline" size="sm" disabled>Locked</Button>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
