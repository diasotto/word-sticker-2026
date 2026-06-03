# Word Sticker 2026

**Autor:** Otto Dias

Este é um projeto Ionic + Vue 3 + TypeScript para um aplicativo de coleções de adesivos (stickers). Ele usa Vite como bundler e Capacitor para capacidades nativas.

## Estrutura principal

- `src/`
  - `App.vue` e `main.ts` — ponto de entrada do app
  - `router/index.ts` — rotas do Vue Router
  - `views/` — páginas do aplicativo, incluindo `AlbumPage`, `CollectionPage`, `ProfilePage` e autenticação em `views/auth/`
  - `components/` — componentes reutilizáveis como `LoginForm`, `RegisterForm`, `StickerCard` e `StickerList`
  - `composables/` — hooks reativos e lógica compartilhada
  - `data/` — dados de exemplo para stickers
  - `theme/variables.css` — estilos de tema do Ionic

## Pré-requisitos

- Node.js 18+ ou compatível com o Vite
- npm

## Instalação

```bash
npm install
```

## Desenvolvimento

```bash
npm run dev
```

Em seguida acesse `http://localhost:5173` no navegador.

## Build de produção

```bash
npm run build
```

## Pré-visualização do build

```bash
npm run preview
```

## Testes

- Testes unitários:

```bash
npm run test:unit
```

- Testes E2E:

```bash
npm run test:e2e
```

## Lint

```bash
npm run lint
```


## Observações

- A própria aplicação aparenta ter sido estruturada para login/register/reset password e navegação por abas.
- As rotas e componentes são organizados para suporte a uma experiência mobile com Ionic.
