import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

beforeEach(() => {
  localStorage.clear();
});

test('uses the selected currency for newly added subscriptions', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole('button', { name: /usd/i }));
  await user.click(await screen.findByRole('button', { name: /india/i }));
  await user.click(screen.getByRole('button', { name: /^add subscription$/i }));

  const priceInput = screen.getByLabelText(/price/i);
  await user.type(priceInput, '199');
  await user.type(screen.getByLabelText(/service name/i), 'Test Service');
  await user.click(screen.getByRole('button', { name: /add subscription ✓/i }));

  expect(screen.getByText(/₹199(?:\.00)?/i)).toBeInTheDocument();
});
