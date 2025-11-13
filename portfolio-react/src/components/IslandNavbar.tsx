import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaHome, FaUser, FaFolderOpen, FaCode, FaEnvelope, FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import { useState, useEffect } from 'react';

const NavWrapper = styled.div`
  position: fixed;
  top: 20px;
  left: 0;
  right: 0;
  z-index: 1000;
  display: flex;
  justify-content: center;
  padding: 0 20px;
`;

const NavContainer = styled(motion.nav)`
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 3rem;
  width: 100%;
  max-width: 1200px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  padding: 18px 35px;
  border-radius: 60px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2), 
              inset 0 1px 0 rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.15);

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const HomeSection = styled.div`
  display: flex;
  justify-content: flex-start;
`;

const CenterSection = styled.div`
  display: flex;
  justify-content: center;
`;

const ThemeSection = styled.div`
  display: flex;
  justify-content: flex-end;
`;

const NavList = styled.ul`
  display: flex;
  gap: 1.5rem;
  align-items: center;
`;

const NavItem = styled(motion.li) <{ $isActive: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: ${({ $isActive }) => ($isActive ? '12px 24px' : '12px 8px')};
  border-radius: 30px;
  background: ${({ $isActive }) =>
    $isActive
      ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      : 'transparent'};
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  cursor: pointer;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255, 255, 255, 0.1);
    opacity: 0;
    transition: opacity 0.3s ease;
    border-radius: 30px;
  }

  &:hover::before {
    opacity: ${({ $isActive }) => ($isActive ? 0 : 1)};
  }

  a {
    display: flex;
    align-items: center;
    gap: 8px;
    color: ${({ $isActive, theme }) => ($isActive ? '#fff' : theme.text)};
    font-weight: ${({ $isActive }) => ($isActive ? 600 : 500)};
    font-size: 14px;
    position: relative;
    z-index: 1;
  }

  svg {
    font-size: 16px;
  }

  &:hover {
    transform: translateY(-2px);
  }
`;

const ThemeToggle = styled(motion.button)`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  width: 45px;
  height: 45px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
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
    background: rgba(255, 255, 255, 0.3);
    transition: width 0.4s ease, height 0.4s ease;
    transform: translate(-50%, -50%);
  }

  &:hover {
    transform: scale(1.15) rotate(180deg);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);

    &::before {
      width: 100%;
      height: 100%;
    }
  }
`;

const navItems = [
  { id: 'home', icon: FaHome, label: 'Home' },
  { id: 'about', icon: FaUser, label: 'About' },
  { id: 'projects', icon: FaFolderOpen, label: 'Projects' },
  { id: 'services', icon: FaCode, label: 'Services' },
  { id: 'contact', icon: FaEnvelope, label: 'Contact' },
];

const centerNavItems = [
  { id: 'about', icon: FaUser, label: 'About' },
  { id: 'projects', icon: FaFolderOpen, label: 'Projects' },
  { id: 'services', icon: FaCode, label: 'Services' },
  { id: 'contact', icon: FaEnvelope, label: 'Contact' },
];

export const IslandNavbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  return (
    <NavWrapper>
      <NavContainer
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {/* Home Section - Left */}
        <HomeSection>
          <NavItem
            $isActive={activeSection === 'home'}
            onClick={() => scrollToSection('home')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <a>
              <FaHome />
              <span>Home</span>
            </a>
          </NavItem>
        </HomeSection>

        {/* Center Navigation Items */}
        <CenterSection>
          <NavList>
            {centerNavItems.map((item) => (
              <NavItem
                key={item.id}
                $isActive={activeSection === item.id}
                onClick={() => scrollToSection(item.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <a>
                  <item.icon />
                  <span>{item.label}</span>
                </a>
              </NavItem>
            ))}
          </NavList>
        </CenterSection>

        {/* Theme Toggle - Right */}
        <ThemeSection>
          <ThemeToggle
            onClick={toggleTheme}
            whileHover={{ scale: 1.1, rotate: 180 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            {theme === 'light' ? <FaMoon /> : <FaSun />}
          </ThemeToggle>
        </ThemeSection>
      </NavContainer>
    </NavWrapper>
  );
};
