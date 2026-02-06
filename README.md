# TNO Atlas Wiki

Site "Wiki + Mapa Interativo" para **Hearts of Iron IV — The New Order** usando Next.js 14, TypeScript, Tailwind, MDX e mapa SVG interativo.

## ✅ Rodando localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Estrutura resumida

```
app/
  layout.tsx
  page.tsx
  wiki/[...slug]/page.tsx
components/
  MapSvg.tsx
  Sidebar.tsx
  Breadcrumb.tsx
  Tooltip.tsx
  CommandPalette.tsx
  LayerToggle.tsx
content/
  countries/
  events/
  leaders/
data/
  map/
lib/
styles/
```

## Conteúdo e edição

- **Artigos MDX**: edite arquivos em `content/**`.
- **Mapa SVG**: edite `data/map/world.svg`.
- **Metadados do mapa**: atualize `data/map/regions.json`.

## Como adicionar um novo país

1. Adicione uma região com `id` no SVG (`data/map/world.svg`).
2. Inclua o mesmo `id` com `name`, `slug`, `faction`, `ideology` e `tags` em `data/map/regions.json`.
3. Crie o MDX correspondente em `content/<categoria>/<slug>.mdx`.
4. (Opcional) Adicione o item ao `data/map/search-index.json` para busca.

## Comandos úteis

- `npm run dev` - inicia o servidor de desenvolvimento
- `npm run build` - build de produção
- `npm start` - inicia o build
