/**
 * CODEINTEGRAÇÕES - SCRIPT.JS
 * Funcionalidades Interativas — Dark Mode Futurista
 * 
 * Sistemas:
 * 1. Partículas (Canvas hero)
 * 2. GSAP ScrollTrigger (reveal animations)
 * 3. Contadores animados
 * 4. Typing effect
 * 5. Tilt 3D (cards)
 * 6. Header glass on scroll
 * 7. Modal / Formulário / Galeria (preservado)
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
  // 2. PARTICLE SYSTEM (Hero Canvas)
  // Constellation effect with glowing particles
  // ==========================================
  const canvas = document.getElementById('hero-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animId;
    const PARTICLE_COUNT = 80;
    const CONNECTION_DIST = 120;
    let mouse = { x: -1000, y: -1000 };

    function resizeCanvas() {
      const section = canvas.closest('section');
      if (!section) return;
      canvas.width = section.offsetWidth;
      canvas.height = section.offsetHeight;
    }

    function createParticles() {
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 2 + 0.5,
          opacity: Math.random() * 0.5 + 0.2,
          color: Math.random() > 0.5 ? '0, 240, 255' : '168, 85, 247'
        });
      }
    }

    function drawParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DIST) {
            const opacity = (1 - dist / CONNECTION_DIST) * 0.15;
            ctx.strokeStyle = `rgba(0, 240, 255, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw & update particles
      for (const p of particles) {
        // Mouse interaction
        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mDist < 150) {
          const force = (150 - mDist) / 150;
          p.vx += (mdx / mDist) * force * 0.3;
          p.vy += (mdy / mDist) * force * 0.3;
        }

        // Friction
        p.vx *= 0.99;
        p.vy *= 0.99;

        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        // Draw glow
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
        gradient.addColorStop(0, `rgba(${p.color}, ${p.opacity})`);
        gradient.addColorStop(1, `rgba(${p.color}, 0)`);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
        ctx.fill();

        // Draw core
        ctx.fillStyle = `rgba(${p.color}, ${p.opacity + 0.3})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(drawParticles);
    }

    // Mouse tracking for particle interaction
    const heroSection = canvas.closest('section');
    if (heroSection) {
      heroSection.addEventListener('mousemove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
      });
      heroSection.addEventListener('mouseleave', () => {
        mouse.x = -1000;
        mouse.y = -1000;
      });
    }

    resizeCanvas();
    createParticles();
    drawParticles();

    window.addEventListener('resize', () => {
      resizeCanvas();
      createParticles();
    });
  }

  // ==========================================
  // 3. TYPING EFFECT (Hero H1)
  // ==========================================
  const typingTarget = document.getElementById('typing-target');
  if (typingTarget) {
    const words = ['Soluções Digitais', 'Automações n8n', 'Sistemas Web', 'Landing Pages'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function typeEffect() {
      const currentWord = words[wordIndex];

      if (isDeleting) {
        typingTarget.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
      } else {
        typingTarget.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 120;
      }

      if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000; // Pause at end
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 400; // Pause before next word
      }

      setTimeout(typeEffect, typeSpeed);
    }

    // Start typing after a small delay
    setTimeout(typeEffect, 1500);
  }

  // ==========================================
  // 4. COUNTER ANIMATION (Stats Section)
  // ==========================================
  const counters = document.querySelectorAll('[data-counter]');
  let countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;

    counters.forEach((counter) => {
      const target = parseInt(counter.getAttribute('data-counter'), 10);
      const suffix = counter.getAttribute('data-suffix') || '';
      const duration = 2000;
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);

        counter.textContent = current + suffix;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      }

      requestAnimationFrame(updateCounter);
    });
  }

  // Observe counters entering viewport
  if (counters.length && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounters();
            counterObserver.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    counters.forEach((el) => counterObserver.observe(el));
  }

  // ==========================================
  // 5. TILT 3D EFFECT (Service Cards)
  // ==========================================
  const tiltCards = document.querySelectorAll('.tilt-card');
  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });

  // ==========================================
  // 6. SCROLL REVEAL ANIMATIONS
  // Using IntersectionObserver + GSAP if available
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  if (revealElements.length && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  // GSAP ScrollTrigger enhancements (if GSAP is loaded)
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Parallax orbs in hero
    gsap.utils.toArray('.hero-orb').forEach((orb) => {
      gsap.to(orb, {
        y: () => Math.random() * 100 - 50,
        scrollTrigger: {
          trigger: orb.closest('section'),
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      });
    });

    // Smooth header opacity
    gsap.to('#main-header', {
      scrollTrigger: {
        trigger: 'body',
        start: '50px top',
        end: '100px top',
        scrub: true,
        onEnter: () => header?.classList.add('header-scrolled'),
        onLeaveBack: () => header?.classList.remove('header-scrolled')
      }
    });

    // Stagger animation for service cards
    gsap.utils.toArray('.stagger-children').forEach((container) => {
      const children = container.children;
      ScrollTrigger.create({
        trigger: container,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          gsap.fromTo(
            children,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' }
          );
        }
      });
    });

    // Parallax for tech-visual
    const techVisual = document.querySelector('.tech-visual');
    if (techVisual) {
      gsap.to(techVisual, {
        y: -20,
        scrollTrigger: {
          trigger: techVisual,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      });
    }
  }

  // ==========================================
  // 7. HEADER SCROLL EFFECT (fallback if no GSAP)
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
  // 8. MODAL DO FORMULÁRIO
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
  // 9. NAVEGAÇÃO RESPONSIVA (MOBILE MENU)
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
  // 10. MÁSCARA DE TELEFONE (BR)
  // ==========================================
  const telefoneInput = document.getElementById('telefone');

  function formatPhoneBR(raw) {
    const digits = String(raw || '').replace(/\D/g, '').slice(0, 11);
    const ddd = digits.slice(0, 2);
    const rest = digits.slice(2);

    if (!digits.length) return '';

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

    telefoneInput.addEventListener('paste', function (e) {
      e.preventDefault();
      const text = (e.clipboardData || window.clipboardData).getData('text');
      telefoneInput.value = formatPhoneBR(text);
    });
  }

  // ==========================================
  // 11. VALIDAÇÃO DE FORMULÁRIO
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
  // 12. FUNÇÕES AUXILIARES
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
    field.classList.remove('border-white/10', 'focus:border-neon-cyan', 'focus:ring-neon-cyan/20');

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
    const fields = document.querySelectorAll('#contact-form input, #contact-form textarea, #contact-form select');
    fields.forEach((field) => {
      field.classList.remove('border-red-500', 'focus:border-red-500', 'focus:ring-red-200');
      field.classList.add('border-white/10', 'focus:border-neon-cyan', 'focus:ring-neon-cyan/20');
    });

    const errors = document.querySelectorAll('#contact-form .error-message');
    errors.forEach((span) => {
      span.classList.add('hidden');
    });
  }

  function showFeedback(type, message) {
    if (!formFeedback) return;

    formFeedback.classList.remove('hidden');
    formFeedback.textContent = message;

    formFeedback.classList.remove('text-red-400', 'text-green-400');
    if (type === 'success') {
      formFeedback.classList.add('text-green-400');
    } else {
      formFeedback.classList.add('text-red-400');
    }
  }

  function hideFeedback() {
    if (!formFeedback) return;
    formFeedback.classList.add('hidden');
    formFeedback.textContent = '';
    formFeedback.classList.remove('text-red-400', 'text-green-400');
  }

  function saveToLocalStorage(payload) {
    const KEY = 'codeintegrações_leads';
    const leads = JSON.parse(localStorage.getItem(KEY) || '[]');
    leads.push(payload);
    localStorage.setItem(KEY, JSON.stringify(leads));
  }

  // ==========================================
  // 13. SMOOTH SCROLL ENHANCEMENT
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    });
  });
});
