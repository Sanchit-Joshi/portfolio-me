import styled from 'styled-components';
import { motion } from 'framer-motion';

const MeshContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -10;
  overflow: hidden;
  background: ${({ theme }) => theme.body};
`;

const GradientOrb = styled(motion.div)<{ $color: string; $size: string; $delay: number }>`
  position: absolute;
  width: ${({ $size }) => $size};
  height: ${({ $size }) => $size};
  border-radius: 50%;
  background: radial-gradient(circle at center, ${({ $color }) => $color}, transparent);
  filter: blur(60px);
  opacity: 0.6;
  mix-blend-mode: screen;
`;

export const MeshGradient = () => {
  const orbs = [
    { color: 'rgba(102, 126, 234, 0.8)', size: '600px', x: '10%', y: '20%', delay: 0 },
    { color: 'rgba(118, 75, 162, 0.7)', size: '500px', x: '80%', y: '70%', delay: 2 },
    { color: 'rgba(236, 72, 153, 0.6)', size: '550px', x: '50%', y: '50%', delay: 4 },
    { color: 'rgba(79, 172, 254, 0.7)', size: '450px', x: '30%', y: '80%', delay: 1 },
    { color: 'rgba(0, 242, 254, 0.5)', size: '400px', x: '70%', y: '30%', delay: 3 },
  ];

  return (
    <MeshContainer>
      {orbs.map((orb, index) => (
        <GradientOrb
          key={index}
          $color={orb.color}
          $size={orb.size}
          $delay={orb.delay}
          style={{ left: orb.x, top: orb.y }}
          animate={{
            x: [0, 100, -50, 0],
            y: [0, -100, 50, 0],
            scale: [1, 1.2, 0.8, 1],
          }}
          transition={{
            duration: 20 + orb.delay * 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: orb.delay,
          }}
        />
      ))}
    </MeshContainer>
  );
};
