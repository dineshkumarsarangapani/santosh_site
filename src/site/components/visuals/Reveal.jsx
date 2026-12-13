import useAnimate from './useAnimate';

export default function Reveal({ children, className = '' }) {
  const [ref, on] = useAnimate();
  return <div ref={ref} className={`reveal ${on ? 'reveal-on' : ''} ${className}`.trim()}>{children}</div>;
}
