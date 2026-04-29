/**
 * JOVI LensAI — script.js
 * Projeto acadêmico FIAP Sprint 2 — Web Development
 *
 * Funcionalidades implementadas:
 *  1. Navbar: scroll behavior + menu mobile hamburger
 *  2. Partículas animadas no Hero
 *  3. Smooth scroll para links âncora
 *  4. Animações de entrada ao scroll (AOS manual)
 *  5. Barras de progresso animadas (seção Problema)
 *  6. Botão de alternar tema Dark/Light
 *  7. Módulo IA em Ação: troca dinâmica de conteúdo DOM
 *  8. Slideshow automático com controles e dots
 *  9. Validação de formulário com mensagens de erro/sucesso
 * 10. Toast de notificação global
 * 11. Hero CTA — scroll + toast de boas-vindas
 */

/* ═══════════════════════════════════════════════════════════════
   UTILITÁRIOS GLOBAIS
═══════════════════════════════════════════════════════════════ */

/**
 * Seleciona um elemento do DOM pelo seletor.
 * @param {string} selector
 * @param {Document|Element} [ctx=document]
 * @returns {Element|null}
 */
const $ = (selector, ctx = document) => ctx.querySelector(selector);

/**
 * Seleciona todos os elementos que correspondem ao seletor.
 * @param {string} selector
 * @param {Document|Element} [ctx=document]
 * @returns {NodeList}
 */
const $$ = (selector, ctx = document) => ctx.querySelectorAll(selector);

/**
 * Exibe um Toast de notificação na tela.
 * @param {string} mensagem   - Texto a exibir
 * @param {'success'|'error'|'info'} tipo - Tipo visual
 * @param {number} [duracao=3200] - Tempo em ms antes de sumir
 */
function mostrarToast(mensagem, tipo = 'info', duracao = 3200) {
  const toast = $('#toast');
  if (!toast) return;

  // Remove classes anteriores
  toast.className = 'toast';
  toast.textContent = mensagem;

  // Força reflow para reiniciar animação
  void toast.offsetWidth;

  toast.classList.add('show', tipo);

  clearTimeout(mostrarToast._timer);
  mostrarToast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, duracao);
}

/* ═══════════════════════════════════════════════════════════════
   1. NAVBAR — SCROLL + MOBILE MENU
═══════════════════════════════════════════════════════════════ */
(function iniciarNavbar() {
  const navbar      = $('#navbar');
  const hamburger   = $('#hamburger');
  const navLinks    = $('#navLinks');
  const navOverlay  = $('#navOverlay');
  const allNavLinks = $$('.nav-link');

  if (!navbar || !hamburger || !navLinks) return;

  /* ── Classe "scrolled" ao rolar ── */
  function atualizarNavbar() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', atualizarNavbar, { passive: true });
  atualizarNavbar(); // chamada inicial

  /* ── Abrir / Fechar menu mobile ── */
  function abrirMenu() {
    navLinks.classList.add('open');
    navOverlay.classList.add('open');
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    navOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // trava o scroll por baixo
  }

  function fecharMenu() {
    navLinks.classList.remove('open');
    navOverlay.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    navOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    const estaAberto = navLinks.classList.contains('open');
    estaAberto ? fecharMenu() : abrirMenu();
  });

  // Fechar ao clicar no overlay
  navOverlay.addEventListener('click', fecharMenu);

  // Fechar ao clicar em qualquer link
  allNavLinks.forEach(link => {
    link.addEventListener('click', fecharMenu);
  });

  // Fechar ao pressionar Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') fecharMenu();
  });

  /* ── Link ativo ao scroll ── */
  const sections = $$('section[id]');

  function destacarLinkAtivo() {
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const topo    = section.offsetTop;
      const altura  = section.offsetHeight;
      const id      = section.getAttribute('id');
      const link    = $(`.nav-link[href="#${id}"]`);

      if (scrollPos >= topo && scrollPos < topo + altura) {
        allNavLinks.forEach(l => l.classList.remove('active'));
        if (link) link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', destacarLinkAtivo, { passive: true });
})();

