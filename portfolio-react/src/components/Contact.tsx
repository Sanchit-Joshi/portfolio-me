import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaLocationDot, FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa6';
import { useState } from 'react';

const ContactSection = styled.section`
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
  margin-bottom: 60px;
`;

const ContactContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const ContactInfo = styled(motion.div)`
  p {
    color: ${({ theme }) => theme.textSecondary};
    font-size: 16px;
    line-height: 1.8;
    margin-bottom: 30px;
  }
`;

const ContactDetails = styled.div`
  margin-bottom: 40px;
`;

const ContactItem = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
  color: ${({ theme }) => theme.text};
  font-size: 15px;

  svg {
    color: ${({ theme }) => theme.primary};
    font-size: 20px;
    min-width: 20px;
  }

  &:hover {
    color: ${({ theme }) => theme.primary};
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
`;

const SocialLink = styled(motion.a)`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.secondary};
  color: ${({ theme }) => theme.text};
  font-size: 22px;
  transition: all 0.3s ease;
  border: 1px solid ${({ theme }) => theme.cardBorder};

  &:hover {
    background: ${({ theme }) => theme.primary};
    color: white;
    transform: translateY(-5px);
    border-color: ${({ theme }) => theme.primary};
  }
`;

const ContactForm = styled(motion.form)`
  background: ${({ theme }) => theme.cardBg};
  border: 1px solid ${({ theme }) => theme.cardBorder};
  border-radius: 20px;
  padding: 40px;
  box-shadow: ${({ theme }) => theme.shadow};
`;

const FormGroup = styled.div`
  margin-bottom: 25px;

  input,
  textarea {
    width: 100%;
    padding: 15px 20px;
    border-radius: 12px;
    border: 1px solid ${({ theme }) => theme.cardBorder};
    background: ${({ theme }) => theme.secondary};
    color: ${({ theme }) => theme.text};
    font-size: 15px;
    transition: all 0.3s ease;

    &:focus {
      border-color: ${({ theme }) => theme.primary};
      box-shadow: 0 0 0 3px ${({ theme }) => theme.primary}33;
    }

    &::placeholder {
      color: ${({ theme }) => theme.textSecondary};
    }
  }

  textarea {
    resize: vertical;
    min-height: 120px;
  }
`;

const SubmitButton = styled(motion.button)`
  width: 100%;
  padding: 15px 30px;
  border-radius: 30px;
  background: ${({ theme }) => theme.primary};
  color: white;
  font-size: 16px;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.primaryHover};
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadowHover};
  }

  &:active {
    transform: translateY(0);
  }
`;

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add your form submission logic here
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <ContactSection id="contact">
      <SectionLabel
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        CONTACT
      </SectionLabel>

      <SectionTitle
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Get in Touch with Us
      </SectionTitle>

      <ContactContent>
        <ContactInfo
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p>
            I'm always open to discuss exciting projects and new opportunities. Let's collaborate!
          </p>

          <ContactDetails>
            <ContactItem
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <FaEnvelope />
              <span>Sanchit@example.com</span>
            </ContactItem>

            <ContactItem
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <FaPhone />
              <span>+213 00 11 22 33 44</span>
            </ContactItem>

            <ContactItem
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <FaLocationDot />
              <span>India, Boumerdes</span>
            </ContactItem>
          </ContactDetails>

          <SocialLinks>
            <SocialLink
              href="https://github.com/Saboo24"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaGithub />
            </SocialLink>
            <SocialLink
              href="https://www.linkedin.com/in/Sanchit-hamzaoui-a2453a35b"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaLinkedin />
            </SocialLink>
            <SocialLink
              href="https://wa.me/213554139526"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaWhatsapp />
            </SocialLink>
          </SocialLinks>
        </ContactInfo>

        <ContactForm
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          onSubmit={handleSubmit}
        >
          <FormGroup>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              value={formData.name}
              onChange={handleChange}
            />
          </FormGroup>

          <FormGroup>
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </FormGroup>

          <FormGroup>
            <textarea
              name="message"
              placeholder="Your Message"
              required
              value={formData.message}
              onChange={handleChange}
            />
          </FormGroup>

          <SubmitButton
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Send Message
          </SubmitButton>
        </ContactForm>
      </ContactContent>
    </ContactSection>
  );
};
