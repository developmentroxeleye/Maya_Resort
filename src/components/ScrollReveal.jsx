import { useEffect, useRef, useState } from 'react';

export default function ScrollReveal({
  children,
  delay = 0,
  direction = 'up',
  className = '',
  style = {},
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Fast observer with permissive threshold
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.05, rootMargin: '50px 0px 0px 0px' }
    );
    obs.observe(el);

    // Guaranteed fallback: ensures elements are NEVER permanently hidden
    const timer = setTimeout(() => {
      setVisible(true);
    }, 1500 + delay);

    return () => {
      obs.disconnect();
      clearTimeout(timer);
    };
  }, [delay]);

  const hidden = {
    up:    'translateY(30px)',
    left:  'translateX(-30px)',
    right: 'translateX(30px)',
    scale: 'scale(0.95) translateY(20px)',
  }[direction] ?? 'translateY(30px)';

  return (
    <div
      ref={ref}
      className={className}
      style={{
        perspective: 1000,
        ...style,
      }}
    >
      <div
        style={{
          transform: visible ? 'none' : hidden,
          opacity: visible ? 1 : 0,
          transition: `transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) ${delay}ms, opacity 0.5s ease ${delay}ms`,
          willChange: 'transform, opacity',
        }}
      >
        {children}
      </div>
    </div>
  );
}
