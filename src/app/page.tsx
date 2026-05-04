"use client";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CourseCard, CourseType } from "@/components/course-card";
import { RoadmapCard, RoadmapTopic } from "@/components/roadmap-card";
import { TestimonialCard, Testimonial } from "@/components/testimonial-card";
import { PricingCard, PricingPlan } from "@/components/pricing-card";
import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, Code, Database, LineChart, Sparkles, Trophy, Users, Check, Star } from "lucide-react";
import { OrbitingIcons } from "@/components/orbiting-icons";
import Link from "next/link";
import Image from "next/image";

// MOCK DATA
const MOCK_COURSES: CourseType[] = [
  {
    id: "data-science",
    title: "360 Data Science",
    instructor: "Professional Data Scientists",
    rating: 4.9,
    reviews: 1240,
    price: "₹44,999",
    level: "Beginner to Pro",
    duration: "6 months",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "python-ml",
    title: "Python ML & Business Intelligence",
    instructor: "Professional Data Scientists",
    rating: 4.8,
    reviews: 850,
    price: "₹34,999",
    level: "Intermediate",
    duration: "4-5 months",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "bi-visualization",
    title: "Business Analyst with Visualization",
    instructor: "Professional Data Scientists",
    rating: 4.9,
    reviews: 2100,
    price: "₹21,999",
    level: "All Levels",
    duration: "2-4 months",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
  }
];

const MOCK_ROADMAP: RoadmapTopic[] = [
  {
    id: "python",
    title: "Python Fundamentals",
    description: "Master the core Python concepts needed for data science.",
    progress: 100,
    lessons: [
      { id: "1", title: "Variables & Data Types", completed: true, difficulty: "Easy" },
      { id: "2", title: "Control Flow & Loops", completed: true, difficulty: "Easy" },
      { id: "3", title: "Functions & OOP", completed: true, difficulty: "Medium" }
    ]
  },
  {
    id: "stats",
    title: "Mathematics & Statistics",
    description: "The mathematical foundation of all ML algorithms.",
    progress: 45,
    lessons: [
      { id: "4", title: "Linear Algebra Essentials", completed: true, difficulty: "Medium" },
      { id: "5", title: "Probability Distributions", completed: false, difficulty: "Hard" },
      { id: "6", title: "Hypothesis Testing", completed: false, difficulty: "Hard" }
    ]
  },
  {
    id: "ml",
    title: "Machine Learning",
    description: "Predictive modeling and classical algorithms.",
    progress: 0,
    lessons: [
      { id: "7", title: "Linear & Logistic Regression", completed: false, difficulty: "Medium" },
      { id: "8", title: "Decision Trees & Random Forests", completed: false, difficulty: "Medium" },
      { id: "9", title: "Unsupervised Learning (Clustering)", completed: false, difficulty: "Hard" }
    ]
  }
];

const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Alex Thompson",
    role: "Data Scientist",
    company: "Google",
    content: "The curriculum here is exactly what top tech companies look for. The deep learning projects helped me crack the Google interview.",
    avatar: "https://picsum.photos/seed/avatar1/150/150"
  },
  {
    id: "2",
    name: "Priya Patel",
    role: "ML Engineer",
    company: "Stripe",
    content: "I transitioned from a backend developer to an ML Engineer in 6 months. The roadmap is incredibly structured and easy to follow.",
    avatar: "https://picsum.photos/seed/avatar2/150/150"
  },
  {
    id: "3",
    name: "Michael Chen",
    role: "AI Researcher",
    company: "OpenAI",
    content: "Even with a CS degree, I found the practical implementation aspect of MONT2 Academy unparalleled. Highly recommended.",
    avatar: "https://picsum.photos/seed/avatar3/150/150"
  }
];