/* ═══════════════════════════════════════════════════════════════
   2. PARTÍCULAS ANIMADAS NO HERO
═══════════════════════════════════════════════════════════════ */
(function iniciarParticulas() {
  const container = $('#heroParticles');
  if (!container) return;

  const QUANTIDADE  = 28;
  const CORES = [
    'rgba(155, 77, 255, 0.6)',
    'rgba(0, 240, 212, 0.5)',
    'rgba(255, 77, 184, 0.4)',
    'rgba(155, 77, 255, 0.3)',
  ];

  /**
   * Retorna um número aleatório entre min e max.
   */
  function aleatorio(min, max) {
    return Math.random() * (max - min) + min;
  }

  // Cria e injeta cada partícula no DOM
  for (let i = 0; i < QUANTIDADE; i++) {
    const particula = document.createElement('div');
    particula.className = 'particle';

    const tamanho   = aleatorio(2, 8);
    const esquerda  = aleatorio(0, 100);
    const duração   = aleatorio(8, 20);
    const atraso    = aleatorio(0, 12);
    const cor       = CORES[Math.floor(Math.random() * CORES.length)];

    // Aplica estilos via JavaScript
    Object.assign(particula.style, {
      width:            `${tamanho}px`,
      height:           `${tamanho}px`,
      left:             `${esquerda}%`,
      bottom:           `${aleatorio(-10, 20)}%`,
      background:       cor,
      animationDuration:`${duração}s`,
      animationDelay:   `${atraso}s`,
    });

    container.appendChild(particula);
  }
})();

/* ═══════════════════════════════════════════════════════════════
   3. SMOOTH SCROLL PARA LINKS ÂNCORA
═══════════════════════════════════════════════════════════════ */
(function iniciarSmoothScroll() {
  const navHeight = 80; // altura da navbar fixa

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const alvo = document.getElementById(link.getAttribute('href').slice(1));
    if (!alvo) return;

    e.preventDefault();

    const posicao = alvo.getBoundingClientRect().top + window.scrollY - navHeight;

    window.scrollTo({ top: posicao, behavior: 'smooth' });
  });
})();

/* ═══════════════════════════════════════════════════════════════
   4. ANIMAÇÕES AO SCROLL (AOS — Animate On Scroll manual)
═══════════════════════════════════════════════════════════════ */
(function iniciarAOS() {
  const elementos = $$('[data-aos]');
  if (!elementos.length) return;

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('aos-in');
          // Para a observação após a animação disparar
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elementos.forEach(el => observador.observe(el));
})();

/* ═══════════════════════════════════════════════════════════════
   5. BARRAS DE PROGRESSO — SEÇÃO PROBLEMA
═══════════════════════════════════════════════════════════════ */
(function iniciarBarrasProgresso() {
  const barras = $$('.stat-fill');
  if (!barras.length) return;

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
          const barra = entrada.target;
          const porcentagem = barra.getAttribute('data-pct') || '0';

          // Pequeno atraso para a transição CSS ser visível
          setTimeout(() => {
            barra.style.width = `${porcentagem}%`;
          }, 200);

          observador.unobserve(barra);
        }
      });
    },
    { threshold: 0.5 }
  );

  barras.forEach(barra => observador.observe(barra));
})();

/* ═══════════════════════════════════════════════════════════════
   6. ALTERNÂNCIA DE TEMA DARK / LIGHT
═══════════════════════════════════════════════════════════════ */
(function iniciarTema() {
  const botaoTema = $('#themeToggle');
  const icone     = $('#themeIcon');
  const html      = document.documentElement;

  // Carrega preferência salva no localStorage
  const temaSalvo = localStorage.getItem('jovi-tema') || 'dark';
  aplicarTema(temaSalvo);

  botaoTema.addEventListener('click', () => {
    const temaAtual = html.getAttribute('data-theme');
    const novoTema  = temaAtual === 'dark' ? 'light' : 'dark';
    aplicarTema(novoTema);
    localStorage.setItem('jovi-tema', novoTema);

    // Animação de rotação no ícone
    botaoTema.style.transform = 'rotate(360deg)';
    setTimeout(() => { botaoTema.style.transform = ''; }, 400);

    mostrarToast(
      novoTema === 'dark' ? '🌙 Tema escuro ativado' : '☀️ Tema claro ativado',
      'info', 2000
    );
  });

  /**
   * Aplica o tema ao HTML e atualiza o ícone.
   * @param {'dark'|'light'} tema
   */
  function aplicarTema(tema) {
    html.setAttribute('data-theme', tema);
    if (icone) {
      icone.textContent = tema === 'dark' ? '☀' : '🌙';
    }
    if (botaoTema) {
      botaoTema.setAttribute('aria-label',
        tema === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro'
      );
    }
  }
})();

