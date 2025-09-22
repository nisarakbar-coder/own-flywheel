'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useAnimation, useMotionValue, useTransform } from 'framer-motion';
import { LABELS, COLORS, type LabelCfg } from './labels';
import { useMeasure, angleToCoordinates } from './useMeasure';

interface TooltipProps {
  children: React.ReactNode;
  content: string;
}

function Tooltip({ children, content }: TooltipProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="relative inline-block"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {children}
      {isOpen && (
        <div className="absolute z-50 px-3 py-2 text-sm text-white bg-black rounded-lg shadow-lg whitespace-nowrap -top-12 left-1/2 transform -translate-x-1/2">
          {content}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black"></div>
        </div>
      )}
    </div>
  );
}

interface FlywheelProps {
  className?: string;
}

export default function Flywheel({ className = '' }: FlywheelProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { width, height, radius, centerX, centerY } = useMeasure(containerRef);
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  // Ensure component only renders after hydration
  useEffect(() => {
    setIsMounted(true);
  }, []);
  
  // Animation for marker position
  const progress = useMotionValue(0);
  const markerX = useTransform(progress, (value) => {
    const angle = value * 2 * Math.PI;
    return centerX + radius * Math.cos(angle - Math.PI / 2);
  });
  const markerY = useTransform(progress, (value) => {
    const angle = value * 2 * Math.PI;
    return centerY + radius * Math.sin(angle - Math.PI / 2);
  });
  const controls = useAnimation();

  // Create the main circle path
  const circlePath = `M ${centerX + radius} ${centerY} A ${radius} ${radius} 0 1 1 ${centerX - radius} ${centerY} A ${radius} ${radius} 0 1 1 ${centerX + radius} ${centerY}`;
  
  // Create the dashed return arc (210° to 260°)
  const returnArcStart = angleToCoordinates(210, centerX, centerY, radius);
  const returnArcEnd = angleToCoordinates(260, centerX, centerY, radius);
  const returnArcPath = `M ${returnArcStart.x} ${returnArcStart.y} A ${radius} ${radius} 0 0 1 ${returnArcEnd.x} ${returnArcEnd.y}`;

  // Animation for the marker
  useEffect(() => {
    if (!isPaused && isMounted) {
      let animationId: number;
      
      const animateProgress = () => {
        progress.set(0);
        const startTime = Date.now();
        const duration = 11000; // 11 seconds
        
        const animate = () => {
          const elapsed = Date.now() - startTime;
          const progressValue = Math.min(elapsed / duration, 1);
          
          // Easing function for smooth animation
          const eased = 0.5 * (1 - Math.cos(progressValue * Math.PI));
          progress.set(eased);
          
          if (progressValue < 1) {
            animationId = requestAnimationFrame(animate);
          } else {
            // Restart animation
            animateProgress();
          }
        };
        
        animationId = requestAnimationFrame(animate);
      };
      
      animateProgress();
      
      // Cleanup function
      return () => {
        if (animationId) {
          cancelAnimationFrame(animationId);
        }
      };
    }
  }, [progress, isPaused, isMounted]);

  const renderLabel = (label: LabelCfg) => {
    // Use default values during SSR to prevent hydration mismatch
    const coords = isMounted ? angleToCoordinates(
      label.angleDeg,
      centerX,
      centerY,
      radius + (label.radiusOffset || 0)
    ) : { x: 0, y: 0 };

    if (label.type === 'role') {
      return (
        <Tooltip key={label.id} content={label.tooltip || ''}>
          <motion.div
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{ left: coords.x, top: coords.y }}
            whileHover={{ scale: 1.05, y: -2 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onMouseEnter={() => {
              setIsPaused(true);
              setHoveredLabel(label.id);
            }}
            onMouseLeave={() => {
              setIsPaused(false);
              setHoveredLabel(null);
            }}
          >
            <div className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white text-sm font-medium rounded-full shadow-lg border border-blue-400/30">
              {label.text}
            </div>
          </motion.div>
        </Tooltip>
      );
    } else {
      return (
        <Tooltip key={label.id} content={label.tooltip || ''}>
          <motion.div
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
            style={{ left: coords.x, top: coords.y }}
            onMouseEnter={() => {
              setIsPaused(true);
              setHoveredLabel(label.id);
            }}
            onMouseLeave={() => {
              setIsPaused(false);
              setHoveredLabel(null);
            }}
          >
            <div className="flex flex-col items-center">
              <div className="w-2 h-2 bg-yellow-400 rounded-full mb-1 shadow-lg" style={{ boxShadow: `0 0 8px ${COLORS.secondary}` }}></div>
              <div className="text-xs text-yellow-400 font-medium text-center whitespace-nowrap">
                {label.text}
              </div>
            </div>
          </motion.div>
        </Tooltip>
      );
    }
  };

  // Don't render until mounted to prevent hydration mismatch
  if (!isMounted) {
    return (
      <div 
        ref={containerRef}
        className={`relative overflow-hidden ${className}`}
        style={{ 
          width: '100%', 
          height: '100vh', 
          backgroundColor: COLORS.bg,
          minHeight: '700px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <div className="text-blue-300 text-lg">Loading the OWN Network Flywheel...</div>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      style={{ 
        width: '100%', 
        height: '100vh', 
        backgroundColor: COLORS.bg,
        minHeight: '700px'
      }}
    >
      {/* Title */}
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-10">
        <h1 className="text-3xl font-bold text-white text-center mb-2">
          The OWN Network Flywheel
        </h1>
        <p className="text-lg text-blue-300 text-center">
          Building the Digital Commonwealth
        </p>
      </div>
      <svg
        width={width}
        height={height}
        className="absolute inset-0"
        style={{ filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))' }}
      >
        <defs>
          {/* Inner glow filter */}
          <filter id="innerGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          
          {/* Drop shadow filter */}
          <filter id="dropShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="rgba(0,0,0,0.1)"/>
          </filter>
        </defs>

        {/* Inner glow rings */}
        <circle
          cx={centerX}
          cy={centerY}
          r={radius + 8}
          fill="none"
          stroke={COLORS.primary}
          strokeWidth="1"
          opacity="0.2"
          filter="url(#innerGlow)"
        />
        <circle
          cx={centerX}
          cy={centerY}
          r={radius + 4}
          fill="none"
          stroke={COLORS.secondary}
          strokeWidth="1"
          opacity="0.15"
          filter="url(#innerGlow)"
        />

        {/* Main circle */}
        <motion.path
          d={circlePath}
          fill="none"
          stroke={COLORS.primary}
          strokeWidth={hoveredLabel ? "4" : "3"}
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          style={{
            filter: hoveredLabel ? `drop-shadow(0 0 12px ${COLORS.glow})` : `drop-shadow(0 0 6px ${COLORS.glow})`,
          }}
        />

        {/* Dashed return arc */}
        <motion.path
          d={returnArcPath}
          fill="none"
          stroke={COLORS.secondary}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="8,4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
          style={{
            filter: `drop-shadow(0 0 4px ${COLORS.secondary}40)`,
          }}
        />

        {/* Animated marker */}
        <motion.circle
          r="8"
          fill={COLORS.secondary}
          stroke={COLORS.accent}
          strokeWidth="2"
          cx={markerX}
          cy={markerY}
          style={{
            filter: `drop-shadow(0 0 8px ${COLORS.secondary})`,
          }}
        >
          {/* White caret/clock icon */}
          <motion.polygon
            points="0,-4 4,0 0,4"
            fill={COLORS.accent}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{
              transformOrigin: 'center',
            }}
          />
        </motion.circle>
      </svg>

      {/* OWN Logo placeholder in center */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
        <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center shadow-2xl border-2 border-blue-400/50">
          <div className="text-white font-bold text-2xl">OWN</div>
        </div>
        <div className="text-center mt-2">
          <div className="text-yellow-400 text-sm font-semibold">The Engine</div>
        </div>
      </div>

      {/* Labels */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3, staggerChildren: 0.1 }}
      >
        {LABELS.map(renderLabel)}
      </motion.div>

      {/* Caption */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 max-w-4xl px-8">
        <p className="text-center text-white text-lg leading-relaxed">
          <span className="font-semibold text-yellow-400">Every action strengthens the OWN Network.</span>{' '}
          Every citizen, builder, and institution accelerates the flywheel.{' '}
          <span className="font-bold text-blue-300">OWN the Future.</span>
        </p>
      </div>
    </div>
  );
}
