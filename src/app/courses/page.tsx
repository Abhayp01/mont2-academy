"use client";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CourseCard, CourseType } from "@/components/course-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, BookOpen } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

const ALL_COURSES: CourseType[] = [
  {
    id: "ds-python",
    title: "Python for Data Science Masterclass",
    instructor: "Dr. Sarah Chen",
    rating: 4.9,
    reviews: 1240,
    price: "$99",
    level: "Beginner",
    duration: "40 hours",
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bfce8?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "ml-applied",
    title: "Applied Machine Learning with Scikit-Learn",
    instructor: "James Wilson",
    rating: 4.8,
    reviews: 850,
    price: "$149",
    level: "Intermediate",
    duration: "65 hours",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "dl-specialization",
    title: "Deep Learning & Neural Networks",
    instructor: "Dr. Elena Rodriguez",
    rating: 4.9,
    reviews: 2100,
    price: "$199",
    level: "Advanced",
    duration: "80 hours",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "mlops-deployment",
    title: "MLOps: Deploying Models to Production",
    instructor: "David Kim",
    rating: 4.7,
    reviews: 520,
    price: "$149",
    level: "Advanced",
    duration: "30 hours",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "stats-probability",
    title: "Statistics & Probability for ML",
    instructor: "Prof. Alan Turing (AI Avatar)",
    rating: 4.9,
    reviews: 3100,
    price: "$79",
    level: "Beginner",
    duration: "45 hours",
    image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "nlp-transformers",
    title: "NLP with Transformers & LLMs",
    instructor: "Dr. Elena Rodriguez",
    rating: 4.9,
    reviews: 980,
    price: "$199",
    level: "Advanced",
    duration: "50 hours",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop"
  }
];

export default function CoursesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filteredCourses = ALL_COURSES.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === "All" || course.level === activeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-28 pb-20">
        <div className="container mx-auto px-6 lg:px-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
            <div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 mb-4 text-mont-violet"
              >
                <BookOpen size={24} />
                <span className="font-semibold tracking-wider uppercase text-sm">Course Catalog</span>
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-extrabold text-foreground"
              >
                Master Your Craft
              </motion.h1>
            </div>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground text-lg max-w-md text-right hidden md:block"
            >
              Choose from our selection of premium, industry-focused courses.
            </motion.p>
          </div>

          {/* Search and Filters */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col md:flex-row gap-4 mb-12 glass-card p-4 rounded-2xl"
          >
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input 
                type="text" 
                placeholder="Search courses by title, topic, or instructor..." 
                className="pl-12 bg-background border-border h-12 rounded-xl focus-visible:ring-mont-violet"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
              <Button variant="outline" className="h-12 px-4 rounded-xl border-border bg-background gap-2 flex-shrink-0">
                <Filter size={18} /> Filters
              </Button>
              {["All", "Beginner", "Intermediate", "Advanced"].map((filter) => (
                <Button 
                  key={filter}
                  variant={activeFilter === filter ? "default" : "outline"}
                  className={`h-12 px-6 rounded-xl flex-shrink-0 transition-all ${
                    activeFilter === filter 
                      ? "bg-primary text-white border-primary shadow-[0_0_15px_rgba(108,92,231,0.4)]" 
                      : "bg-background border-border hover:border-mont-violet/50"
                  }`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </Button>
              ))}
            </div>
          </motion.div>

          {/* Course Grid */}
          {filteredCourses.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCourses.map((course, i) => (
                <CourseCard key={course.id} course={course} index={i} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center flex flex-col items-center justify-center glass-card rounded-3xl border border-dashed border-border">
              <Search className="h-12 w-12 text-muted-foreground mb-4 opacity-50" />
              <h3 className="text-xl font-bold text-foreground mb-2">No courses found</h3>
              <p className="text-muted-foreground max-w-md">
                We couldn't find any courses matching "{searchTerm}" for the {activeFilter} level. Try adjusting your filters.
              </p>
              <Button 
                variant="outline" 
                className="mt-6 border-mont-violet text-mont-violet hover:bg-mont-violet/10"
                onClick={() => { setSearchTerm(""); setActiveFilter("All"); }}
              >
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
