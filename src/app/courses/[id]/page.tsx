"use client";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, CheckCircle2, Star, Clock, Users, BookOpen, FileText, Download, Code, Trophy } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useParams } from "next/navigation";
import Image from "next/image";

// Extended mock data for course details
const COURSE_DETAILS = {
  id: "ds-python",
  title: "Python for Data Science Masterclass",
  subtitle: "From absolute beginner to advanced data scientist. Learn Python, Pandas, NumPy, and basic ML concepts.",
  instructor: {
    name: "Dr. Sarah Chen",
    role: "Senior Data Scientist @ Google",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop",
    students: "45,000+",
    courses: 4
  },
  rating: 4.9,
  reviews: 1240,
  studentsEnrolled: 8450,
  price: "$99",
  level: "Beginner",
  duration: "40 hours",
  lastUpdated: "October 2023",
  image: "https://images.unsplash.com/photo-1526379095098-d400fd0bfce8?q=80&w=1200&auto=format&fit=crop",
  whatYouWillLearn: [
    "Write clean, production-ready Python code",
    "Perform complex data analysis using Pandas",
    "Create stunning data visualizations with Matplotlib & Seaborn",
    "Understand the mathematics behind algorithms",
    "Build a complete predictive machine learning model",
    "Set up a professional data science environment"
  ],
  curriculum: [
    { title: "Module 1: Python Fundamentals", lessons: 12, duration: "4h 30m" },
    { title: "Module 2: NumPy for Numerical Computing", lessons: 8, duration: "3h 15m" },
    { title: "Module 3: Pandas Data Manipulation", lessons: 15, duration: "6h 45m" },
    { title: "Module 4: Data Visualization Masterclass", lessons: 10, duration: "4h 0m" },
    { title: "Module 5: Capstone Project - Exploratory Data Analysis", lessons: 5, duration: "5h 30m" }
  ]
};

export default function CourseDetailPage() {
  // Using generic details for all IDs in this demo
  const course = COURSE_DETAILS;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-20 border-b border-border overflow-hidden">
          {/* Background image with overlay */}
          <div className="absolute inset-0 z-0">
            <Image 
              src={course.image} 
              alt="Course background" 
              fill 
              className="object-cover opacity-10 blur-sm"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background/40" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-mont-violet/10 via-transparent to-transparent" />
          </div>

          <div className="container relative z-10 mx-auto px-6 lg:px-12 grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 mb-6"
              >
                <Badge variant="secondary" className="bg-primary/20 text-primary hover:bg-primary/30 border-primary/20">
                  {course.level}
                </Badge>
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <Clock size={14} /> {course.duration}
                </span>
                <span className="text-sm text-muted-foreground hidden sm:flex items-center gap-1">
                  • Last updated {course.lastUpdated}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 text-foreground leading-tight"
              >
                {course.title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-muted-foreground mb-8 max-w-2xl"
              >
                {course.subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap items-center gap-6"
              >
                <div className="flex items-center gap-3">
                  <Image src={course.instructor.avatar} alt={course.instructor.name} width={48} height={48} className="rounded-full border-2 border-mont-violet" />
                  <div>
                    <p className="font-bold text-foreground text-sm">{course.instructor.name}</p>
                    <p className="text-xs text-muted-foreground">{course.instructor.role}</p>
                  </div>
                </div>
                
                <div className="h-10 w-px bg-border hidden sm:block" />
                
                <div className="flex items-center gap-2">
                  <div className="flex text-yellow-400">
                    <Star fill="currentColor" size={18} />
                    <Star fill="currentColor" size={18} />
                    <Star fill="currentColor" size={18} />
                    <Star fill="currentColor" size={18} />
                    <Star fill="currentColor" size={18} />
                  </div>
                  <span className="font-bold text-foreground">{course.rating}</span>
                  <span className="text-muted-foreground text-sm">({course.reviews.toLocaleString()} ratings)</span>
                </div>
                
                <div className="h-10 w-px bg-border hidden sm:block" />
                
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users size={18} />
                  <span>{course.studentsEnrolled.toLocaleString()} students</span>
                </div>
              </motion.div>
            </div>

            {/* Sticky Card Wrapper for Desktop */}
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
                className="lg:absolute top-0 right-0 w-full glass-card border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
              >
                {/* Video Preview Image */}
                <div className="relative aspect-video bg-muted group cursor-pointer">
                  <Image src={course.image} alt="Preview" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/30 transition-colors">
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                      <Play className="text-white ml-1 w-8 h-8" fill="white" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none">
                    <span className="bg-black/70 text-white text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-md">
                      Preview Course
                    </span>
                  </div>
                </div>

                <div className="p-8 bg-card">
                  <div className="flex items-end gap-2 mb-6">
                    <span className="text-5xl font-extrabold text-foreground">{course.price}</span>
                  </div>

                  <Link href={`/learn/${course.id}`}>
                    <Button className="w-full py-6 text-lg font-bold rounded-xl bg-gradient-primary text-white border-0 hover:opacity-90 shadow-[0_0_20px_rgba(108,92,231,0.4)] mb-4">
                      Buy Now
                    </Button>
                  </Link>

                  <div className="text-center text-sm text-muted-foreground mb-6">
                    30-Day Money-Back Guarantee
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-bold text-foreground text-sm">This course includes:</h4>
                    <ul className="space-y-3 text-sm text-muted-foreground">
                      <li className="flex items-center gap-3"><Play size={16} className="text-mont-violet" /> {course.duration} on-demand video</li>
                      <li className="flex items-center gap-3"><FileText size={16} className="text-mont-violet" /> 24 articles</li>
                      <li className="flex items-center gap-3"><Download size={16} className="text-mont-violet" /> 18 downloadable resources</li>
                      <li className="flex items-center gap-3"><Code size={16} className="text-mont-violet" /> 5 coding exercises</li>
                      <li className="flex items-center gap-3"><Trophy size={16} className="text-mont-violet" /> Certificate of completion</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CONTENT SECTION */}
        <section className="py-20">
          <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-16">
              
              {/* What you'll learn */}
              <div>
                <h2 className="text-3xl font-bold mb-8 text-foreground">What you'll learn</h2>
                <div className="glass-card p-8 rounded-3xl border border-white/5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    {course.whatYouWillLearn.map((item, i) => (
                      <div key={i} className="flex gap-3">
                        <CheckCircle2 className="text-mont-violet flex-shrink-0 mt-1" size={18} />
                        <span className="text-foreground/80 text-sm leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Curriculum */}
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-3xl font-bold text-foreground">Course Curriculum</h2>
                  <span className="text-muted-foreground text-sm">{course.curriculum.length} modules • {course.duration}</span>
                </div>
                
                <div className="space-y-4">
                  {course.curriculum.map((module, i) => (
                    <div key={i} className="border border-border rounded-2xl overflow-hidden bg-card/50 hover:bg-card hover:border-white/10 transition-colors">
                      <div className="p-5 flex items-center justify-between cursor-pointer">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                            {i + 1}
                          </div>
                          <h4 className="font-bold text-foreground">{module.title}</h4>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="hidden sm:inline">{module.lessons} lessons</span>
                          <span>{module.duration}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
