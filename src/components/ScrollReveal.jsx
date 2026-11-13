import React, { useEffect, useRef, useState } from 'react';

// Shared IntersectionObserver singleton to avoid creating 50+ observer instances
let sharedObserver = null;
const observerMap = new WeakMap();

function getSharedObserver() {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const callback = observerMap.get(entry.target);
          if (callback) {
            callback(entry);
          }
        });
      },
      {
        threshold: 0.01,
        // Generous 350px margin: triggers 350px before entering viewport!
        // This ensures content is ALREADY fully loaded and visible before user scrolls to it!
        rootMargin: '350px 0px 350px 0px',
      }
    );
  }
  return sharedObserver;
}

export default function ScrollReveal({
  children,
  delay = 0,
  direction = 'up',
  distance = 10,
  duration = 240,
  className = '',
  once = true,
  style = {},
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [isRendered, setIsRendered] = useState(false);
  const domRef = useRef(null);

  useEffect(() => {
    const node = domRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      setIsRendered(true);
      return;
    }

    const observer = getSharedObserver();
    if (!observer) {
      setIsVisible(true);
      setIsRendered(true);
      return;
    }

    const onIntersect = (entry) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        if (once) {
          observer.unobserve(node);
          observerMap.delete(node);
          // Once the quick fade completes, clear transition styles to free GPU memory
          setTimeout(() => setIsRendered(true), duration + delay + 40);
        }
      } else if (!once) {
        setIsVisible(false);
      }
    };

    observerMap.set(node, onIntersect);
    observer.observe(node);

    return () => {
      if (observer && node) {
        observer.unobserve(node);
        observerMap.delete(node);
      }
    };
  }, [once, duration, delay]);

  // Once animated, render completely static element to eliminate any GPU overhead
  if (isRendered) {
    return (
      <div ref={domRef} className={className} style={style}>
        {children}
      </div>
    );
  }

  const getTransform = () => {
    if (isVisible) return 'translate3d(0, 0, 0)';
    switch (direction) {
      case 'up':
        return `translate3d(0, ${distance}px, 0)`;
      case 'down':
        return `translate3d(0, -${distance}px, 0)`;
      case 'left':
        return `translate3d(${distance}px, 0, 0)`;
      case 'right':
        return `translate3d(-${distance}px, 0, 0)`;
      default:
        return `translate3d(0, ${distance}px, 0)`;
    }
  };

  return (
    <div
      ref={domRef}
      className={className}
      style={{
        ...style,
        opacity: isVisible ? 1 : 0,
        transform: getTransform(),
        transition: `opacity ${duration}ms ease-out ${delay}ms, transform ${duration}ms ease-out ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}