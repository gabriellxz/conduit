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

Na pasta `frontend`, instale as dependências:

```npm install
```

Crie o arquivo `.env.local` nessa pasta e configure a URL base da API:

```env
VITE_API_URL=https://api.example.com/api
```

Substitua o endereço de exemplo pela URL da API que será usada. A aplicação lê essa variável para montar as requisições.

Inicie o servidor local:

```bash
npm run dev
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

As páginas ficam em `pages/`; elementos reutilizados entre páginas ficam em `components/`. Os hooks coordenam cache e mutações, enquanto `services/` concentra as chamadas HTTP. Artigos e comentários têm serviços e hooks separados para manter cada domínio independente.

## Decisões técnicas e de UX

- O token de autenticação é anexado às requisições pelo cliente HTTP; páginas privadas são protegidas pelas rotas.
- O TanStack Query mantém os dados remotos em cache e invalida feeds e detalhes após alterações relevantes.
- As listas de artigos e comentários mostram até cinco itens por página.
- Erros de artigo inexistente (404) são apresentados separadamente de falhas de conexão.
- O formulário de perfil só envia a senha quando o usuário informa uma nova; em branco, ela permanece inalterada.
- O layout se adapta a telas menores, e o conteúdo Markdown pode quebrar linhas longas para evitar rolagem horizontal.
- A preferência de tema é persistida em `localStorage`.

## Deploy

[Abrir a aplicação](https://conduit-test-three.vercel.app)
