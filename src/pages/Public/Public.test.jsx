import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Public from './Public';

vi.mock('react-router-dom', async (orig) => ({
  ...(await orig()),
  useParams: () => ({ slug: 'abc123' }),
}));

const mockPost = vi.fn();
vi.mock('@/services/api', () => ({ default: { post: (...a) => mockPost(...a) } }));

function renderPublic() {
  return render(<Public />, { wrapper: MemoryRouter });
}

beforeEach(() => vi.clearAllMocks());

describe('Perfil Público', () => {
  it('revela os dados clínicos com a senha correta', async () => {
    mockPost.mockResolvedValueOnce({
      data: { name: 'Ana', surname: 'Silva', blood_type: 'O+', allergies: 'Dipirona' },
    });
    renderPublic();
    await userEvent.type(screen.getByLabelText(/senha de acesso/i), '1234');
    await userEvent.click(screen.getByRole('button', { name: /acessar/i }));

    expect(await screen.findByText('Ana Silva')).toBeInTheDocument();
    expect(screen.getByText('O+')).toBeInTheDocument();
    expect(screen.getByText('Dipirona')).toBeInTheDocument();
    // O formulário de senha some após o acesso.
    expect(screen.queryByLabelText(/senha de acesso/i)).not.toBeInTheDocument();
  });

  it('mostra mensagem específica para senha incorreta (401)', async () => {
    mockPost.mockRejectedValueOnce({ response: { status: 401 } });
    renderPublic();
    await userEvent.type(screen.getByLabelText(/senha de acesso/i), 'errada');
    await userEvent.click(screen.getByRole('button', { name: /acessar/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Senha incorreta. Tente novamente.');
  });

  it('mostra mensagem específica para perfil inexistente (404)', async () => {
    mockPost.mockRejectedValueOnce({ response: { status: 404 } });
    renderPublic();
    await userEvent.type(screen.getByLabelText(/senha de acesso/i), '1234');
    await userEvent.click(screen.getByRole('button', { name: /acessar/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Perfil não encontrado.');
  });

  it('mantém o botão desabilitado enquanto a senha está vazia', () => {
    renderPublic();
    expect(screen.getByRole('button', { name: /acessar/i })).toBeDisabled();
  });
});
