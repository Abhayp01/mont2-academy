"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const icons = [
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
];

export function OrbitingIcons() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // We have 2 rings. Ring 1: rotate -20deg. Ring 2: rotate 20deg.
    // Ellipse dimensions: width 1200, height 400
    const rx = 600;
    const ry = 200;

    // Animate items on ring 1
    const ring1Items = gsap.utils.toArray<HTMLElement>(".ring-1-item");
    ring1Items.forEach((item, i) => {
      const startAngle = (i / ring1Items.length) * Math.PI * 2;
      const obj = { angle: startAngle };
      
      gsap.to(obj, {
        angle: startAngle + Math.PI * 2,
        duration: 20,
        repeat: -1,
        ease: "none",
        onUpdate: () => {
          const x = Math.cos(obj.angle) * rx;
          const y = Math.sin(obj.angle) * ry;
          gsap.set(item, { x, y });
        }
      });
    });

    // Animate items on ring 2
    const ring2Items = gsap.utils.toArray<HTMLElement>(".ring-2-item");
    ring2Items.forEach((item, i) => {
      const startAngle = (i / ring2Items.length) * Math.PI * 2;
      const obj = { angle: startAngle };
      
      gsap.to(obj, {
        angle: startAngle - Math.PI * 2, // reverse direction
        duration: 25,
        repeat: -1,
        ease: "none",
        onUpdate: () => {
          const x = Math.cos(obj.angle) * rx;
          const y = Math.sin(obj.angle) * ry;
          gsap.set(item, { x, y });
        }
      });
    });

  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
      
      {/* Ring 1 (Tilted -30deg) */}
      {/* Ring 1 (Tilted -30deg) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-[-30deg]" style={{ width: "1200px", height: "400px" }}>
        <div className="w-full h-full border border-white/20" style={{ borderRadius: "50%" }} />
        
        {/* Icons for Ring 1 */}
        {/* We place them at center, GSAP will move them via x,y translation */}
        <div className="ring-1-item absolute top-1/2 left-1/2 w-12 h-12 -ml-6 -mt-6 bg-black/50 backdrop-blur-md rounded-full border border-white/20 p-2.5 flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.3)]">
          {/* We counter-rotate the icon so it stays completely upright visually, because the parent is rotated -30deg */}
          <div className="w-full h-full rotate-[30deg]">
            <img src={icons[0]} alt="Python" className="w-full h-full object-contain" />
          </div>
        </div>
        
        <div className="ring-1-item absolute top-1/2 left-1/2 w-12 h-12 -ml-6 -mt-6 bg-black/50 backdrop-blur-md rounded-full border border-white/20 p-2.5 flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.3)]">
          <div className="w-full h-full rotate-[30deg]">
            <img src={icons[1]} alt="TensorFlow" className="w-full h-full object-contain" />
          </div>
        </div>
      </div>

      {/* Ring 2 (Tilted 30deg) */}
      {/* Ring 2 (Tilted 30deg) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-[30deg]" style={{ width: "1200px", height: "400px" }}>
        <div className="w-full h-full border border-white/20" style={{ borderRadius: "50%" }} />
        
        {/* Icons for Ring 2 */}
        <div className="ring-2-item absolute top-1/2 left-1/2 w-12 h-12 -ml-6 -mt-6 bg-black/50 backdrop-blur-md rounded-full border border-white/20 p-2 flex items-center justify-center shadow-[0_0_15px_rgba(249,115,22,0.3)]">
          <div className="w-full h-full rotate-[-30deg]">
             <img src={icons[2]} alt="PyTorch" className="w-full h-full object-contain" />
          </div>
        </div>
        
        <div className="ring-2-item absolute top-1/2 left-1/2 w-12 h-12 -ml-6 -mt-6 bg-black/50 backdrop-blur-md rounded-full border border-white/20 p-2.5 flex items-center justify-center shadow-[0_0_15px_rgba(249,115,22,0.3)]">
          <div className="w-full h-full rotate-[-30deg]">
            <img src={icons[3]} alt="Pandas" className="w-full h-full object-contain" />
          </div>
        </div>

        <div className="ring-2-item absolute top-1/2 left-1/2 w-12 h-12 -ml-6 -mt-6 bg-black/50 backdrop-blur-md rounded-full border border-white/20 p-2 flex items-center justify-center shadow-[0_0_15px_rgba(249,115,22,0.3)]">
          <div className="w-full h-full rotate-[-30deg]">
            <img src={icons[4]} alt="React" className="w-full h-full object-contain" />
          </div>
        </div>
      </div>

    </div>
  );
}
