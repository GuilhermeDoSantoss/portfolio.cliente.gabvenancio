## 💪 Gabriel Venancio — Personal Trainer

Site profissional do professor de Educação Física e personal trainer **Gabriel Venancio** (CREF 066381), formado em 2023 pelo IBMR, especialista em Biomecânica, pós-graduado em Nutrição Esportiva e atleta de fisiculturismo. O site apresenta sua trajetória, serviços e planos, e converte visitantes em contatos via WhatsApp.

## 🛠 Tecnologias

- **HTML5 semântico**, com Open Graph, JSON-LD (schema.org) e metadados de SEO
- **CSS3** organizado em design tokens (`assets/css/main.css`)
- **JavaScript puro** em módulos isolados (`assets/js/main.js`), sem bibliotecas externas
- Ícones em sprite SVG inline (Lucide, licença ISC · Simple Icons, CC0)
- Fontes: Anton + Manrope (Google Fonts)

## 📁 Estrutura

```
index.html              Página única
assets/css/main.css     Estilos (tokens, componentes, responsivo, reduced-motion)
assets/js/main.js       Interações e animações
assets/img/             Imagens otimizadas (WebP + JPG/PNG de fallback)
img/                    Fotos originais em alta resolução (não usadas diretamente pelo site)
favicon.svg/.ico/.png   Favicon (monograma GV) · apple-touch-icon.png · icon-192/512.png
og-image.jpg            Imagem de compartilhamento (1200×630)
site.webmanifest        Manifesto PWA básico
vercel.json             Cabeçalhos de segurança e cache
robots.txt · sitemap.xml
```

## 📌 Funcionalidades

- Preloader com monograma animado (sai assim que fontes e foto principal carregam)
- Hero cinematográfico: luz que segue o cursor, parallax, partículas e contadores
- Seções: Sobre, Trajetória (timeline animada), Atleta + galeria com lightbox, Serviços, Método, Resultados e depoimentos, Planos, FAQ, Contato
- Formulário que monta a mensagem e abre o WhatsApp (nenhum dado é armazenado)
- Links de WhatsApp com mensagem pré-preenchida por contexto
- Menu mobile acessível (foco preso, `Esc` fecha), barra de CTA fixa no mobile
- Acessibilidade: navegação por teclado, `prefers-reduced-motion`, contraste AA
- Funciona sem JavaScript (conteúdo visível, links ativos)

## 🧪 Rodando localmente

```bash
python3 -m http.server 8080
```

Acesse `http://localhost:8080`.

## 🌐 Site no ar

- https://personal-gabriel.vercel.app/

## 📩 Contato do desenvolvedor

Para dúvidas, sugestões ou colaborações, entre em contato pelo LinkedIn ou e-mail: guilherme.devsoft@gmail.com
