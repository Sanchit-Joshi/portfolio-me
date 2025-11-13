import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';

const FooterContainer = styled.footer`
  background: ${({ theme }) => theme.secondary};
  border-top: 1px solid ${({ theme }) => theme.cardBorder};
  padding: 60px 100px 30px;

  @media (max-width: 768px) {
    padding: 40px 30px 20px;
  }
`;

const FooterContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
`;

const FooterLogo = styled(motion.h2)`
  font-size: 32px;
  font-weight: 700;
  background: ${({ theme }) => theme.gradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const FooterLinks = styled.ul`
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  justify-content: center;

  li a {
    color: ${({ theme }) => theme.textSecondary};
    font-size: 15px;
    font-weight: 500;
    transition: all 0.3s ease;
    cursor: pointer;

    &:hover {
      color: ${({ theme }) => theme.primary};
    }
  }
`;

const FooterSocial = styled.div`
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
  background: ${({ theme }) => theme.cardBg};
  color: ${({ theme }) => theme.text};
  font-size: 20px;
  border: 1px solid ${({ theme }) => theme.cardBorder};
  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.primary};
    color: white;
    border-color: ${({ theme }) => theme.primary};
    transform: translateY(-5px);
  }
`;

const FooterCopy = styled.p`
  color: ${({ theme }) => theme.textSecondary};
  font-size: 14px;
  text-align: center;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid ${({ theme }) => theme.cardBorder};
  width: 100%;
`;

const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    const offset = 100;
    const elementPosition = element.offsetTop - offset;
    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth',
    });
  }
};

export const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterLogo
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Sanchit
        </FooterLogo>

        <FooterLinks>
          <li>
            <a onClick={() => scrollToSection('home')}>
              Home
            </a>
          </li>
          <li>
            <a onClick={() => scrollToSection('about')}>
              About
            </a>
          </li>
          <li>
            <a onClick={() => scrollToSection('projects')}>
              Projects
            </a>
          </li>
          <li>
            <a onClick={() => scrollToSection('services')}>
              Services
            </a>
          </li>
          <li>
            <a onClick={() => scrollToSection('contact')}>
              Contact
            </a>
          </li>
        </FooterLinks>

        <FooterSocial>
          <SocialLink
            href="https://github.com/Saboo24"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaGithub />
          </SocialLink>
          <SocialLink
            href="https://www.linkedin.com/in/Sanchit-hamzaoui-a2453a35b"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaLinkedin />
          </SocialLink>
          <SocialLink
            href="https://wa.me/213554139526"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaWhatsapp />
          </SocialLink>
        </FooterSocial>

        <FooterCopy>&copy; 2025 Sanchit. All Rights Reserved.</FooterCopy>
      </FooterContent>
    </FooterContainer>
  );
};
