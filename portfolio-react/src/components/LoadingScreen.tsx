import { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingContainer = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 50%, #16213e 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  overflow: hidden;
`;

const GridBackground = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 50px 50px;
  animation: gridMove 20s linear infinite;
  
  @keyframes gridMove {
    0% { transform: translate(0, 0); }
    100% { transform: translate(50px, 50px); }
  }
`;

const LoadingContent = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3rem;
`;

const LogoContainer = styled(motion.div)`
  position: relative;
  width: 150px;
  height: 150px;
`;

const CircleOuter = styled(motion.div)`
  position: absolute;
  width: 150px;
  height: 150px;
  border: 3px solid transparent;
  border-top-color: #00d4ff;
  border-right-color: #6366f1;
  border-radius: 50%;
  animation: rotate 2s linear infinite;
  
  @keyframes rotate {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const CircleInner = styled(motion.div)`
  position: absolute;
  top: 10px;
  left: 10px;
  width: 130px;
  height: 130px;
  border: 2px solid transparent;
  border-bottom-color: #ec4899;
  border-left-color: #8b5cf6;
  border-radius: 50%;
  animation: rotateReverse 1.5s linear infinite;
  
  @keyframes rotateReverse {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(-360deg); }
  }
`;

const LogoText = styled(motion.div)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 48px;
  font-weight: 900;
  background: linear-gradient(135deg, #00d4ff 0%, #6366f1 50%, #ec4899 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: 2px;
`;

const LoadingText = styled(motion.div)`
  font-size: 28px;
  font-weight: 700;
  background: linear-gradient(90deg, #00d4ff, #6366f1, #ec4899, #00d4ff);
  background-size: 200% 100%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: shimmer 3s linear infinite;
  
  @keyframes shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }
`;

const ProgressBarContainer = styled.div`
  width: 400px;
  height: 4px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
  overflow: hidden;
  position: relative;
  
  @media (max-width: 768px) {
    width: 300px;
  }
`;

const ProgressBar = styled(motion.div)`
  height: 100%;
  background: linear-gradient(90deg, #00d4ff, #6366f1, #ec4899);
  border-radius: 10px;
  box-shadow: 0 0 20px rgba(99, 102, 241, 0.8);
`;

const ProgressText = styled(motion.div)`
  font-size: 16px;
  color: rgba(255, 255, 255, 0.6);
  font-weight: 500;
  letter-spacing: 2px;
  margin-top: 1rem;
`;

const ParticleContainer = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
`;

const Particle = styled(motion.div)<{ $x: number; $y: number; $delay: number }>`
  position: absolute;
  width: 4px;
  height: 4px;
  background: #6366f1;
  border-radius: 50%;
  left: ${props => props.$x}%;
  top: ${props => props.$y}%;
  box-shadow: 0 0 10px #6366f1;
  animation: float 3s ease-in-out infinite;
  animation-delay: ${props => props.$delay}s;
  
  @keyframes float {
    0%, 100% { transform: translateY(0); opacity: 0.3; }
    50% { transform: translateY(-30px); opacity: 1; }
  }
`;

const StatusText = styled(motion.div)`
  font-size: 14px;
  color: rgba(255, 255, 255, 0.4);
  letter-spacing: 3px;
  text-transform: uppercase;
`;

export const LoadingScreen = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('INITIALIZING');
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hasVisited = sessionStorage.getItem('hasVisited');
    
    if (hasVisited) {
      setIsLoading(false);
      return;
    }

    // Progress simulation
    const statuses = [
      { progress: 20, status: 'LOADING COMPONENTS', time: 200 },
      { progress: 40, status: 'INITIALIZING SYSTEMS', time: 400 },
      { progress: 60, status: 'LOADING ASSETS', time: 600 },
      { progress: 80, status: 'OPTIMIZING EXPERIENCE', time: 800 },
      { progress: 100, status: 'READY', time: 1000 }
    ];

    let currentIndex = 0;

    const updateProgress = () => {
      if (currentIndex < statuses.length) {
        const current = statuses[currentIndex];
        setTimeout(() => {
          setProgress(current.progress);
          setStatus(current.status);
          currentIndex++;
          updateProgress();
        }, current.time);
      } else {
        setTimeout(() => {
          setIsLoading(false);
          sessionStorage.setItem('hasVisited', 'true');
        }, 1000);
      }
    };

    updateProgress();
  }, []);

  // Generate random particles
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 2
  }));

  return (
    <AnimatePresence>
      {isLoading && (
        <LoadingContainer
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          <GridBackground />
          
          <ParticleContainer ref={particlesRef}>
            {particles.map(particle => (
              <Particle
                key={particle.id}
                $x={particle.x}
                $y={particle.y}
                $delay={particle.delay}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: particle.delay }}
              />
            ))}
          </ParticleContainer>

          <LoadingContent>
            <LogoContainer>
              <CircleOuter
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              />
              <CircleInner
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              />
              <LogoText
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                S
              </LogoText>
            </LogoContainer>

            <LoadingText
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              SANCHIT'S PORTFOLIO
            </LoadingText>

            <StatusText
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 1 }}
            >
              {status}
            </StatusText>

            <ProgressBarContainer>
              <ProgressBar
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
              />
            </ProgressBarContainer>

            <ProgressText
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 1.2 }}
            >
              {progress}%
            </ProgressText>
          </LoadingContent>
        </LoadingContainer>
      )}
    </AnimatePresence>
  );
};
