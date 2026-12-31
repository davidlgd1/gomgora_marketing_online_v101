const RATE_KEY = 'gomgora:contact:last-sent';
const RATE_LIMIT_MS = 30_000;
const MIN_FILL_TIME_MS = 3_000;

type Field = HTMLSelectElement | HTMLInputElement;

function recentlySent() {
  try {
    const last = Number(localStorage.getItem(RATE_KEY));
    return Number.isFinite(last) && Date.now() - last < RATE_LIMIT_MS;
  } catch {
    return false;
  }
}

function showError(field: Field, message: string) {
  const hint = document.getElementById(field.getAttribute('aria-describedby') ?? '');
  if (hint) hint.textContent = message;
  if (message) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
}

function validate(form: HTMLFormElement) {
  const fields = form.querySelectorAll<Field>('input:enabled[required], select:enabled[required]');
  let first: Field | undefined;
  const messages: Record<string, string> = {
    solucion: 'Elige un servicio o marca «Aún no lo sé».',
    situacion: 'Indica tu situación actual.',
    objetivo: 'Elige un objetivo.',
    nombre: 'Escribe tu nombre con al menos dos caracteres.',
    correo: 'Escribe un correo válido, por ejemplo, nombre@empresa.es.',
    telefono: 'Escribe un número de teléfono válido.',
    consentimiento: 'Acepta la política de privacidad para enviar tu consulta.',
  };
  for (const field of fields) {
    let invalid = !field.validity.valid;
    if (field.name === 'nombre') invalid ||= field.value.trim().length < 2;
    if (field.name === 'telefono') {
      invalid ||= !/^\+?[\d\s().-]+$/.test(field.value.trim()) || !/^\d{7,15}$/.test(field.value.replace(/\D/g, ''));
    }
    showError(field, invalid ? messages[field.name] : '');
    if (invalid) first ??= field;
  }
  first?.focus();
  return !first;
}

export function initContactForm(form: HTMLFormElement) {
  const loadedAt = Date.now();
  const submit = form.querySelector<HTMLButtonElement>('#contact-submit')!;
  const label = submit.querySelector<HTMLElement>('[data-submit-label]')!;
  const status = form.querySelector<HTMLElement>('#form-status')!;
  const statusMessage = status.querySelector<HTMLElement>('[data-message]')!;
  const announcement = form.querySelector<HTMLElement>('#question-update')!;
  const choices = form.querySelectorAll<HTMLInputElement>('[name="solucion"]');
  const panels = form.querySelectorAll<HTMLFieldSetElement>('[data-questions]');
  const channels = form.querySelectorAll<HTMLElement>('[data-channel]');
  const contact = form.closest<HTMLElement>('[data-contact]')!;
  const fallback = `También puedes escribirnos a ${form.dataset.email}.`;

  function setStatus(message: string, tone: 'idle' | 'loading' | 'success' | 'error') {
    status.dataset.tone = tone;
    statusMessage.textContent = message;
  }

  function updateQuestions(announce = false) {
    const choice = form.querySelector<HTMLInputElement>('[name="solucion"]:checked');
    contact.style.setProperty('--phone-color', choice?.dataset.color ?? 'var(--color-primary)');
    // Los borradores viven en los campos de cada servicio. Solo se envía el grupo activo.
    for (const panel of panels) {
      const active = panel.dataset.questions === (choice?.value ?? 'no_definido');
      panel.hidden = panel.disabled = !active;
      if (active && announce) {
        const labels = Array.from(panel.querySelectorAll('label'), el => el.textContent);
        announcement.textContent = `Preguntas actualizadas. ${labels.join(' ')}`;
      }
    }
  }

  function updateChannel() {
    const channel = form.querySelector<HTMLInputElement>('[name="canal"]:checked')!.value;
    for (const group of channels) {
      const field = group.querySelector('input')!;
      group.hidden = field.disabled = group.dataset.channel !== channel;
      if (field.disabled) showError(field, '');
    }
  }

  const requested = new URLSearchParams(location.search).get('solucion');
  const initial = Array.from(choices).find(input => input.value !== 'no_definido' && input.value === requested);
  if (initial) initial.checked = true;
  form.noValidate = true;
  form.querySelector<HTMLElement>('#reply')!.hidden = false;
  updateQuestions();
  updateChannel();

  form.addEventListener('input', ({ target }) => {
    if (target instanceof HTMLInputElement || target instanceof HTMLSelectElement) {
      if (target.name === 'solucion') {
        choices.forEach(input => showError(input, ''));
        updateQuestions(true);
      } else if (target.name === 'canal') {
        updateChannel();
      } else {
        showError(target, '');
      }
    }
    if (status.dataset.tone === 'error' || status.dataset.tone === 'success') setStatus('', 'idle');
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    if (!validate(form)) {
      setStatus('Revisa los campos obligatorios antes de enviar.', 'error');
      return;
    }

    const data = new FormData(form);
    if (data.get('_gotcha')) {
      setStatus('No se pudo enviar el formulario.', 'error');
      return;
    }
    if (Date.now() - loadedAt < MIN_FILL_TIME_MS || recentlySent()) {
      setStatus('Espera unos segundos antes de enviar tu consulta.', 'error');
      return;
    }
    const endpoint = form.getAttribute('action');
    if (!endpoint || endpoint.includes('PLACEHOLDER')) {
      setStatus(`El formulario no está disponible. ${fallback}`, 'error');
      return;
    }

    data.delete('_gotcha');
    const payload = Object.fromEntries(data);
    payload._subject = `Nuevo contacto desde GOMGORA: ${payload.nombre}${payload.empresa ? ' — ' + payload.empresa : ''}`;

    // Impide que la respuesta borre cambios hechos mientras la petición estaba en curso.
    const editors = form.querySelectorAll<HTMLElement>(':scope > :not(#form-status, .actions)');
    editors.forEach(editor => { editor.inert = true; });
    submit.disabled = true;
    submit.setAttribute('aria-busy', 'true');
    label.textContent = 'Enviando…';
    setStatus('Enviando tu consulta…', 'loading');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout?.(20_000),
      });
      if (!response.ok) {
        setStatus(`No se pudo enviar tu consulta. Inténtalo de nuevo. ${fallback}`, 'error');
        return;
      }

      document.dispatchEvent(new CustomEvent('gomgora:lead', { detail: payload.solucion }));
      try {
        localStorage.setItem(RATE_KEY, String(Date.now()));
      } catch {
        // El botón conserva la pausa aunque el navegador bloquee el almacenamiento.
      }
      form.reset();
      if (initial) initial.checked = true;
      for (const field of form.querySelectorAll<Field>('[aria-invalid]')) showError(field, '');
      updateQuestions();
      updateChannel();
      setStatus(`Te responderemos por ${payload.canal === 'telefono' ? 'teléfono' : 'correo'}.`, 'success');
      status.focus();
      window.setTimeout(() => { submit.disabled = false; }, RATE_LIMIT_MS);
    } catch {
      setStatus(`No hemos podido confirmar el envío. Revisa tu conexión. ${fallback}`, 'error');
    } finally {
      editors.forEach(editor => { editor.inert = false; });
      submit.removeAttribute('aria-busy');
      label.textContent = 'Enviar consulta';
      if (status.dataset.tone !== 'success') {
        submit.disabled = false;
        status.focus();
      }
    }
  });
}
