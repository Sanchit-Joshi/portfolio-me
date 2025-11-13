import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaLocationDot, FaBriefcase, FaGithub, FaDiscord, FaLinkedin, FaInstagram, FaArrowRight, FaDownload } from 'react-icons/fa6';
import { useState, useEffect, useRef } from 'react';
import { MagneticButton, ShimmerButton, TextReveal } from './reactbitz';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HomeSection = styled.section`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 120px 100px 50px;
  max-width: 1400px;
  margin: 0 auto;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.1) 0%, transparent 50%);
    animation: rotate 20s linear infinite;
    pointer-events: none;
  }

  @keyframes rotate {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  @media (max-width: 768px) {
    padding: 100px 30px 30px;
  }
`;

const AvailableBadge = styled(motion.div)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 10px 20px;
  border-radius: 50px;
  margin-bottom: 30px;
  font-size: 14px;
  color: ${({ theme }) => theme.text};
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  position: relative;
  z-index: 1;

  &::before {
    content: '';
    width: 10px;
    height: 10px;
    background: linear-gradient(135deg, #00ff87, #60efff);
    border-radius: 50%;
    animation: pulse 2s infinite;
    box-shadow: 0 0 20px rgba(0, 255, 135, 0.5);
  }

  @keyframes pulse {
    0%, 100% { 
      opacity: 1; 
      transform: scale(1);
    }
    50% { 
      opacity: 0.6; 
      transform: scale(1.1);
    }
  }
`;

const HomeContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 4rem;
  align-items: center;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const InfoSection = styled.div`
  flex: 1;
`;

const Title = styled(motion.h1)`
  font-size: clamp(50px, 8vw, 80px);
  font-weight: 800;
  margin-bottom: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradientShift 8s ease infinite;
  letter-spacing: -2px;
  line-height: 1.1;
  position: relative;
  z-index: 1;

  @keyframes gradientShift {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }
`;

const Subtitle = styled(motion.h3)`
  font-size: clamp(30px, 5vw, 45px);
  font-weight: 600;
  margin-bottom: 30px;
  color: ${({ theme }) => theme.text};
  min-height: 60px;
  position: relative;
  z-index: 1;

  .cursor {
    color: ${({ theme }) => theme.primary};
    animation: blink 1s infinite;
  }

  @keyframes blink {
    0%, 50% { opacity: 1; }
    51%, 100% { opacity: 0; }
  }
`;

const Description = styled(motion.div)`
  color: ${({ theme }) => theme.textSecondary};
  font-size: 18px;
  line-height: 1.8;
  margin-bottom: 40px;
  position: relative;
  z-index: 1;
  font-weight: 400;
  max-width: 600px;
`;

const InfoDetails = styled(motion.div)`
  display: flex;
  gap: 2rem;
  margin-bottom: 30px;
  flex-wrap: wrap;

  p {
    display: flex;
    align-items: center;
    gap: 10px;
    color: ${({ theme }) => theme.textSecondary};
    font-size: 14px;

    svg {
      color: ${({ theme }) => theme.primary};
      font-size: 18px;
    }
  }
`;

const ButtonGroup = styled(motion.div)`
  display: flex;
  gap: 1rem;
  margin-bottom: 40px;
  flex-wrap: wrap;
`;

const Button = styled(motion.button)<{ $variant?: 'primary' | 'secondary' }>`
  padding: 14px 28px;
  border-radius: 30px;
  font-weight: 600;
  font-size: 15px;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: all 0.3s ease;
  background: ${({ $variant, theme }) => 
    $variant === 'primary' ? theme.primary : 'transparent'};
  color: ${({ $variant, theme }) => 
    $variant === 'primary' ? 'white' : theme.text};
  border: ${({ $variant, theme }) => 
    $variant === 'secondary' ? `2px solid ${theme.primary}` : 'none'};

  &:hover {
    background: ${({ $variant, theme }) => 
      $variant === 'primary' ? theme.primaryHover : theme.primary};
    color: white;
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadowHover};
  }
`;

const Divider = styled.hr`
  border: none;
  height: 1px;
  background: ${({ theme }) => theme.cardBorder};
  margin: 30px 0;
`;

const SocialSection = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;

  p {
    color: ${({ theme }) => theme.textSecondary};
    font-weight: 500;
  }
`;

const SocialList = styled.ul`
  display: flex;
  gap: 1rem;
`;

const SocialLink = styled(motion.a)`
  width: 45px;
  height: 45px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.secondary};
  color: ${({ theme }) => theme.text};
  font-size: 20px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    border-radius: 50%;
    background: ${({ theme }) => theme.primary};
    transition: width 0.3s ease, height 0.3s ease;
    transform: translate(-50%, -50%);
    z-index: 0;
  }

  svg {
    position: relative;
    z-index: 1;
  }

  &:hover {
    color: white;
    transform: translateY(-5px) rotate(5deg);
    
    &::before {
      width: 100%;
      height: 100%;
    }
  }
`;

