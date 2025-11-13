import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import styled from 'styled-components';

const TextWrapper = styled.span`
  display: inline-block;

  .char {
    display: inline-block;
    opacity: 0;
    transform: translateY(50px);
    animation: revealChar 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  }

  @keyframes revealChar {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

interface TextRevealProps {
  children: ReactNode;
  delay?: number;
  stagger?: number;
}

export const TextReveal = ({ children, delay = 0, stagger = 0.03 }: TextRevealProps) => {
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const text = textRef.current.textContent || '';
    const chars = text.split('');

    textRef.current.innerHTML = chars
      .map((char, index) => {
        const charDelay = delay + index * stagger;
        return `<span class="char" style="animation-delay: ${charDelay}s">${char === ' ' ? '&nbsp;' : char}</span>`;
      })
      .join('');
  }, [children, delay, stagger]);

  return <TextWrapper ref={textRef}>{children}</TextWrapper>;
};
