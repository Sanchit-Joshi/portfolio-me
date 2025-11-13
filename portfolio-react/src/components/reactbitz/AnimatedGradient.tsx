import styled from 'styled-components';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

const GradientTextWrapper = styled(motion.span)`
  background: linear-gradient(90deg, #00d4ff 0%, #6366f1 25%, #8b5cf6 50%, #ec4899 75%, #00d4ff 100%);
  background-size: 200% 100%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradientMove 4s linear infinite;
  display: inline-block;
  
  @keyframes gradientMove {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }
`;

interface AnimatedGradientProps {
  children: ReactNode;
  className?: string;
}

export const AnimatedGradient = ({ children, className }: AnimatedGradientProps) => {
  return (
    <GradientTextWrapper className={className}>
      {children}
    </GradientTextWrapper>
  );
};