const ImageContainer = styled(motion.div)`
  position: relative;
  width: 100%;
  max-width: 450px;
  justify-self: center;
  transform-style: preserve-3d;

  &::before {
    content: '';
    position: absolute;
    top: -30px;
    right: -30px;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
    border-radius: 40px;
    z-index: -1;
    transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
    opacity: 0.6;
    filter: blur(20px);
  }

  &::after {
    content: '';
    position: absolute;
    top: -20px;
    right: -20px;
    width: 100%;
    height: 100%;
    border: 2px solid transparent;
    background: linear-gradient(135deg, #667eea, #764ba2, #f093fb) border-box;
    -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    border-radius: 40px;
    z-index: -1;
    transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  &:hover::before {
    top: -35px;
    right: -35px;
    opacity: 0.8;
  }

  &:hover::after {
    top: -25px;
    right: -25px;
  }

  img {
    width: 100%;
    height: auto;
    border-radius: 40px;
    box-shadow: 0 30px 60px rgba(0, 0, 0, 0.3);
    object-fit: cover;
    transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
    will-change: transform;
    transform: translateZ(0);
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    -moz-backface-visibility: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    border: 3px solid rgba(255, 255, 255, 0.1);
  }

  &:hover img {
    transform: scale(1.05) translateZ(0) rotateZ(2deg);
  }

  @media (max-width: 1024px) {
    max-width: 350px;
  }
`;

const FloatingOrbs = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: -2;
`;

const Orb = styled(motion.div)<{ $color: string; $size: string }>`
  position: absolute;
  width: ${({ $size }) => $size};
  height: ${({ $size }) => $size};
  border-radius: 50%;
  background: ${({ $color }) => $color};
  filter: blur(80px);
  opacity: 0.4;
  mix-blend-mode: screen;
`;

const words = ["Frontend Developer", "UI/UX Designer", "Web Enthusiast", "React Developer"];

export const Home = () => {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const imageElementRef = useRef<HTMLImageElement>(null);

  // GSAP Scroll Animations
  useGSAP(() => {
    if (!sectionRef.current || !imageElementRef.current) return;

    // Smooth parallax effect on image element only
    gsap.to(imageElementRef.current, {
      y: -30,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 3, // Smoother scrubbing
        invalidateOnRefresh: true,
      }
    });

    // Smooth fade out effect when scrolling
    gsap.to(sectionRef.current, {
      opacity: 0.7,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 3,
      }
    });
  }, []);

  useEffect(() => {
    const currentWord = words[wordIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (text.length < currentWord.length) {
          setText(currentWord.substring(0, text.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        if (text.length > 0) {
          setText(currentWord.substring(0, text.length - 1));
        } else {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex]);

  return (
    <HomeSection id="home" ref={sectionRef}>
      <FloatingOrbs>
        <Orb
          $color="#6366f1"
          $size="300px"
          style={{ top: '10%', left: '5%' }}
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <Orb
          $color="#ec4899"
          $size="250px"
          style={{ top: '60%', right: '10%' }}
          animate={{
            x: [0, -40, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <Orb
          $color="#00d4ff"
          $size="200px"
          style={{ bottom: '10%', left: '50%' }}
          animate={{
            x: [0, 30, 0],
            y: [0, -40, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </FloatingOrbs>

      <AvailableBadge
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Available for freelance work
      </AvailableBadge>

      <HomeContainer>
        <InfoSection>
          <Title
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <TextReveal delay={0.5} stagger={0.05}>
              Hi, I'm Sanchit
            </TextReveal>
          </Title>

          <Subtitle
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {text}<span className="cursor">|</span>
          </Subtitle>

          <Description
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <p>I create beautiful, functional, and user-centered digital experiences. With</p>
            <p>2+ years of experience in web Development, I bring ideas to life through</p>
            <p>clean code and thoughtful design</p>
          </Description>

          <InfoDetails
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <p><FaLocationDot /> Based in India</p>
            <p><FaBriefcase /> Available Now</p>
          </InfoDetails>

          <ButtonGroup
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <ShimmerButton>
              <FaArrowRight /> Hire Me
            </ShimmerButton>
            <MagneticButton strength={0.4}>
              <Button
                $variant="secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaDownload /> Download CV
              </Button>
            </MagneticButton>
          </ButtonGroup>

          <Divider />

          <SocialSection
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <p>Follow me:</p>
            <SocialList>
              <li>
                <SocialLink
                  href="https://github.com/Saboo24"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaGithub />
                </SocialLink>
              </li>
              <li>
                <SocialLink
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaDiscord />
                </SocialLink>
              </li>
              <li>
                <SocialLink
                  href="https://www.linkedin.com/in/Sanchit-hamzaoui-a2453a35b"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaLinkedin />
                </SocialLink>
              </li>
              <li>
                <SocialLink
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaInstagram />
                </SocialLink>
              </li>
            </SocialList>
          </SocialSection>
        </InfoSection>

        <ImageContainer
          ref={imageRef}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <img ref={imageElementRef} src="/images/img2.jpg" alt="Sanchit Portfolio" />
        </ImageContainer>
      </HomeContainer>
    </HomeSection>
  );
};
