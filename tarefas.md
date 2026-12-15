# Tarefas — Web iNexus 2.0

Backlog de melhorias de organização, limpeza e manutenção do projeto.
Marque `[x]` ao concluir e, se quiser, registre embaixo do item o que foi feito.

---

## 1. Configuração por site (prioridade alta)

- [x] Criar `src/sites/<site>/config.js` com nome, título da aba, descrição, favicon, WhatsApp, Instagram e links.
    - Feito (parcial): cada site já tem seu `config.js` com `titulo` e `favicon`; falta completar com descrição, WhatsApp, Instagram e links.
- [ ] Aplicar a descrição (`meta description`) do site ativo no `App.jsx` — o título da aba e o favicon já são aplicados a partir do `config.js` de cada site.
- [ ] Centralizar o WhatsApp da Web iNexus (`5598988740103`), repetido em `Header`, `Footer`, `Compartilhados`, `PaginaProjeto` e nas páginas.
- [x] Trocar o WhatsApp placeholder do Ujhessie (`5500000000000` em `src/sites/ujhessie/index.jsx`) pelo número real.
    - Feito: header, CTA e footer do Ujhessie usam `https://wa.me/5598988740103` — (98) 98874-0103.
- [x] Corrigir o `CTAQuemSomos` usado no Portfólio do Ujhessie: hoje ele manda para o WhatsApp da Web iNexus.
    - Feito: o `CTAQuemSomos` já aponta para `https://wa.me/5598988740103`, o mesmo número real do Ujhessie (falta só centralizar o número, item acima).
- [x] Revisar o `HeroInterno` (`src/componentes/Compartilhados.jsx`): ainda usa visual da Web iNexus (fundo `/bg.png` roxo) e também é usado no Ujhessie. O `CTAQuemSomos` já ganhou a variante `mono` usada pelo Ujhessie.
    - Feito: `HeroInterno` ganhou `variante="mono"` (fundo escuro com grade e brilho neutro, badge mono e destaque prata), usada no `/portfolio` do Ujhessie; o padrão da Web iNexus continua igual.
- [ ] Continuar o tema preto e branco do Ujhessie na página de projeto individual (`/projetos/:id`): selos de tag, ícones e links ainda com roxo. A página `/portfolio` já está toda em P&B (hero, cards, filtros, footer e CTA).

## 2. Arquivos gigantes

- [ ] Dividir `src/sites/admin_local/ModalProjeto.jsx` (1670 linhas): separar por aba/seção do formulário e mover utilitários (`gerarSlug`, `criarEstadoInicial`, `Campo`, etc.) para arquivos próprios na mesma pasta.
- [ ] Dividir `src/sites/admin_local/index.jsx` (1184 linhas): separar `CartaoResumo`, filtros, lista e as chamadas `fetch('/api/admin/...')`.
- [ ] Dividir `src/sites/design_system/index.jsx` (1581 linhas): separar os dados (tokens, gradientes, seções) dos componentes de exibição (`ComponentDocCard`, `UtilDoc`). Verificar se `export const MeuSite` é sobra.
- [ ] Opcional: dividir `src/componentes/layout/PaginaProjeto/PaginaProjeto.jsx` (548 linhas), separando `ModalGaleria` e `InfoProjeto`.

## 3. Código morto e limpeza

- [ ] Remover de `src/contexts/ProjetosContext.jsx` os projetos de exemplo comentados (~130 linhas).
- [ ] Remover `SetaCTA` de `src/componentes/Compartilhados.jsx` (não é usado em lugar nenhum).
- [ ] Revisar classes CSS sem uso real: `.card-stack-item` (não usado), `.grad-section`, `.overlay-card` e `.sombra-pilha` (só aparecem no preview do Design System). Decidir entre mover para o CSS do Design System ou remover.
- [ ] Remover imagens órfãs de `public/`: `logo-branca.svg`, `placeholder-card-servicos.png`, `placeholder-card-servicos-mobile.png`.
- [ ] Remover dependências sem uso do `package.json`: `autoprefixer`, `@types/react`, `@types/react-dom`.
- [ ] Atualizar documentação:
    - `README.md` (hoje só tem "# webinexus" duas vezes).
    - `AGENTS.md`: a estrutura aponta `src/style.css`, mas o global está em `style.css` na raiz; incluir também o padrão de `style.css` por site e a pasta `manutencao/` que não existe.
    - `src/sites/design_system/README.md`: links apontam para o caminho antigo `d:/Projetos Dev/web-inexus-2.0`.

## 4. Estrutura e imports

