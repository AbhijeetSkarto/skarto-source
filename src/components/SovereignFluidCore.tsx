import { useEffect, useRef, useState } from "react";

interface SovereignFluidCoreProps {
  activePage?: string;
}

// 1. Definition of 3D Shape Geometries
interface Vertex {
  x: number;
  y: number;
  z: number;
  [key: string]: any;
}

interface Face {
  indices: number[];
  avgZ?: number;
}

interface Edge {
  v1: number;
  v2: number;
}

export default function SovereignFluidCore({ activePage = "home" }: SovereignFluidCoreProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Real-time interactive UI controls
  const [activeShape, setActiveShape] = useState<"icosahedron" | "torusKnot" | "tesseract" | "doubleHelix" | "sphere">("icosahedron");
  const [renderMode, setRenderMode] = useState<"wireframe" | "solid" | "points" | "xray">("xray");
  const [themeColor, setThemeColor] = useState<"blue" | "gold" | "green" | "purple" | "white">("blue");
  const [rotationSpeed, setRotationSpeed] = useState<number>(1.2); // Multiplier
  const [scale, setScale] = useState<number>(1.0);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [autoRotate, setAutoRotate] = useState<boolean>(true);

  // Mouse tilt variables for interactive yaw/pitch
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, isDown: false, lastX: 0, lastY: 0 });

  // Update shape based on page transition
  useEffect(() => {
    if (activePage === "home") {
      setActiveShape("icosahedron");
    } else if (activePage === "about" || activePage === "case-studies") {
      setActiveShape("sphere");
    } else if (activePage === "contact") {
      setActiveShape("tesseract");
    } else {
      setActiveShape("torusKnot");
    }
  }, [activePage]);

  // Handle global mouse move for interactive tilt and coordinate tracking
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      setCoords({ x: e.clientX, y: e.clientY });

      if (!mouseRef.current.isDown) {
        // Subtle ambient parallax tilt
        const halfWidth = window.innerWidth / 2;
        const halfHeight = window.innerHeight / 2;
        mouseRef.current.targetX = (e.clientX - halfWidth) * 0.05;
        mouseRef.current.targetY = (e.clientY - halfHeight) * 0.05;
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      mouseRef.current.isDown = true;
      mouseRef.current.lastX = e.clientX;
      mouseRef.current.lastY = e.clientY;
    };

    const handleMouseUp = () => {
      mouseRef.current.isDown = false;
    };

    const handleMouseMoveDrag = (e: MouseEvent) => {
      if (mouseRef.current.isDown) {
        const deltaX = e.clientX - mouseRef.current.lastX;
        const deltaY = e.clientY - mouseRef.current.lastY;
        mouseRef.current.targetX += deltaX * 0.4;
        mouseRef.current.targetY += deltaY * 0.4;
        mouseRef.current.lastX = e.clientX;
        mouseRef.current.lastY = e.clientY;
      }
    };

    window.addEventListener("mousemove", handleGlobalMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("mousemove", handleMouseMoveDrag);

    return () => {
      window.removeEventListener("mousemove", handleGlobalMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mousemove", handleMouseMoveDrag);
    };
  }, []);

  // 3D Geometry Generators
  const getGeometry = (type: string, baseRadius: number) => {
    let vertices: Vertex[] = [];
    let faces: Face[] = [];
    let edges: Edge[] = [];

    if (type === "icosahedron") {
      // Perfect Geodesic Solid
      const t = (1.0 + Math.sqrt(5.0)) / 2.0;
      vertices = [
        { x: -1, y: t, z: 0 }, { x: 1, y: t, z: 0 }, { x: -1, y: -t, z: 0 }, { x: 1, y: -t, z: 0 },
        { x: 0, y: -1, z: t }, { x: 0, y: 1, z: t }, { x: 0, y: -1, z: -t }, { x: 0, y: 1, z: -t },
        { x: t, y: 0, z: -1 }, { x: t, y: 0, z: 1 }, { x: -t, y: 0, z: -1 }, { x: -t, y: 0, z: 1 }
      ];

      // Normalize & Scale
      vertices.forEach(v => {
        const len = Math.hypot(v.x, v.y, v.z);
        v.x = (v.x / len) * baseRadius;
        v.y = (v.y / len) * baseRadius;
        v.z = (v.z / len) * baseRadius;
      });

      faces = [
        { indices: [0, 11, 5] }, { indices: [0, 5, 1] }, { indices: [0, 1, 7] }, { indices: [0, 7, 10] }, { indices: [0, 10, 11] },
        { indices: [1, 5, 9] }, { indices: [5, 11, 4] }, { indices: [11, 10, 2] }, { indices: [10, 7, 6] }, { indices: [7, 1, 8] },
        { indices: [3, 9, 4] }, { indices: [3, 4, 2] }, { indices: [3, 2, 6] }, { indices: [3, 6, 8] }, { indices: [3, 8, 9] },
        { indices: [4, 9, 5] }, { indices: [2, 4, 11] }, { indices: [6, 2, 10] }, { indices: [8, 6, 7] }, { indices: [9, 8, 1] }
      ];

      // Build edges from faces
      const edgeSet = new Set<string>();
      faces.forEach(f => {
        const idx = f.indices;
        for (let i = 0; i < idx.length; i++) {
          const v1 = idx[i];
          const v2 = idx[(i + 1) % idx.length];
          const key = Math.min(v1, v2) + "-" + Math.max(v1, v2);
          if (!edgeSet.has(key)) {
            edgeSet.add(key);
            edges.push({ v1, v2 });
          }
        }
      });

    } else if (type === "torusKnot") {
      // 3D Helix Torus Knot
      const p = 3;
      const q = 8;
      const count = 120;
      for (let i = 0; i < count; i++) {
        const theta = (i / count) * Math.PI * 2 * p;
        const r = baseRadius * 0.45 * (2 + Math.sin((q * theta) / p));
        const x = r * Math.cos(theta);
        const y = r * Math.sin(theta);
        const z = baseRadius * 0.65 * Math.cos((q * theta) / p);
        vertices.push({ x, y, z });
      }

      // Chain edges
      for (let i = 0; i < count; i++) {
        edges.push({ v1: i, v2: (i + 1) % count });
      }

    } else if (type === "tesseract") {
      // 4D Hypercube Representation
      // Outer cube
      const outerSize = baseRadius * 0.9;
      for (let x = -1; x <= 1; x += 2) {
        for (let y = -1; y <= 1; y += 2) {
          for (let z = -1; z <= 1; z += 2) {
            vertices.push({ x: x * outerSize, y: y * outerSize, z: z * outerSize, isInner: false });
          }
        }
      }
      // Inner cube
      const innerSize = baseRadius * 0.45;
      for (let x = -1; x <= 1; x += 2) {
        for (let y = -1; y <= 1; y += 2) {
          for (let z = -1; z <= 1; z += 2) {
            vertices.push({ x: x * innerSize, y: y * innerSize, z: z * innerSize, isInner: true });
          }
        }
      }

      // Build edges for both cubes
      const addCubeEdges = (offset: number) => {
        const cEdges = [
          [0, 1], [1, 3], [3, 2], [2, 0], // front
          [4, 5], [5, 7], [7, 6], [6, 4], // back
          [0, 4], [1, 5], [2, 6], [3, 7]  // connectors
        ];
        cEdges.forEach(([v1, v2]) => {
          edges.push({ v1: v1 + offset, v2: v2 + offset });
        });
      };

      addCubeEdges(0); // Outer Cube
      addCubeEdges(8); // Inner Cube

      // Connect inner vertices to corresponding outer vertices
      for (let i = 0; i < 8; i++) {
        edges.push({ v1: i, v2: i + 8 });
      }

    } else if (type === "doubleHelix") {
      // Double Strand DNA Structure
      const helixCount = 64;
      const radius = baseRadius * 0.55;
      for (let i = 0; i < helixCount; i++) {
        const angle = (i / helixCount) * Math.PI * 6; // 3 full turns
        const h = (i / helixCount - 0.5) * baseRadius * 1.8; // Vertical span

        // Strand A
        vertices.push({ x: Math.cos(angle) * radius, y: h, z: Math.sin(angle) * radius, strand: "A" });
        // Strand B
        vertices.push({ x: Math.cos(angle + Math.PI) * radius, y: h, z: Math.sin(angle + Math.PI) * radius, strand: "B" });
      }

      // Build backbone edges and connecting rungs
      for (let i = 0; i < helixCount - 1; i++) {
        // Strand A backbone
        edges.push({ v1: i * 2, v2: (i + 1) * 2 });
        // Strand B backbone
        edges.push({ v1: i * 2 + 1, v2: (i + 1) * 2 + 1 });

        // Connect cross rungs on every 3rd step
        if (i % 3 === 0) {
          edges.push({ v1: i * 2, v2: i * 2 + 1 });
        }
      }

    } else if (type === "sphere") {
      // Geodesic Wireframe Sphere
      const rings = 8;
      const sectors = 12;
      for (let r = 0; r <= rings; r++) {
        const phi = (r / rings) * Math.PI;
        const y = baseRadius * Math.cos(phi);
        const ringRad = baseRadius * Math.sin(phi);

        for (let s = 0; s < sectors; s++) {
          const theta = (s / sectors) * Math.PI * 2;
          const x = ringRad * Math.cos(theta);
          const z = ringRad * Math.sin(theta);
          vertices.push({ x, y, z });
        }
      }

      // Create grid edges
      for (let r = 0; r < rings; r++) {
        for (let s = 0; s < sectors; s++) {
          const v1 = r * sectors + s;
          const v2 = r * sectors + ((s + 1) % sectors);
          const v3 = (r + 1) * sectors + s;

          edges.push({ v1, v2 });
          edges.push({ v1, v2: v3 });
        }
      }
    }

    return { vertices, faces, edges };
  };

  // Color theme mapper
  const getThemeColors = () => {
    switch (themeColor) {
      case "blue":
        return {
          primary: "rgba(37, 99, 235, 0.45)",
          edge: "rgba(37, 99, 235, 0.35)",
          node: "rgba(255, 255, 255, 0.75)",
          fillBase: [37, 99, 235],
          glow: "rgba(37, 99, 235, 0.08)",
          text: "text-blue-500"
        };
      case "gold":
        return {
          primary: "rgba(200, 169, 110, 0.45)",
          edge: "rgba(200, 169, 110, 0.35)",
          node: "rgba(255, 255, 255, 0.75)",
          fillBase: [200, 169, 110],
          glow: "rgba(200, 169, 110, 0.08)",
          text: "text-[#c8a96e]"
        };
      case "green":
        return {
          primary: "rgba(16, 185, 129, 0.45)",
          edge: "rgba(16, 185, 129, 0.35)",
          node: "rgba(255, 255, 255, 0.75)",
          fillBase: [16, 185, 129],
          glow: "rgba(16, 185, 129, 0.08)",
          text: "text-emerald-500"
        };
      case "purple":
        return {
          primary: "rgba(139, 92, 246, 0.45)",
          edge: "rgba(139, 92, 246, 0.35)",
          node: "rgba(255, 255, 255, 0.75)",
          fillBase: [139, 92, 246],
          glow: "rgba(139, 92, 246, 0.08)",
          text: "text-violet-500"
        };
      case "white":
        return {
          primary: "rgba(255, 255, 255, 0.4)",
          edge: "rgba(255, 255, 255, 0.25)",
          node: "rgba(255, 255, 255, 0.8)",
          fillBase: [255, 255, 255],
          glow: "rgba(255, 255, 255, 0.05)",
          text: "text-stone-300"
        };
    }
  };

  // 3D Rendering Engine Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Initial 3D spin parameters
    let angleY = 0.006;
    let angleX = 0.003;

    // Direct mouse coordination inertia
    let currentRotationY = 0;
    let currentRotationX = 0;

    // Light vector for flat shading calculation
    const lightSource = { x: 0.6, y: -0.8, z: 1.0 };
    const lenLight = Math.hypot(lightSource.x, lightSource.y, lightSource.z);
    lightSource.x /= lenLight;
    lightSource.y /= lenLight;
    lightSource.z /= lenLight;

    // Stars/Ambient orbiting particle arrays
    interface AmbientSpark {
      x: number;
      y: number;
      z: number;
      size: number;
      alpha: number;
      speed: number;
      angle: number;
    }

    const sparks: AmbientSpark[] = [];
    const numSparks = 65;
    for (let i = 0; i < numSparks; i++) {
      sparks.push({
        x: (Math.random() - 0.5) * 600,
        y: (Math.random() - 0.5) * 600,
        z: (Math.random() - 0.5) * 500,
        size: Math.random() * 1.8 + 0.4,
        alpha: Math.random() * 0.4 + 0.1,
        speed: Math.random() * 0.008 + 0.001,
        angle: Math.random() * Math.PI * 2,
      });
    }

    const render = () => {
      ctx.fillStyle = "rgba(2, 2, 2, 0.12)"; // Leave gorgeous clean motion trails
      ctx.fillRect(0, 0, width, height);

      // Map color configurations
      const colors = getThemeColors();

      // Dynamic light source gradient behind the main model
      const lightGrad = ctx.createRadialGradient(
        width / 2 + mouseRef.current.targetX * 2,
        height / 2 + mouseRef.current.targetY * 2,
        0,
        width / 2,
        height / 2,
        Math.min(width, height) * 0.42
      );
      lightGrad.addColorStop(0, colors.glow);
      lightGrad.addColorStop(1, "transparent");
      ctx.fillStyle = lightGrad;
      ctx.fillRect(0, 0, width, height);

      // Dynamic sizing based on viewport size and state multiplier
      const baseRadius = Math.min(width, height) * 0.22 * scale;
      const { vertices, faces, edges } = getGeometry(activeShape, baseRadius);

      // Handle interactive drag calculations
      currentRotationY += (mouseRef.current.targetX * 0.003 - currentRotationY) * 0.08;
      currentRotationX += (mouseRef.current.targetY * 0.003 - currentRotationX) * 0.08;

      const rotY = (autoRotate ? angleY : 0) + currentRotationY;
      const rotX = (autoRotate ? angleX : 0) + currentRotationX;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Rotate Vertices
      const rotatedVertices = vertices.map(v => {
        // Yaw (Rotate Y)
        let x1 = v.x * cosY - v.z * sinY;
        let z1 = v.z * cosY + v.x * sinY;

        // Pitch (Rotate X)
        let y2 = v.y * cosX - z1 * sinX;
        let z2 = z1 * cosX + v.y * sinX;

        return { ...v, x: x1, y: y2, z: z2 };
      });

      // Camera projection constant
      const fov = 480;

      // Draw Starfield / Ambient Particles first (Back of the canvas)
      sparks.forEach(s => {
        s.angle += s.speed * rotationSpeed;
        
        // Circular orbit
        let sx = s.x * Math.cos(s.speed) - s.z * Math.sin(s.speed);
        let sz = s.z * Math.cos(s.speed) + s.x * Math.sin(s.speed);
        s.x = sx;
        s.z = sz;

        const pScale = fov / (fov + s.z);
        const px = width / 2 + s.x * pScale;
        const py = height / 2 + s.y * pScale;

        if (px >= 0 && px < width && py >= 0 && py < height) {
          const currentAlpha = s.alpha * (1 - s.z / 400);
          ctx.fillStyle = `rgba(${colors.fillBase.join(",")}, ${Math.max(0.04, currentAlpha)})`;
          ctx.beginPath();
          ctx.arc(px, py, s.size * pScale, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Paint Solid Faces first if render mode is SOLID (Painters Algorithm)
      if (renderMode === "solid" && faces.length > 0) {
        // Calculate average Z-depth of each triangular face
        const depthSortedFaces = faces.map(face => {
          const v0 = rotatedVertices[face.indices[0]];
          const v1 = rotatedVertices[face.indices[1]];
          const v2 = rotatedVertices[face.indices[2]];
          const avgZ = (v0.z + v1.z + v2.z) / 3;
          return { ...face, avgZ };
        }).sort((a, b) => b.avgZ - a.avgZ); // Draw back faces first

        depthSortedFaces.forEach(face => {
          const idx = face.indices;
          const v0 = rotatedVertices[idx[0]];
          const v1 = rotatedVertices[idx[1]];
          const v2 = rotatedVertices[idx[2]];

          // Calculate Screen Coordinates
          const scale0 = fov / (fov + v0.z);
          const scale1 = fov / (fov + v1.z);
          const scale2 = fov / (fov + v2.z);

          const p0 = { x: width / 2 + v0.x * scale0, y: height / 2 + v0.y * scale0 };
          const p1 = { x: width / 2 + v1.x * scale1, y: height / 2 + v1.y * scale1 };
          const p2 = { x: width / 2 + v2.x * scale2, y: height / 2 + v2.y * scale2 };

          // Cross-product for simple back-face culling in 2D space
          const crossProduct = (p1.x - p0.x) * (p2.y - p0.y) - (p1.y - p0.y) * (p2.x - p0.x);
          if (crossProduct < 0) return; // Skip faces pointing away from viewport

          // Calculate 3D Normal for Lambertian reflectance shading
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

          const dot = nx * lightSource.x + ny * lightSource.y + nz * lightSource.z;
          const intensity = Math.max(0.12, dot);

          const alpha = 0.22 + intensity * 0.45;
          ctx.fillStyle = `rgba(${Math.round(colors.fillBase[0] * (0.5 + intensity * 0.5))}, ${Math.round(colors.fillBase[1] * (0.5 + intensity * 0.5))}, ${Math.round(colors.fillBase[2] * (0.5 + intensity * 0.5))}, ${alpha})`;

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.closePath();
          ctx.fill();

          // Subtle edges
          ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
          ctx.lineWidth = 0.5;
          ctx.stroke();
        });
      }

      // Draw Edges if in WIREFRAME or XRAY mode
      if (renderMode === "wireframe" || renderMode === "xray") {
        edges.forEach(edge => {
          const v1 = rotatedVertices[edge.v1];
          const v2 = rotatedVertices[edge.v2];

          // Screen Projections
          const scale1 = fov / (fov + v1.z);
          const scale2 = fov / (fov + v2.z);

          const p1 = { x: width / 2 + v1.x * scale1, y: height / 2 + v1.y * scale1 };
          const p2 = { x: width / 2 + v2.x * scale2, y: height / 2 + v2.y * scale2 };

          // X-ray depth gradient alpha
          const avgZ = (v1.z + v2.z) / 2;
          const alphaFactor = 1.0 - (avgZ + baseRadius) / (baseRadius * 2); // Closer is brighter
          const alpha = renderMode === "xray" 
            ? Math.max(0.08, 0.12 + alphaFactor * 0.55) 
            : 0.35;

          ctx.strokeStyle = `rgba(${colors.fillBase.join(",")}, ${alpha})`;
          ctx.lineWidth = renderMode === "xray" ? 1.15 : 0.75;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        });
      }

      // Draw vertices as nodes if in POINTS, XRAY or WIREFRAME modes
      if (renderMode === "points" || renderMode === "xray" || renderMode === "wireframe") {
        rotatedVertices.forEach((v, index) => {
          const scale = fov / (fov + v.z);
          const px = width / 2 + v.x * scale;
          const py = height / 2 + v.y * scale;

          const size = renderMode === "points" ? 3.5 : 1.8;
          const alphaFactor = 1.0 - (v.z + baseRadius) / (baseRadius * 2);
          const alpha = Math.max(0.12, 0.25 + alphaFactor * 0.65);

          // Render node center
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
          ctx.beginPath();
          ctx.arc(px, py, size * scale, 0, Math.PI * 2);
          ctx.fill();

          // Outer luxury halo rings on alternating nodes
          if (index % 6 === 0) {
            ctx.strokeStyle = `rgba(${colors.fillBase.join(",")}, ${alpha * 0.45})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.arc(px, py, size * 5 * scale, 0, Math.PI * 2);
            ctx.stroke();
          }
        });
      }

      // Incremental spin rate
      if (autoRotate) {
        angleY += 0.0018 * rotationSpeed;
        angleX += 0.0009 * rotationSpeed;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeShape, renderMode, themeColor, rotationSpeed, scale, autoRotate]);

  return (
    <div ref={containerRef} className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-[#030303]">
      {/* 3D Model Rendering Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-80" />

      {/* Floating Tactical Coordinates Display in Margins */}
      <div className="absolute bottom-8 left-8 z-20 font-mono text-[9px] uppercase tracking-[0.25em] text-stone-600 flex items-center gap-3">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping" />
        <span>YAW/PITCH: X {Math.round(coords.x)} • Y {Math.round(coords.y)}</span>
      </div>

      <div className="absolute bottom-8 right-8 z-20 font-mono text-[9px] uppercase tracking-[0.25em] text-stone-600 flex items-center gap-2">
        <span>MODEL SYMMETRY:</span>
        <span className="text-stone-400 font-bold uppercase">{activeShape}</span>
      </div>
    </div>
  );
}
