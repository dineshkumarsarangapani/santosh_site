import { render, screen } from '@testing-library/react';
test('renders', () => { render(<div>ok</div>); expect(screen.getByText('ok')).toBeInTheDocument(); });
