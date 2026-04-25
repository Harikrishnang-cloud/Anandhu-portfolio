"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({ from, to, suffix = "" }: { from: number, to: number, suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (!isInView) return;
    let start = from;
    const end = to;
    const duration = 2000;
    const startTime = performance.now();

    const updateCount = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      setCount(Math.floor(progress * (end - start) + start));
      if (progress < 1) requestAnimationFrame(updateCount);
    };
    requestAnimationFrame(updateCount);
  }, [isInView, from, to]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 max-w-4xl mx-auto px-6 border-t border-gray-100 italic">
      <div className="grid grid-cols-2 gap-16">
        <div className="space-y-2">
          <p className="text-4xl font-light"><Counter from={0} to={550} suffix="+" /></p>
          <p className="text-[10px] uppercase tracking-widest text-secondary font-medium">Issues Resolved</p>
        </div>
        <div className="space-y-2">
          <p className="text-4xl font-light"><Counter from={0} to={8} suffix="x" /></p>
          <p className="text-[10px] uppercase tracking-widest text-secondary font-medium">Awards Received</p>
        </div>
      </div>
    </section>
  );
}
