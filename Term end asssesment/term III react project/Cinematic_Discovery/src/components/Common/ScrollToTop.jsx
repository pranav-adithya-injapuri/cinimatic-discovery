import { useEffect, useState } from 'react';
import { useLenis } from 'lenis/react';
import { useLocation } from 'react-router-dom';
import { FiArrowUp } from 'react-icons/fi';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  // Hook to capture scroll events and update local state
  const lenis = useLenis(({ scroll, progress }) => {
    setScrollProgress(progress);
    setIsVisible(scroll > 200);
  }, []);

  // Automatically reset scroll position on route changes
  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    }
  }, [pathname, lenis]);

  const handleScrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
    }
  };

  // Circumference of our progress circle
  // Radius r = 22. Viewbox is 0 0 50 50. Center is (25, 25)
  // Circumference = 2 * PI * r = 2 * 3.14159 * 22 = 138.23
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - scrollProgress * circumference;

  return (
    <button
      type="button"
      className={`scroll-progress-button ${isVisible ? 'visible' : ''}`}
      onClick={handleScrollToTop}
      aria-label="Scroll to top"
    >
      <svg className="scroll-svg" viewBox="0 0 50 50">
        <defs>
          <linearGradient id="scroll-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        {/* Background track circle */}
        <circle
          cx="25"
          cy="25"
          r={radius}
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth="3.5"
          fill="none"
        />
        {/* Animated progress circle */}
        <circle
          cx="25"
          cy="25"
          r={radius}
          stroke="url(#scroll-grad)"
          strokeWidth="4"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 80ms linear' }}
        />
      </svg>
      <FiArrowUp className="scroll-arrow" />
      <span className="scroll-tooltip">Scroll to Top</span>
    </button>
  );
};

export default ScrollToTop;
