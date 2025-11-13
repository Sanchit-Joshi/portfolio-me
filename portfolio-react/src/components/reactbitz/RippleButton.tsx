import { useState } from 'react';
import type { MouseEvent } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const ButtonWrapper = styled.button`
  position: relative;
  overflow: hidden;
  cursor: pointer;
  border: none;
  background: transparent;
  padding: 0;
`;

const Ripple = styled(motion.span)`
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.6);
  transform: scale(0);
  pointer-events: none;
`;

interface RippleButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

interface RippleType {
  x: number;
  y: number;
  size: number;
  key: number;
}

export const RippleButton = ({ children, onClick, className }: RippleButtonProps) => {
  const [ripples, setRipples] = useState<RippleType[]>([]);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const newRipple = {
      x,
      y,
      size,
      key: Date.now(),
    };

    setRipples([...ripples, newRipple]);

    setTimeout(() => {
      setRipples((prevRipples) => prevRipples.filter((r) => r.key !== newRipple.key));
    }, 600);

    onClick?.();
  };

  return (
    <ButtonWrapper onClick={handleClick} className={className}>
      {children}
      {ripples.map((ripple) => (
        <Ripple
          key={ripple.key}
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size,
          }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 2, opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      ))}
    </ButtonWrapper>
  );
};
