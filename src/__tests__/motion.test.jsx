import { render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { useInView } from '../site/lib/motion';
import { site } from '../content/site';

test('impact figures match the agreed numbers', () => {
  expect(site.impact.fraud).toEqual([{ label: 'FY23-24', value: 9.6 }, { label: 'FY24-25', value: 12.2 }]);
  expect(site.impact.turnaround).toEqual({ before: '4 hours', after: '190 ms', factor: '~75,000×' });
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
