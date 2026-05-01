"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}

export function TestimonialCard({ testimonial, index }: { testimonial: Testimonial; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card p-8 rounded-3xl flex flex-col h-full relative"
    >
      <Quote className="absolute top-6 right-6 text-primary/10 w-12 h-12" />
      
      <div className="flex gap-1 mb-6 text-yellow-400">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={16} fill="currentColor" />
        ))}
      </div>
      
      <p className="text-foreground/80 leading-relaxed mb-8 flex-1 italic relative z-10">
        "{testimonial.content}"
      </p>
      
      <div className="flex items-center gap-4 mt-auto">
        <Avatar className="w-12 h-12 border-2 border-primary/20">
          <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
          <AvatarFallback className="bg-gradient-primary text-white font-bold">
            {testimonial.name.charAt(0)}
          </AvatarFallback>
        </Avatar>
        <div>
          <h4 className="font-bold font-heading text-foreground text-sm">{testimonial.name}</h4>
          <p className="text-xs text-muted-foreground">{testimonial.role} @ <span className="text-mont-violet">{testimonial.company}</span></p>
        </div>
      </div>
    </motion.div>
  );
}
