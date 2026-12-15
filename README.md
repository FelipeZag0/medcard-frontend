# MedCard — Frontend

Interface web do MedCard, um cartão de saúde digital. O usuário cadastra suas informações clínicas de emergência (tipo sanguíneo, alergias, medicamentos, contato de emergência) e gera um **QR Code protegido por senha**. Em uma emergência, quem socorre escaneia o código e acessa o essencial pelo celular.

🔗 **Demo:** [medcard-frontend.vercel.app](https://medcard-frontend.vercel.app) · API: [medcard-backend](https://github.com/FelipeZag0/medcard-backend)

## Telas

| Página inicial | Painel |
|---|---|
| ![Página inicial](docs/screenshots/landing.png) | ![Painel do usuário](docs/screenshots/dashboard.png) |
| **Perfil clínico** | **QR Code** |
| ![Perfil clínico](docs/screenshots/perfil.png) | ![Geração do QR Code](docs/screenshots/qrcode.png) |

Acesso público pelo celular, depois de escanear o QR Code:

<p>
  <img src="docs/screenshots/publico-senha.png" alt="Tela de senha do perfil público" width="260">
  &nbsp;
  <img src="docs/screenshots/publico-ficha.png" alt="Ficha clínica pública" width="260">
</p>

<sub>Dados fictícios gerados pelo seed do backend.</sub>

## Funcionalidades

- Cadastro e login com JWT (token guardado no cliente e enviado por interceptor do Axios)
- Rotas protegidas (`/dashboard`, `/perfil`, `/qrcode`, `/senha-publica`, `/conta`)
- Edição do perfil clínico
- Geração do QR Code com opções de copiar link, baixar PNG e imprimir
- Página pública `/p/:slug` com senha de acesso, pensada para celular
- Troca da senha pública e gerenciamento da conta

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

- React 19 + Vite
- React Router v7
- Axios (cliente HTTP com interceptor JWT)
- CSS Modules
- Vitest (testes)
