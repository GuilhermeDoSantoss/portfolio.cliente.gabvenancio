<div align="center">

<img src="favicon.svg" alt="Monograma GV" width="88" height="88" />

# Gabriel Venancio · Personal Trainer

**Site institucional e comercial de um professor de Educação Física, personal trainer e atleta de fisiculturismo.**

Ciência no método. Disciplina na execução.

[![HTML5](https://img.shields.io/badge/HTML5-sem%C3%A2ntico-E34F26?style=flat-square&logo=html5&logoColor=white)](#tecnologias)
[![CSS3](https://img.shields.io/badge/CSS3-design_tokens-1572B6?style=flat-square&logo=css3&logoColor=white)](#identidade-visual-e-design-system)
[![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](#arquitetura-do-frontend)
[![Vercel](https://img.shields.io/badge/deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](#deploy-na-vercel)
[![Dependências](https://img.shields.io/badge/depend%C3%AAncias_de_runtime-0-C9A45C?style=flat-square)](#tecnologias)

[**Site oficial**](https://personal-gabriel.vercel.app/) · [Funcionalidades](#principais-funcionalidades) · [Arquitetura](#arquitetura-do-frontend) · [Testes](#testes-realizados) · [Pendências](#limitações-conhecidas-e-validações-pendentes)

<br />

<img src="docs/screenshots/hero-desktop.jpg" alt="Hero do site no desktop: nome Gabriel Venancio em tipografia condensada, retrato com iluminação dourada e botões de agendamento" width="100%" />

</div>

---

## Sumário

- [Visão geral](#visão-geral)
- [Objetivos comerciais e institucionais](#objetivos-comerciais-e-institucionais)
- [Principais funcionalidades](#principais-funcionalidades)
- [Tecnologias](#tecnologias)
- [Arquitetura do frontend](#arquitetura-do-frontend)
- [Estrutura de diretórios](#estrutura-de-diretórios)
- [Identidade visual e design system](#identidade-visual-e-design-system)
- [Animações e interações](#animações-e-interações)
- [Responsividade e experiência do usuário](#responsividade-e-experiência-do-usuário)
- [Estratégias de conversão](#estratégias-de-conversão)
- [Integração com WhatsApp](#integração-com-whatsapp)
- [Performance](#performance)
- [SEO e acessibilidade](#seo-e-acessibilidade)
- [Segurança e Content Security Policy](#segurança-e-content-security-policy)
- [Favicon e Open Graph](#favicon-e-open-graph)
- [Execução local](#execução-local)
- [Deploy na Vercel](#deploy-na-vercel)
- [Testes realizados](#testes-realizados)
- [Limitações conhecidas e validações pendentes](#limitações-conhecidas-e-validações-pendentes)
- [Autoria](#autoria)

---

## Visão geral

Site de página única do **Prof. Gabriel Venancio** (CREF 066381): formado em Educação Física pelo IBMR em 2023, com especialização em Biomecânica, pós-graduação em Nutrição Esportiva e experiência como atleta de fisiculturismo. Ele atende presencialmente no Rio de Janeiro, no formato semi-presencial e online para todo o Brasil.

O projeto foi reconstruído a partir de uma versão anterior com HTML, CSS e JavaScript em um único arquivo. A nova versão:

- separa as responsabilidades entre HTML, CSS e JavaScript;
- adota um design system próprio, em preto, grafite e dourado metálico;
- organiza o conteúdo em uma narrativa comercial: quem é o profissional, a trajetória, o método, os resultados e como contratar;
- direciona todas as chamadas para ação ao WhatsApp, com mensagens pré-preenchidas.

Todo o conteúdo profissional (formação, registro, serviços, planos, depoimentos, horários e contatos) foi **preservado** da versão anterior. Os textos foram reescritos sem acrescentar certificações, títulos ou resultados novos.

## Objetivos comerciais e institucionais

| Objetivo | Como o site atende |
|---|---|
| Transmitir autoridade e credibilidade | Formação, CREF e especializações visíveis na primeira dobra, na faixa de credenciais e na timeline |
| Apresentar a pessoa, não apenas o serviço | Seções *Sobre*, *Trajetória* e *Atleta*, com narrativa e fotografias reais |
| Explicar a oferta com clareza | 3 serviços e 3 planos com proposta, benefícios e chamada para ação própria |
| Reduzir objeções antes do contato | FAQ com 7 perguntas baseadas nos serviços reais |
| Converter o visitante | 16 pontos de contato via WhatsApp, formulário de agendamento e barra fixa no mobile |
| Funcionar bem para quem chega pelo Instagram e WhatsApp | Prioridade ao mobile, carga inicial leve e imagem de compartilhamento dedicada |

## Principais funcionalidades

| Área | Recursos |
|---|---|
| **Tela de carregamento** | Monograma GV desenhado por traço, nome com brilho metálico e barra de progresso real. Sai quando as fontes e a foto principal carregam, com limite de 3,5 s. Em visitas repetidas, a espera mínima cai para 150 ms |
| **Hero** | Retrato com fundo recortado, halo e anel dourados, luz que acompanha o cursor, parallax, partículas, contadores e indicador de rolagem |
| **Sobre** | Narrativa profissional, três pilares (Professor, Personal Trainer, Atleta) e lista de credenciais |
| **Trajetória** | Timeline vertical que se preenche conforme a rolagem |
| **Atleta** | Seção sobre fisiculturismo com galeria em mosaico e lightbox (teclado, setas e swipe) |
| **Serviços** | Cards com efeito 3D (tilt), brilho que segue o cursor e CTA com mensagem específica |
| **Método** | Quatro diferenciais em etapas conectadas |
| **Resultados** | Depoimentos com foto, resultado declarado e avaliação |
| **Planos** | Online, Personal (destacado) e Grupo, todos com valor sob consulta |
| **FAQ** | `<details>` nativo com animação de altura |
| **Contato** | Canais, horários, redes sociais e formulário que gera a mensagem do WhatsApp |
| **Interface global** | Cabeçalho fixo, barra de progresso de leitura, menu ativo por seção, botão "voltar ao topo" com anel de progresso, menu mobile em tela cheia |

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/galeria-atleta.jpg" alt="Seção Atleta com galeria em mosaico das fotos de competição" /></td>
    <td width="50%"><img src="docs/screenshots/galeria-lightbox.jpg" alt="Lightbox exibindo a foto do palco do Mr. Cabo Frio ampliada" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Seção Atleta com galeria</sub></td>
    <td align="center"><sub>Lightbox acessível</sub></td>
  </tr>
</table>

## Tecnologias

| Camada | Tecnologia | Observação |
|---|---|---|
| Estrutura | HTML5 semântico | Landmarks, hierarquia de títulos, `dialog`, `details`, `picture` |
| Estilo | CSS3 | Custom properties, `clamp()`, grid, `mask-image`, `backdrop-filter`, propriedades individuais `translate`/`scale` |
| Comportamento | JavaScript (vanilla) | Sem frameworks nem bibliotecas: `IntersectionObserver`, `requestAnimationFrame`, Web Animations API |
| Ícones | Sprite SVG inline | Derivado do [Lucide](https://lucide.dev) (ISC) e do [Simple Icons](https://simpleicons.org) (CC0) |
| Tipografia | Google Fonts | Anton (títulos) e Manrope (texto) |
| Hospedagem | Vercel | Site estático, sem etapa de build |
| Qualidade (somente nos testes, fora do repositório) | Playwright + Chromium, axe-core | Usados para capturas, testes de interação e auditoria de acessibilidade |

## Arquitetura do frontend

O site é estático e não tem etapa de build. O `index.html` carrega um CSS e um JavaScript (`defer`). O JavaScript é organizado em módulos independentes, cada um executado por um wrapper `safe()`: a falha de um módulo é registrada no console e não interrompe os demais.

```mermaid
flowchart LR
    subgraph Página
        HTML["index.html<br/>conteúdo semântico + sprite SVG + JSON-LD"]
        CSS["assets/css/main.css<br/>tokens · componentes · responsivo"]
        JS["assets/js/main.js<br/>15 módulos isolados"]
        IMG["assets/img/<br/>WebP + fallback JPG/PNG"]
    end

    HTML --> CSS
    HTML --> JS
    HTML --> IMG
    HTML -. fontes .-> GF["Google Fonts"]

    JS --> SCROLL["Loop de scroll único<br/>(requestAnimationFrame)"]
    SCROLL --> M1["progresso · header · CTA mobile"]
    SCROLL --> M2["parallax"]
    SCROLL --> M3["timeline"]

    JS --> IO["IntersectionObserver"]
    IO --> M4["reveal · contadores · menu ativo"]

    JS --> UI["menu mobile · lightbox · FAQ · tilt"]
    JS --> WA["links e formulário → wa.me"]
```

**Decisões técnicas**

| Decisão | Motivo |
|---|---|
| Sem GSAP/ScrollTrigger | As animações necessárias são cobertas por CSS, `IntersectionObserver` e `requestAnimationFrame`, sem o peso e a dependência de uma biblioteca de terceiros |
| Um único listener de `scroll` | Os módulos se inscrevem em um loop com `requestAnimationFrame`, evitando trabalho redundante a cada evento |
| Reveal com `translate`/`scale` individuais | Não entra em conflito com o `transform` usado pelo tilt e pelo parallax no mesmo elemento |
| Classe `js` aplicada no `<head>` | Evita o flash de conteúdo antes da animação de entrada. Sem JavaScript, o conteúdo fica visível |
| Contêiner observado na galeria | O `IntersectionObserver` considera o `clip-path` do alvo, então o grupo é observado no lugar de cada imagem |

**Módulos de `assets/js/main.js`**

`preloader` · `whatsapp` · `chrome` (header, progresso, voltar ao topo, CTA mobile) · `scrollspy` · `drawer` · `reveal` · `counters` · `parallax` · `hero` · `tilt` · `timeline` · `lightbox` · `faq` · `form` · `misc`

## Estrutura de diretórios

```text
.
├── index.html               # Página única: conteúdo, metadados, sprite SVG e JSON-LD
├── assets/
│   ├── css/main.css         # Design system e layout (21 seções comentadas)
│   ├── js/main.js           # Interações e animações (módulos isolados)
│   └── img/                 # Imagens otimizadas: WebP + JPG/PNG de fallback, 2 larguras cada
├── img/                     # Fotos originais em alta resolução (preservadas, não referenciadas pela página)
├── docs/screenshots/        # Evidências visuais usadas nesta documentação
├── favicon.svg              # Monograma GV (vetorial)
├── favicon.ico              # 16, 32 e 48 px
├── favicon.png              # 32 px
├── apple-touch-icon.png     # 180 px
├── icon-192.png · icon-512.png
├── og-image.jpg             # Imagem de compartilhamento 1200×630
├── site.webmanifest
├── robots.txt · sitemap.xml
└── vercel.json              # Cabeçalhos de segurança e cache
```

| Arquivo | Linhas | Tamanho | Gzip (nível 9) |
|---|---:|---:|---:|
| `index.html` | 1.043 | 76,0 KB | 15,5 KB |
| `assets/css/main.css` | 1.899 | 67,9 KB | 14,6 KB |
| `assets/js/main.js` | 653 | 26,4 KB | 7,3 KB |

## Identidade visual e design system

<img src="docs/screenshots/identidade-visual.jpg" alt="Prancha de identidade visual com paleta, tipografia, botões e monograma" width="100%" />

A paleta parte do dourado que já existia na versão anterior e dialoga com a medalha presente nas fotografias de competição. O dourado é o **único** destaque cromático, aplicado com moderação sobre bases escuras.

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#070708` | Fundo principal |
| `--bg-2` / `--bg-3` | `#0C0C0E` / `#121215` | Seções alternadas e cards |
| `--graphite` / `--steel` | `#1A1B1F` / `#2A2C32` | Superfícies e estados neutros |
| `--text` | `#F4F1EA` | Texto principal |
| `--muted` / `--dim` | `#B4AFA5` / `#8D887E` | Texto secundário. Contraste sobre `--bg` de 9,2:1 e 5,7:1 (WCAG AA) |
| `--gold` / `--gold-lt` / `--gold-dk` | `#C9A45C` / `#F3DA9B` / `#8A6A2E` | Destaques, ícones e bordas |
| `--metal` | Gradiente de 6 paradas | Títulos em destaque, botões primários e selos |

| Elemento | Especificação |
|---|---|
| Títulos | Anton, caixa alta, escala fluida com `clamp()`. Até 9,25 rem no hero |
| Texto | Manrope 400–800, `line-height` de 1,7 |
| Rótulos | Manrope 700–800, caixa alta, espaçamento de 0,18–0,28 em |
| Botões | Primário com gradiente metálico e reflexo de luz no hover. Secundário com contorno e preenchimento animado |
| Raios | 4 px (botões), 10–18 px (cards e formulários) |
| Movimento | `cubic-bezier(.16, 1, .3, 1)` como curva de saída padrão |

## Animações e interações

| Recurso | Implementação | Comportamento com movimento reduzido |
|---|---|---|
| Entrada do hero | Linhas do nome sobem de trás de uma máscara, em sequência | Exibição imediata |
| Scroll reveal | `IntersectionObserver` com atraso escalonado por `--i` | Exibição imediata |
| Títulos palavra por palavra | Divisão em palavras via JS; `aria-label` preserva o título original para leitores de tela | Exibição imediata |
| Parallax | `transform` calculado apenas para elementos visíveis; intensidade reduzida no mobile | Desativado |
| Luz dinâmica | Gradiente radial que segue o cursor (somente em ponteiro fino) | Desativada |
| Feixes, partículas, brilho metálico e granulação | Animações CSS e partículas geradas por JS | Removidos |
| Tilt 3D nos cards | `rotateX`/`rotateY` e brilho que acompanha o ponteiro (somente em ponteiro fino) | Desativado |
| Botões magnéticos | Deslocamento sutil em direção ao cursor | Desativados |
| Contadores | Interpolação com easing; valores finais já presentes no HTML | Valores estáticos |
| Timeline | Linha preenchida e marcos ativados pela posição de rolagem | Estado atualizado sem transição |
| Revelação da galeria | `clip-path` animado em sequência | Exibição imediata |
| Menu mobile | Abertura circular por `clip-path` com links em cascata | Sem transição |

## Responsividade e experiência do usuário

<img src="docs/screenshots/mobile.jpg" alt="Quatro telas mobile: hero, menu aberto, serviços e formulário de agendamento" width="100%" />

| Faixa | Breakpoint | Adaptações |
|---|---|---|
| Ultrawide | ≥ 1800 px | Contêiner de 1440 px e retrato maior |
| Desktop / notebook | 1181–1799 px | Layout em duas colunas e navegação completa |
| Tablet | ≤ 1180 px | Menu hambúrguer, cards em 2 colunas e etapas do método em grade |
| Tablet retrato / mobile grande | ≤ 960 px | Hero empilhado com foto primeiro, seções em coluna única e barra de CTA fixa |
| Mobile | ≤ 640 px | Botões em largura total, galeria em 2 colunas, formulário em coluna única |
| Mobile pequeno | ≤ 380 px | Ajuste de tipografia; o segundo card flutuante do hero é ocultado |

Outros cuidados de experiência:

- campos de formulário com 16 px, o que evita o zoom automático no iOS;
- alvos de toque com pelo menos 44 px de altura;
- `safe-area-inset` respeitado na barra de CTA;
- menu mobile com foco preso, fechamento por `Esc` e conteúdo de fundo marcado como `inert`.

## Estratégias de conversão

<img src="docs/screenshots/servicos-desktop.jpg" alt="Seção de serviços com três cards: Personal Training em destaque, Consultoria Online e Treino em Grupo, cada um com benefícios e botão de contato" width="100%" />

| Estratégia | Onde |
|---|---|
| CTA primário visível sem rolar | Cabeçalho e hero |
| Segunda via de engajamento para quem ainda não está pronto | Botão "Minha trajetória" no hero |
| CTA contextual por serviço e por plano | Cada card abre o WhatsApp com a mensagem do serviço escolhido |
| Prova social próxima da decisão | Resultados e depoimentos antes dos planos |
| Card "O próximo pode ser você" | Fecha a seção de resultados com chamada para ação |
| Remoção de objeções | FAQ com valores, formato online, grupo, alimentação e horários |
| Faixa de conversão com destaque visual | "Pronto para começar de verdade?" entre os planos e o FAQ |
| Formulário de baixa fricção | Três campos essenciais, sem cadastro e sem backend |
| CTA persistente no mobile | Barra fixa exibida depois do hero e ocultada perto do contato |

A comunicação evita promessas de resultado físico ou garantias. Os números exibidos são os que já constavam na versão anterior (veja as [pendências](#limitações-conhecidas-e-validações-pendentes)).

## Integração com WhatsApp

Todos os links usam `https://wa.me/<número>?text=<mensagem>`.

- **Sem JavaScript:** os 16 links apontam para `wa.me/<número>` e abrem a conversa normalmente.
- **Com JavaScript:** o módulo `whatsapp` lê o atributo `data-wa` de cada link e aplica a mensagem do contexto. Sem valor, usa a mensagem padrão.

```html
<a href="https://wa.me/5521976913725" data-wa="Olá, Gabriel! Tenho interesse na Consultoria Online. Como funciona?">
```

**Formulário de agendamento (`#lead-form`)**

| Etapa | Comportamento |
|---|---|
| Validação | Nome (mínimo de 2 caracteres) e objetivo obrigatórios. Erros anunciados via `aria-live` e foco levado ao primeiro campo inválido |
| Sanitização | Caracteres de controle removidos, espaços normalizados e mensagem limitada a 400 caracteres |
| Envio | Monta a mensagem estruturada (nome, objetivo, modalidade e mensagem) e abre `wa.me` em nova aba. Se o pop-up for bloqueado, redireciona na mesma aba |
| Privacidade | Nenhum dado é enviado a servidores ou armazenado; o texto vai apenas para o WhatsApp do próprio visitante |

## Performance

| Otimização | Detalhe |
|---|---|
| Imagens em WebP | Todas as fotografias têm versão WebP em 2 larguras, com `srcset`/`sizes` e fallback JPG (ou PNG no retrato com transparência) |
| Foto principal | O hero usava `gabriel1.jpg` (4032×3024, **2,39 MB**). Agora usa um retrato recortado em WebP: **39 KB** (640 px) ou **70 KB** (1000 px) |
| Orientação EXIF | Rotação aplicada nos próprios arquivos; não depende mais do navegador |
| Font Awesome removido | Substituído por um sprite SVG inline com 32 ícones, eliminando a folha de estilos externa e a fonte de ícones |
| Prioridade de carregamento | `preload` + `fetchpriority="high"` na imagem do hero; `loading="lazy"` e `decoding="async"` nas demais |
| Layout estável | `width`/`height` em todas as imagens e `aspect-ratio` nos contêineres |
| JavaScript | Carregado com `defer`; animações ligadas à rolagem passam por um único `requestAnimationFrame` |
| Preloader sem espera artificial | A espera fixa de 1,6 s da versão anterior foi substituída por espera condicionada ao carregamento real |
| Cache | `vercel.json`: imagens com `max-age` de 30 dias e `immutable`; CSS/JS com 1 h e `stale-while-revalidate` |

**Medições do ambiente de teste** (Chromium headless via Playwright, servidor local `python3 -m http.server`, sem gzip e sem limitação de rede ou CPU):

| Métrica | Mobile (390×844) | Desktop (1440×900) |
|---|---:|---:|
| Bytes transferidos na carga inicial | **279 KB** | 442 KB |
| Cumulative Layout Shift (CLS) | **0** | **0** |
| LCP (local, sem throttling, não representativo de rede móvel real) | 308 ms | 412 ms |

> O Lighthouse e o PageSpeed Insights **não** foram executados. O peso total da versão anterior também não foi medido; a comparação acima se limita à imagem do hero.

## SEO e acessibilidade

**SEO técnico**

- `title` e `meta description` focados em serviço e localização;
- `canonical`, `robots`, `theme-color` e `lang="pt-BR"`;
- Open Graph e Twitter Card com imagem dedicada;
- dados estruturados JSON-LD (`ProfessionalService` com `founder`, endereço, área atendida, horários e Instagram);
- `sitemap.xml` e `robots.txt`;
- hierarquia de títulos com um único `h1` e textos alternativos descritivos em todas as imagens de conteúdo.

**Acessibilidade**

- link "Pular para o conteúdo" e `:focus-visible` com contorno dourado em todos os controles;
- `aria-expanded`, `aria-controls`, `aria-current` e `aria-live` onde aplicável;
- galeria em `<button>` e lightbox em `<dialog>` com retorno de foco;
- elementos decorativos (marquee duplicado, palavras de fundo, ícones) marcados com `aria-hidden`;
- `prefers-reduced-motion` respeitado em CSS e JavaScript;
- conteúdo funcional sem JavaScript (classe `no-js` como estado inicial).

## Segurança e Content Security Policy

A política é declarada por `<meta http-equiv="Content-Security-Policy">` no `index.html`:

| Diretiva | Valor | Motivo |
|---|---|---|
| `default-src` | `'self'` | Bloqueia qualquer origem não listada |
| `script-src` | `'self'` + hash `sha256` | Permite apenas `main.js` e o script inline de uma linha que aplica a classe `js` |
| `style-src` | `'self' 'unsafe-inline' https://fonts.googleapis.com` | Folha própria, Google Fonts e atributos `style` usados para variáveis de animação (`--i`, `--d`) |
| `font-src` | `'self' https://fonts.gstatic.com` | Arquivos das fontes |
| `img-src` | `'self' data:` | Imagens locais e SVGs embutidos no CSS |
| `connect-src` | `'self'` | Nenhuma chamada a APIs externas |
| `object-src` / `frame-src` | `'none'` | Sem plugins ou iframes |
| `base-uri` / `form-action` | `'self'` | Impede sequestro de `<base>` e envio de formulário para fora |

> Ao alterar o script inline do `<head>`, recalcule o hash `sha256` da CSP; caso contrário, o navegador bloqueará o script.

Cabeçalhos HTTP adicionais (`vercel.json`): `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin` e `Permissions-Policy` restringindo câmera, microfone e geolocalização.

Outras práticas adotadas:

- links externos com `rel="noopener"`;
- nenhuma interpolação de entrada do usuário em HTML, já que o formulário só gera um parâmetro de URL codificado com `encodeURIComponent`;
- nenhum segredo, chave ou credencial no repositório.

## Favicon e Open Graph

<img src="docs/screenshots/favicon-monograma.jpg" alt="Monograma GV em destaque e simulação de abas claras e escuras com o favicon" width="100%" />

O monograma **GV** é construído com traços geométricos retos: um "G" angular e um "V" que se encontram em espessura uniforme, em dourado metálico sobre preto, com borda fina. Ele foi validado visualmente em 16 px nas abas claras e escuras do navegador.

| Arquivo | Dimensão | Uso |
|---|---|---|
| `favicon.svg` | Vetorial | Navegadores modernos |
| `favicon.ico` | 16, 32, 48 px | Compatibilidade ampla |
| `favicon.png` | 32 px | Fallback PNG |
| `apple-touch-icon.png` | 180 px | Tela inicial do iOS |
| `icon-192.png` / `icon-512.png` | 192 / 512 px | `site.webmanifest` |

**Open Graph:** `og-image.jpg` (1200×630, 84 KB) com nome, posicionamento, CREF e retrato. Ela é referenciada por URL absoluta, como exigem os rastreadores de redes sociais.

<img src="og-image.jpg" alt="Imagem de compartilhamento com o nome Gabriel Venancio e retrato" width="600" />

## Execução local

O site é estático e não precisa de instalação nem de build. Use qualquer servidor HTTP:

```bash
python3 -m http.server 8080
```

Depois acesse `http://localhost:8080`.

Ao abrir o arquivo direto (`file://`), a página funciona, mas a CSP e os caminhos absolutos do Open Graph só se comportam como em produção quando o site é servido por HTTP.

## Deploy na Vercel

O projeto já está publicado em **[personal-gabriel.vercel.app](https://personal-gabriel.vercel.app/)**. Para um novo deploy:

| Configuração | Valor |
|---|---|
| Framework Preset | `Other` |
| Build Command | vazio (sem build) |
| Output Directory | `.` (raiz do repositório) |
| Branch de produção | `master`, a branch padrão do repositório (confirme nas configurações do projeto na Vercel) |

Com a integração GitHub da Vercel ativa, o fluxo é este:

1. Cada pull request gera uma *preview deployment* com URL própria.
2. O merge em `master` publica em produção.
3. O `vercel.json` é aplicado automaticamente (cabeçalhos e cache).

Deploy manual pela CLI:

```bash
npx vercel --prod
```

## Testes realizados

Executados com Playwright + Chromium headless e axe-core, no ambiente de desenvolvimento.

| Teste | Escopo | Resultado |
|---|---|---|
| Erros de console e falhas de requisição | 5 resoluções: 390×844, 820×1180, 1366×768, 1440×900, 2560×1080 | ✅ 0 erros |
| Overflow horizontal | Mesmas 5 resoluções, com a página percorrida inteira | ✅ 0 ocorrências |
| Elementos de reveal não exibidos após rolagem | Mesmas 5 resoluções | ✅ 0 |
| Acessibilidade (axe-core: `wcag2a`, `wcag2aa`, `best-practice`) | Página completa, 1440×900 | ✅ 0 violações |
| Menu mobile | Abrir, foco no primeiro link, `aria-expanded`, fundo `inert`, `Esc`, retorno do foco, navegação por âncora | ✅ |
| Lightbox | Abrir, imagem em alta resolução, avançar, `Esc`, retorno do foco | ✅ |
| FAQ | Abrir e fechar | ✅ |
| Formulário | Bloqueio de envio inválido com mensagens e foco; mensagem gerada e codificada corretamente | ✅ |
| Links de WhatsApp | 16 links com número correto e mensagem aplicada | ✅ |
| Navegação por teclado | Ordem de tabulação e contorno de foco visível | ✅ |
| Tilt 3D | Transformação aplicada no hover | ✅ |
| Alvos de toque (mobile) | Altura mínima de 44 px | ✅ |
| `prefers-reduced-motion` | Conteúdo visível, sem partículas, contadores com valor final | ✅ |
| JavaScript desativado | Conteúdo e reveals visíveis; preloader oculto | ✅ |
| CSP | Script inline injetado no teste foi bloqueado pela política | ✅ |
| Inspeção visual | Capturas revisadas em mobile, tablet, notebook, desktop e ultrawide | ✅ |

## Limitações conhecidas e validações pendentes

### Validações técnicas pendentes

| Item | Situação |
|---|---|
| Safari (macOS/iOS) e Firefox | Não testados; os testes usaram apenas Chromium |
| Dispositivos físicos | Não testados; mobile e tablet foram emulados |
| Lighthouse / PageSpeed Insights / Core Web Vitals de campo | Não executados |
| Cabeçalhos do `vercel.json` em produção | Apenas a sintaxe JSON foi validada |
| Pré-visualização do link no WhatsApp, Instagram e Facebook | Não validada; recomenda-se o [Sharing Debugger da Meta](https://developers.facebook.com/tools/debug/) após o deploy |
| Abertura real do aplicativo do WhatsApp | A URL gerada foi validada, mas a abertura do app não |
| axe-core em viewport mobile | Executado somente em 1440×900 |

### Limitações conhecidas

- **Google Fonts** é carregado de servidor externo. A hospedagem local das fontes eliminaria a dependência de terceiros e uma conexão adicional.
- **`img/`** mantém os originais em alta resolução (8,5 MB) para preservação. Eles não são carregados pela página, mas aumentam o tamanho do repositório.
- O `lastmod` do `sitemap.xml` é estático e deve ser atualizado a cada alteração relevante de conteúdo.

### Pendências de conteúdo (dependem de aprovação do profissional)

Nenhum destes pontos foi alterado unilateralmente:

| Ponto | Ação necessária |
|---|---|
| Fotos dos depoimentos (`aluno-marcos`, `aluno-fernando`) | Confirmar que são alunos reais e que autorizaram o uso de imagem |
| Indicadores "100+ alunos transformados" e "98% de satisfação" | Confirmar a origem dos números ou removê-los |
| Redação "orientação nutricional integrada" (antes "plano nutricional integrado") | Validar; a prescrição de dietas é atividade privativa de nutricionista (Lei nº 8.234/1991) |
| Facebook | Informar a URL do perfil; hoje o nome é exibido sem link |
| Mr. Cabo Frio | O site cita apenas a participação, visível nas fotos; colocação, se houver, precisa ser informada |
| "Suporte 24/7" | Confirmar que o compromisso é operacionalmente viável |
| Política de privacidade e termos de uso | Os links da versão anterior não tinham destino e foram removidos; criar as páginas se necessário |
| Preparação para fisiculturismo | Não listada como serviço; incluir somente se for oferecida |

## Autoria

| Papel | Nome |
|---|---|
| Profissional apresentado | Gabriel Venancio, Personal Trainer · CREF 066381 |
| Desenvolvimento | Guilherme dos Santos · [@GuilhermeDoSantoss](https://github.com/GuilhermeDoSantoss) |

As fotografias e as informações profissionais pertencem a Gabriel Venancio e são usadas neste site com finalidade institucional.

<div align="center">
<br />
<img src="favicon.svg" alt="" width="32" height="32" />
<br />
<sub>Gabriel Venancio · Personal Trainer · Rio de Janeiro</sub>
</div>
