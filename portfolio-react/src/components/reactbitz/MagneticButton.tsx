import { useRef, useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import styled from 'styled-components';

const ButtonWrapper = styled.button<{ x: number; y: number }>`
  position: relative;
  transform: translate(${props => props.x}px, ${props => props.y}px);
  transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
  cursor: pointer;
  border: none;
  background: transparent;
  padding: 0;

  &:focus {
    outline: none;
  }
`;

interface MagneticButtonProps {
  children: ReactNode;
  strength?: number;
  onClick?: () => void;
  className?: string;
}

export const MagneticButton = ({ 
  children, 
  strength = 0.3, 
  onClick,
  className 
}: MagneticButtonProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) * strength;
    const deltaY = (e.clientY - centerY) * strength;

    setPosition({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <ButtonWrapper
      ref={buttonRef}
      x={position.x}
      y={position.y}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={className}
    >
      {children}
    </ButtonWrapper>
  );
};
