/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ConfettiProps {
  active: boolean;
  onComplete?: () => void;
}

export const Confetti: React.FC<ConfettiProps> = ({ active, onComplete }) => {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; color: string; rotate: number }>>([]);

  useEffect(() => {
    if (active) {
      const colors = ['#D2E823', '#09090B', '#3b82f6', '#ec4899', '#8b5cf6', '#10b981'];
      const newParticles = Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        x: (Math.random() - 0.5) * 300,
        y: -Math.random() * 200 - 50,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotate: Math.random() * 360,
      }));
      setParticles(newParticles);
      const timer = setTimeout(() => {
        setParticles([]);
        if (onComplete) onComplete();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [active]);

  if (!active) return null;

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-50 overflow-hidden">
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 1, scale: 0, x: 0, y: 0, rotate: 0 }}
            animate={{
              opacity: [1, 1, 0],
              scale: [0, 1.2, 0.8],
              x: p.x,
              y: p.y,
              rotate: p.rotate,
            }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            style={{
              width: '10px',
              height: '10px',
              backgroundColor: p.color,
              borderRadius: Math.random() > 0.5 ? '50%' : '2px',
              position: 'absolute',
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};
