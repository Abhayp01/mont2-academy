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
    id: "360-data-science",
    title: "360 Data Science",
    instructor: "Professional Data Scientists",
    rating: 4.9,
    reviews: 1240,
    price: "₹44,999",
    level: "Beginner to Pro",
    duration: "6 months",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "python-ml-bi",
    title: "Python ML & Business Intelligence",
    instructor: "Professional Data Scientists",
    rating: 4.8,
    reviews: 850,
    price: "₹34,999",
    level: "Intermediate",
    duration: "4-5 months",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "python-ml",
    title: "Python & Machine Learning",
    instructor: "Professional Data Scientists",
    rating: 4.8,
    reviews: 620,
    price: "₹19,999",
    level: "Intermediate",
    duration: "3-4 months",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "business-analyst",
    title: "Business Analyst with Visualization",
    instructor: "Professional Data Scientists",
    rating: 4.9,
    reviews: 2100,
    price: "₹21,999",
    level: "All Levels",
    duration: "2-4 months",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "sas-data-analyst",
    title: "SAS for Data Analyst",
    instructor: "Professional Data Scientists",
    rating: 4.7,
    reviews: 450,
    price: "₹14,999",
    level: "Intermediate",
    duration: "2-3 months",
    image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "tableau-viz",
    title: "Visualization Using Tableau",
    instructor: "Professional Data Scientists",
    rating: 4.8,
    reviews: 1320,
    price: "₹9,999",
    level: "Beginner",
    duration: "1-2 months",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "power-bi",
    title: "Visualization Using Power BI",
    instructor: "Professional Data Scientists",
    rating: 4.8,
    reviews: 1150,
    price: "₹9,999",
    level: "Beginner",
    duration: "1-2 months",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "sql-server",
    title: "SQL Server",
    instructor: "Professional Data Scientists",
    rating: 4.9,
    reviews: 890,
    price: "₹9,999",
    level: "Beginner",
    duration: "4-6 weeks",
    image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "adv-excel",
    title: "Advance Excel",
    instructor: "Professional Data Scientists",
    rating: 4.7,
    reviews: 2100,
    price: "₹4,999",
    level: "All Levels",
    duration: "4-5 weeks",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop"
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
              {["All", "Beginner", "Intermediate", "All Levels", "Beginner to Pro"].map((filter) => (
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
