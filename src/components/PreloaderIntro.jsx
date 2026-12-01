import React, { useEffect, useState, useRef } from 'react';

const PreloaderIntro = () => {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  });
  const [fading, setFading] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const videoRef = useRef(null);
  const dismissedRef = useRef(false);

  const dismiss = () => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    setFading(true);
    setTimeout(() => {
      setVisible(false);
    }, 420);
  };

  useEffect(() => {
    if (!visible) return;

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);

    // Safety fallback if browser blocks autoplay (e.g., iOS Low Power Mode)
    const fallbackTimer = setTimeout(dismiss, 5200);

    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {
        dismiss();
      });
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(fallbackTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: '#090d16',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: fading ? 0 : 1,
        transition: 'opacity 420ms cubic-bezier(0.25, 0.8, 0.25, 1)',
        pointerEvents: fading ? 'none' : 'auto',
      }}
    >
      <video
        ref={videoRef}
        src={isMobile ? '/videos/hero-intro-mobile.mp4' : '/videos/hero-intro-desktop.mp4'}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={dismiss}
        onError={dismiss}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      <button
        type="button"
        onClick={dismiss}
        style={{
          position: 'absolute',
          bottom: '1.75rem',
          right: '1.75rem',
          padding: '0.55rem 1.15rem',
          borderRadius: '9999px',
          background: 'rgba(15, 23, 42, 0.72)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(34, 211, 238, 0.35)',
          color: '#cbd5e1',
          fontFamily: "'Inter', sans-serif",
          fontSize: '0.82rem',
          fontWeight: 500,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
        }}
      >
        Skip Intro
      </button>
    </div>
  );
};

export default PreloaderIntro;
