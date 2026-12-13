import { duration } from '../site/lib/duration';

test('works out how long a period lasted', () => {
  expect(duration('Mar 2023 – Aug 2025')).toBe('2 yrs 6 mos');
  expect(duration('Sep 2018 – Feb 2023')).toBe('4 yrs 6 mos');
  expect(duration('Sep 2017 – Aug 2018')).toBe('1 yr');
  expect(duration('2025 – 2026')).toBe('1 yr');
  expect(duration('Present')).toBeNull();
});
