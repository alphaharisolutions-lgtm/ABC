"use client";

import React, { useState, useEffect, useRef } from 'react';

/**
 * EyeFollowButton - Exact Framer Replica
 * Component URL: https://framer.com/m/Eye-Follow-Button-yMBK.js@UiZdcXLPs68fBczUfQ27
 * Creator: Aathif Thajudeen
 * 
 * Exact Specifications:
 * - Font: Manrope, Weight: 700 (Bold), Size: 16px, Letter-spacing: -0.02em, Line-height: 1.4em
 * - Padding: 6px 6px 6px 20px, Border-Radius: 30px, Gap: 20px
 * - Button Color: rgb(0, 0, 0) default (or #16283d)
 * - Text Color: rgb(255, 255, 255)
 * - Box Shadow:
 *     0.40px 0.40px 0.56px -0.31px rgba(0, 0, 0, 0.07),
 *     1.21px 1.21px 1.71px -0.63px rgba(0, 0, 0, 0.08),
 *     3.19px 3.19px 4.51px -0.94px rgba(0, 0, 0, 0.1),
 *     10px 10px 14.14px -1.25px rgba(0, 0, 0, 0.19)
 * - Eyes:
 *     - Eye Count: 2
 *     - Eye Size: 40px
 *     - Pupil Size: 12px
 *     - Eye Gap: 4px
 *     - Eye Color: rgb(255, 255, 255)
 *     - Pupil Color: rgb(0, 0, 0)
 *     - Range: 90% (maxDistance: 12.6px)
 *     - Blinking: scaleY(0.3) for 150ms with natural intervals
 */
