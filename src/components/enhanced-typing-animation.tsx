import React, { useState, useEffect } from 'react';

interface EnhancedTypingAnimationProps {
  roles: string[];
  className?: string;
  cursorColor?: string;
  typingSpeed?: number;
  pauseDuration?: number;
}

export function EnhancedTypingAnimation({
  roles,
  className = '',
  cursorColor = '#14B8A6',
  typingSpeed = 100,
  pauseDuration = 2000,
}: EnhancedTypingAnimationProps) {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [showCursor, setShowCursor] = useState(true);

  // Check for reduced motion preference
  const prefersReducedMotion = typeof window !== 'undefined' && 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (prefersReducedMotion) {
      // Show the first role immediately for accessibility
      setCurrentText(roles[0] || '');
      setIsTyping(false);
      return;
    }

    let timeout: NodeJS.Timeout;
    const currentRole = roles[currentRoleIndex];

    if (isTyping) {
      // Typing forward
      if (currentText.length < currentRole.length) {
        timeout = setTimeout(() => {
          setCurrentText(currentRole.slice(0, currentText.length + 1));
        }, typingSpeed);
      } else {
        // Finished typing current role, pause then start deleting
        timeout = setTimeout(() => {
          setIsTyping(false);
        }, pauseDuration);
      }
    } else {
      // Deleting
      if (currentText.length > 0) {
        timeout = setTimeout(() => {
          setCurrentText(currentText.slice(0, -1));
        }, typingSpeed / 2); // Delete faster than typing
      } else {
        // Finished deleting, move to next role
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        setIsTyping(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [currentText, currentRoleIndex, isTyping, roles, typingSpeed, pauseDuration, prefersReducedMotion]);

  // Cursor blinking effect
  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);

    return () => clearInterval(cursorTimer);
  }, []);

  return (
    <span className={className} aria-label={`${roles.join(', ')} developer`}>
      {currentText}
      <span 
        className="inline-block w-0.5 h-[1em] ml-1"
        style={{ 
          backgroundColor: showCursor ? cursorColor : 'transparent',
          transition: 'background-color 0.1s ease'
        }}
        aria-hidden="true"
      />
    </span>
  );
}