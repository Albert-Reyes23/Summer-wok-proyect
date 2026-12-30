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

document.querySelectorAll('[data-submission-form]').forEach((form, formIndex) => {
  const status = form.querySelector('[data-form-status]');
  const submitButton = form.querySelector('button[type="submit"]');
  const controls = [...form.querySelectorAll('input:not([type="hidden"]), select, textarea')];
  const fieldErrors = new Map();
  const idleLabel = submitButton?.textContent.trim() || 'Enviar solicitud';
  let isConfirming = false;
  let isSubmitting = false;
  let validationAttempted = false;

  form.noValidate = true;

  const progress = document.createElement('div');
  progress.className = 'lead-form__progress';
  progress.setAttribute('role', 'progressbar');
  progress.setAttribute('aria-label', 'Enviando la solicitud');
  progress.setAttribute('aria-valuetext', 'Enviando la solicitud');
  progress.hidden = true;
  progress.innerHTML = '<span></span>';
  submitButton?.before(progress);

  controls.forEach(control => {
    const error = document.createElement('span');
    error.className = 'lead-form__error';
    error.id = `${form.id || `submission-form-${formIndex + 1}`}-${control.id || control.name || 'form-field'}-error`;
    error.dataset.fieldError = '';
    error.hidden = true;
    fieldErrors.set(control, error);

    const consent = control.type === 'checkbox' ? control.closest('.lead-form__consent') : null;
    (consent || control).insertAdjacentElement('afterend', error);

    const describedBy = control.getAttribute('aria-describedby');
    control.setAttribute('aria-describedby', [describedBy, error.id].filter(Boolean).join(' '));
  });

  function setStatus(message, state = '') {
    if (!status) return;
    status.textContent = message;
    if (state) status.dataset.state = state;
    else status.removeAttribute('data-state');
  }

  function setFieldError(control, message) {
    const error = fieldErrors.get(control);
    control.setAttribute('aria-invalid', message ? 'true' : 'false');
    const consent = control.type === 'checkbox' ? control.closest('.lead-form__consent') : null;
    if (consent) consent.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (error) {
      error.textContent = message;
      error.hidden = !message;
    }
  }

  function getFieldError(control) {
    const value = String(control.value || '').trim();
    const name = control.name;

    if (control.type === 'checkbox') {
      return control.required && !control.checked
        ? 'Marca esta casilla para autorizar que te contactemos.'
        : '';
    }

    if (control.required && !value) {
      if (name === 'full_name') return 'Escribe tu nombre para continuar.';
      if (name === 'phone') return 'Escribe tu número de teléfono.';
      return 'Completa este campo antes de continuar.';
    }

    if (!value) return '';

    if (name === 'full_name') {
      const letters = value.match(/\p{L}/gu)?.length || 0;
      if (value.length > 100) return 'El nombre no puede superar los 100 caracteres.';
      if (letters < 2 || !/^[\p{L}\p{M}\s.'’\-]+$/u.test(value)) {
        return 'Revisa el nombre: usa letras, espacios, apóstrofo o guion.';
      }
    }

    if (name === 'organization') {
      if (value.length < 2) return 'Escribe el nombre de la organización con al menos 2 caracteres.';
      if (value.length > 120) return 'El nombre de la organización no puede superar los 120 caracteres.';
    }

    if (name === 'phone') {
      const digits = value.replace(/\D/g, '').length;
      if (!/^\+?[\d\s().-]+$/.test(value) || digits < 7 || digits > 15) {
        return 'Usa entre 7 y 15 dígitos. Puedes incluir +, espacios, paréntesis o guiones.';
      }
    }

    if (control.type === 'email') {
      if (value.length > 254 || control.validity.typeMismatch) {
        return 'Escribe un correo válido, por ejemplo nombre@correo.com.';
      }
    }

    if (name === 'position_interest' && (value.length < 2 || value.length > 120)) {
      return 'Indica un área con entre 2 y 120 caracteres.';
    }

    if (name === 'preferred_destination' && (value.length < 2 || value.length > 120)) {
      return 'Escribe entre 2 y 120 caracteres o deja el campo vacío.';
    }

    if (control.type === 'date') {
      const today = new Date();
      today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
      if (value < today.toISOString().slice(0, 10)) {
        return 'Elige hoy o una fecha futura.';
      }
    }

    if (control.tagName === 'TEXTAREA') {
      const minimum = control.required ? 10 : 3;
      if (value.length < minimum) {
        return control.required
          ? `Cuéntanos un poco más (mínimo ${minimum} caracteres).`
          : `Escribe al menos ${minimum} caracteres o deja el campo vacío.`;
      }
      if (value.length > 1500) return 'El texto no puede superar los 1,500 caracteres.';
    }

    return '';
  }

  function validateControl(control) {
    const message = getFieldError(control);
    setFieldError(control, message);
    return !message;
  }

  function makeReviewDialog() {
    const dialog = document.createElement('dialog');
    dialog.className = 'lead-form-review';
    dialog.setAttribute('aria-labelledby', `${form.id || `submission-form-${formIndex + 1}`}-review-title`);

    const heading = document.createElement('h2');
    heading.id = dialog.getAttribute('aria-labelledby');
    heading.textContent = 'Confirma tus datos';

    const explanation = document.createElement('p');
    explanation.textContent = 'Revisa la información antes de enviar. Si todo está correcto, confirma el envío.';

    const summary = document.createElement('dl');
    controls.forEach(control => {
      if (control.type === 'checkbox' || !String(control.value || '').trim()) return;
      const label = control.closest('.lead-form__field')?.querySelector('label')?.textContent
        || control.labels?.[0]?.textContent
        || control.name;
      const value = control.tagName === 'SELECT'
        ? control.selectedOptions[0]?.textContent.trim()
        : String(control.value).trim();
      const term = document.createElement('dt');
      const detail = document.createElement('dd');
      term.textContent = label.replace(/\s+/g, ' ').replace(/\s*\*$/, '').trim();
      detail.textContent = value.length > 300 ? `${value.slice(0, 297)}…` : value;
      summary.append(term, detail);
    });

    const actions = document.createElement('div');
    actions.className = 'lead-form-review__actions';
    const editButton = document.createElement('button');
    editButton.type = 'button';
    editButton.className = 'lead-form-review__edit';
    editButton.textContent = 'Volver a editar';
    const confirmButton = document.createElement('button');
    confirmButton.type = 'button';
    confirmButton.className = 'lead-form-review__confirm';
    confirmButton.textContent = 'Confirmar y enviar';
    actions.append(editButton, confirmButton);
    dialog.append(heading, explanation, summary, actions);
    document.body.append(dialog);

    return new Promise(resolve => {
      if (typeof dialog.showModal !== 'function') {
        dialog.remove();
        resolve(window.confirm('¿Confirmas que tus datos son correctos y deseas enviar la solicitud?'));
        return;
      }

      dialog.addEventListener('close', () => {
        resolve(dialog.returnValue === 'send');
        dialog.remove();
      }, { once: true });
      editButton.addEventListener('click', () => dialog.close('edit'));
      confirmButton.addEventListener('click', () => dialog.close('send'));
      dialog.showModal();
    });
  }

  async function sendSubmission() {
    if (isSubmitting) return;
    isSubmitting = true;
    const payload = Object.fromEntries(new FormData(form));
    controls.forEach(control => {
      if (control.type !== 'checkbox' && control.name && typeof payload[control.name] === 'string') {
        payload[control.name] = payload[control.name].trim();
      }
    });

    const disabledState = controls.map(control => control.disabled);
    controls.forEach(control => { control.disabled = true; });
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.dataset.loading = 'true';
      submitButton.textContent = 'Enviando solicitud…';
    }
    progress.hidden = false;
    form.setAttribute('aria-busy', 'true');
    form.classList.add('is-submitting');
    setStatus('Estamos enviando tu solicitud. No cierres esta página.', 'loading');

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 45000);

    try {
      const response = await fetch(form.action, {
        method: form.method.toUpperCase(),
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      let result;
      try {
        result = await response.json();
      } catch {
        throw new Error('El servidor no devolvió una respuesta válida.');
      }

      if (!response.ok || result.success !== true) {
        throw new Error(result.message || `El servidor respondió con ${response.status}.`);
      }

      form.reset();
      controls.forEach(control => setFieldError(control, ''));
      setStatus('¡Listo! Recibimos tu solicitud y nos pondremos en contacto contigo.', 'success');
    } catch (error) {
      console.error('No se pudo enviar el formulario.', error);
      setStatus(
        error.name === 'AbortError'
          ? 'El envío está tardando más de lo esperado. Revisa tu conexión e inténtalo de nuevo.'
          : 'No pudimos enviar tu solicitud. Intenta de nuevo o contáctanos por WhatsApp.',
        'error',
      );
    } finally {
      window.clearTimeout(timeout);
      controls.forEach((control, index) => { control.disabled = disabledState[index]; });
      if (submitButton) {
        submitButton.disabled = false;
        delete submitButton.dataset.loading;
        submitButton.textContent = idleLabel;
      }
      progress.hidden = true;
      form.removeAttribute('aria-busy');
      form.classList.remove('is-submitting');
      isSubmitting = false;
    }
  }

  controls.forEach(control => {
    control.addEventListener('input', () => {
      if (validationAttempted) validateControl(control);
      if (status?.dataset.state === 'error') setStatus('');
    });
    control.addEventListener('change', () => {
      if (validationAttempted) validateControl(control);
      if (status?.dataset.state === 'error') setStatus('');
    });
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (isConfirming || isSubmitting) return;

    validationAttempted = true;
    const invalidControls = controls.filter(control => !validateControl(control));
    if (invalidControls.length) {
      setStatus('Hay datos que debes corregir. Revisa los campos marcados antes de continuar.', 'error');
      invalidControls[0].focus();
      invalidControls[0].scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'center' });
      return;
    }

    isConfirming = true;
    setStatus('Tus datos están completos. Confírmalos antes de enviar.', 'info');
    const confirmed = await makeReviewDialog();
    isConfirming = false;

    if (!confirmed) {
      setStatus('Puedes volver a revisar o editar tus datos antes de enviarlos.', 'info');
      return;
    }

    await sendSubmission();
  });
});

