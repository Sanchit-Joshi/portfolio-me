import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaCode, FaGraduationCap, FaFolderOpen } from 'react-icons/fa';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NumberTicker } from './reactbitz';

gsap.registerPlugin(ScrollTrigger);

const AboutSection = styled.section`
  min-height: 100vh;
  padding: 100px 100px;
  max-width: 1400px;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 80px 30px;
  }
`;

const SectionLabel = styled(motion.p)`
  text-align: center;
  color: ${({ theme }) => theme.primary};
  font-weight: 600;
  letter-spacing: 3px;
  font-size: 14px;
  margin-bottom: 20px;
`;

const SectionTitle = styled(motion.div)`
  text-align: center;
  margin-bottom: 40px;

  h1 {
    font-size: clamp(35px, 6vw, 50px);
    font-weight: 700;
    color: ${({ theme }) => theme.text};
    line-height: 1.2;
  }
`;

const Divider = styled(motion.hr)`
  border: none;
  height: 2px;
  background: ${({ theme }) => theme.cardBorder};
  margin: 40px auto;
  max-width: 100px;
`;

const AboutContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 4rem;
  align-items: center;
  margin-top: 60px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const InfoAbout = styled.div``;

const AboutText = styled(motion.div)`
  margin-bottom: 40px;

  p {
    color: ${({ theme }) => theme.textSecondary};
    font-size: 16px;
    line-height: 1.8;
    margin-bottom: 20px;
  }

  h2 {
    font-size: 28px;
    color: ${({ theme }) => theme.text};
    margin: 30px 0 20px;
    font-weight: 600;
  }
`;

const CardContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
`;

const StatsGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 2rem;
  margin: 40px 0;
`;

const StatCard = styled(motion.div)`
  text-align: center;
  padding: 30px 20px;
  background: ${({ theme }) => theme.cardBg};
  border: 2px solid ${({ theme }) => theme.cardBorder};
  border-radius: 20px;
  transition: all 0.3s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    transform: translateY(-5px);
    box-shadow: ${({ theme }) => theme.shadowHover};
  }

  h3 {
    font-size: 48px;
    font-weight: 800;
    background: ${({ theme }) => theme.gradient};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 10px;
  }

  p {
    color: ${({ theme }) => theme.textSecondary};
    font-size: 14px;
    letter-spacing: 1px;
    text-transform: uppercase;
  }
`;

const Card = styled(motion.div)`
  background: ${({ theme }) => theme.cardBg};
  border: 1px solid ${({ theme }) => theme.cardBorder};
  border-radius: 20px;
  padding: 30px;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-8px);
    box-shadow: ${({ theme }) => theme.shadowHover};
    border-color: ${({ theme }) => theme.primary};
  }

  h3 {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 20px;
    margin-bottom: 15px;
    color: ${({ theme }) => theme.text};

    svg {
      color: ${({ theme }) => theme.primary};
      font-size: 24px;
    }
  }

  p {
    color: ${({ theme }) => theme.textSecondary};
    font-size: 15px;
    line-height: 1.6;
  }
`;

const ImageContainer = styled(motion.div)`
  position: relative;
  width: 100%;
  max-width: 350px;
  justify-self: center;

  &::before {
    content: '';
    position: absolute;
    bottom: -20px;
    left: -20px;
    width: 100%;
    height: 100%;
    border: 3px solid ${({ theme }) => theme.primary};
    border-radius: 30px;
    z-index: -1;
  }

  img {
    width: 100%;
    height: auto;
    border-radius: 30px;
    box-shadow: ${({ theme }) => theme.shadowHover};
    object-fit: cover;
  }

  @media (max-width: 1024px) {
    max-width: 300px;
  }
`;

export const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardsRef.current) {
      const cards = cardsRef.current.querySelectorAll('.card-item');
      
      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
          },
        }
      );
    }
  }, []);

  return (
    <AboutSection id="about" ref={sectionRef}>
      <SectionLabel
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        ABOUT ME
      </SectionLabel>

      <SectionTitle
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <h1>Building Meaningful</h1>
        <h1>Digital Experiences</h1>
      </SectionTitle>

      <Divider
        initial={{ width: 0 }}
        whileInView={{ width: '100px' }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
      />

      <AboutContainer>
        <InfoAbout>
          <AboutText
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p>
              I'm a creative front-end developer passionate about building modern and responsive web experiences.
              My journey began with a love for design and evolved into a deep curiosity for how the web works — combining
              logic with creativity to bring ideas to life.
            </p>
            <p>
              When I'm not coding, I enjoy learning new technologies, improving my projects,
              and exploring better ways to make the web faster and more engaging.
              I believe in continuous learning, attention to detail, and the power of clean, meaningful design.
            </p>

            <h2>What Drives Me</h2>
          </AboutText>

          <StatsGrid
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <StatCard whileHover={{ scale: 1.05 }}>
              <h3>
                <NumberTicker value={2} suffix="+" />
              </h3>
              <p>Years Experience</p>
            </StatCard>
            <StatCard whileHover={{ scale: 1.05 }}>
              <h3>
                <NumberTicker value={15} suffix="+" />
              </h3>
              <p>Projects Completed</p>
            </StatCard>
            <StatCard whileHover={{ scale: 1.05 }}>
              <h3>
                <NumberTicker value={10} suffix="+" />
              </h3>
              <p>Technologies</p>
            </StatCard>
            <StatCard whileHover={{ scale: 1.05 }}>
              <h3>
                <NumberTicker value={100} suffix="%" />
              </h3>
              <p>Client Satisfaction</p>
            </StatCard>
          </StatsGrid>

          <CardContainer ref={cardsRef}>
            <Card className="card-item">
              <h3>
                <FaCode /> Languages
              </h3>
              <p>HTML, CSS, JavaScript, Java, C, React</p>
            </Card>

            <Card className="card-item">
              <h3>
                <FaGraduationCap /> Education
              </h3>
              <p>USTHB in Computer Science</p>
            </Card>

            <Card className="card-item">
              <h3>
                <FaFolderOpen /> Projects
              </h3>
              <p>Built more than 5 projects</p>
            </Card>
          </CardContainer>
        </InfoAbout>

        <ImageContainer
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <img src="/images/img.jpg" alt="About Sanchit" />
        </ImageContainer>
      </AboutContainer>
    </AboutSection>
  );
};
