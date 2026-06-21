# medcard-frontend

Interface web do MedCard — aplicação para compartilhamento seguro de informações clínicas via QR Code.

## Pré-requisitos

- Node.js 22+
- Backend rodando (ver [medcard-backend](https://github.com/FelipeZag0/medcard-backend))

## Setup local

```bash
npm install
cp .env.example .env
# edite .env com a URL do backend
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`.

## Variáveis de ambiente

| Variável       | Descrição                        | Exemplo                      |
|----------------|----------------------------------|------------------------------|
| `VITE_API_URL` | URL base da API do backend       | `http://localhost:3000`      |

Copie `.env.example` para `.env` e preencha os valores. O arquivo `.env` não é versionado.

## Scripts

| Comando         | Descrição                            |
|-----------------|--------------------------------------|
| `npm run dev`   | Servidor de desenvolvimento (Vite)   |
| `npm run build` | Build de produção em `dist/`         |
| `npm run preview` | Prévia do build de produção        |
| `npm test`      | Executa os testes (Vitest)           |
| `npm run lint`  | Verifica o código com ESLint         |

## Build de produção

```bash
npm run build
```

Os artefatos ficam em `dist/` e podem ser servidos por qualquer servidor estático.

## Stack

- React 18 + Vite
- React Router v7
- Axios (cliente HTTP com interceptor JWT)
- CSS Modules
- Vitest (testes)