const pageNavigationProgressKey = 'summer-work-navigation-progress';
const pageNavigationProgress = document.createElement('div');
pageNavigationProgress.className = 'page-navigation-progress';
pageNavigationProgress.setAttribute('role', 'progressbar');
pageNavigationProgress.setAttribute('aria-label', 'Cargando página');
pageNavigationProgress.setAttribute('aria-valuetext', 'Cargando');
pageNavigationProgress.hidden = true;
pageNavigationProgress.innerHTML = '<span class="page-navigation-progress__bar"></span>';
document.body.prepend(pageNavigationProgress);

function startPageNavigationProgress() {
  pageNavigationProgress.hidden = false;
  pageNavigationProgress.classList.remove('is-complete', 'is-hiding');
  void pageNavigationProgress.offsetWidth;
  pageNavigationProgress.classList.add('is-active');
}

function finishPageNavigationProgress() {
  pageNavigationProgress.classList.add('is-complete');
  window.setTimeout(() => pageNavigationProgress.classList.add('is-hiding'), 170);
  window.setTimeout(() => {
    pageNavigationProgress.classList.remove('is-active', 'is-complete', 'is-hiding');
    pageNavigationProgress.hidden = true;
  }, 460);
}

try {
  const navigationStartedAt = Number(sessionStorage.getItem(pageNavigationProgressKey));
  if (navigationStartedAt && Date.now() - navigationStartedAt < 15000) {
    sessionStorage.removeItem(pageNavigationProgressKey);
    startPageNavigationProgress();
    window.setTimeout(finishPageNavigationProgress, 90);
  } else if (navigationStartedAt) {
    sessionStorage.removeItem(pageNavigationProgressKey);
  }
} catch {
  // The page still navigates normally when browser storage is unavailable.
}

document.addEventListener('click', event => {
  const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
  if (!link || event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (link.hasAttribute('download') || (link.target && link.target.toLowerCase() !== '_self')) return;

  const destination = new URL(link.href, window.location.href);
  if (destination.origin !== window.location.origin) return;
  if (!/\.html?$/i.test(destination.pathname) && !destination.pathname.endsWith('/')) return;
  if (destination.pathname === window.location.pathname
    && destination.search === window.location.search) return;
  if (destination.href === window.location.href) return;

  try {
    sessionStorage.setItem(pageNavigationProgressKey, String(Date.now()));
  } catch {
    // The in-page progress bar still shows for the current document.
  }

  startPageNavigationProgress();
  window.requestAnimationFrame(() => window.location.assign(destination.href));
});
