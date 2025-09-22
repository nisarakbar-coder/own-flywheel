import { useState, useEffect } from 'react';

interface Dimensions {
  width: number;
  height: number;
  radius: number;
  centerX: number;
  centerY: number;
}

export function useMeasure(containerRef: React.RefObject<HTMLDivElement | null>): Dimensions {
  const [dimensions, setDimensions] = useState<Dimensions>({
    width: 1200,
    height: 800,
    radius: 280,
    centerX: 600,
    centerY: 400,
  });

  useEffect(() => {
    const updateDimensions = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      
      // Calculate responsive radius (280-300px range)
      const minDimension = Math.min(width, height);
      const radius = Math.max(280, Math.min(300, minDimension * 0.35));
      
      const centerX = width / 2;
      const centerY = height / 2;

      setDimensions({
        width,
        height,
        radius,
        centerX,
        centerY,
      });
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    
    return () => window.removeEventListener('resize', updateDimensions);
  }, [containerRef]);

  return dimensions;
}

// Utility function to convert angle to coordinates
export function angleToCoordinates(
  angleDeg: number, 
  centerX: number, 
  centerY: number, 
  radius: number
): { x: number; y: number } {
  const angleRad = (angleDeg - 90) * (Math.PI / 180); // -90 to start from top
  return {
    x: centerX + radius * Math.cos(angleRad),
    y: centerY + radius * Math.sin(angleRad),
  };
}
