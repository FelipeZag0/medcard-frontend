import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Cadastro from './Cadastro';

// Mocks dos módulos externos ao componente.
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async (orig) => ({
  ...(await orig()),
  useNavigate: () => mockNavigate,
}));

const mockPost = vi.fn();
vi.mock('@/services/api', () => ({ default: { post: (...a) => mockPost(...a) } }));

vi.mock('@/context/AuthContext', () => ({
  useAuth: () => ({ user: null, loading: false }),
}));

function renderCadastro() {
  return render(<Cadastro />, { wrapper: MemoryRouter });
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe('Cadastro', () => {
  it('exibe erros de validação quando os campos estão vazios', async () => {
    renderCadastro();
    await userEvent.click(screen.getByRole('button', { name: /criar conta/i }));

    expect(screen.getByText('Nome é obrigatório.')).toBeInTheDocument();
    expect(screen.getByText('Sobrenome é obrigatório.')).toBeInTheDocument();
    expect(screen.getByText('E-mail é obrigatório.')).toBeInTheDocument();
    expect(screen.getByText('Senha é obrigatória.')).toBeInTheDocument();
    expect(mockPost).not.toHaveBeenCalled();
  });

  it('valida formato de e-mail e tamanho mínimo de senha', async () => {
    renderCadastro();
    await userEvent.type(screen.getByLabelText('Nome'), 'Ana');
    await userEvent.type(screen.getByLabelText('Sobrenome'), 'Silva');
    await userEvent.type(screen.getByLabelText('E-mail'), 'email-invalido');
    await userEvent.type(screen.getByLabelText('Senha'), '123');
    await userEvent.click(screen.getByRole('button', { name: /criar conta/i }));

    expect(screen.getByText('E-mail inválido.')).toBeInTheDocument();
    expect(screen.getByText('Senha deve ter no mínimo 8 caracteres.')).toBeInTheDocument();
    expect(mockPost).not.toHaveBeenCalled();
  });

  it('envia o cadastro e redireciona para /login no sucesso', async () => {
    mockPost.mockResolvedValueOnce({ data: { id: 1 } });
    renderCadastro();
    await userEvent.type(screen.getByLabelText('Nome'), 'Ana');
    await userEvent.type(screen.getByLabelText('Sobrenome'), 'Silva');
    await userEvent.type(screen.getByLabelText('E-mail'), 'ana@medcard.dev');
    await userEvent.type(screen.getByLabelText('Senha'), 'Senha@123');
    await userEvent.click(screen.getByRole('button', { name: /criar conta/i }));

    await waitFor(() => expect(mockPost).toHaveBeenCalledWith('/auth/register', {
      name: 'Ana', surname: 'Silva', email: 'ana@medcard.dev', password: 'Senha@123',
    }));
    expect(mockNavigate).toHaveBeenCalledWith('/login', { state: { registered: true } });
  });

  it('mostra erro do servidor quando o e-mail já existe (409)', async () => {
    mockPost.mockRejectedValueOnce({ response: { data: { error: 'E-mail já cadastrado.' } } });
    renderCadastro();
    await userEvent.type(screen.getByLabelText('Nome'), 'Ana');
    await userEvent.type(screen.getByLabelText('Sobrenome'), 'Silva');
    await userEvent.type(screen.getByLabelText('E-mail'), 'ana@medcard.dev');
    await userEvent.type(screen.getByLabelText('Senha'), 'Senha@123');
    await userEvent.click(screen.getByRole('button', { name: /criar conta/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent('E-mail já cadastrado.');
    expect(mockNavigate).not.toHaveBeenCalled();
  });
});
