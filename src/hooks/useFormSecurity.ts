// ── Seguridad del formulario de contacto ────────────────────────────────────
// Incluye: rate limiting, validación, sanitización y detección de spam

// ── Rate Limiting ────────────────────────────────────────────────────────────
const RATE_LIMIT_KEY = 'contact_submissions';
const MAX_SUBMISSIONS = 3;       // máximo 3 envíos
const WINDOW_MS = 60 * 60 * 1000; // por hora

interface RateLimitEntry {
  count: number;
  firstSubmit: number;
}

export function checkRateLimit(): { allowed: boolean; minutesLeft: number } {
  try {
    const raw = sessionStorage.getItem(RATE_LIMIT_KEY);
    const now = Date.now();

    if (!raw) {
      return { allowed: true, minutesLeft: 0 };
    }

    const entry: RateLimitEntry = JSON.parse(raw);
    const elapsed = now - entry.firstSubmit;

    // Ventana expirada → reset
    if (elapsed > WINDOW_MS) {
      sessionStorage.removeItem(RATE_LIMIT_KEY);
      return { allowed: true, minutesLeft: 0 };
    }

    if (entry.count >= MAX_SUBMISSIONS) {
      const minutesLeft = Math.ceil((WINDOW_MS - elapsed) / 60000);
      return { allowed: false, minutesLeft };
    }

    return { allowed: true, minutesLeft: 0 };
  } catch {
    return { allowed: true, minutesLeft: 0 };
  }
}

export function registerSubmission(): void {
  try {
    const raw = sessionStorage.getItem(RATE_LIMIT_KEY);
    const now = Date.now();

    if (!raw) {
      sessionStorage.setItem(RATE_LIMIT_KEY, JSON.stringify({ count: 1, firstSubmit: now }));
      return;
    }

    const entry: RateLimitEntry = JSON.parse(raw);
    sessionStorage.setItem(RATE_LIMIT_KEY, JSON.stringify({
      count: entry.count + 1,
      firstSubmit: entry.firstSubmit,
    }));
  } catch {
    // silencioso
  }
}

// ── Sanitización ─────────────────────────────────────────────────────────────
// Quita < y > (igual que la función del servidor). No se convierten comillas ni
// barras en entidades: EmailJS ya escapa las variables de la plantilla.
export function sanitize(input: string): string {
  return input.replace(/[<>]/g, '').trim();
}

// ── Validación ───────────────────────────────────────────────────────────────
export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_REGEX = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;

// Palabras clave típicas de spam
const SPAM_KEYWORDS = [
  'viagra', 'casino', 'lottery', 'winner', 'click here',
  'free money', 'crypto', 'bitcoin investment', 'make money fast',
  'enlarge', 'congratulations you have won',
];

function containsSpam(text: string): boolean {
  const lower = text.toLowerCase();
  return SPAM_KEYWORDS.some((kw) => lower.includes(kw));
}

export function validateForm(form: {
  from_name: string;
  from_email: string;
  subject: string;
  message: string;
}, lang: 'es' | 'en' = 'es'): ValidationResult {
  const m = (es: string, en: string) => (lang === 'es' ? es : en);
  const errors: Record<string, string> = {};

  // Nombre
  if (!form.from_name.trim()) {
    errors.from_name = m('El nombre es requerido.', 'Name is required.');
  } else if (form.from_name.trim().length < 2) {
    errors.from_name = m('El nombre debe tener al menos 2 caracteres.', 'Name must be at least 2 characters.');
  } else if (form.from_name.trim().length > 80) {
    errors.from_name = m('El nombre no puede superar los 80 caracteres.', 'Name cannot exceed 80 characters.');
  }

  // Email
  if (!form.from_email.trim()) {
    errors.from_email = m('El email es requerido.', 'Email is required.');
  } else if (!EMAIL_REGEX.test(form.from_email.trim())) {
    errors.from_email = m('Ingresa un email válido.', 'Enter a valid email.');
  }

  // Asunto (opcional, pero con límite)
  if (form.subject && form.subject.length > 120) {
    errors.subject = m('El asunto no puede superar los 120 caracteres.', 'Subject cannot exceed 120 characters.');
  }

  // Mensaje
  if (!form.message.trim()) {
    errors.message = m('El mensaje es requerido.', 'Message is required.');
  } else if (form.message.trim().length < 10) {
    errors.message = m('El mensaje debe tener al menos 10 caracteres.', 'Message must be at least 10 characters.');
  } else if (form.message.trim().length > 2000) {
    errors.message = m('El mensaje no puede superar los 2000 caracteres.', 'Message cannot exceed 2000 characters.');
  } else if (containsSpam(form.message) || containsSpam(form.subject)) {
    errors.message = m('El mensaje fue detectado como spam.', 'The message was flagged as spam.');
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
