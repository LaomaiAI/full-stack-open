import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { SignInFormContainer } from '../src/components/SignInForm';
describe('SignInForm (10.18)', () => {
  it('calls onSubmit with correct arguments when a valid form is submitted', async () => {
    const onSubmit = jest.fn();
    render(<SignInFormContainer onSubmit={onSubmit} />);
    fireEvent.change(screen.getByTestId('usernameField'), { target: { value: 'kalle' } });
    fireEvent.change(screen.getByTestId('passwordField'), { target: { value: 'password' } });
    fireEvent.click(screen.getByTestId('submitButton'));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(onSubmit.mock.calls[0][0]).toEqual({ username: 'kalle', password: 'password' });
  });
  it('does not submit and shows validation errors when fields are empty', async () => {
    const onSubmit = jest.fn();
    render(<SignInFormContainer onSubmit={onSubmit} />);
    fireEvent.click(screen.getByTestId('submitButton'));
    expect(await screen.findByText('Username is required')).toBeInTheDocument();
    expect(await screen.findByText('Password is required')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });
});
