import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Login from './Login';

const mockLogin = vi.fn();
let authState = { login: mockLogin, user: null, loading: false };
vi.mock('@/context/AuthContext', () => ({
  useAuth: () => authState,
}));

beforeEach(() => {
  vi.clearAllMocks();
  authState = { login: mockLogin, user: null, loading: false };
});

describe('Login', () => {
  it('exibe a mensagem de sucesso quando vem do cadastro', () => {
    render(
      <MemoryRouter initialEntries={[{ pathname: '/login', state: { registered: true } }]}>
        <Login />
      </MemoryRouter>
    );
    expect(screen.getByText(/conta criada com sucesso/i)).toBeInTheDocument();
  });

  it('não exibe a mensagem de sucesso em acesso direto', () => {
    render(<Login />, { wrapper: MemoryRouter });
    expect(screen.queryByText(/conta criada com sucesso/i)).not.toBeInTheDocument();
  });

  it('chama login do contexto com e-mail e senha', async () => {
    mockLogin.mockResolvedValueOnce();
    render(<Login />, { wrapper: MemoryRouter });
    await userEvent.type(screen.getByLabelText('E-mail'), 'ana@medcard.dev');
    await userEvent.type(screen.getByLabelText('Senha'), 'Senha@123');
    await userEvent.click(screen.getByRole('button', { name: /entrar/i }));

    expect(mockLogin).toHaveBeenCalledWith('ana@medcard.dev', 'Senha@123');
  });

  it('mostra erro de credenciais inválidas (401)', async () => {
    mockLogin.mockRejectedValueOnce({ response: { data: { error: 'Credenciais inválidas.' } } });
    render(<Login />, { wrapper: MemoryRouter });
    await userEvent.type(screen.getByLabelText('E-mail'), 'ana@medcard.dev');
    await userEvent.type(screen.getByLabelText('Senha'), 'errada');
    await userEvent.click(screen.getByRole('button', { name: /entrar/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Credenciais inválidas.');
  });
});
