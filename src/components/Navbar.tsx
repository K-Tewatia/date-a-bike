"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled ? "glass-nav" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2 group">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-white group-hover:text-primary transition-colors"
          >
            <path d="M11.5 17.5 14 20" />
            <path d="m11.5 17.5 2.5-2.5" />
            <circle cx="18" cy="18" r="3" />
            <circle cx="6" cy="18" r="3" />
            <path d="M12 11h5" />
            <path d="m6 18 1.5-6h2" />
            <path d="m14 11 1-4h3" />
            <path d="M15 15h.01" />
          </svg>
          <span className="font-editorial text-xl tracking-wide text-white/90 group-hover:text-white transition-colors">
            Date A Bike
          </span>
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          {["Rentals", "Tours", "Fleet", "Gear"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-white/70 hover:text-secondary transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-secondary after:transition-all hover:after:w-full"
            >
              {item}
            </Link>
          ))}
        </nav>

        <Link
          href="#book"
          className="relative inline-flex h-10 items-center justify-center overflow-hidden rounded-md p-[1px] font-medium"
        >
          <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E85D1A_0%,#F5A623_50%,#E85D1A_100%)]" />
          <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-md bg-background/90 px-6 py-1 text-sm font-medium text-white backdrop-blur-3xl hover:bg-background/70 hover:text-secondary transition-all">
            Book Your Ride
          </span>
        </Link>
      </div>
    </motion.header>
  );
}
