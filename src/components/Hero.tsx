import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, ChevronRight, Cpu, Sparkles, Target, Users, Zap, Award, Shield } from "lucide-react";

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    // Mouse coordinates for 3D tilt & Dynamic Lighting Source
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = (e.clientX - rect.left - width / 2) * 0.08;
      mouse.targetY = (e.clientY - rect.top - height / 2) * 0.08;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // 1. Definition of an Icosahedron (20-faced perfect 3D solid) for True 3D Engineering
    const t = (1.0 + Math.sqrt(5.0)) / 2.0; // Golden ratio constant
    
    // 12 Vertices
    const vertices = [
      { x: -1, y: t, z: 0 },
      { x: 1, y: t, z: 0 },
      { x: -1, y: -t, z: 0 },
      { x: 1, y: -t, z: 0 },
      
      { x: 0, y: -1, z: t },
      { x: 0, y: 1, z: t },
      { x: 0, y: -1, z: -t },
      { x: 0, y: 1, z: -t },
      
      { x: t, y: 0, z: -1 },
      { x: t, y: 0, z: 1 },
      { x: -t, y: 0, z: -1 },
      { x: -t, y: 0, z: 1 }
    ];

    // Normalize vertices to unit sphere and scale to size
    const radius = Math.min(width, height) * 0.28;
    vertices.forEach(v => {
      const len = Math.hypot(v.x, v.y, v.z);
      v.x = (v.x / len) * radius;
      v.y = (v.y / len) * radius;
      v.z = (v.z / len) * radius;
    });

    // 20 Triangular Faces defined by vertex indices
    const faces = [
      [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
      [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
      [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
      [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]
    ];

    let angleY = 0.004;
    let angleX = 0.002;

    // 2. Dynamic light source vector (Phong/Lambert flat-shading calculation)
    const lightSource = { x: 0.5, y: -0.8, z: 1 };
    const lenLight = Math.hypot(lightSource.x, lightSource.y, lightSource.z);
    lightSource.x /= lenLight;
    lightSource.y /= lenLight;
    lightSource.z /= lenLight;

    // Fluid particle trails surrounding the 3D solid
    interface TrailParticle {
      x: number;
      y: number;
      z: number;
      px: number;
      py: number;
      angle: number;
      speed: number;
      radius: number;
      alpha: number;
    }

    const trailParticles: TrailParticle[] = [];
    const numTrails = 45;
    for (let i = 0; i < numTrails; i++) {
      trailParticles.push({
        x: (Math.random() - 0.5) * radius * 2,
        y: (Math.random() - 0.5) * radius * 2,
        z: (Math.random() - 0.5) * radius * 2,
        px: 0,
        py: 0,
        angle: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.015 + 0.003,
        radius: Math.random() * 2.5 + 0.5,
        alpha: Math.random() * 0.4 + 0.1,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse coordinate easing
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Base rotation combining time with mouse tilt
      const rotY = angleY + mouse.x * 0.001;
      const rotX = angleX + mouse.y * 0.001;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // 3. Update & Rotate Vertices in 3D Space
      const rotatedVertices = vertices.map(v => {
        // Rotate around Y-axis
        let x1 = v.x * cosY - v.z * sinY;
        let z1 = v.z * cosY + v.x * sinY;

        // Rotate around X-axis
        let y2 = v.y * cosX - z1 * sinX;
        let z2 = z1 * cosX + v.y * sinX;

        // Apply mouse inertia/gravity tilt
        let x3 = x1;
        let y3 = y2;
        let z3 = z2;

        return { x: x3, y: y3, z: z3 };
      });

      // Update particle trails orbiting the crystal solid
      trailParticles.forEach(p => {
        p.angle += p.speed;
        p.x = Math.cos(p.angle) * radius * 1.35;
        p.z = Math.sin(p.angle) * radius * 1.35 + Math.sin(p.angle * 2.5) * 45;
        p.y += Math.sin(p.angle) * 0.8;

        // Projection
        const fov = 500;
        const scale = fov / (fov + p.z);
        p.px = width / 2 + p.x * scale;
        p.py = height / 2 + p.y * scale;

        const currentAlpha = p.alpha * (1 - p.z / (radius * 2));
        ctx.fillStyle = `rgba(37, 99, 235, ${Math.max(0.05, currentAlpha)})`;
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.radius * scale, 0, Math.PI * 2);
        ctx.fill();
      });

      // 4. Calculate Face Depths for sorting (Painter's Algorithm for back-to-front rendering)
      const sortedFaces = faces.map((indices, idx) => {
        const v0 = rotatedVertices[indices[0]];
        const v1 = rotatedVertices[indices[1]];
        const v2 = rotatedVertices[indices[2]];
        const avgZ = (v0.z + v1.z + v2.z) / 3;

        return { indices, avgZ, originalIndex: idx };
      }).sort((a, b) => b.avgZ - a.avgZ); // Sort descending (render back faces first, front faces last)

      // 5. Render Faces with Flat Shading & Dynamic Refractions
      sortedFaces.forEach(face => {
        const idx = face.indices;
        const v0 = rotatedVertices[idx[0]];
        const v1 = rotatedVertices[idx[1]];
        const v2 = rotatedVertices[idx[2]];

        // Project 3D coordinates to 2D Screen
        const fov = 500;
        const scale0 = fov / (fov + v0.z);
        const scale1 = fov / (fov + v1.z);
        const scale2 = fov / (fov + v2.z);

        const p0 = { x: width / 2 + v0.x * scale0, y: height / 2 + v0.y * scale0 };
        const p1 = { x: width / 2 + v1.x * scale1, y: height / 2 + v1.y * scale1 };
        const p2 = { x: width / 2 + v2.x * scale2, y: height / 2 + v2.y * scale2 };

        // Back-face Culling: Calculate cross-product normal in 2D space
        const cross = (p1.x - p0.x) * (p2.y - p0.y) - (p1.y - p0.y) * (p2.x - p0.x);
        if (cross < 0) return; // Skip faces pointing away from the camera

        // Calculate 3D Normal Vector for Flat Shading
        const ux = v1.x - v0.x;
        const uy = v1.y - v0.y;
        const uz = v1.z - v0.z;

        const vx = v2.x - v0.x;
        const vy = v2.y - v0.y;
        const vz = v2.z - v0.z;

        let nx = uy * vz - uz * vy;
        let ny = uz * vx - ux * vz;
        let nz = ux * vy - uy * vx;

        const lenN = Math.hypot(nx, ny, nz);
        nx /= lenN;
        ny /= lenN;
        nz /= lenN;

        // Light intensity calculated using Dot Product of face normal and dynamic light source
        const dot = nx * lightSource.x + ny * lightSource.y + nz * lightSource.z;
        const intensity = Math.max(0.08, dot); // Base ambient light is 0.08

        // Elegant glassmorphic shading (Electric blue base with glowing specular highlights)
        const baseBlue = 37;
        const baseGreen = 99;
        const baseRed = 235;

        // Mix highlight color
        const alpha = 0.16 + intensity * 0.45;
        const faceColor = `rgba(${Math.round(baseBlue * (0.4 + intensity * 0.6))}, ${Math.round(baseGreen * (0.4 + intensity * 0.6))}, ${Math.round(baseRed * (0.6 + intensity * 0.4))}, ${alpha})`;

        // Draw face polygon
        ctx.fillStyle = faceColor;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.closePath();
        ctx.fill();

        // Draw elegant wireframe edge lines
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.12 + intensity * 0.28})`;
        ctx.lineWidth = 0.55;
        ctx.stroke();

        // Glowing node points on vertices
        [p0, p1, p2].forEach(p => {
          ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.2, 0, Math.PI * 2);
          ctx.fill();
        });
      });

      // Slowly increment automatic spin speeds
      angleY += 0.0012;
      angleX += 0.0006;

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen bg-[#020202] flex flex-col justify-between pt-36 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* 3D Wireframe/Solid Projection Canvas Centerpiece */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none opacity-85 z-0"
      />

      {/* 1. Cinematic top-aligned visual strip (Matching the exact look from the Redrob image: widely spaced typography) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex justify-between items-center border-b border-stone-900/60 pb-6 opacity-80">
        <span className="font-mono text-[9px] font-black text-stone-500 uppercase tracking-[0.25em]">
          SKARTO CONSULTING
        </span>
        <div className="h-px bg-stone-900/60 flex-grow mx-8" />
        <span className="font-mono text-[9px] font-black text-blue-500 uppercase tracking-[0.25em]">
          STARTUP FOCUSED
        </span>
        <div className="h-px bg-stone-900/60 flex-grow mx-8" />
        <span className="font-serif italic text-stone-400 text-xs tracking-wider font-bold">
          INDIA.RUNS
        </span>
      </div>

      {/* 2. Main Narrative Central Block (Minimal, ultra-luxury, high-contrast) */}
      <div className="relative z-10 w-full max-w-5xl mx-auto text-center my-auto flex flex-col items-center py-12 space-y-8">
        
        {/* Subtle, premium advisory badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-950/80 border border-stone-900 text-[10px] font-mono text-stone-400 uppercase tracking-[0.18em] shadow-xl"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
          <span>Practice Sphere: Startup Consulting</span>
        </motion.div>

        {/* Elegant typography inspired by the Redrob prompt and layout */}
        <div className="space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-sans font-black text-white tracking-tighter leading-none"
          >
            SKARTO
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-stone-400 text-xs sm:text-sm font-sans tracking-wide max-w-xl mx-auto"
          >
            India's premier business consultancy for startups — strategy, operations, and growth, backed by institutional frameworks.
          </motion.p>

          {/* Majestic stylized italic statement resembling 'is hiring' / 'is shaping' from Redrob */}
          <motion.h3
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.35 }}
            className="font-serif italic text-3xl sm:text-5xl md:text-6xl text-blue-500 font-bold"
          >
            is shaping
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="text-stone-400 font-mono text-xs tracking-widest uppercase"
          >
            founders, builders, and market-defining ventures.
          </motion.p>
        </div>

        {/* Action Button Strip */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 pt-4"
        >
          <button
            onClick={() => onNavigate("contact")}
            className="group inline-flex items-center justify-center px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-mono font-bold text-3xs tracking-[0.18em] uppercase rounded-md transition-all duration-300 shadow-xl shadow-blue-500/10 cursor-pointer"
          >
            Book a Consultation
            <ArrowRight className="w-3.5 h-3.5 ml-2.5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => onNavigate("case-studies")}
            className="group inline-flex items-center justify-center px-8 py-3 bg-stone-950 border border-stone-900 hover:border-stone-800 text-stone-400 hover:text-white font-mono font-bold text-3xs tracking-[0.18em] uppercase rounded-md transition-all duration-300 cursor-pointer"
          >
            View Our Work
            <ChevronRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </motion.div>

      </div>

      {/* 3. The Iconic Redrob-inspired Glassmorphic Pill Container (Beautiful bottom anchor) */}
      <div className="relative z-10 w-full max-w-4xl mx-auto pt-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="bg-stone-950/70 border border-stone-900 rounded-full py-4.5 px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-md shadow-2xl shadow-blue-500/5 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-transparent pointer-events-none" />
          
          <div className="flex items-center gap-4">
            <span className="p-2 bg-blue-500/10 border border-blue-500/20 text-blue-500 rounded-full flex items-center justify-center">
              <Zap className="w-4 h-4 animate-pulse" />
            </span>
            <div className="text-left">
              <span className="font-mono text-xs font-bold text-white block">
                Check Your Business Health
              </span>
              <p className="text-[10px] text-stone-500 font-mono uppercase tracking-wider mt-0.5">
                Get a comprehensive check of your business and in depth analytics.
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate("contact")}
            className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-mono font-bold text-3xs tracking-widest uppercase rounded-full transition-colors cursor-pointer text-center"
          >
            Check Now
          </button>
        </motion.div>
      </div>

    </section>
  );
}
