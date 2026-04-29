# ◈ JOVI LensAI

> **A câmera que pensa por você.**  
> Projeto acadêmico — FIAP Sprint 2 · Web Development

![JOVI LensAI Banner](https://img.shields.io/badge/FIAP-Sprint%202-9b4dff?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0id2hpdGUiIGQ9Ik0xMiAyTDIgN2wxMCA1IDEwLTV6TTIgMTdsOSA1IDktNVY3bC05IDV6Ii8+PC9zdmc+)
![HTML5](https://img.shields.io/badge/HTML5-puro-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-puro-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-puro-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## 📌 Sobre o Projeto

**JOVI LensAI** é uma startup fictícia que desenvolve uma câmera inteligente com IA contextual voltada para estudantes universitários. A solução detecta automaticamente o contexto da sala de aula (lousa, slide, livro, anotações) e ajusta foco, exposição e perspectiva para capturar conteúdo com qualidade perfeita.

Este repositório contém o **site institucional completo**, desenvolvido como entrega do Sprint 2 da disciplina de Web Development da FIAP, utilizando exclusivamente **HTML5 puro, CSS3 puro e JavaScript puro** — sem frameworks, sem bibliotecas externas, sem Bootstrap.

---

## 🧩 Estrutura do Projeto

```
jovi-lensai/
│
├── index.html       # Estrutura semântica completa do site
├── style.css        # Estilos: tema dark/light, responsividade, animações
├── script.js        # Toda a lógica interativa em JavaScript
└── README.md        # Este arquivo
```

---

## ✨ Funcionalidades Implementadas

### Interface & Design
- ✅ Tema futurista com paleta roxo escuro + neon (purple, cyan, pink)
- ✅ Variáveis CSS para temas consistentes
- ✅ Tipografia com Google Fonts: **Syne** (display) + **DM Sans** (corpo)
- ✅ Layout responsivo para desktop, tablet e mobile
- ✅ Mockup animado de câmera com lentes giratórias (CSS puro)
- ✅ Grade futurista de fundo no Hero
- ✅ Cursor personalizado em desktop (via JS)

### JavaScript — Interatividade
| Módulo | Descrição |
|--------|-----------|
| **Navbar** | Scroll behavior + link ativo + menu mobile hamburger |
| **Partículas** | Geração dinâmica de partículas animadas no Hero via DOM |
| **Smooth Scroll** | Rolagem suave para seções âncora |
| **AOS** | Animate On Scroll manual com IntersectionObserver |
| **Barras de Progresso** | Animação ao entrar na viewport (seção Problema) |
| **Tema Dark/Light** | Alternância com persistência no `localStorage` |
| **IA em Ação** | Troca dinâmica de conteúdo DOM ao selecionar cenário |
| **Slideshow** | Carrossel automático com timer, dots, prev/next e barra de progresso |
| **Formulário** | Validação completa: nome, e-mail (regex), senha (mín. 6 chars) |
| **Toast** | Sistema de notificações reutilizável |
| **Ripple** | Efeito de onda ao clicar no botão Hero CTA |

### Acessibilidade
- ✅ Atributos ARIA (`role`, `aria-label`, `aria-expanded`, `aria-live`, `aria-pressed`)
- ✅ Navegação por teclado (Escape fecha menu, setas controlam slideshow)
- ✅ Focus ring visível
- ✅ Semântica HTML5 (`nav`, `main`, `section`, `article`, `blockquote`, `footer`)

---

## 🎨 Paleta de Cores

| Token | Cor | Uso |
|-------|-----|-----|
| `--clr-purple` | `#9b4dff` | Cor primária, destaques |
| `--clr-cyan`   | `#00f0d4` | Tags, ícones de sucesso |
| `--clr-pink`   | `#ff4db8` | Erros, dores da persona |
| `--clr-bg`     | `#07040f` | Fundo principal (dark) |
| `--clr-text`   | `#e8e0f5` | Texto principal |

---

## 🗂️ Seções do Site

1. **Navbar** — Logo, links de navegação, toggle de tema, hamburger menu
2. **Hero** — Título principal, subtítulo, CTA, mockup de câmera, métricas
3. **Problema** — Estatísticas animadas (73%, 4×, 12s), citação de estudante
4. **Persona** — Perfil da Ana Silva, dores e desejos
5. **Funcionalidades** — 6 cards de features da JOVI LensAI
6. **IA em Ação** — Demo interativa com 4 cenários (Lousa, Anotações, Slide, Livro)
7. **Galeria** — Slideshow automático com 5 slides temáticos
8. **Contato** — Formulário de cadastro beta com validação completa
9. **Footer** — Links rápidos e informações do projeto

---

## 🚀 Como Rodar o Projeto

### Opção 1 — Abrir direto no navegador (mais simples)
```bash
# Clone o repositório
git clone https://github.com/cristiansaf/Sprint-2.git

# Entre na pasta
cd jovi-lensai

# Abra o arquivo HTML diretamente
# macOS:
open index.html

# Windows:
start index.html

# Linux:
xdg-open index.html
```

### Opção 2 — Servidor local com VS Code (recomendado)
1. Instale a extensão **Live Server** no VS Code
2. Abra a pasta `jovi-lensai/` no VS Code
3. Clique com botão direito em `index.html` → **"Open with Live Server"**
4. Acesse `http://127.0.0.1:5500`

### Opção 3 — Servidor local com Python
```bash
cd jovi-lensai

# Python 3
python3 -m http.server 3000

# Python 2
python -m SimpleHTTPServer 3000
```
Acesse: `http://localhost:3000`

### Opção 4 — Servidor local com Node.js
```bash
npx serve .
```
Acesse o endereço exibido no terminal.

---

## 🧪 Testando as Funcionalidades

| Funcionalidade | Como testar |
|----------------|-------------|
| Menu mobile | Redimensione a janela para < 640px e clique no ☰ |
| Tema Dark/Light | Clique no botão ☀/🌙 na navbar |
| IA em Ação | Na seção "IA em Ação", clique nos botões Lousa / Anotações / Slide / Livro |
| Slideshow | Aguarde 4,5s ou clique nas setas ‹ › |
| Validação de formulário | Role até "Contato" e tente enviar com campos inválidos |
| Sucesso do formulário | Preencha todos os campos corretamente e envie |
| Partículas | Visíveis no Hero ao carregar a página |
| Scroll ativo | Role a página e observe o link ativo na navbar |
| localStorage | Troque o tema, recarregue — o tema deve persistir |

---

## 📐 Responsividade

| Breakpoint | Layout |
|------------|--------|
| > 960px | Desktop completo: 2–3 colunas, hero com câmera ao lado |
| ≤ 960px | Tablet: colunas reduzidas, hero em coluna, câmera acima |
| ≤ 640px | Mobile: 1 coluna, menu hamburger, câmera menor |
| ≤ 400px | Micro: botões empilhados, controles IA menores |

---

## 🏗️ Arquitetura do JavaScript

O arquivo `script.js` é organizado em **módulos IIFE** (Immediately Invoked Function Expression), cada um encapsulando uma funcionalidade:

```
script.js
├── Utilitários ($, $$, mostrarToast)
├── 1. iniciarNavbar()       — scroll + hamburger + link ativo
├── 2. iniciarParticulas()   — DOM injection de partículas
├── 3. iniciarSmoothScroll() — delegação de eventos em links âncora
├── 4. iniciarAOS()          — IntersectionObserver para animações
├── 5. iniciarBarrasProgresso() — animação de barras via IntersectionObserver
├── 6. iniciarTema()         — toggle dark/light + localStorage
├── 7. iniciarIAEmAcao()     — troca de conteúdo DOM por cenário
├── 8. iniciarSlideshow()    — carrossel completo com timer
├── 9. iniciarFormulario()   — validação + feedback + estado de loading
├── 10. iniciarHeroCTA()     — scroll + efeito ripple
└── 11. iniciarCursorCustom() — cursor personalizado desktop
```

---

## 📋 Requisitos Técnicos Atendidos

- [x] HTML semântico (header, nav, section, article, footer, form, label)
- [x] CSS com variáveis customizadas e temas dark/light
- [x] JavaScript puro sem frameworks ou bibliotecas externas
- [x] `addEventListener` para todos os eventos
- [x] Manipulação de classes CSS via JS (`classList`)
- [x] Manipulação DOM (createElement, appendChild, innerHTML, textContent)
- [x] Variáveis bem nomeadas e funções documentadas com JSDoc
- [x] Código comentado e organizado
- [x] Responsividade completa com media queries
- [x] Validação de formulário (nome, e-mail, senha)
- [x] Alertas de sucesso e erro
- [x] Mudança dinâmica de conteúdo
- [x] Botão de troca de tema dark/light
- [x] Animações simples com JS (partículas, ripple, cursor)
- [x] Slideshow automático
- [x] Scroll suave

---

## 👥 Equipe

| Nome | RM | Turma |
|------|----|-------|
| Cristian Schmidt | RM570183 | 1ESPU |
| Henrique Lira | RM571009 | 1ESPU |
| Lucas latuf | RMRM570068 | 1ESPU |
| Lucas Cardoso | RM571430 | 1ESPU |

---

## 🏫 Informações Acadêmicas

- **Instituição:** FIAP — Faculdade de Informática e Administração Paulista
- **Curso:** Tecnologia em Análise e Desenvolvimento de Sistemas
- **Disciplina:** Web Development
- **Sprint:** 2
- **Ano/Semestre:** 2025 · 1º semestre

---

## 📄 Licença

Projeto acadêmico para fins de avaliação. Todos os direitos reservados.

---

<p align="center">
  Feito com 💜 e muito <code>console.log()</code> para a FIAP
</p>
