import { useEffect, useRef } from 'react';
import styled from 'styled-components';

const CursorDot = styled.div`
  position: fixed;
  width: 8px;
  height: 8px;
  background: ${props => props.theme.primary};
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  mix-blend-mode: difference;
  transition: transform 0.15s ease-out;

  @media (pointer: coarse) {
    display: none;
  }
`;

const CursorOutline = styled.div`
  position: fixed;
  width: 30px;
  height: 30px;
  border: 2px solid ${props => props.theme.primary};
  border-radius: 50%;
  pointer-events: none;
  z-index: 9998;
  mix-blend-mode: difference;
  transition: transform 0.2s ease-out, width 0.3s ease, height 0.3s ease;

  @media (pointer: coarse) {
    display: none;
  }
`;

export const CustomCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const outline = outlineRef.current;
    if (!dot || !outline) return;

    const handleMouseMove = (e: MouseEvent) => {
      dot.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
      outline.style.transform = `translate(${e.clientX - 15}px, ${e.clientY - 15}px)`;
    };

    const handleMouseEnter = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a, button')) {
        outline.style.width = '50px';
        outline.style.height = '50px';
        outline.style.transform = `translate(${parseFloat(outline.style.transform.split('(')[1]) - 10}px, ${parseFloat(outline.style.transform.split(',')[1]) - 10}px)`;
      }
    };

    const handleMouseLeave = () => {
      outline.style.width = '30px';
      outline.style.height = '30px';
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.querySelectorAll('a, button').forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <CursorDot ref={dotRef} />
      <CursorOutline ref={outlineRef} />
    </>
  );
};
