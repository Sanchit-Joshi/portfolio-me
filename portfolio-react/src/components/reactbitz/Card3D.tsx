import { useRef, useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import styled from 'styled-components';

const Card3DWrapper = styled.div<{ rotateX: number; rotateY: number }>`
  perspective: 1500px;
  transition: transform 0.1s ease-out;
  transform-style: preserve-3d;
  
  .card-inner {
    position: relative;
    transform: rotateX(${props => props.rotateX}deg) rotateY(${props => props.rotateY}deg);
    transition: transform 0.1s ease-out;
    transform-style: preserve-3d;
  }

  .card-shine {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(
      circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
      rgba(255, 255, 255, 0.15) 0%,
      transparent 60%
    );
    pointer-events: none;
    border-radius: inherit;
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &:hover .card-shine {
    opacity: 1;
  }
`;

interface Card3DProps {
  children: ReactNode;
  intensity?: number;
}

export const Card3D = ({ children, intensity = 10 }: Card3DProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateXValue = ((y - centerY) / centerY) * -intensity;
    const rotateYValue = ((x - centerX) / centerX) * intensity;

    setRotateX(rotateXValue);
    setRotateY(rotateYValue);

    // Update CSS variables for shine effect
    cardRef.current.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
    cardRef.current.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <Card3DWrapper
      ref={cardRef}
      rotateX={rotateX}
      rotateY={rotateY}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="card-inner">
        {children}
        <div className="card-shine" />
      </div>
    </Card3DWrapper>
  );
};
