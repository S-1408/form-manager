import { render, screen } from '@testing-library/react';

function Hello() {
  return <h1>Hello Jest</h1>;
}

it('renders with Testing Library', () => {
  render(<Hello />);
  expect(screen.getByText('Hello Jest')).toBeInTheDocument();
});