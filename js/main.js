const defaultPhone='18293317855';document.querySelectorAll('.whatsapp').forEach(a=>{const message=a.dataset.message||'Hola, deseo información sobre Summer Work Al.';const phone=a.dataset.phone||defaultPhone;a.href=`https://wa.me/${phone}?text=${encodeURIComponent(message)}`;a.target='_blank';a.rel='noopener noreferrer';if(!a.querySelector('.whatsapp-icon')){const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');icon.setAttribute('class','whatsapp-icon');icon.setAttribute('viewBox','0 0 32 32');icon.setAttribute('aria-hidden','true');icon.setAttribute('focusable','false');icon.innerHTML='<path d="M16 3.1a12.2 12.2 0 0 0-10.4 18.5l-1.5 5.1 5.3-1.4A12.2 12.2 0 1 0 16 3.1Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.4 9.2c-.3-.6-.6-.6-.9-.6h-.8c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.6 1.5 3.8c.2.3 2.6 4.2 6.4 5.3 3.1.9 3.8.7 4.5.6.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.7.2-1.9-.1-.2-.4-.3-.8-.5l-2.6-1.2c-.4-.2-.7-.2-1 .2l-1.1 1.3c-.2.3-.5.3-.9.1-.4-.2-1.8-.7-3.4-2.1-1.3-1.2-2.1-2.6-2.4-3-.2-.4 0-.6.2-.8l.8-.9c.2-.2.3-.4.4-.7.1-.3 0-.5-.1-.7l-1.2-2.7Z" fill="currentColor"/>';a.prepend(icon)}});const toggle=document.querySelector('#menuToggle'),close=document.querySelector('#menuClose'),drawer=document.querySelector('#drawer'),backdrop=document.querySelector('#backdrop');function setMenu(open){drawer.classList.toggle('open',open);backdrop.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));document.body.style.overflow=open?'hidden':''}toggle.addEventListener('click',()=>setMenu(true));close.addEventListener('click',()=>setMenu(false));backdrop.addEventListener('click',()=>setMenu(false));drawer.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

const heroSlides = document.querySelectorAll('.hero__slide');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let activeHeroSlide = 0;

if (heroSlides.length > 1 && !reducedMotion.matches) {
  window.setInterval(() => {
    heroSlides[activeHeroSlide].classList.remove('is-active');
    activeHeroSlide = (activeHeroSlide + 1) % heroSlides.length;
    heroSlides[activeHeroSlide].classList.add('is-active');
  }, 6000);
}

const homeStats = document.querySelector('#destinos .stats-grid');
const homeCounters = homeStats?.querySelectorAll('[data-count-up]');

function animateCounter(counter) {
  const target = Number(counter.dataset.count);
  const digits = Number(counter.dataset.countDigits || 0);
  const suffix = counter.dataset.countSuffix || '';
  const formatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
  const duration = 1800;
  let startTime;

  function renderCount(value) {
    const formatted = formatter.format(Math.floor(value)).padStart(digits, '0');
    counter.textContent = `${formatted}${suffix}`;
  }

  function tick(timestamp) {
    startTime ??= timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const easedProgress = 1 - (1 - progress) ** 3;

    renderCount(target * easedProgress);

    if (progress < 1) {
      window.requestAnimationFrame(tick);
    }
  }

  renderCount(0);
  window.requestAnimationFrame(tick);
}

if (homeStats && homeCounters?.length && !reducedMotion.matches) {
  if ('IntersectionObserver' in window) {
    const statsObserver = new IntersectionObserver((entries, observer) => {
      if (entries.some(entry => entry.isIntersecting)) {
        homeCounters.forEach(animateCounter);
        observer.disconnect();
      }
    }, { threshold: 0.25 });

    statsObserver.observe(homeStats);
  } else {
    homeCounters.forEach(animateCounter);
  }
}

document.querySelectorAll('[data-submission-form]').forEach(form => {
  form.addEventListener('submit', async event => {
    event.preventDefault();

    const status = form.querySelector('[data-form-status]');
    const submitButton = form.querySelector('button[type="submit"]');
    const idleLabel = submitButton.textContent;

    status.textContent = '';
    status.removeAttribute('data-state');
    submitButton.disabled = true;
    submitButton.textContent = 'Enviando…';

    try {
      const response = await fetch(form.action, {
        method: form.method.toUpperCase(),
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();

      if (!response.ok || result.success !== true) {
        throw new Error(result.message || `El servidor respondió con ${response.status}.`);
      }

      form.reset();
      status.dataset.state = 'success';
      status.textContent = 'Gracias. Recibimos tu solicitud y nos pondremos en contacto contigo.';
    } catch (error) {
      console.error('No se pudo enviar el formulario.', error);
      status.dataset.state = 'error';
      status.textContent = 'No pudimos enviar tu solicitud. Intenta de nuevo o contáctanos por WhatsApp.';
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = idleLabel;
    }
  });
});