/* ═══════════════════════════════════════════════════════════════
   7. IA EM AÇÃO — TROCA DINÂMICA DE CONTEÚDO DOM
═══════════════════════════════════════════════════════════════ */
(function iniciarIAEmAcao() {
  /**
   * Base de dados dos cenários de IA.
   * Cada cenário contém textos e listas de funcionalidades.
   */
  const cenarios = {
    lousa: {
      titulo:      'Modo Lousa',
      descricao:   'A IA identifica a lousa, corrige perspectiva, elimina reflexos e aumenta o contraste do texto automaticamente.',
      antesLabel:  'Foto borrada da lousa',
      depoisLabel: 'Lousa nítida e corrigida',
      recursos:    ['✓ Correção de perspectiva', '✓ Eliminação de glare', '✓ Super contraste de texto', '✓ Auto-corte de bordas'],
    },
    anotacoes: {
      titulo:      'Modo Anotações',
      descricao:   'Reconhece cadernos e folhas com texto manuscrito, aumentando contraste e nitidez para leitura perfeita.',
      antesLabel:  'Anotação com fundo esmaecido',
      depoisLabel: 'Anotação limpa e legível',
      recursos:    ['✓ Detecção de escrita à mão', '✓ Remoção de sombras', '✓ Conversão HDR', '✓ Exportação para PDF'],
    },
    slide: {
      titulo:      'Modo Slide/Projetor',
      descricao:   'Adapta exposição para capturar slides projetados, mesmo com ambiente escuro ou luz ambiente forte.',
      antesLabel:  'Slide superexposto',
      depoisLabel: 'Slide com cores corretas',
      recursos:    ['✓ Compensação de luz projetada', '✓ Redução de ruído', '✓ Captura de borda do slide', '✓ Modo sequencial automático'],
    },
    livro: {
      titulo:      'Modo Livro/Apostila',
      descricao:   'Detecta páginas abertas de livros, corrige curvatura de lombada e destaca texto de fundo complexo.',
      antesLabel:  'Página curva e escura',
      depoisLabel: 'Página planificada e clara',
      recursos:    ['✓ Correção de curvatura', '✓ Aplainamento digital', '✓ OCR com 98% de precisão', '✓ Multi-idioma (PT, EN, ES)'],
    },
  };

  const botoesIA       = $$('.ia-btn');
  const tituloEl       = $('#iaScenarioTitle');
  const descricaoEl    = $('#iaScenarioDesc');
  const recursosEl     = $('#iaScenarioFeatures');
  const antesEl        = $('#iaBefore');
  const depoisEl       = $('#iaAfter');
  const antesCapEl     = $('#beforeCaption');
  const depoisCapEl    = $('#afterCaption');

  if (!botoesIA.length || !tituloEl) return;

  /**
   * Aplica animação de fade-out → troca de conteúdo → fade-in no display da IA.
   * @param {string} nomeCenario - Chave do objeto `cenarios`
   */
  function trocarCenario(nomeCenario) {
    const dados = cenarios[nomeCenario];
    if (!dados) return;

    const display = $('.ia-display');

    // 1. Fade-out
    display.style.opacity = '0';
    display.style.transform = 'translateY(8px)';

    setTimeout(() => {
      // 2. Atualiza conteúdo via manipulação do DOM
      tituloEl.textContent    = dados.titulo;
      descricaoEl.textContent = dados.descricao;
      antesCapEl.textContent  = dados.antesLabel;
      depoisCapEl.textContent = dados.depoisLabel;

      // Limpa e reconstrói a lista de recursos
      recursosEl.innerHTML = '';
      dados.recursos.forEach(recurso => {
        const li = document.createElement('li');
        li.textContent = recurso;
        recursosEl.appendChild(li);
      });

      // 3. Fade-in
      display.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
      display.style.opacity    = '1';
      display.style.transform  = 'translateY(0)';

      // Limpa transição inline depois
      setTimeout(() => { display.style.transition = ''; }, 400);

    }, 200);
  }

  // Adiciona event listeners em cada botão
  botoesIA.forEach(botao => {
    botao.addEventListener('click', () => {
      // Remove classe active de todos
      botoesIA.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });

      // Ativa o botão clicado
      botao.classList.add('active');
      botao.setAttribute('aria-pressed', 'true');

      const cenario = botao.getAttribute('data-scenario');
      trocarCenario(cenario);
    });
  });
})();