const MOCK_PRICING: PricingPlan[] = [
  {
    id: "python-ml",
    name: "Python & Machine Learning",
    price: "₹19,999",
    period: " once",
    description: "Perfect for foundational learning.",
    features: ["Python Programming", "Analytics using Python", "Machine Learning", "Duration: 3-4 months"]
  },
  {
    id: "python-ml-bi",
    name: "Python ML & Business Intelligence",
    price: "₹34,999",
    period: " once",
    description: "Everything you need to get hired.",
    popular: true,
    features: ["Python Programming", "Machine Learning", "Tableau / Power BI", "SQL", "Duration: 4-5 months"]
  },
  {
    id: "data-science-360",
    name: "360 Data Science",
    price: "₹44,999",
    period: " once",
    description: "The complete package for experts.",
    features: ["Everything in Python ML & BI", "SAS Base + Advance SAS", "Advance Excel", "MS SQL", "Duration: 6 months"]
  }
];

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (blobRef.current) {
        blobRef.current.animate({
          left: `${e.clientX}px`,
          top: `${e.clientY}px`
        }, { duration: 3000, fill: "forwards" });
      }
    };
    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  useGSAP(() => {
    // Hero Animations
    gsap.from(".hero-content > *", {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: "power3.out",
    });

    // Scroll Animations
    const sections = gsap.utils.toArray<HTMLElement>(".gsap-section");

    sections.forEach((section) => {
      gsap.from(section.querySelectorAll(".gsap-fade-up"), {
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
      });
    });

    // Stats Counter Animation
    gsap.from(".stat-card", {
      scrollTrigger: {
        trigger: ".stats-section",
        start: "top 85%",
      },
      scale: 0.8,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: "back.out(1.7)"
    });

    // Stats Number Counting Animation
    const statNumbers = gsap.utils.toArray<HTMLElement>(".stat-number");
    statNumbers.forEach((el) => {
      const target = parseFloat(el.getAttribute("data-target") || "0");
      const suffix = el.getAttribute("data-suffix") || "";
      const decimals = parseInt(el.getAttribute("data-decimals") || "0");

      const obj = { val: 0 };

      gsap.to(obj, {
        scrollTrigger: {
          trigger: ".stats-section",
          start: "top 85%",
        },
        val: target,
        duration: 2.5,
        ease: "power3.out",
        onUpdate: () => {
          el.innerText = obj.val.toLocaleString("en-US", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
          }) + suffix;
        }
      });
    });

  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="min-h-screen flex flex-col overflow-hidden relative">
      {/* Mouse Tracking Blob */}
      <div
        ref={blobRef}
        className="fixed top-1/2 left-1/2 w-[200px] h-[200px] bg-[#F97316]/60 rounded-full blur-[80px] pointer-events-none z-40 -translate-x-1/2 -translate-y-1/2 dark:mix-blend-screen mix-blend-multiply"
      />

      <Navbar />

      <main className="flex-1 pt-20 relative z-10">
        {/* HERO SECTION */}
        <section className="relative min-h-[100vh] flex items-center justify-center pt-20 pb-32 overflow-hidden bg-background">
          {/* Amazing Animated Backgrounds */}
          <div className="absolute inset-0 bg-grid opacity-50 dark:opacity-20 z-0 mask-image-gradient" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-mont-violet/20 dark:from-mont-violet/30 via-background to-background z-0 opacity-80" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-mont-orange/15 dark:bg-mont-orange/40 rounded-full blur-[140px] pointer-events-none z-0" />

          <OrbitingIcons />

          <div className="container relative z-10 mx-auto px-6 text-center flex flex-col items-center">
            <div className="hero-content flex flex-col items-center gap-8 max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-foreground/10 bg-foreground/5 backdrop-blur-md text-foreground">
                <Sparkles size={16} className="text-mont-orange" />
                <span className="text-sm font-medium tracking-wide">Switch to a Better Career</span>
              </div>

              <h1 className="text-6xl md:text-8xl tracking-tight leading-tight text-foreground drop-shadow-2xl font-heading font-bold">
                Become a <br />
                <span className="text-gradient font-semibold">
                  Data Scientist.
                </span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed font-medium">
                Empowering minds for tomorrow's challenges. Our curriculum blends theory and practice, equipping students with the tools to navigate the data-rich landscape. Join us in shaping the next generation of data-driven innovators.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
                <Link href="/courses">
                  <Button size="lg" className="h-14 px-8 text-lg font-bold bg-foreground text-background hover:bg-foreground/90 border-0 transition-all shadow-[0_0_40px_rgba(139,92,246,0.3)]">
                    Start Learning
                  </Button>
                </Link>
                <Link href="/roadmap">
                  <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-bold border-border text-foreground hover:bg-foreground/5 transition-all">
                    Explore Curriculum
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* STATS SECTION */}
        <section className="py-12 border-y border-border bg-card/30 stats-section">
          <div className="container mx-auto px-6 lg:px-12 grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-border">
            {[
              { icon: <Users className="text-mont-violet" />, value: "10,000+", rawValue: 10000, suffix: "+", decimals: 0, label: "Students Worldwide" },
              { icon: <Star className="text-yellow-400" />, value: "4.8/5", rawValue: 4.8, suffix: "/5", decimals: 1, label: "Average Rating" },
              { icon: <Trophy className="text-mont-orange" />, value: "500+", rawValue: 500, suffix: "+", decimals: 0, label: "Top Tech Placements" },
              { icon: <LineChart className="text-mont-violet" />, value: "27.8", rawValue: 27.8, suffix: " LPA", decimals: 1, label: "Highest Salary" },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center text-center px-4 stat-card">
                <div className="mb-3 p-3 bg-white/5 rounded-xl">{stat.icon}</div>
                <h3
                  className="text-3xl font-extrabold font-heading text-foreground mb-1 stat-number"
                  data-target={stat.rawValue}
                  data-suffix={stat.suffix}
                  data-decimals={stat.decimals}
                >
                  {stat.value}
                </h3>
                <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ROADMAP SECTION */}
        <section className="py-24 relative gsap-section">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center max-w-2xl mx-auto mb-16 gsap-fade-up">
              <Badge variant="outline" className="mb-4 text-mont-violet border-mont-violet/30">Core USP</Badge>
              <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4 text-foreground">The Ultimate Learning Path</h2>
              <p className="text-muted-foreground text-lg">
                Stop wondering what to learn next. Follow our structured roadmap designed by industry experts to take you from zero to deployed models.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {MOCK_ROADMAP.map((topic, i) => (
                <div key={topic.id} className="gsap-fade-up">
                  <RoadmapCard topic={topic} index={i} />
                </div>
              ))}
            </div>

            <div className="mt-12 text-center gsap-fade-up">
              <Link href="/roadmap">
                <Button variant="ghost" className="text-mont-violet hover:text-mont-violet hover:bg-mont-violet/10">
                  View Full Tracker <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* COURSES SECTION */}
        <section className="py-24 bg-card/30 border-y border-border gsap-section">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 gsap-fade-up">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4 text-foreground">Featured Courses</h2>
                <p className="text-muted-foreground text-lg">
                  Deep-dive into specialized topics with high-quality video content, interactive assignments, and hands-on projects.
                </p>
              </div>
              <Link href="/courses">
                <Button className="bg-white text-black hover:bg-gray-200 border-0 dark:bg-white dark:text-black">
                  Explore All Courses
                </Button>
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {MOCK_COURSES.map((course, i) => (
                <div key={course.id} className="gsap-fade-up">
                  <CourseCard course={course} index={i} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-24 gsap-section">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center max-w-2xl mx-auto mb-20 gsap-fade-up">
              <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4 text-foreground">How It Works</h2>
              <p className="text-muted-foreground text-lg">Your journey from beginner to hired professional.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-12 relative">
              {/* Connector line for desktop */}
              <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-mont-violet/20 via-mont-orange/50 to-mont-violet/20 z-0" />

              {[
                { step: "01", title: "Learn Concepts", desc: "Watch bite-sized, high-quality video lessons focused on intuition and practical math.", icon: <BrainCircuit size={32} /> },
                { step: "02", title: "Build Projects", desc: "Apply what you learn immediately by building real-world ML systems from scratch.", icon: <Database size={32} /> },
                { step: "03", title: "Get Hired", desc: "Build a portfolio that stands out, prepare for interviews, and crack top tech roles.", icon: <Trophy size={32} /> }
              ].map((item, i) => (
                <div key={i} className="relative z-10 flex flex-col items-center text-center gsap-fade-up">
                  <div className="w-24 h-24 rounded-full bg-card border-2 border-primary flex items-center justify-center text-primary mb-6 shadow-[0_0_30px_rgba(124,58,237,0.2)]">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-bold font-heading text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-24 bg-card/30 border-y border-border overflow-hidden gsap-section">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center max-w-2xl mx-auto mb-16 gsap-fade-up">
              <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4 text-foreground">Success Stories</h2>
              <p className="text-muted-foreground text-lg">Join thousands of students who have transformed their careers.</p>
            </div>

            <div className="flex overflow-hidden">
              <div className="flex w-max animate-marquee gap-6">
                {[...MOCK_TESTIMONIALS, ...MOCK_TESTIMONIALS, ...MOCK_TESTIMONIALS].map((test, i) => (
                  <div key={`${test.id}-${i}`} className="w-[400px] flex-shrink-0">
                    <TestimonialCard testimonial={test} index={i} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="py-24 gsap-section relative z-10">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center max-w-2xl mx-auto mb-16 gsap-fade-up">
              <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4 text-foreground">Invest in Your Future</h2>
              <p className="text-muted-foreground text-lg">Choose a plan that fits your learning style and career goals.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
              {MOCK_PRICING.map((plan, i) => (
                <div key={plan.id} className="gsap-fade-up">
                  <PricingCard plan={plan} index={i} />
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
