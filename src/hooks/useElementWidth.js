import { useLayoutEffect, useState } from 'react';

/**
 * Follows the inner width of an element.
 * Returns 0 until the element is first visible, and keeps the last width while it is hidden.
 */
export function useElementWidth(elementRef) {
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const element = elementRef.current;
    const measure = () => {
      if (element.clientWidth > 0) setWidth(element.clientWidth);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [elementRef]);

  return width;
}