/* ═══════════════════════════════════════════════════════════════
   8. SLIDESHOW AUTOMÁTICO
═══════════════════════════════════════════════════════════════ */
(function iniciarSlideshow() {
  const track      = $('#slideshowTrack');
  const dotsWrap   = $('#slideDots');
  const btnPrev    = $('#slidePrev');
  const btnNext    = $('#slideNext');
  const progressBar = $('#slideProgress');

  if (!track) return;

  // Dados dos slides (cor de fundo e ícone SVG representam as imagens)
  const slides = [
    {
      titulo:   'Estudante em Ação',
      descricao:'Ana captura a lousa em 0,3 segundos — sem precisar tirar os olhos do professor.',
      gradiente:'linear-gradient(135deg, #1a0a2e 0%, #0d1a2e 100%)',
      emoji:    '📚',
      cor:      'rgba(155,77,255,0.25)',
    },
    {
      titulo:   'IA Detecta Contexto',
      descricao:'Câmera reconhece lousa, livro ou slide automaticamente e ajusta parâmetros em tempo real.',
      gradiente:'linear-gradient(135deg, #041218 0%, #0e1a10 100%)',
      emoji:    '🤖',
      cor:      'rgba(0,240,212,0.2)',
    },
    {
      titulo:   'Sala de Aula Inteligente',
      descricao:'Integração com o ecossistema da FIAP — notas organizadas por disciplina automaticamente.',
      gradiente:'linear-gradient(135deg, #1a0614 0%, #200d10 100%)',
      emoji:    '🏫',
      cor:      'rgba(255,77,184,0.2)',
    },
    {
      titulo:   'Resultado Cristalino',
      descricao:'5× mais nitidez comparado a câmeras convencionais. Zero fotos desperdiçadas.',
      gradiente:'linear-gradient(135deg, #0a1220 0%, #1a0a2e 100%)',
      emoji:    '✨',
      cor:      'rgba(155,77,255,0.3)',
    },
    {
      titulo:   'Privacidade Garantida',
      descricao:'Processamento 100% no dispositivo. Seus dados de estudo nunca saem do seu celular.',
      gradiente:'linear-gradient(135deg, #041218 0%, #0a1020 100%)',
      emoji:    '🔒',
      cor:      'rgba(0,240,212,0.15)',
    },
  ];

  const INTERVALO_MS  = 4500; // tempo entre slides
  let slideAtual      = 0;
  let timerAuto       = null;
  let animacaoProgresso = null;

  /* ── Cria os slides no DOM ── */
  slides.forEach((dados, indice) => {
    const slide = document.createElement('div');
    slide.className = 'slide';
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', `${indice + 1} de ${slides.length}: ${dados.titulo}`);

    slide.innerHTML = `
      <div class="slide-bg" style="background: ${dados.gradiente}; position:absolute; inset:0;">
        <div style="
          position:absolute; inset:0;
          display:flex; align-items:center; justify-content:center;
          font-size: clamp(5rem, 12vw, 9rem);
          opacity: 0.18;
          user-select:none;
        ">${dados.emoji}</div>
        <div style="
          position:absolute; inset:0;
          background: radial-gradient(ellipse 60% 60% at 50% 50%, ${dados.cor}, transparent);
        "></div>
      </div>
      <div class="slide-overlay"></div>
      <div class="slide-content" style="text-align:center;">
        <p class="slide-title">${dados.titulo}</p>
        <p class="slide-desc">${dados.descricao}</p>
      </div>
    `;

    track.appendChild(slide);
  });

  /* ── Cria os dots indicadores ── */
  slides.forEach((_, indice) => {
    const dot = document.createElement('button');
    dot.className = 'slide-dot' + (indice === 0 ? ' active' : '');
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Ir para slide ${indice + 1}`);
    dot.setAttribute('aria-selected', indice === 0 ? 'true' : 'false');

    dot.addEventListener('click', () => irParaSlide(indice));

    dotsWrap.appendChild(dot);
  });

  /* ── Navega para um slide específico ── */
  function irParaSlide(indice) {
    slideAtual = (indice + slides.length) % slides.length; // wrap circular

    // Move o track com translateX
    track.style.transform = `translateX(-${slideAtual * 100}%)`;

    // Atualiza os dots
    $$('.slide-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === slideAtual);
      dot.setAttribute('aria-selected', i === slideAtual ? 'true' : 'false');
    });

    // Reinicia barra de progresso
    reiniciarProgresso();
  }

  /* ── Próximo slide ── */
  function proximoSlide() {
    irParaSlide(slideAtual + 1);
  }

  /* ── Slide anterior ── */
  function slideAnterior() {
    irParaSlide(slideAtual - 1);
  }

  /* ── Barra de progresso animada ── */
  function reiniciarProgresso() {
    if (!progressBar) return;

    // Cancela animação anterior
    cancelAnimationFrame(animacaoProgresso);
    clearTimeout(timerAuto);

    progressBar.style.transition = 'none';
    progressBar.style.width = '0%';

    // Força reflow antes de iniciar a nova transição
    void progressBar.offsetWidth;

    progressBar.style.transition = `width ${INTERVALO_MS}ms linear`;
    progressBar.style.width = '100%';

    // Agenda próximo slide automático
    timerAuto = setTimeout(proximoSlide, INTERVALO_MS);
  }

  /* ── Event listeners dos botões de controle ── */
  btnPrev.addEventListener('click', () => {
    slideAnterior();
    mostrarToast('← Slide anterior', 'info', 1200);
  });

  btnNext.addEventListener('click', () => {
    proximoSlide();
    mostrarToast('Próximo slide →', 'info', 1200);
  });

  // Pausa no hover (acessibilidade + UX)
  const wrapper = $('.slideshow-wrapper');
  if (wrapper) {
    wrapper.addEventListener('mouseenter', () => {
      clearTimeout(timerAuto);
      if (progressBar) {
        progressBar.style.animationPlayState = 'paused';
        progressBar.style.transition = 'none';
      }
    });

    wrapper.addEventListener('mouseleave', reiniciarProgresso);
  }

  // Suporte a teclado dentro do slideshow
  wrapper?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft')  slideAnterior();
    if (e.key === 'ArrowRight') proximoSlide();
  });

  // Inicia o slideshow
  irParaSlide(0);
})();

/* ═══════════════════════════════════════════════════════════════
   9. VALIDAÇÃO DO FORMULÁRIO
═══════════════════════════════════════════════════════════════ */
(function iniciarFormulario() {
  const form        = $('#signupForm');
  if (!form) return;

  const inputNome   = $('#inputNome');
  const inputEmail  = $('#inputEmail');
  const inputSenha  = $('#inputSenha');
  const toggleSenha = $('#toggleSenha');
  const submitBtn   = $('#submitBtn');
  const submitText  = $('#submitBtnText');
  const feedback    = $('#formFeedback');

  /* ── Toggle de visibilidade da senha ── */
  if (toggleSenha && inputSenha) {
    toggleSenha.addEventListener('click', () => {
      const visivel = inputSenha.type === 'text';
      inputSenha.type = visivel ? 'password' : 'text';
      toggleSenha.textContent = visivel ? '👁' : '🙈';
      toggleSenha.setAttribute('aria-label', visivel ? 'Mostrar senha' : 'Esconder senha');
    });
  }

  /* ── Funções de validação individuais ── */

  /**
   * Exibe ou limpa uma mensagem de erro em um campo.
   * @param {HTMLInputElement} input
   * @param {HTMLElement} errorEl
   * @param {string} mensagem - Vazio para limpar o erro
   * @returns {boolean} - true se válido
   */
  function definirErro(input, errorEl, mensagem) {
    errorEl.textContent = mensagem;

    if (mensagem) {
      input.classList.add('error');
      input.classList.remove('success');
      return false;
    } else {
      input.classList.remove('error');
      input.classList.add('success');
      return true;
    }
  }

  function validarNome() {
    const erro = $('#erroNome');
    const valor = inputNome.value.trim();

    if (!valor) {
      return definirErro(inputNome, erro, 'Nome é obrigatório.');
    }
    if (valor.length < 3) {
      return definirErro(inputNome, erro, 'Nome deve ter pelo menos 3 caracteres.');
    }
    return definirErro(inputNome, erro, '');
  }

  function validarEmail() {
    const erro = $('#erroEmail');
    const valor = inputEmail.value.trim();
    // Regex básica mas funcional para e-mail
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!valor) {
      return definirErro(inputEmail, erro, 'E-mail é obrigatório.');
    }
    if (!regexEmail.test(valor)) {
      return definirErro(inputEmail, erro, 'Insira um e-mail válido (ex: ana@email.com).');
    }
    return definirErro(inputEmail, erro, '');
  }

  function validarSenha() {
    const erro = $('#erroSenha');
    const valor = inputSenha.value;

    if (!valor) {
      return definirErro(inputSenha, erro, 'Senha é obrigatória.');
    }
    if (valor.length < 6) {
      return definirErro(inputSenha, erro, `Senha muito curta: ${valor.length}/6 caracteres mínimos.`);
    }
    return definirErro(inputSenha, erro, '');
  }

  /* ── Validação em tempo real (ao sair do campo) ── */
  inputNome.addEventListener('blur', validarNome);
  inputEmail.addEventListener('blur', validarEmail);
  inputSenha.addEventListener('input', validarSenha);

  /* ── Indicador de força de senha em tempo real ── */
  inputSenha.addEventListener('input', () => {
    const hint = $('#senhaHint');
    const len  = inputSenha.value.length;

    if (len === 0) {
      hint.textContent = 'Mínimo 6 caracteres';
      hint.style.color = '';
    } else if (len < 6) {
      hint.textContent = `${len}/6 caracteres`;
      hint.style.color = 'var(--clr-pink)';
    } else if (len < 10) {
      hint.textContent = '✓ Senha boa';
      hint.style.color = 'var(--clr-cyan)';
    } else {
      hint.textContent = '✓✓ Senha forte!';
      hint.style.color = 'var(--clr-cyan)';
    }
  });

  /* ── Submissão do formulário ── */
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Valida todos os campos
    const nomeValido  = validarNome();
    const emailValido = validarEmail();
    const senhaValida = validarSenha();

    if (!nomeValido || !emailValido || !senhaValida) {
      // Encontra o primeiro campo inválido e foca
      [inputNome, inputEmail, inputSenha].find(el => el.classList.contains('error'))?.focus();
      mostrarErroFormulario('⚠️ Corrija os campos destacados antes de continuar.');
      return;
    }

    // Simula estado de carregamento no botão
    submitBtn.disabled = true;
    submitText.textContent = 'Processando...';
    submitBtn.style.opacity = '0.75';

    // Simula chamada de API (setTimeout como placeholder)
    await new Promise(resolve => setTimeout(resolve, 1800));

    // Restaura botão
    submitBtn.disabled = false;
    submitBtn.style.opacity = '';
    submitText.textContent = 'Garantir Meu Acesso Beta';

    // Exibe mensagem de sucesso
    mostrarSucessoFormulario(
      `🎉 Cadastro realizado com sucesso! Boas-vindas ao beta, ${inputNome.value.trim().split(' ')[0]}!`
    );

    mostrarToast('✅ Cadastro realizado! Verifique seu e-mail.', 'success');

    // Limpa o formulário
    form.reset();
    [inputNome, inputEmail, inputSenha].forEach(el => {
      el.classList.remove('success', 'error');
    });
    $('#senhaHint').textContent = 'Mínimo 6 caracteres';
    $('#senhaHint').style.color = '';
  });

  /* ── Helpers para feedback do formulário ── */

  function mostrarSucessoFormulario(mensagem) {
    feedback.textContent = mensagem;
    feedback.className = 'form-feedback success';
    feedback.hidden = false;
    feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function mostrarErroFormulario(mensagem) {
    feedback.textContent = mensagem;
    feedback.className = 'form-feedback error';
    feedback.hidden = false;
  }
})();

/* ═══════════════════════════════════════════════════════════════
   10. HERO CTA — BOTÃO "EXPERIMENTAR AGORA"
═══════════════════════════════════════════════════════════════ */
(function iniciarHeroCTA() {
  const botaoCTA = $('#heroCta');
  if (!botaoCTA) return;

  botaoCTA.addEventListener('click', () => {
    // Rola até o formulário de cadastro
    const secaoContato = document.getElementById('contato');
    if (secaoContato) {
      const topo = secaoContato.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: topo, behavior: 'smooth' });
    }

    // Efeito de ripple no botão
    efeitorRipple(botaoCTA);

    // Toast de boas-vindas
    setTimeout(() => {
      mostrarToast('👋 Cadastre-se para acesso beta gratuito!', 'success', 3000);
    }, 600);
  });

  /**
   * Cria efeito de ripple (onda) em um elemento botão.
   * @param {HTMLElement} elemento
   */
  function efeitorRipple(elemento) {
    const ripple = document.createElement('span');
    const rect   = elemento.getBoundingClientRect();

    Object.assign(ripple.style, {
      position:     'absolute',
      borderRadius: '50%',
      background:   'rgba(255,255,255,0.3)',
      width:        '0px',
      height:       '0px',
      left:         `${rect.width / 2}px`,
      top:          `${rect.height / 2}px`,
      transform:    'translate(-50%, -50%)',
      animation:    'rippleEffect 0.6s ease-out forwards',
    });

    // Garante posicionamento relativo
    elemento.style.position = 'relative';
    elemento.style.overflow = 'hidden';
    elemento.appendChild(ripple);

    setTimeout(() => ripple.remove(), 700);
  }

  // Injeta keyframe do ripple no head
  if (!document.getElementById('rippleStyle')) {
    const style = document.createElement('style');
    style.id = 'rippleStyle';
    style.textContent = `
      @keyframes rippleEffect {
        from { width: 0px; height: 0px; opacity: 1; }
        to   { width: 220px; height: 220px; opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
})();

/* ═══════════════════════════════════════════════════════════════
   11. CURSOR PERSONALIZADO (desktop only)
═══════════════════════════════════════════════════════════════ */
(function iniciarCursorCustom() {
  // Apenas desktop (dispositivos sem touch)
  if (window.matchMedia('(hover: none)').matches) return;

  const cursor = document.createElement('div');
  cursor.id = 'customCursor';

  Object.assign(cursor.style, {
    position:     'fixed',
    width:        '12px',
    height:       '12px',
    borderRadius: '50%',
    background:   'var(--clr-purple)',
    pointerEvents:'none',
    zIndex:       '9999',
    transition:   'transform 0.15s ease, opacity 0.2s ease',
    transform:    'translate(-50%, -50%)',
    mixBlendMode: 'screen',
    opacity:      '0',
  });

  document.body.appendChild(cursor);

  let rafId;

  document.addEventListener('mousemove', (e) => {
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      cursor.style.left    = `${e.clientX}px`;
      cursor.style.top     = `${e.clientY}px`;
      cursor.style.opacity = '0.7';
    });
  });

  // Aumenta ao passar em botões/links
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('a, button, .feature-card, .stat-card')) {
      cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
      cursor.style.opacity   = '0.4';
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('a, button, .feature-card, .stat-card')) {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      cursor.style.opacity   = '0.7';
    }
  });

  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
  });
})();

/* ═══════════════════════════════════════════════════════════════
   INICIALIZAÇÃO — LOG DE BOAS-VINDAS
═══════════════════════════════════════════════════════════════ */
console.log('%cJOVI LensAI 🔮', 'color: #9b4dff; font-size: 1.4rem; font-weight: bold;');
console.log('%cProjeto FIAP Sprint 2 — Web Development', 'color: #00f0d4; font-size: 0.9rem;');
console.log('%cTodos os módulos carregados com sucesso.', 'color: #8a7aaa; font-size: 0.8rem;');
