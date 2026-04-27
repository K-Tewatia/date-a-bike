"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

const FRAME_COUNT = 210;

export default function Scrollytelling() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Load images
  useEffect(() => {
    const loadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      let loadedCount = 0;
      
      for (let i = 1; i <= FRAME_COUNT; i++) {
        const img = new Image();
        const paddedIndex = i.toString().padStart(3, "0");
        img.src = `/Bike_30_FPS/ezgif-frame-${paddedIndex}.jpg`;
        
        img.onload = () => {
          loadedCount++;
          if (loadedCount === FRAME_COUNT) {
            setImagesLoaded(true);
          }
        };
        loadedImages.push(img);
      }
      setImages(loadedImages);
    };

    loadImages();
  }, []);

  // Update canvas on scroll
  useEffect(() => {
    if (!imagesLoaded || !canvasRef.current || images.length === 0) return;

    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;

    const renderFrame = (index: number) => {
      const img = images[index];
      if (!img) return;
      
      const canvas = canvasRef.current;
      if (!canvas) return;

      // Make sure canvas resolution matches the window
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      // Draw with cover behavior
      const canvasRatio = canvas.width / canvas.height;
      const imgRatio = img.width / img.height;
      
      let drawWidth = canvas.width;
      let drawHeight = canvas.height;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasRatio > imgRatio) {
        // Canvas is wider than image
        drawHeight = canvas.width / imgRatio;
        offsetY = (canvas.height - drawHeight) / 2;
      } else {
        // Image is wider than canvas
        drawWidth = canvas.height * imgRatio;
        offsetX = (canvas.width - drawWidth) / 2;
      }

      // Clear with background color to ensure seamless edge
      ctx.fillStyle = "#060608";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Initial render
    renderFrame(0);

    const unsubscribe = scrollYProgress.on("change", (latest) => {
      // Map 0-1 to 0-FRAME_COUNT
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.floor(latest * FRAME_COUNT))
      );
      
      // Use requestAnimationFrame for smoother updates
      requestAnimationFrame(() => renderFrame(frameIndex));
    });

    const handleResize = () => {
      // Re-render current frame on resize
      const currentLatest = scrollYProgress.get();
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.floor(currentLatest * FRAME_COUNT))
      );
      renderFrame(frameIndex);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      unsubscribe();
      window.removeEventListener("resize", handleResize);
    };
  }, [imagesLoaded, images, scrollYProgress]);

  // Storytelling content animations
  const introOpacity = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  const fleetOpacity = useTransform(scrollYProgress, [0.15, 0.25, 0.35, 0.4], [0, 1, 1, 0]);
  const fleetX = useTransform(scrollYProgress, [0.15, 0.25], [-50, 0]);

  const toursOpacity = useTransform(scrollYProgress, [0.4, 0.5, 0.6, 0.65], [0, 1, 1, 0]);
  const toursX = useTransform(scrollYProgress, [0.4, 0.5], [50, 0]);

  const safetyOpacity = useTransform(scrollYProgress, [0.65, 0.75, 0.8, 0.85], [0, 1, 1, 0]);
  const safetyY = useTransform(scrollYProgress, [0.65, 0.75], [50, 0]);

  const ctaOpacity = useTransform(scrollYProgress, [0.85, 0.95], [0, 1]);
  const ctaScale = useTransform(scrollYProgress, [0.85, 0.95], [0.95, 1]);

  return (
    <div ref={containerRef} className="relative h-[400vh] bg-[#060608]">
      {/* Sticky Canvas */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Loading overlay */}
        {!imagesLoaded && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-background text-white">
            <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mb-4" />
            <p className="font-editorial tracking-widest text-white/50">PREPARING FLEET...</p>
          </div>
        )}
        
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay Story Content */}
        <div className="absolute inset-0 pointer-events-none z-10">
          
          {/* 1. HERO / INTRO */}
          <motion.div 
            style={{ opacity: introOpacity, y: introY }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
          >
            <h1 className="font-editorial text-7xl md:text-9xl text-transparent bg-clip-text bg-gradient-to-b from-white to-[#F5A623]/80 drop-shadow-2xl mb-6 tracking-tight">
              Date A Bike
            </h1>
            <h2 className="text-2xl md:text-4xl font-light text-white/90 mb-4 tracking-wide">
              Chennai&apos;s ride, your adventure.
            </h2>
            <p className="text-white/60 max-w-md mx-auto text-lg">
              Motorcycle & scooter rentals in Chennai, trusted since 2015. Your journey, your rules.
            </p>
          </motion.div>

          {/* 2. FLEET REVEAL */}
          <motion.div 
            style={{ opacity: fleetOpacity, x: fleetX }}
            className="absolute inset-0 flex flex-col justify-center px-8 md:px-24 w-full md:w-1/2"
          >
            <h2 className="font-editorial text-5xl md:text-7xl text-white mb-6">
              A fleet built for every road.
            </h2>
            <div className="space-y-4 text-white/70 text-lg md:text-xl font-light border-l-2 border-primary pl-6">
              <p>
                Royal Enfield Classics, Himalayans, Interceptors — and premium tourers from Honda, BMW, and KTM.
              </p>
              <p>
                Every bike meticulously serviced and road-ready, whether for city commutes or cross-country expeditions.
              </p>
            </div>
          </motion.div>

          {/* 3. ADVENTURE & TOURS */}
          <motion.div 
            style={{ opacity: toursOpacity, x: toursX }}
            className="absolute inset-0 flex flex-col justify-center items-end text-right px-8 md:px-24 ml-auto w-full md:w-1/2"
          >
            <h2 className="font-editorial text-5xl md:text-7xl text-white mb-6">
              Ride India.<br />Every road,<br />every terrain.
            </h2>
            <div className="space-y-4 text-white/70 text-lg md:text-xl font-light border-r-2 border-secondary pr-6">
              <p>Leh Ladakh. Kerala. Rajasthan. Goa. We ride there.</p>
              <p>Guided tours, self-guided adventures, one-way rentals — designed around how you travel.</p>
              <p>International riders welcome. Multilingual support. End-to-end route planning.</p>
            </div>
          </motion.div>

          {/* 4. SAFETY & GEAR */}
          <motion.div 
            style={{ opacity: safetyOpacity, y: safetyY }}
            className="absolute inset-0 flex flex-col justify-end items-center pb-32 px-6 text-center"
          >
            <div className="bg-background/40 backdrop-blur-md p-8 rounded-2xl border border-white/10 max-w-2xl">
              <h2 className="font-editorial text-4xl md:text-5xl text-white mb-4">
                Geared for every journey.
              </h2>
              <div className="space-y-3 text-white/70 text-lg">
                <p>Helmets, riding jackets, gloves, knee guards, and saddlebags — all available to rent alongside your bike.</p>
                <p>24/7 roadside assistance and transparent pricing with zero hidden charges.</p>
                <p className="text-secondary">Ride further, knowing we&apos;ve got your back from start to finish.</p>
              </div>
            </div>
          </motion.div>

          {/* 5. REASSEMBLY & CTA */}
          <motion.div 
            style={{ opacity: ctaOpacity, scale: ctaScale }}
            className="absolute inset-0 flex flex-col justify-center items-center text-center px-6 pointer-events-auto"
          >
            <div className="absolute inset-0 bg-gradient-radial from-[#E85D1A]/10 to-transparent pointer-events-none" />
            <h2 className="font-editorial text-6xl md:text-8xl text-white mb-4 drop-shadow-2xl">
              Your next adventure<br />is already waiting.
            </h2>
            <p className="text-2xl text-secondary mb-10 tracking-widest font-light uppercase">
              Date A Bike. Chennai → Everywhere.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <button className="relative inline-flex h-16 items-center justify-center overflow-hidden rounded-md p-[2px] font-medium group">
                <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E85D1A_0%,#F5A623_50%,#E85D1A_100%)]" />
                <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-md bg-background px-10 py-1 text-lg font-bold text-white backdrop-blur-3xl group-hover:bg-background/80 transition-all drop-shadow-[0_0_15px_rgba(232,93,26,0.5)]">
                  Book Your Ride Now
                </span>
              </button>
              
              <div className="flex items-center gap-4 text-white/70">
                <a href="#fleet" className="hover:text-white transition-colors underline underline-offset-4">Explore our fleet</a>
                <span>or</span>
                <a href="#tours" className="hover:text-white transition-colors underline underline-offset-4">Plan a tour</a>
              </div>
            </div>
            
            <p className="mt-8 text-white/50 text-sm tracking-wider uppercase">
              Daily · Weekly · Monthly rentals. Pickup in Chennai. Ride anywhere in India.
            </p>
          </motion.div>
          
        </div>
      </div>
    </div>
  );
}
