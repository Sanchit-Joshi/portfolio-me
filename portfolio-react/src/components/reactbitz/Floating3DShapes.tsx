import styled from 'styled-components';
import { motion } from 'framer-motion';

const ShapeWrapper = styled(motion.div)`
  position: fixed;
  pointer-events: none;
  z-index: 2;
  filter: blur(80px);
  opacity: 0.3;
  mix-blend-mode: screen;
`;

const Shape = styled.div<{ color: string; size: number }>`
  width: ${props => props.size}px;
  height: ${props => props.size}px;
  background: ${props => props.color};
  border-radius: 50%;
  animation: float 20s infinite ease-in-out;

  @keyframes float {
    0%, 100% {
      transform: translateY(0) rotate(0deg);
    }
    25% {
      transform: translateY(-50px) rotate(90deg);
    }
    50% {
      transform: translateY(0) rotate(180deg);
    }
    75% {
      transform: translateY(50px) rotate(270deg);
    }
  }
`;

interface FloatingShapeProps {
  color: string;
  size: number;
  top: string;
  left: string;
  delay?: number;
}

export const FloatingShape = ({ color, size, top, left, delay = 0 }: FloatingShapeProps) => {
  return (
    <ShapeWrapper
      style={{ top, left }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 0.3, scale: 1 }}
      transition={{ duration: 2, delay }}
    >
      <Shape color={color} size={size} />
    </ShapeWrapper>
  );
};

export const Floating3DShapes = () => {
  return (
    <>
      <FloatingShape color="#6366f1" size={400} top="10%" left="5%" delay={0} />
      <FloatingShape color="#8b5cf6" size={350} top="60%" left="80%" delay={0.5} />
      <FloatingShape color="#ec4899" size={300} top="30%" left="70%" delay={1} />
      <FloatingShape color="#3b82f6" size={250} top="80%" left="10%" delay={1.5} />
    </>
  );
};
