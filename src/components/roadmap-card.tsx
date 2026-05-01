"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Circle, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

export interface RoadmapTopic {
  id: string;
  title: string;
  description: string;
  progress: number;
  lessons: { id: string; title: string; completed: boolean; difficulty: "Easy" | "Medium" | "Hard" }[];
}

export function RoadmapCard({ topic, index }: { topic: RoadmapTopic; index: number }) {
  const [expanded, setExpanded] = useState(false);

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case "Easy": return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
      case "Medium": return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      case "Hard": return "bg-red-500/10 text-red-500 border-red-500/20";
      default: return "";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="border border-border rounded-2xl bg-card overflow-hidden hover:border-mont-violet/30 transition-colors"
    >
      <div 
        className="p-6 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-bold font-heading text-foreground">{topic.title}</h3>
            <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
              {topic.progress}%
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">{topic.description}</p>
        </div>

        <div className="flex items-center gap-6 w-full md:w-auto">
          <div className="flex-1 md:w-48 hidden md:block">
            <Progress value={topic.progress} className="h-2 bg-muted [&>div]:bg-gradient-primary" />
          </div>
          <div className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full hover:bg-white/5">
            {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </div>
        </div>
        
        {/* Mobile progress */}
        <div className="w-full md:hidden mt-2">
          <Progress value={topic.progress} className="h-1.5 bg-muted [&>div]:bg-gradient-primary" />
        </div>
      </div>

      <motion.div
        initial={false}
        animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
        className="overflow-hidden bg-background/50"
      >
        <div className="p-6 border-t border-border/50 flex flex-col gap-3">
          {topic.lessons.map((lesson) => (
            <div 
              key={lesson.id} 
              className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                {lesson.completed ? (
                  <CheckCircle2 size={18} className="text-mont-violet" />
                ) : (
                  <Circle size={18} className="text-muted-foreground group-hover:text-foreground transition-colors" />
                )}
                <span className={`text-sm ${lesson.completed ? "text-muted-foreground line-through" : "text-foreground font-medium"}`}>
                  {lesson.title}
                </span>
              </div>
              <Badge variant="outline" className={`text-xs ${getDifficultyColor(lesson.difficulty)}`}>
                {lesson.difficulty}
              </Badge>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
