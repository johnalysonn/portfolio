# Portfólio — John Alyson

Portfólio pessoal de John Alyson, desenvolvedor back-end (PHP, Laravel, SQL) com foco atual em IA aplicada e agentes.

**Acesse:** https://johnalysonn.github.io/portfolio/

## Seções

- **Home**: apresentação com foto recortada e uma linha de informações (foco atual, localização, disponibilidade, links)
- **About**: quem sou e como gosto de trabalhar
- **Experience & education**: timeline com experiência profissional e formação
- **Stack**: tecnologias agrupadas por área
- **Contact**: e-mail, LinkedIn, GitHub, WhatsApp e currículo
- **Currículo** (`cv/index.html`): visualização do currículo no navegador (modal no site ou página própria), com opções de imprimir, abrir o PDF e baixar

## Idiomas

O site abre em inglês e pode ser trocado para português pelo seletor EN/PT no menu. A escolha fica salva no navegador.
Os textos em inglês estão no próprio `index.html`; as traduções em português ficam no objeto `PT` do `script.js`.

## Tema

Tema escuro (padrão) e claro, trocados pelo botão de sol/lua no menu. A escolha fica salva no navegador.
A troca usa a View Transitions API: o novo tema é revelado por um círculo que nasce no canto superior direito
e cobre a tela até o canto inferior esquerdo. Em navegadores sem suporte, ou com "reduzir movimento" ativo, a troca é instantânea.
As cores de cada tema ficam nas variáveis CSS no topo do `style.css`.

## Tecnologias

HTML, CSS e JavaScript puros, sem build e sem dependências. Basta abrir o `index.html` ou publicar no GitHub Pages.

- Animações de entrada com `IntersectionObserver`
- Respeita `prefers-reduced-motion`
- Responsivo (desktop, tablet e mobile)
- Fontes: Sora, Inter e JetBrains Mono (Google Fonts)
- Ícones de tecnologias: [Devicon](https://devicon.dev)

## Estrutura

```
index.html
style.css
script.js
assets/img/        foto e favicon
cv/                visualizador do currículo (index.html) e PDF
```
