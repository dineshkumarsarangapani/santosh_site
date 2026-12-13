import { render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { useInView } from '../site/lib/motion';
import { site } from '../content/site';

test('impact figures match the agreed numbers', () => {
  expect(site.impact.fraud).toEqual([{ label: 'FY23-24', value: 0.8 }, { label: 'FY24-25', value: 10.6 }]);
  expect(site.impact.turnaround).toEqual({ before: '6–8 hours', after: '7.3 ms' });
  expect(site.impact.disputes).toBe(40);
  expect(site.impact.severity).toBe(14);
  expect(site.impact.ifoa).toEqual({ done: 11, total: 13 });
});

function Probe() {
  const ref = useRef(null);
  const inView = useInView(ref);
  return <div ref={ref}>{inView ? 'visible' : 'hidden'}</div>;
}

test('useInView is true when IntersectionObserver is unavailable', () => {
  render(<Probe />);
  expect(screen.getByText('visible')).toBeInTheDocument();
});
