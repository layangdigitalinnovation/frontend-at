'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface StatItem {
  id: string;
  value: number;
  label: string;
  suffix?: string;
}

const STATS: StatItem[] = [
  { id: '1', value: 15, label: 'Tahun Pengalaman', suffix: '+' },
  { id: '2', value: 500, label: 'Klien Aktif', suffix: '+' },
  { id: '3', value: 2000, label: 'Produk Tersedia', suffix: '+' },
  { id: '4', value: 99, label: 'Tingkat Kepuasan', suffix: '%' },
];

function Counter({ from, to, suffix = '' }: { from: number; to: number; suffix?: string }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(nodeRef, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    const node = nodeRef.current;
    if (!node) return;

    const controls = animate(from, to, {
      duration: 2,
      ease: 'easeOut',
      onUpdate(value) {
        node.textContent = Math.round(value).toString() + suffix;
      },
    });

    return () => controls.stop();
  }, [from, to, isInView, suffix]);

  return <span ref={nodeRef} className="font-heading font-bold text-4xl md:text-5xl text-accent">{from}{suffix}</span>;
}

// Simple fallback animation logic since framer-motion's animate function is sometimes tricky to import properly in client components
function animate(from: number, to: number, options: { duration: number, ease: string, onUpdate: (v: number) => void }) {
  let startTime: number | null = null;
  let animationFrame: number;

  const easeOutQuart = (x: number): number => {
    return 1 - Math.pow(1 - x, 4);
  };

  const step = (timestamp: number) => {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / (options.duration * 1000), 1);
    
    options.onUpdate(from + (to - from) * easeOutQuart(progress));
    
    if (progress < 1) {
      animationFrame = requestAnimationFrame(step);
    }
  };

  animationFrame = requestAnimationFrame(step);
  
  return {
    stop: () => cancelAnimationFrame(animationFrame)
  };
}

export function StatsCounter() {
  return (
    <section className="py-12 md:py-20 bg-primary text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center justify-center space-y-2"
            >
              <Counter from={0} to={stat.value} suffix={stat.suffix} />
              <span className="text-gray-300 font-medium text-sm md:text-base">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
