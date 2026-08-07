/**
 * CODEINTEGRAÇÕES - SCRIPT.JS (CORRIGIDO)
 * Funcionalidades Interativas e Validações
 */

document.addEventListener('DOMContentLoaded', function () {
  // ==========================================
  // 1. INICIALIZAÇÃO E SELETORES
  // ==========================================
  const header = document.getElementById('main-header');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const formFeedback = document.getElementById('form-feedback');
  const contactModal = document.getElementById('contact-modal');
  const modalTriggers = document.querySelectorAll('.contact-modal-trigger, a[href="#contato"]');
  const modalCloseButtons = document.querySelectorAll('[data-modal-close]');
  const whatsappSubmit = document.getElementById('whatsapp-submit');
  const projectGalleryModal = document.getElementById('project-gallery-modal');
  const projectGalleryTitle = document.getElementById('project-gallery-title');
  const projectGalleryImage = document.getElementById('project-gallery-image');
  const projectGalleryCaption = document.getElementById('project-gallery-caption');
  const projectGalleryCounter = document.getElementById('project-gallery-counter');
  const projectGalleryPrev = document.getElementById('project-gallery-prev');
  const projectGalleryNext = document.getElementById('project-gallery-next');
  const projectGalleryTriggers = document.querySelectorAll('.project-view-btn');
  const projectGalleryCloseButtons = document.querySelectorAll('[data-project-modal-close]');
  let activeProjectGallery = null;
  let activeGalleryIndex = 0;
  let lastFocusedElement = null;

  const projectGalleries = {
    'gerencia-buffet': {
      title: 'Gerencia Buffet',
      slides: [
        {
          src: 'assets/projetos/gerencia-buffet/print1GerenciaBuffet.png',
          alt: 'Gerencia Buffet - visão geral do painel',
          caption: 'Visão geral com resumo de eventos e indicadores financeiros.'
        },
        {
          src: 'assets/projetos/gerencia-buffet/print2GerenciaBuffet.png',
          alt: 'Gerencia Buffet - calendário de eventos',
          caption: 'Calendário mensal para organização da agenda e compromissos.'
        }
      ]
    },
    'erp-advocacia': {
      title: 'ERP Advocacia',
      slides: [
        {
          src: 'assets/projetos/erp-advocacia/print1LucianaAdvocacia.png',
          alt: 'ERP Advocacia - dashboard do escritório',
          caption: 'Painel executivo com resumo de clientes, processos, compromissos e saldo em aberto.'
        },
        {
          src: 'assets/projetos/erp-advocacia/print2LucianaAdvocacia.png',
          alt: 'ERP Advocacia - listagem de clientes',
          caption: 'Tela de clientes com busca por nome ou CPF e ações rápidas de edição e exclusão.'
        },
        {
          src: 'assets/projetos/erp-advocacia/print3LucianaAdvocacia.png',
          alt: 'ERP Advocacia - gestão de processos',
          caption: 'Gestão de processos com listagem por cliente, quantidade de casos e acesso direto.'
        },
        {
          src: 'assets/projetos/erp-advocacia/print4LucianaAdvocacia.png',
          alt: 'ERP Advocacia - agenda jurídica',
          caption: 'Agenda jurídica em calendário com prazos, audiências e compromissos organizados por data.'
        },
        {
          src: 'assets/projetos/erp-advocacia/print5LucianaAdvocacia.png',
          alt: 'ERP Advocacia - contas a receber',
          caption: 'Módulo financeiro com controle de vencimentos, status de pagamento e parcelas em aberto.'
        },
        {
          src: 'assets/projetos/erp-advocacia/print6LucianaAdvocacia.png',
          alt: 'ERP Advocacia - biblioteca de modelos jurídicos',
          caption: 'Biblioteca de modelos por área do direito para acelerar a rotina jurídica.'
        }
      ]
    },
    'landing-page-euler': {
      title: 'Euler Passos Buffet',
      slides: [
        {
          src: 'assets/projetos/landing-page-euler/landing1.png',
          alt: 'Euler Passos Buffet - início da landing page',
          caption: 'Página inicial com apresentação do buffet e chamadas para orçamento.'
        },
        {
          src: 'assets/projetos/landing-page-euler/landing2.png',
          alt: 'Euler Passos Buffet - apresentação dos serviços',
          caption: 'Seção de apresentação dos serviços e diferenciais da empresa.'
        },
        {
          src: 'assets/projetos/landing-page-euler/landing3.png',
          alt: 'Euler Passos Buffet - opções de cardápio',
          caption: 'Apresentação visual das opções de cardápio para eventos.'
        },
        {
          src: 'assets/projetos/landing-page-euler/landing4.png',
          alt: 'Euler Passos Buffet - detalhes dos cardápios',
          caption: 'Detalhes dos serviços e cardápios oferecidos pelo buffet.'
        },
        {
          src: 'assets/projetos/landing-page-euler/landing5.png',
          alt: 'Euler Passos Buffet - galeria de eventos',
          caption: 'Galeria para apresentar eventos, estrutura e experiências realizadas.'
        },
        {
          src: 'assets/projetos/landing-page-euler/landing6.png',
          alt: 'Euler Passos Buffet - contato e orçamento',
          caption: 'Seção de contato com acesso rápido aos canais de orçamento.'
        }
      ]
    }
  };

  // ==========================================
  // MODAL DO FORMULÁRIO
  // ==========================================
  function openContactModal() {
    if (!contactModal) return;
    lastFocusedElement = document.activeElement;
    contactModal.classList.add('is-open');
    contactModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    window.setTimeout(() => document.getElementById('nome')?.focus(), 320);
  }

  function closeContactModal() {
    if (!contactModal) return;
    contactModal.classList.remove('is-open');
    contactModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
  }

  function renderProjectSlide() {
    if (!activeProjectGallery || !projectGalleryImage || !projectGalleryCaption || !projectGalleryCounter) return;

    const slide = activeProjectGallery.slides[activeGalleryIndex];
    projectGalleryImage.src = slide.src;
    projectGalleryImage.alt = slide.alt;
    projectGalleryCaption.textContent = slide.caption;
    projectGalleryCounter.textContent = `${activeGalleryIndex + 1} / ${activeProjectGallery.slides.length}`;
  }

  function openProjectGallery(projectKey) {
    if (!projectGalleryModal || !projectGalleryTitle) return;
    const selectedProject = projectGalleries[projectKey];
    if (!selectedProject || !selectedProject.slides.length) return;

    lastFocusedElement = document.activeElement;
    activeProjectGallery = selectedProject;
    activeGalleryIndex = 0;
    projectGalleryTitle.textContent = selectedProject.title;
    renderProjectSlide();
    projectGalleryModal.classList.add('is-open');
    projectGalleryModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    window.setTimeout(() => projectGalleryNext?.focus(), 260);
  }

  function closeProjectGallery() {
    if (!projectGalleryModal) return;
    projectGalleryModal.classList.remove('is-open');
    projectGalleryModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    activeProjectGallery = null;
    if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
  }

  function moveProjectSlide(step) {
    if (!activeProjectGallery) return;
    const total = activeProjectGallery.slides.length;
    activeGalleryIndex = (activeGalleryIndex + step + total) % total;
    renderProjectSlide();
  }

  modalTriggers.forEach((trigger) => {
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-controls', 'contact-modal');
    trigger.addEventListener('click', function (event) {
      event.preventDefault();
      openContactModal();
    });
  });
  modalCloseButtons.forEach((button) => button.addEventListener('click', closeContactModal));
  projectGalleryTriggers.forEach((trigger) => {
    trigger.addEventListener('click', function () {
      const projectKey = trigger.getAttribute('data-project-key');
      if (!projectKey) return;
      openProjectGallery(projectKey);
    });
  });
  projectGalleryCloseButtons.forEach((button) => button.addEventListener('click', closeProjectGallery));
  projectGalleryPrev?.addEventListener('click', () => moveProjectSlide(-1));
  projectGalleryNext?.addEventListener('click', () => moveProjectSlide(1));

  document.addEventListener('keydown', (event) => {
    if (!contactModal?.classList.contains('is-open')) return;

    if (event.key === 'Escape') {
      closeContactModal();
      return;
    }

    if (event.key === 'Tab') {
      const focusable = [...contactModal.querySelectorAll('button, a[href], input, textarea, [tabindex]:not([tabindex="-1"])')]
        .filter((element) => !element.disabled && element.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  document.addEventListener('keydown', (event) => {
    if (!projectGalleryModal?.classList.contains('is-open')) return;

    if (event.key === 'Escape') {
      closeProjectGallery();
      return;
    }

    if (event.key === 'ArrowRight') {
      moveProjectSlide(1);
      return;
    }

    if (event.key === 'ArrowLeft') {
      moveProjectSlide(-1);
    }
  });

  // ==========================================
  // 2. NAVEGAÇÃO RESPONSIVA (MOBILE MENU)
  // ==========================================
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', function () {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';

      this.setAttribute('aria-expanded', String(!isExpanded));

      if (isExpanded) {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('mobile-menu-active');
        this.innerHTML = '<i data-lucide="menu" class="w-6 h-6"></i>';
      } else {
        mobileMenu.classList.remove('hidden');
        mobileMenu.classList.add('mobile-menu-active');
        this.innerHTML = '<i data-lucide="x" class="w-6 h-6"></i>';
      }

      if (typeof lucide !== 'undefined' && lucide?.createIcons) {
        lucide.createIcons();
      }
    });

    // Fechar menu ao clicar em links (mobile)
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('mobile-menu-active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileMenuBtn.innerHTML = '<i data-lucide="menu" class="w-6 h-6"></i>';
        if (typeof lucide !== 'undefined' && lucide?.createIcons) lucide.createIcons();
      });
    });
  }

  // ==========================================
  // 3. HEADER SCROLL EFFECT
  // ==========================================
  window.addEventListener('scroll', function () {
    const currentScroll = window.pageYOffset || 0;

    if (!header) return;

    if (currentScroll > 50) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  });

  // ==========================================
  // 4. MÁSCARA DE TELEFONE (BR)
  // (XX) XXXXX-XXXX ou (XX) XXXX-XXXX
  // ==========================================
  const telefoneInput = document.getElementById('telefone');

  function formatPhoneBR(raw) {
    const digits = String(raw || '').replace(/\D/g, '').slice(0, 11); // limita a 11 dígitos
    const ddd = digits.slice(0, 2);
    const rest = digits.slice(2);

    if (!digits.length) return '';

    // 11 dígitos: celular (9xxxx-xxxx), 10 dígitos: fixo (xxxx-xxxx)
    if (rest.length >= 9) {
      const part1 = rest.slice(0, 5);
      const part2 = rest.slice(5, 9);
      return `(${ddd}) ${part1}${part2 ? '-' + part2 : ''}`;
    } else {
      const part1 = rest.slice(0, 4);
      const part2 = rest.slice(4, 8);
      return `(${ddd}) ${part1}${part2 ? '-' + part2 : ''}`.trim();
    }
  }

  if (telefoneInput) {
    telefoneInput.addEventListener('input', function (e) {
      const el = e.target;
      el.value = formatPhoneBR(el.value);
    });

    // melhora experiência ao colar
    telefoneInput.addEventListener('paste', function (e) {
      e.preventDefault();
      const text = (e.clipboardData || window.clipboardData).getData('text');
      telefoneInput.value = formatPhoneBR(text);
    });
  }

  // ==========================================
  // 5. VALIDAÇÃO DE FORMULÁRIO
  // ==========================================
  if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      clearErrors();
      hideFeedback();

      const nomeEl = document.getElementById('nome');
      const emailEl = document.getElementById('email');
      const telEl = document.getElementById('telefone');
      const msgEl = document.getElementById('mensagem');
      const privacyEl = document.getElementById('privacy-check');

      const formData = {
        nome: (nomeEl?.value || '').trim(),
        email: (emailEl?.value || '').trim(),
        telefone: (telEl?.value || '').trim(),
        mensagem: (msgEl?.value || '').trim(),
        privacy: Boolean(privacyEl?.checked),
        timestamp: new Date().toISOString(),
        source: window.location.href,
        userAgent: navigator.userAgent
      };

      let hasError = false;

      if (formData.nome.length < 2) {
        showError('nome', 'Por favor, informe seu nome completo.');
        hasError = true;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        showError('email', 'Por favor, informe um e-mail válido.');
        hasError = true;
      }

      // valida por dígitos (10 ou 11 com DDD)
      const phoneDigits = formData.telefone.replace(/\D/g, '');
      if (!(phoneDigits.length === 10 || phoneDigits.length === 11)) {
        showError('telefone', 'Por favor, informe um telefone válido com DDD.');
        hasError = true;
      }

      if (formData.mensagem.length < 10) {
        showError('mensagem', 'Por favor, escreva uma mensagem mais detalhada (mínimo 10 caracteres).');
        hasError = true;
      }

      if (!formData.privacy) {
        showPrivacyError('Você precisa aceitar a política de privacidade para continuar.');
        hasError = true;
      }

      if (hasError) {
        showFeedback('error', 'Por favor, corrija os campos destacados acima.');
        return;
      }

      if (submitBtn) {
        submitBtn.classList.add('btn-loading');
        submitBtn.disabled = true;
      }

      try {
        saveToLocalStorage(formData);

        // Simular delay de rede (remover em produção real)
        await new Promise((resolve) => setTimeout(resolve, 1500));

        showFeedback('success', 'Mensagem enviada com sucesso! Entraremos em contato em breve.');
        contactForm.reset();
      } catch (error) {
        console.error('Erro:', error);
        showFeedback('error', 'Ocorreu um erro ao enviar. Tente novamente ou contate-nos pelo WhatsApp.');
      } finally {
        if (submitBtn) {
          submitBtn.classList.remove('btn-loading');
          submitBtn.disabled = false;
        }
      }
    });
  }

  // Envio direto pelo WhatsApp com os dados preenchidos no formulário.
  if (whatsappSubmit && contactForm) {
    whatsappSubmit.addEventListener('click', function () {
      clearErrors();
      hideFeedback();

      const nome = (document.getElementById('nome')?.value || '').trim();
      const email = (document.getElementById('email')?.value || '').trim();
      const telefone = (document.getElementById('telefone')?.value || '').trim();
      const mensagem = (document.getElementById('mensagem')?.value || '').trim();
      const privacy = Boolean(document.getElementById('privacy-check')?.checked);
      let hasError = false;

      if (nome.length < 2) { showError('nome', 'Por favor, informe seu nome completo.'); hasError = true; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showError('email', 'Por favor, informe um e-mail válido.'); hasError = true; }
      if (![10, 11].includes(telefone.replace(/\D/g, '').length)) { showError('telefone', 'Por favor, informe um telefone válido com DDD.'); hasError = true; }
      if (mensagem.length < 10) { showError('mensagem', 'Por favor, escreva uma mensagem mais detalhada (mínimo 10 caracteres).'); hasError = true; }
      if (!privacy) { showPrivacyError('Você precisa aceitar a política de privacidade para continuar.'); hasError = true; }

      if (hasError) {
        showFeedback('error', 'Preencha os campos destacados antes de abrir o WhatsApp.');
        contactModal?.querySelector('.error-message:not(.hidden)')?.closest('.form-group')?.querySelector('input, textarea')?.focus();
        return;
      }

      const text = [
        'Olá, CodePI! Gostaria de conversar sobre um projeto.',
        '',
        `Nome: ${nome}`,
        `E-mail: ${email}`,
        `Telefone: ${telefone}`,
        '',
        `Mensagem: ${mensagem}`
      ].join('\n');

      saveToLocalStorage({ nome, email, telefone, mensagem, privacy, timestamp: new Date().toISOString(), source: 'WhatsApp' });
      window.open(`https://wa.me/5561982074534?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    });
  }

  // ==========================================
  // 6. FUNÇÕES AUXILIARES
  // ==========================================
  function getErrorSpan(field) {
    if (!field) return null;
    const group = field.closest('.form-group');
    if (!group) return null;
    return group.querySelector('.error-message');
  }

  function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (!field) return;

    const errorSpan = getErrorSpan(field);

    field.classList.add('border-red-500', 'focus:border-red-500', 'focus:ring-red-200');
    field.classList.remove('border-gray-300', 'focus:border-primary', 'focus:ring-primary/20');

    if (errorSpan) {
      errorSpan.textContent = message;
      errorSpan.classList.remove('hidden');
    }
  }

  function showPrivacyError(message) {
    const privacyEl = document.getElementById('privacy-check');
    if (!privacyEl) return;

    const group = privacyEl.closest('.form-group');
    const errorSpan = group ? group.querySelector('.error-message') : null;

    if (errorSpan) {
      errorSpan.textContent = message;
      errorSpan.classList.remove('hidden');
    }
  }

  function clearErrors() {
    // Limpa estilos de erro em inputs
    const fields = document.querySelectorAll('#contact-form input, #contact-form textarea, #contact-form select');
    fields.forEach((field) => {
      field.classList.remove('border-red-500', 'focus:border-red-500', 'focus:ring-red-200');
      field.classList.add('border-gray-300', 'focus:border-primary', 'focus:ring-primary/20');
    });

    // Esconde mensagens de erro
    const errors = document.querySelectorAll('#contact-form .error-message');
    errors.forEach((span) => {
      span.classList.add('hidden');
      // não apago o texto para evitar “layout shift” se você usa altura fixa; se quiser:
      // span.textContent = '';
    });
  }

  function showFeedback(type, message) {
    if (!formFeedback) return;

    formFeedback.classList.remove('hidden');
    formFeedback.textContent = message;

    // classes de estado (ajuste para o seu CSS/Tailwind)
    formFeedback.classList.remove('text-red-600', 'text-green-600');
    if (type === 'success') {
      formFeedback.classList.add('text-green-600');
    } else {
      formFeedback.classList.add('text-red-600');
    }
  }

  function hideFeedback() {
    if (!formFeedback) return;
    formFeedback.classList.add('hidden');
    formFeedback.textContent = '';
    formFeedback.classList.remove('text-red-600', 'text-green-600');
  }

  function saveToLocalStorage(payload) {
    const KEY = 'codeintegrações_leads';
    const leads = JSON.parse(localStorage.getItem(KEY) || '[]');
    leads.push(payload);
    localStorage.setItem(KEY, JSON.stringify(leads));
  }

  // ==========================================
  // 7. Intersection Observer (opcional)
  // (mantive aqui um esqueleto seguro, caso você use classes .reveal)
  // ==========================================
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => io.observe(el));
  }

  // ==========================================
  // 8. MANIPULAÇÃO DE CARDS DE PROJETOS
  // Efeitos de hover e animações
  // ==========================================
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach((card) => {
    // Adiciona efeito suave de entrada
    card.classList.add('animate-fade-in-up');
    
    // Anima ícones quando as imagens estão visíveis
    const img = card.querySelector('img');
    if (img) {
      img.addEventListener('load', function() {
        img.classList.add('loaded');
      });
    }
    
    // Suporte para botões de visualização
    const viewBtn = card.querySelector('.project-view-btn');
    if (viewBtn) {
      viewBtn.addEventListener('click', function(e) {
        e.preventDefault();
      });
    }
  });

  // Intersection Observer para animação de entrada dos cards
  if ('IntersectionObserver' in window) {
    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            // Adiciona delay para efeito em cascata
            entry.target.style.animationDelay = `${index * 100}ms`;
            entry.target.classList.add('animate-fade-in-up');
            cardObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    projectCards.forEach((card) => cardObserver.observe(card));
  }
});
