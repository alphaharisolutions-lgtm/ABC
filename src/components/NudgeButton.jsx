"use client";

import React, { useState, useEffect } from 'react';

/**
 * NudgeButton - Exact Framer Replica
 * Component URL: https://framer.com/m/Nudge-Button-mMgxfo.js@qEG2iUEqts6KyJQGsGUK
 * 
 * Exact Specifications:
 * - Font: Inter, Weight: 500 (Medium), Size: 16px, Letter-spacing: -0.01em
 * - Height: 48px desktop / 34px mobile, Padding: 4px 4px 4px 16px desktop / 3px 3px 3px 12px mobile
 * - Gap: 14px in default state, smoothly expands to 18px on hover
 * - Dual arrow slide animation on hover:
 *     Arrow 1 slides out to the left, Arrow 2 slides into center from the right.
 */
export default function NudgeButton({
  text = 'Explore Care Options',
  href = '#care-options',
  onClick,
  buttonColor = '#ffd6e8', // Light Pink ABC theme
  textColor = '#841347',
  arrowColor = '#841347',
  arrowWrapperColor = 'rgb(255, 255, 255)',
  className = '',
  target,
  rel,
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const arrowSize = isMobile ? 24 : 30;
  const arrowTrackWidth = arrowSize * 2;
  const slideOffset = `-${arrowSize}px`;

  const containerStyle = {
    // Compact Framer Dimensions (34px mobile, 38px desktop)
    height: isMobile ? '34px' : '38px',
    padding: isMobile ? '3px 3px 3px 12px' : '4px 4px 4px 16px',
    borderRadius: '30px',
    backgroundColor: buttonColor,
    gap: isMobile ? (isHovered ? '10px' : '7px') : (isHovered ? '18px' : '14px'),
    boxShadow:
      '0px 0.361312px 0.361312px -1px rgba(0, 0, 0, 0.15), 0px 1.37312px 1.37312px -2px rgba(0, 0, 0, 0.14), 0px 6px 6px -3px rgba(0, 0, 0, 0.1)',
    transition: 'gap 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.3s ease, box-shadow 0.3s ease',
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
    // Refined Typography: Inter-SemiBold 600, 12px mobile, 14px desktop
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    fontWeight: 600,
    fontSize: isMobile ? '12px' : '14px',
    letterSpacing: '-0.01em',
    color: textColor,
    whiteSpace: 'nowrap',
    lineHeight: '1.2',
    textAlign: 'left',
    position: 'relative',
  };

  const arrowCircleStyle = {
    width: `${arrowSize}px`,
    height: `${arrowSize}px`,
    borderRadius: '50%',
    backgroundColor: arrowWrapperColor,
    boxShadow:
      'inset 0px 0.421531px 0.379378px -0.833333px rgba(0, 0, 0, 0.13), inset 0px 1.60197px 1.44178px -1.66667px rgba(0, 0, 0, 0.13), inset 0px 7px 6.3px -2.5px rgba(0, 0, 0, 0.13)',
    overflow: 'hidden',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexShrink: 0,
  };

  const arrowTrackStyle = {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'nowrap',
    width: `${arrowTrackWidth}px`,
    height: `${arrowSize}px`,
    transform: isHovered ? `translate3d(${slideOffset}, 0, 0)` : 'translate3d(0, 0, 0)',
    transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
  };

  const arrowItemStyle = {
    width: `${arrowSize}px`,
    height: `${arrowSize}px`,
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const iconSvgSize = isMobile ? '14' : '18';

  const content = (
    <>
      {/* Button Text with exact Framer typography */}
      <span style={textStyle}>{text}</span>

      {/* Arrow Content with Dual Sliding Arrows */}
      <div style={arrowCircleStyle} aria-hidden="true">
        <div style={arrowTrackStyle}>
          {/* Arrow 1: Centered at rest, slides left out on hover */}
          <div style={arrowItemStyle}>
            <svg
              viewBox="0 0 24 24"
              width={iconSvgSize}
              height={iconSvgSize}
              style={{ display: 'block' }}
              fill="none"
            >
              <path
                d="M 14 4 L 0 4 M 14 4 L 10 8 M 14 4 L 10 0"
                fill="transparent"
                stroke={arrowColor}
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                transform="translate(5 8)"
              />
            </svg>
          </div>

          {/* Arrow 2: Enters from right and lands in center on hover */}
          <div style={arrowItemStyle}>
            <svg
              viewBox="0 0 24 24"
              width={iconSvgSize}
              height={iconSvgSize}
              style={{ display: 'block' }}
              fill="none"
            >
              <path
                d="M 14 4 L 0 4 M 14 4 L 10 8 M 14 4 L 10 0"
                fill="transparent"
                stroke={arrowColor}
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                transform="translate(5 8)"
              />
            </svg>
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