export default function EyeFollowButton({
  text = 'Contact Us',
  href = '#lets-talk',
  onClick,
  buttonColor = 'rgb(0, 0, 0)',
  textColor = 'rgb(255, 255, 255)',
  eyeColor = 'rgb(255, 255, 255)',
  pupilColor = 'rgb(0, 0, 0)',
  eyeSize = 30,
  pupilSize = 9,
  eyeGap = 3,
  trackingRange = 90,
  enableBlinking = true,
  blinkInterval = 3200,
  className = '',
  target,
  rel,
}) {
  const containerRef = useRef(null);
  const leftPupilRef = useRef(null);
  const rightPupilRef = useRef(null);
  const leftEyeRef = useRef(null);
  const rightEyeRef = useRef(null);

  const [isBlinking, setIsBlinking] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const currentEyeSize = isMobile ? 22 : eyeSize;
  const currentPupilSize = isMobile ? 7 : pupilSize;
  const currentEyeGap = isMobile ? 2 : eyeGap;

  const maxDistance = ((currentEyeSize - currentPupilSize) / 2) * (trackingRange / 100);

  // Natural Blinking Animation
  useEffect(() => {
    if (!enableBlinking) return;

    let blinkTimer;
    let closeTimer;

    const scheduleBlink = () => {
      const delay = blinkInterval + (Math.random() * 2000 - 1000);
      blinkTimer = setTimeout(() => {
        setIsBlinking(true);
        closeTimer = setTimeout(() => {
          setIsBlinking(false);

          // 20% chance of double blink
          if (Math.random() < 0.2) {
            setTimeout(() => {
              setIsBlinking(true);
              setTimeout(() => {
                setIsBlinking(false);
                scheduleBlink();
              }, 120);
            }, 100);
          } else {
            scheduleBlink();
          }
        }, 150);
      }, delay);
    };

    scheduleBlink();

    return () => {
      clearTimeout(blinkTimer);
      clearTimeout(closeTimer);
    };
  }, [enableBlinking, blinkInterval]);

  // Smooth 120 FPS Cursor Tracking Physics (Direct DOM Transforms)
  useEffect(() => {
    let rafId = null;

    const handleMouseMove = (e) => {
      if (!containerRef.current) return;

      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = null;
          if (!containerRef.current) return;

          const rect = containerRef.current.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const mouseX = e.clientX - centerX;
          const mouseY = e.clientY - centerY;

          const leftEyeOffsetX = -eyeGap / 2;
          const rightEyeOffsetX = eyeGap / 2;

          const calculatePupil = (offsetX) => {
            const relX = mouseX - offsetX;
            const relY = mouseY;
            const dist = Math.hypot(relX, relY);
            if (dist === 0) return { x: 0, y: 0 };
            const clamped = Math.min(dist, maxDistance);
            const angle = Math.atan2(relY, relX);
            return {
              x: Math.cos(angle) * clamped,
              y: Math.sin(angle) * clamped,
            };
          };

          const leftPos = calculatePupil(leftEyeOffsetX);
          const rightPos = calculatePupil(rightEyeOffsetX);

          if (leftPupilRef.current) {
            leftPupilRef.current.style.transform = `translate3d(${leftPos.x.toFixed(2)}px, ${leftPos.y.toFixed(2)}px, 0)`;
          }
          if (rightPupilRef.current) {
            rightPupilRef.current.style.transform = `translate3d(${rightPos.x.toFixed(2)}px, ${rightPos.y.toFixed(2)}px, 0)`;
          }
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [eyeGap, maxDistance]);

  const containerStyle = {
    // Compact Framer Dimensions (34px height on mobile, 38px on desktop)
    height: isMobile ? '34px' : '38px',
    padding: isMobile ? '3px 3px 3px 12px' : '4px 4px 4px 16px',
    borderRadius: '26px',
    backgroundColor: buttonColor,
    gap: isMobile ? '8px' : '14px',
    boxShadow:
      '0.398096px 0.398096px 0.562993px -0.3125px rgba(0, 0, 0, 0.07), 1.20725px 1.20725px 1.70731px -0.625px rgba(0, 0, 0, 0.08), 3.19133px 3.19133px 4.51322px -0.9375px rgba(0, 0, 0, 0.1), 10px 10px 14.1421px -1.25px rgba(0, 0, 0, 0.19)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    display: 'inline-flex',
    flexDirection: 'row',
    flexWrap: 'nowrap',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    textDecoration: 'none',
    width: 'fit-content',
    userSelect: 'none',
    position: 'relative',
    WebkitTapHighlightColor: 'transparent',
    transform: isHovered ? 'translateY(-1px)' : 'none',
    flexShrink: 0,
  };

  const textStyle = {
    // Refined Typography: Manrope-Bold 700, 12px mobile, 14px desktop
    fontFamily: "'Manrope', -apple-system, BlinkMacSystemFont, sans-serif",
    fontWeight: 700,
    fontSize: isMobile ? '12px' : '14px',
    letterSpacing: '-0.02em',
    lineHeight: '1.3em',
    color: textColor,
    whiteSpace: 'nowrap',
    textAlign: 'left',
    position: 'relative',
  };

  const eyeSocketOuterStyle = {
    width: `${currentEyeSize}px`,
    height: `${currentEyeSize}px`,
    borderRadius: '50%',
    overflow: 'hidden',
    position: 'relative',
  };

  const eyeBallStyle = {
    width: `${currentEyeSize}px`,
    height: `${currentEyeSize}px`,
    borderRadius: '50%',
    backgroundColor: eyeColor,
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transformOrigin: 'center',
    transform: isBlinking ? 'scaleY(0.3)' : 'scaleY(1)',
    transition: 'transform 0.1s ease-in-out',
  };

  const pupilStyle = {
    width: `${currentPupilSize}px`,
    height: `${currentPupilSize}px`,
    borderRadius: '50%',
    backgroundColor: pupilColor,
    opacity: isBlinking ? 0 : 1,
    transition: 'opacity 0.1s ease-in-out',
    willChange: 'transform',
    position: 'relative',
  };

  const content = (
    <>
      {/* Button Text with exact Framer typography */}
      <span style={textStyle}>{text}</span>

      {/* FollowEyes Container */}
      <div
        ref={containerRef}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: `${currentEyeGap}px`,
          position: 'relative',
          width: `${currentEyeSize * 2 + currentEyeGap}px`,
          height: `${currentEyeSize}px`,
        }}
        aria-hidden="true"
      >
        {/* Left Eye */}
        <div style={eyeSocketOuterStyle}>
          <div ref={leftEyeRef} style={eyeBallStyle}>
            <div ref={leftPupilRef} style={pupilStyle}>
              {/* Pupil specular light reflection */}
              <div
                style={{
                  position: 'absolute',
                  top: '1.5px',
                  right: '1.5px',
                  width: '3px',
                  height: '3px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  pointerEvents: 'none',
                }}
              />
            </div>
          </div>
        </div>

        {/* Right Eye */}
        <div style={eyeSocketOuterStyle}>
          <div ref={rightEyeRef} style={eyeBallStyle}>
            <div ref={rightPupilRef} style={pupilStyle}>
              {/* Pupil specular light reflection */}
              <div
                style={{
                  position: 'absolute',
                  top: '1.5px',
                  right: '1.5px',
                  width: '3px',
                  height: '3px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  pointerEvents: 'none',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        target={target}
        rel={rel}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={containerStyle}
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={containerStyle}
      className={className}
    >
      {content}
    </button>
  );
}
