import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Card3D } from './reactbitz';

const ServicesSection = styled.section`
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
  margin: 30px auto 60px;
  max-width: 100px;
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ServiceCard = styled(motion.div)`
  background: ${({ theme }) => theme.cardBg};
  border: 1px solid ${({ theme }) => theme.cardBorder};
  border-radius: 20px;
  padding: 40px 30px;
  text-align: center;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-10px) scale(1.02);
    box-shadow: ${({ theme }) => theme.shadowHover};
    border-color: ${({ theme }) => theme.primary};

    img {
      transform: scale(1.1) rotate(5deg);
    }
  }
`;

const ServiceIcon = styled.div`
  width: 80px;
  height: 80px;
  margin: 0 auto 25px;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    transition: transform 0.5s ease;
  }
`;

const ServiceTitle = styled.h3`
  font-size: 24px;
  color: ${({ theme }) => theme.text};
  margin-bottom: 15px;
  font-weight: 600;
`;

const ServiceDescription = styled.p`
  color: ${({ theme }) => theme.textSecondary};
  font-size: 15px;
  line-height: 1.7;
`;

const services = [
  {
    id: 1,
    title: 'Web Development',
    description: 'Building modern, responsive, and performant websites using the latest technologies and best practices.',
    icon: '/images/web.svg',
  },
  {
    id: 2,
    title: 'App Development',
    description: 'Creating cross-platform mobile applications with seamless user experiences and robust functionality.',
    icon: '/images/app.svg',
  },
  {
    id: 3,
    title: 'Digital Marketing',
    description: 'Enhancing your online presence through strategic digital marketing and SEO optimization techniques.',
    icon: '/images/dm.svg',
  },
  {
    id: 4,
    title: 'Email Marketing',
    description: 'Designing engaging email campaigns that convert and maintain strong customer relationships.',
    icon: '/images/seo.svg',
  },
];

export const Services = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <ServicesSection id="services">
      <SectionLabel
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        SERVICES
      </SectionLabel>

      <SectionTitle
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Our Features & Services
      </SectionTitle>

      <Divider
        initial={{ width: 0 }}
        whileInView={{ width: '100px' }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
      />

      <ServicesGrid
        as={motion.div}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {services.map((service) => (
          <motion.div key={service.id} variants={cardVariants}>
            <Card3D intensity={12}>
              <ServiceCard whileHover={{ scale: 1.05 }}>
                <ServiceIcon>
                  <img src={service.icon} alt={service.title} />
                </ServiceIcon>
                <ServiceTitle>{service.title}</ServiceTitle>
                <ServiceDescription>{service.description}</ServiceDescription>
              </ServiceCard>
            </Card3D>
          </motion.div>
        ))}
      </ServicesGrid>
    </ServicesSection>
  );
};
