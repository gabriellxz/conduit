# Conduit

Frontend de uma aplicação de publicação de artigos no estilo RealWorld. Usuários podem criar conta, publicar e editar artigos, seguir autores, favoritar publicações e comentar.

## Stack

- **React e TypeScript**: interface em componentes e tipos para os dados da aplicação.
- **Vite**: servidor de desenvolvimento e build do frontend.
- **React Router**: rotas e proteção das páginas que exigem autenticação.
- **TanStack Query e Axios**: chamadas à API, cache e atualização dos dados após mutações.
- **Zustand**: estado de autenticação compartilhado entre páginas.
- **React Hook Form e Zod**: gerenciamento e validação de formulários.
- **Tailwind CSS**: estilos responsivos e tokens visuais.
- **Material UI**: skeletons de carregamento.
- **React Markdown**: renderização do conteúdo dos artigos.
- **React Toastify**: notificações de sucesso e erro.

## Requisitos

- Node.js e npm.
- Uma URL de API compatível com RealWorld.

## Instalação e execução

Na raiz do repositório, instale as dependências:

```bash
npm install
```

Copie `.env.example` para `.env.local` e, se necessário, ajuste a URL base da API:

A variável `VITE_API_URL` deve apontar para uma API compatível com RealWorld. Variáveis com prefixo `VITE_` ficam visíveis no navegador; não coloque segredos nesse arquivo.

Inicie o servidor local:

```bash
npm run dev
```

## Verificações

```bash
npm run lint
npm run build
```

## Organização das pastas

```text
src/
├── components/       # componentes compartilhados da interface
├── hooks/            # hooks de autenticação, artigos, comentários e tema
├── lib/              # configuração compartilhada do Axios
├── pages/            # páginas e componentes específicos de cada área
├── schemas/          # esquemas de validação de formulários
├── services/         # comunicação com os endpoints da API
├── store/            # estado global, incluindo autenticação
├── types/            # tipos compartilhados da aplicação
└── utils/            # funções utilitárias
```

As páginas ficam em `pages/`, e os elementos compartilhados entre elas, em `components/`. Os hooks gerenciam o cache e as mutações, enquanto `services/` concentra as chamadas HTTP. Artigos e comentários têm serviços e hooks próprios, o que mantém os domínios independentes. As validações de formulários ficam em `schemas/`, e os tipos da aplicação, em `types/`. Já `store/` gerencia o estado global usando Zustand.


## Decisões técnicas e de UX

- O token de autenticação é anexado às requisições pelo cliente HTTP; páginas privadas são protegidas pelas rotas.
- As páginas são carregadas sob demanda pelo React Router, e feeds e perfis compartilham a visualização de listas de artigos.
- O TanStack Query mantém os dados remotos em cache e invalida feeds e detalhes após alterações relevantes.
- As listas de artigos e comentários mostram até cinco itens por página.
- Erros de artigo inexistente (404) são apresentados separadamente de falhas de conexão.
- O formulário de perfil só envia a senha quando o usuário informa uma nova; em branco, ela permanece inalterada.
- O layout se adapta a telas menores, e o conteúdo Markdown pode quebrar linhas longas para evitar rolagem horizontal.
- A preferência de tema é persistida em `localStorage`.

## Deploy

[Abrir a aplicação](https://conduit-test-three.vercel.app)