- [ ] Padronizar as pastas de páginas: hoje `webinexus/pages/HomePage/` e `ujhessie/pages/HomePage/` têm pasta própria, mas `QuemSomosPage.jsx`, `ServicosPage.jsx`, `ContatoPage.jsx` e `PortfolioPage.jsx` estão soltos. Escolher um padrão (pasta por página ou tudo flat) e colocar subcomponentes da página junto.
- [ ] Criar o atalho `@` para `src` no `vite.config.js` e no `jsconfig.json`, reduzindo os 28 imports com `../../../../`.
- [ ] Mover o plugin `pluginAdminLocal` de `vite.config.js` (~200 linhas) para um arquivo próprio (ex.: `vite-plugins/adminLocal.js`), deixando o config só com React + plugin.
- [ ] Revisar dois pontos frágeis do plugin do admin: o upload usa `idProjeto` direto no caminho da pasta (sem sanitizar) e o salvamento regrava `projetos.js` via regex/`new Function`.
- [ ] Opcional: padronizar nomenclatura (`Botao/Botao.jsx` em pasta vs `Header.jsx`/`Footer.jsx` soltos; `admin_local`/`design_system` em snake_case).

## 5. CSS e temas

- [ ] Trocar as cores fixas do `style.css` global (15 em hex e 10 em rgba, como `.grad-cta`, `.grad-section` e sombras) por tokens. Hoje sobrescrever `--color-*` no `[data-site]` só muda o que usa `var(...)`.
- [ ] Migrar aos poucos as cores arbitrárias no JSX (ex.: `bg-[#06010d]` e `border-[#b24eff]` no Ujhessie) para tokens semânticos, se cada site tiver identidade própria.
- [ ] Só se o `style.css` global crescer: dividir em `tokens.css`, `base.css` e `utilitarios.css` importados por um arquivo de entrada.

## 6. Imagens e peso do projeto

- [ ] Converter as imagens pesadas de `public/` para WebP/AVIF e separar por site (`public/webinexus/`, `public/ujhessie/`, `public/compartilhado/`). Hoje `public/` tem cerca de 33 MB, incluindo PNGs de ~1,9 MB (`bg.png`, `galeria-robos-hero.png`), 1,35 MB (`ujhessie-hero-bg.png`) e 1,27 MB (`ujhessie-hero-jesse.png`).
- [ ] Atenção ao mover `/imagens_projetos`: a pasta é usada pelo admin (`vite.config.js` e `src/data/projetos.js`), então o caminho precisa ser atualizado nos dois lados.

## 7. Arquitetura e deploy (anotação antiga)

- [ ] Definir estrutura de pastas e arquivos para um deploy com vários sites.

---

## Concluído

- [x] Separar o CSS global do CSS de cada site: `src/sites/ujhessie/style.css` e `src/sites/webinexus/style.css`, escopados por `[data-site="..."]`, com o `data-site` do `body` definido no `App.jsx`.
- [x] Criar o footer próprio do Ujhessie (`src/sites/ujhessie/componentes/Footer.jsx`), preto e branco, com navegação, WhatsApp, e-mail, copyright e "Voltar ao topo".
- [x] Tema monocromático da Home do Ujhessie: variantes `mono` em `Botao`, `Badge` e `CTAQuemSomos`, faixas de marquee em P&B, filtros e cards sem roxo, foco do teclado branco e imagens mantidas nas cores originais.
- [x] Nova página `/sobre` do Ujhessie em preto e branco: hero próprio, quem sou + contatos, ferramentas e tecnologias em pílulas, linha do tempo de experiências, formação, cursos, idioma e botão "Baixar currículo". Conteúdo centralizado em `src/sites/ujhessie/dadosSobre.js`; menu e rodapé "Quem eu sou" agora abrem `/sobre`.
- [x] Seção "Sobre mim" da Home simplificada: 1 parágrafo, destaques em pílulas e botões "Meus trabalhos" (`/portfolio`) e "Mais sobre mim" (`/sobre`).
- [x] `Botao`: links para arquivos (com extensão ou atributo `download`) viram `<a>` comum em vez de `<Link>` do router, permitindo baixar o currículo em PDF.
- [x] Título da aba e favicon por site: `config.js` em cada site (`webinexus`, `ujhessie`, `admin_local`, `design_system`) com `titulo` e `favicon`; o `App.jsx` aplica os dois ao site ativo (domínio em produção ou seletor local). Favicons em `public/favicon-webinexus.svg` e `public/favicon-ujhessie.svg`; `index.html` usa o da Web iNexus como padrão inicial.
- [x] Currículo em PDF anexado em `public/curriculo-jesse-rodrigues.pdf` — o botão "Baixar currículo" da página `/sobre` baixa o arquivo.
- [x] `/portfolio` do Ujhessie em preto e branco: `HeroInterno` com `variante="mono"` (fundo escuro do `/sobre` com grade e brilho neutro, selo mono, destaque do título em degradê prata). Classes `hero-mono-fundo` / `hero-mono-grade` renomeadas de `hero-sobre-*` e reaproveitadas nos dois heroes; Design System atualizado.
- [x] LinkedIn adicionado à coluna Contato do rodapé do Ujhessie (`in/jesserodrigues4502`), ao lado de WhatsApp e e-mail.
