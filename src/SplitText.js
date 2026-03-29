import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText as GSAPSplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, GSAPSplitText, useGSAP);

const SplitText = ({
  text,
  variant = "hero",
  className = '',
  delay = 40,
  duration = 1.2,
  ease = 'power4.out',
  splitType = 'chars',
  from = { opacity: 0, y: 60, rotateX: -90 },
  to = { opacity: 1, y: 0, rotateX: 0 },
  threshold = 0.1,
  rootMargin = '-100vw',
  tag = 'p',
  onLetterAnimationComplete
}) => {
  const ref = useRef(null);
  const animationCompletedRef = useRef(false);
  const onCompleteRef = useRef(onLetterAnimationComplete);
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    onCompleteRef.current = onLetterAnimationComplete;
  }, [onLetterAnimationComplete]);

  useEffect(() => {
    document.fonts.ready.then(() => setFontsLoaded(true));
  }, []);

  useGSAP(() => {
    if (!ref.current || !text || !fontsLoaded) return;
    if (animationCompletedRef.current) return;

    const el = ref.current;

    if (el._splitInstance) {
      el._splitInstance.revert();
    }

    const splitInstance = new GSAPSplitText(el, {
      type: splitType,
      charsClass: 'split-char',
      wordsClass: 'split-word',
      linesClass: 'split-line',
      onSplit: self => {
        const targets = self.chars;

        return gsap.fromTo(
          targets,
          from,
          {
            ...to,
            duration,
            ease,
            stagger: delay / 1000,
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true
            },
            onComplete: () => {
              animationCompletedRef.current = true;
              onCompleteRef.current?.();
            }
          }
        );
      }
    });

    el._splitInstance = splitInstance;

    return () => {
      splitInstance.revert();
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, { dependencies: [text, fontsLoaded], scope: ref });

  const variants = {
    hero: {
      fontSize: 'clamp(2.5rem, 6vw, 5rem)',
      fontWeight: 800,
      letterSpacing: '-0.02em',
      lineHeight: 1.1
    },
    subtitle: {
      fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
      fontWeight: 600,
      opacity: 0.85
    },
    paragraph: {
      fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
      fontWeight: 400,
      lineHeight: 1.6,
      opacity: 0.75
    }
  };

  const baseStyle = {
    overflow: 'hidden',
    display: 'block',
    textAlign: 'center',
    margin: '0 auto',
    maxWidth: '900px',
    perspective: '1000px',
    ...variants[variant]
  };

  const Tag = tag;

  return (
    <Tag ref={ref} className={`split-text ${className}`} style={baseStyle}>
      {text}
    </Tag>
  );
};

export default SplitText;