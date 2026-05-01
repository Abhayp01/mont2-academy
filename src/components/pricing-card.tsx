"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export function PricingCard({ plan, index }: { plan: PricingPlan; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10, scale: 1.02 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`relative p-8 rounded-3xl border bg-card flex flex-col h-full transition-shadow duration-300 ${
        plan.popular 
          ? "border-mont-violet shadow-[0_0_40px_rgba(139,92,246,0.15)] hover:shadow-[0_0_50px_rgba(139,92,246,0.3)] md:-translate-y-4" 
          : "border-border shadow-sm hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] hover:border-white/20"
      }`}
    >
      {plan.popular && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-primary text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
          MOST POPULAR
        </div>
      )}

      <div className="mb-8">
        <h3 className="text-xl font-bold font-heading text-foreground mb-2">{plan.name}</h3>
        <p className="text-sm text-muted-foreground">{plan.description}</p>
      </div>

      <div className="mb-8 flex items-baseline gap-1">
        <span className="text-4xl font-extrabold text-foreground">{plan.price}</span>
        {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
      </div>

      <ul className="flex-1 space-y-4 mb-8">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3">
            <div className="mt-1 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Check size={12} className="text-mont-violet" />
            </div>
            <span className="text-sm text-foreground/80">{feature}</span>
          </li>
        ))}
      </ul>

      <Button 
        className={`w-full py-6 rounded-xl font-semibold transition-all duration-300 ${
          plan.popular 
            ? "bg-gradient-primary text-white hover:opacity-90 shadow-[0_0_20px_rgba(108,92,231,0.4)] hover:shadow-[0_0_30px_rgba(108,92,231,0.6)]" 
            : "bg-muted text-foreground hover:bg-muted/80"
        }`}
      >
        Get Started
      </Button>
    </motion.div>
  );
}
