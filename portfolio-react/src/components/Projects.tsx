import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { Card3D } from './reactbitz';

const ProjectsSection = styled.section`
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

const SectionTitle = styled(motion.h1)`
  text-align: center;
  font-size: clamp(35px, 6vw, 50px);
  font-weight: 700;
  color: ${({ theme }) => theme.text};
  margin-bottom: 30px;
`;

const Divider = styled(motion.hr)`
  border: none;
  height: 2px;
  background: ${({ theme }) => theme.cardBorder};
  margin: 30px auto;
  max-width: 100px;
`;

const Description = styled(motion.div)`
  text-align: center;
  color: ${({ theme }) => theme.textSecondary};
  font-size: 16px;
  line-height: 1.8;
  margin-bottom: 60px;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ProjectCard = styled(motion.div)`
  background: ${({ theme }) => theme.cardBg};
  border: 1px solid ${({ theme }) => theme.cardBorder};
  border-radius: 20px;
  overflow: hidden;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-10px);
    box-shadow: ${({ theme }) => theme.shadowHover};
    border-color: ${({ theme }) => theme.primary};
  }
`;

const ProjectImage = styled.div`
  width: 100%;
  height: 220px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }

  ${ProjectCard}:hover & img {
    transform: scale(1.1);
  }
`;

const ProjectContent = styled.div`
  padding: 25px;
`;

const ProjectTitle = styled.h3`
  font-size: 22px;
  color: ${({ theme }) => theme.text};
  margin-bottom: 12px;
  font-weight: 600;
`;

const ProjectDescription = styled.p`
  color: ${({ theme }) => theme.textSecondary};
  font-size: 15px;
  line-height: 1.6;
  margin-bottom: 20px;
`;

const SkillTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
`;

const SkillTag = styled.span`
  background: ${({ theme }) => theme.secondary};
  color: ${({ theme }) => theme.text};
  padding: 6px 14px;
  border-radius: 15px;
  font-size: 13px;
  font-weight: 500;
  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.primary};
    color: white;
  }
`;

const ProjectLinks = styled.div`
  display: flex;
  gap: 12px;
`;

const ProjectLink = styled(motion.a)`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: 25px;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s ease;
  background: ${({ theme }) => theme.secondary};
  color: ${({ theme }) => theme.text};
  border: 1px solid ${({ theme }) => theme.cardBorder};

  &:hover {
    background: ${({ theme }) => theme.primary};
    color: white;
    border-color: ${({ theme }) => theme.primary};
    transform: translateY(-2px);
  }

  svg {
    font-size: 16px;
  }
`;

const projects = [
  {
    id: 1,
    title: 'E-Commerce Website',
    description: 'Modern online store with product filtering, cart, and payment system.',
    image: '/images/Cleveroad.jpg',
    skills: ['HTML', 'CSS', 'JavaScript'],
    github: '#',
    demo: '#',
  },
  {
    id: 2,
    title: 'Portfolio Website',
    description: 'Personal portfolio to showcase my design and coding projects.',
    image: '/images/Capture d\'écran 2025-10-22 182207.png',
    skills: ['HTML', 'CSS', 'Bootstrap'],
    github: '#',
    demo: '#',
  },
  {
    id: 3,
    title: 'Weather App',
    description: 'Responsive app showing real-time weather data using API integration.',
    image: '/images/Weather Forecast Dashboard.jpg',
    skills: ['HTML', 'CSS', 'API'],
    github: '#',
    demo: '#',
  },
  {
    id: 4,
    title: 'Blog Website',
    description: 'Clean and simple blogging platform with markdown support.',
    image: '/images/WordPress dashboard design concept.jpg',
    skills: ['HTML', 'Tailwind', 'JavaScript'],
    github: '#',
    demo: '#',
  },
  {
    id: 5,
    title: 'Game Landing Page',
    description: 'Landing page for a game with animations and parallax effects.',
    image: '/images/Game Dashboard Design.jpg',
    skills: ['HTML', 'CSS', 'GSAP'],
    github: '#',
    demo: '#',
  },
  {
    id: 6,
    title: 'Task Manager',
    description: 'Task tracking web app with CRUD features and clean UI.',
    image: '/images/Task manager app.jpg',
    skills: ['HTML', 'CSS', 'JS'],
    github: '#',
    demo: '#',
  },
];

export const Projects = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <ProjectsSection id="projects">
      <SectionLabel
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        PROJECTS
      </SectionLabel>

      <SectionTitle
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Featured Work
      </SectionTitle>

      <Divider
        initial={{ width: 0 }}
        whileInView={{ width: '100px' }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
      />

      <Description
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <p>A showcase of my recent projects demonstrating expertise in full-stack</p>
        <p>development, modern frameworks, and creative problem-solving.</p>
      </Description>

      <ProjectsGrid
        as={motion.div}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {projects.map((project) => (
          <motion.div key={project.id} variants={cardVariants}>
            <Card3D intensity={15}>
              <ProjectCard>
                <ProjectImage>
                  <img src={project.image} alt={project.title} />
                </ProjectImage>
                <ProjectContent>
                  <ProjectTitle>{project.title}</ProjectTitle>
                  <ProjectDescription>{project.description}</ProjectDescription>
                  <SkillTags>
                    {project.skills.map((skill, index) => (
                      <SkillTag key={index}>{skill}</SkillTag>
                    ))}
                  </SkillTags>
                  <ProjectLinks>
                    <ProjectLink
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaGithub /> GitHub
                    </ProjectLink>
                    <ProjectLink
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaExternalLinkAlt /> Live Demo
                    </ProjectLink>
                  </ProjectLinks>
                </ProjectContent>
              </ProjectCard>
            </Card3D>
          </motion.div>
        ))}
      </ProjectsGrid>
    </ProjectsSection>
  );
};
