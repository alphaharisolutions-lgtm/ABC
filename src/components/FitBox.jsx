import React, { useLayoutEffect, useRef } from 'react';

/**
 * Takes the height left over in a pinned stage and, when its fixed-height content is taller than that
 * (small laptops, tablets on their side, small phones), scales the content down instead of cutting it off.
 */
export default function FitBox({ children }) {
  const boxRef = useRef(null);
  const contentRef = useRef(null);

  useLayoutEffect(() => {
    const box = boxRef.current;
    const content = contentRef.current;
    const fit = () => {
      const scale = Math.min(1, box.clientHeight / content.offsetHeight) || 1;
      // Lets max-width containers inside grow by the same factor, so they still line up with the page
      content.style.setProperty('--fit', 1 / scale);
      content.style.width = `${100 / scale}%`;
      content.style.transform = `translateY(-50%) scale(${scale})`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={boxRef} className="relative w-full flex-1 min-h-0">
      <div ref={contentRef} className="absolute left-0 top-1/2 origin-left">
        {children}
      </div>
    </div>
  );
}
