import useInView from '../../hooks/useInView.js';
import useReducedMotion from '../../hooks/useReducedMotion.js';
import styles from './Reveal.module.css';

/**
 * Scroll-in entrance from the reference design.
 * variant: 'up' (fade + rise) · 'clip' (wipe up, for titles) · 'scale' (fade + grow).
 * `children` may be a function of the in-view flag, e.g. to start a count-up.
 */
export default function Reveal({ as: Tag = 'div', variant = 'up', delay = 0, className = '', style, children, ...rest }) {
  const [ref, seen] = useInView({ threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
  const reduced = useReducedMotion();
  const inView = seen || reduced;
  const content = typeof children === 'function' ? children(inView) : children;
  const st = delay ? { '--d': `${delay}s`, ...style } : style;

  /* The clip wipe lives on an inner span: a fully clipped element has no visible area,
     so the observer would never see it enter the viewport. */
  if (variant === 'clip') {
    return (
      <Tag ref={ref} className={className || undefined} style={st} {...rest}>
        <span className={`${styles.clip} ${inView ? styles.in : ''}`}>{content}</span>
      </Tag>
    );
  }
  const cls = [styles[variant], inView ? styles.in : '', className].filter(Boolean).join(' ');
  return (
    <Tag ref={ref} className={cls} style={st} {...rest}>
      {content}
    </Tag>
  );
}
