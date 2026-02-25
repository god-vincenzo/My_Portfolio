import { useEffect, useRef, useState } from 'react';

/**
 * Custom hook that tracks whether a DOM element is currently within the viewport
 * using the Intersection Observer API.
 *
 * Intended for scroll-triggered animations and active-section detection.
 *
 * @param {Object} [options]
 * @param {number|number[]} [options.threshold=0.25] - Intersection threshold(s).
 * @param {Element|null} [options.root=null] - The root element for intersection.
 * @param {string} [options.rootMargin='0px'] - Root margin for intersection.
 * @returns {[import('react').MutableRefObject<HTMLElement | null>, boolean]} A ref to attach to the element and a boolean indicating if it is in view.
 */
export const useInView = (options = {}) => {
  const { threshold = 0.25, root = null, rootMargin = '0px' } = options;
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      {
        threshold,
        root,
        rootMargin
      }
    );

    observer.observe(node);

    return () => {
      observer.unobserve(node);
      observer.disconnect();
    };
  }, [threshold, root, rootMargin]);

  return [ref, inView];
};

