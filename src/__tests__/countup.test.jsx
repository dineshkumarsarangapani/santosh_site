import { render } from '@testing-library/react';
import CountUp from '../site/components/visuals/CountUp';
import { site } from '../content/site';

test.each(site.credentials)('screen-reader and visible text both equal "%s"', (text) => {
  const { container } = render(<CountUp text={text} />);
  const sr = container.querySelector('.sr-only');
  const visible = container.querySelector('[aria-hidden="true"]');
  expect((sr ?? container).textContent).toBe(text);
  expect((visible ?? container).textContent).toBe(text);
});
