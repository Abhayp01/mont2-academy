"use client";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { RoadmapCard, RoadmapTopic } from "@/components/roadmap-card";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import { Target, TrendingUp, Award, Map as MapIcon } from "lucide-react";

const TRACKER_DATA: RoadmapTopic[] = [
  {
    id: "python",
    title: "1. Python Fundamentals",
    description: "Master the core Python concepts needed for data science.",
    progress: 100,
    lessons: [
      { id: "1", title: "Variables & Data Types", completed: true, difficulty: "Easy" },
      { id: "2", title: "Control Flow & Loops", completed: true, difficulty: "Easy" },
      { id: "3", title: "Functions & OOP", completed: true, difficulty: "Medium" }
    ]
  },
  {
    id: "data-manipulation",
    title: "2. Data Manipulation",
    description: "Learn to clean, transform, and analyze data.",
    progress: 80,
    lessons: [
      { id: "4", title: "NumPy Basics", completed: true, difficulty: "Easy" },
      { id: "5", title: "Pandas DataFrames", completed: true, difficulty: "Medium" },
      { id: "6", title: "Data Cleaning Techniques", completed: false, difficulty: "Medium" }
    ]
  },
  {
    id: "stats",
    title: "3. Mathematics & Statistics",
    description: "The mathematical foundation of all ML algorithms.",
    progress: 45,
    lessons: [
      { id: "7", title: "Linear Algebra Essentials", completed: true, difficulty: "Medium" },
      { id: "8", title: "Probability Distributions", completed: false, difficulty: "Hard" },
      { id: "9", title: "Hypothesis Testing", completed: false, difficulty: "Hard" }
    ]
  },
  {
    id: "ml",
    title: "4. Machine Learning",
    description: "Predictive modeling and classical algorithms.",
    progress: 0,
    lessons: [
      { id: "10", title: "Linear & Logistic Regression", completed: false, difficulty: "Medium" },
      { id: "11", title: "Decision Trees & Random Forests", completed: false, difficulty: "Medium" },
      { id: "12", title: "Unsupervised Learning (Clustering)", completed: false, difficulty: "Hard" }
    ]
  },
  {
    id: "dl",
    title: "5. Deep Learning",
    description: "Neural networks and advanced AI architectures.",
    progress: 0,
    lessons: [
      { id: "13", title: "Neural Networks Intro", completed: false, difficulty: "Medium" },
      { id: "14", title: "CNNs for Computer Vision", completed: false, difficulty: "Hard" },
      { id: "15", title: "Transformers & LLMs", completed: false, difficulty: "Hard" }
    ]
  }
];

export default function RoadmapPage() {
  const overallProgress = 35; // Mock progress

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-28 pb-20">
        <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
          
          <div className="mb-12 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-center md:justify-start gap-3 mb-4 text-mont-orange"
              >
                <MapIcon size={24} />
                <span className="font-semibold tracking-wider uppercase text-sm">Interactive Tracker</span>
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-extrabold text-foreground mb-4"
              >
                Data Science Roadmap
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-muted-foreground text-lg max-w-2xl mx-auto md:mx-0"
              >
                Track your progress through our industry-vetted curriculum. Master these topics sequentially to become a job-ready Data Scientist.
              </motion.p>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-6 rounded-3xl w-full md:w-72 shrink-0 border-mont-violet/20"
            >
              <div className="flex justify-between items-end mb-2">
                <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Overall Progress</span>
                <span className="text-3xl font-extrabold text-foreground text-gradient">{overallProgress}%</span>
              </div>
              <Progress value={overallProgress} className="h-3 bg-muted [&>div]:bg-gradient-primary mb-4" />
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Target size={14}/> 15 Topics</span>
                <span className="flex items-center gap-1"><Award size={14}/> 1 Certificate</span>
              </div>
            </motion.div>
          </div>

          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute left-[3.25rem] top-10 bottom-10 w-0.5 bg-border z-0" />

            <div className="space-y-8 relative z-10">
              {TRACKER_DATA.map((topic, i) => (
                <div key={topic.id} className="flex gap-6 relative">
                  <div className="hidden lg:flex flex-col items-center shrink-0 w-24">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold z-10 ${
                      topic.progress === 100 
                        ? "bg-gradient-primary text-white shadow-[0_0_15px_rgba(108,92,231,0.5)]" 
                        : topic.progress > 0 
                          ? "bg-card border-2 border-mont-violet text-mont-violet"
                          : "bg-card border-2 border-border text-muted-foreground"
                    }`}>
                      {i + 1}
                    </div>
                  </div>
                  
                  <div className="flex-1 w-full">
                    <RoadmapCard topic={topic} index={i} />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
