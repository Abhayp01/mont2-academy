"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Circle, Menu, Play, X, MessageSquare, Download, FileText } from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

const COURSE_MODULES = [
  {
    title: "Module 1: Introduction",
    lessons: [
      { id: "1", title: "Welcome to the Course", duration: "5:30", completed: true, active: false },
      { id: "2", title: "Setting up your Environment", duration: "12:45", completed: true, active: false },
      { id: "3", title: "Python Crash Course", duration: "45:20", completed: false, active: true },
    ]
  },
  {
    title: "Module 2: Data Structures",
    lessons: [
      { id: "4", title: "Lists, Tuples, and Dictionaries", duration: "25:10", completed: false, active: false },
      { id: "5", title: "Advanced Data Manipulation", duration: "32:15", completed: false, active: false },
    ]
  }
];

export default function LearningPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      {/* HEADER */}
      <header className="h-16 border-b border-border bg-card flex items-center justify-between px-4 z-20 shrink-0">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-white/10 rounded-lg text-foreground transition-colors"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <Link href="/dashboard" className="hidden sm:flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm font-medium">
            <ArrowLeft size={16} /> Dashboard
          </Link>
          <div className="h-6 w-px bg-border hidden sm:block mx-2" />
          <h1 className="font-bold text-foreground text-sm sm:text-base truncate max-w-[200px] sm:max-w-md">
            Python for Data Science Masterclass
          </h1>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-3">
            <Progress value={65} className="w-32 h-2 bg-muted [&>div]:bg-gradient-primary" />
            <span className="text-xs font-bold text-foreground">65%</span>
          </div>
          <Button size="sm" className="bg-gradient-primary text-white border-0 hover:opacity-90">
            Next Lesson
          </Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* SIDEBAR - CURRICULUM */}
        <motion.aside
          initial={false}
          animate={{ 
            width: sidebarOpen ? 320 : 0,
            opacity: sidebarOpen ? 1 : 0
          }}
          className="h-full border-r border-border bg-card/50 flex flex-col shrink-0 overflow-hidden"
        >
          <div className="p-4 border-b border-border bg-card/80 backdrop-blur-md">
            <h2 className="font-bold text-foreground mb-2">Course Content</h2>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>2/5 lessons completed</span>
              <span>1h 45m left</span>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {COURSE_MODULES.map((module, i) => (
              <div key={i} className="border-b border-border/50">
                <div className="p-4 bg-background/30 font-semibold text-sm text-foreground">
                  {module.title}
                </div>
                <div className="flex flex-col">
                  {module.lessons.map((lesson) => (
                    <button
                      key={lesson.id}
                      className={`p-4 flex gap-3 text-left transition-colors border-l-2 ${
                        lesson.active 
                          ? "bg-mont-violet/10 border-mont-violet" 
                          : "border-transparent hover:bg-white/5"
                      }`}
                    >
                      <div className="shrink-0 mt-0.5">
                        {lesson.completed ? (
                          <CheckCircle2 size={18} className="text-mont-violet" />
                        ) : lesson.active ? (
                          <div className="w-4.5 h-4.5 rounded-full border-2 border-mont-violet flex items-center justify-center ml-[1px]">
                            <div className="w-1.5 h-1.5 bg-mont-violet rounded-full" />
                          </div>
                        ) : (
                          <Circle size={18} className="text-muted-foreground" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className={`text-sm ${lesson.active ? "text-foreground font-semibold" : "text-foreground/80"} leading-snug mb-1`}>
                          {lesson.title}
                        </p>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Play size={10} /> {lesson.duration}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.aside>

        {/* MAIN VIDEO AREA */}
        <main className="flex-1 flex flex-col bg-background h-full overflow-y-auto">
          {/* Mock Video Player */}
          <div className="w-full aspect-video bg-black relative shrink-0 group">
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center z-10 cursor-pointer bg-black/20 group-hover:bg-black/10 transition-colors">
              <div className="w-20 h-20 rounded-full bg-mont-violet/90 backdrop-blur-md flex items-center justify-center text-white shadow-[0_0_30px_rgba(108,92,231,0.5)] transform group-hover:scale-110 transition-transform">
                <Play size={32} fill="white" className="ml-2" />
              </div>
            </div>
            
            {/* Dummy Video Controls */}
            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-black/80 to-transparent flex items-end px-4 pb-2 z-10">
              <div className="w-full flex items-center gap-4 text-white text-xs">
                <Play size={16} fill="white" className="cursor-pointer" />
                <span className="font-mono">12:04 / 45:20</span>
                <div className="flex-1 h-1 bg-white/30 rounded-full cursor-pointer relative">
                  <div className="absolute left-0 top-0 bottom-0 w-1/4 bg-mont-violet rounded-full" />
                  <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 p-6 lg:p-10 max-w-5xl mx-auto w-full">
            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Python Crash Course</h1>
              <p className="text-muted-foreground">Module 1: Introduction</p>
            </div>

            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="bg-card border border-border rounded-xl p-1 h-auto mb-8 flex-wrap">
                <TabsTrigger value="overview" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">Overview</TabsTrigger>
                <TabsTrigger value="qna" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white flex gap-2">
                  <MessageSquare size={16} /> Q&A
                </TabsTrigger>
                <TabsTrigger value="downloads" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white flex gap-2">
                  <Download size={16} /> Resources
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="space-y-6">
                <div className="prose prose-invert max-w-none text-foreground/80">
                  <p>In this lesson, we will cover the core fundamentals of Python programming required for data science. This is a fast-paced crash course designed for those who have some programming experience but are new to Python.</p>
                  
                  <h3 className="text-foreground font-bold text-xl mt-6 mb-3">Key Topics Covered:</h3>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Python syntax and indentation rules</li>
                    <li>Variable assignment and dynamic typing</li>
                    <li>Basic operators (arithmetic, logical, comparison)</li>
                    <li>String manipulation and formatting</li>
                    <li>Control flow (if/else statements, loops)</li>
                  </ul>
                </div>
              </TabsContent>
              
              <TabsContent value="qna">
                <div className="text-center py-12 glass-card rounded-2xl border-dashed">
                  <MessageSquare className="mx-auto h-12 w-12 text-muted-foreground mb-4 opacity-50" />
                  <h3 className="text-lg font-bold text-foreground mb-2">Have a question?</h3>
                  <p className="text-muted-foreground mb-6">Search existing questions or ask a new one.</p>
                  <Button variant="outline" className="border-mont-violet text-mont-violet">Ask Question</Button>
                </div>
              </TabsContent>

              <TabsContent value="downloads">
                <div className="space-y-4">
                  {[
                    { name: "python_cheatsheet.pdf", size: "2.4 MB" },
                    { name: "lesson_code_snippets.zip", size: "15 KB" }
                  ].map((file, i) => (
                    <div key={i} className="flex items-center justify-between p-4 glass-card rounded-xl border border-border hover:border-mont-violet/50 transition-colors">
                      <div className="flex items-center gap-3">
                        <FileText size={20} className="text-mont-violet" />
                        <div>
                          <p className="font-bold text-foreground text-sm">{file.name}</p>
                          <p className="text-xs text-muted-foreground">{file.size}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="hover:bg-mont-violet/10 hover:text-mont-violet">
                        Download
                      </Button>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
}
