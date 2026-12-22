// ── Proyectos destacados (cards + página de detalle /proyectos/:slug) ─────────

import fundoLanding      from '../assets/proyectos/fundo-castillo/landing.webp';
import fundoCover        from '../assets/proyectos/fundo-castillo/cover.webp';
import fundoLogo         from '../assets/proyectos/fundo-castillo/logo.webp';
import fundoDashboard    from '../assets/proyectos/fundo-castillo/dashboard.webp';
import fundoPlanif       from '../assets/proyectos/fundo-castillo/planificacion.webp';
import fundoLabores      from '../assets/proyectos/fundo-castillo/labores.webp';
import fundoCuaderno     from '../assets/proyectos/fundo-castillo/cuaderno.webp';
import fundoPesaje       from '../assets/proyectos/fundo-castillo/pesaje.webp';
import fundoInsumos      from '../assets/proyectos/fundo-castillo/insumos.webp';
import fundoAsistencia   from '../assets/proyectos/fundo-castillo/asistencia.webp';
import fundoPlanilla     from '../assets/proyectos/fundo-castillo/planilla.webp';
import fundoRentab       from '../assets/proyectos/fundo-castillo/rentabilidad.webp';
import fundoHerramientas from '../assets/proyectos/fundo-castillo/herramientas.webp';
import fundoImportar     from '../assets/proyectos/fundo-castillo/importar.webp';
import fundoExportar     from '../assets/proyectos/fundo-castillo/exportar.webp';
import fundoDemo         from '../assets/proyectos/fundo-castillo/demo.mp4';
import fundoMovil        from '../assets/proyectos/fundo-castillo/movil-asistencia.webp';
import fundoMovilPesaje  from '../assets/proyectos/fundo-castillo/movil-pesaje.webp';

import pppLanding        from '../assets/proyectos/practicas-unjfsc/landing.webp';
import pppCover          from '../assets/proyectos/practicas-unjfsc/cover.webp';
import pppLogo           from '../assets/proyectos/practicas-unjfsc/logo.webp';
import pppEstPanel       from '../assets/proyectos/practicas-unjfsc/estudiante-panel.webp';
import pppExpediente     from '../assets/proyectos/practicas-unjfsc/estudiante-expediente.webp';
import pppPasantia       from '../assets/proyectos/practicas-unjfsc/estudiante-pasantia.webp';
import pppTitPanel       from '../assets/proyectos/practicas-unjfsc/titular-panel.webp';
import pppTitConfig      from '../assets/proyectos/practicas-unjfsc/titular-config.webp';

import { BadgeCheck, Bell, BookOpen, Building2, CalendarDays, ChartColumn, ClipboardCheck, FileText, FolderOpen, GraduationCap, HardHat, KeyRound, Package, Presentation, School, ShieldCheck, Sprout, Tractor, Trees, TrendingUp, Truck, UserCog, Users, Wallet, type LucideIcon } from 'lucide-react';

type L = { es: string; en: string };

export interface FeaturedProject {
  slug: string;
  name: string;
  url: string;          // dominio mostrado en la barra del navegador
  href: string;         // enlace a la plataforma en producción
  repo?: string;        // repositorio público (si lo hay)
  logo: string;          // logo de la institución / marca (cabecera del caso de estudio)
  video?: { src: string; note: L };  // recorrido grabado de la aplicación
  cover: string;        // versión liviana (960 px) para card y portada
  context: L;           // "Proyecto propio", "Prácticas pre profesionales · UNJFSC"
  role: L;
  period: L;
  tagline: L;
  summary: L;           // texto corto para la card
  overview: L[];        // párrafos de "¿Qué resuelve?"
  stats: { value: string; label: L }[];
  users: { icon: LucideIcon; name: L; desc: L }[];
  modules: { icon: LucideIcon; name: L; desc: L }[];
  highlights: L[];      // arquitectura y buenas prácticas
  tech: { group: L; items: string[] }[];
  cardTags: string[];
  gallery: { src: string; caption: L; mobile?: boolean }[];
  team?: { name: string; role: L; linkedin?: string }[];
}

export const featuredProjects: FeaturedProject[] = [
  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: 'practicas-unjfsc',
    name: 'Sistema de Prácticas Pre Profesionales',
    url: 'practicaspre.kerpun.com',
    href: 'https://practicaspre.kerpun.com/',
    repo: 'https://github.com/nimudx/system-ppp-unjfsc',
    logo: pppLogo,
    cover: pppCover,
    context: { es: 'Prácticas pre profesionales · UNJFSC', en: 'Pre-professional internship · UNJFSC' },
    role:    { es: 'Developer Lead', en: 'Developer Lead' },
    period:  { es: 'Ago 2026 – Actualidad', en: 'Aug 2026 – Present' },
    tagline: {
      es: 'Plataforma web que digitaliza de principio a fin el proceso de prácticas pre profesionales de la Escuela de Ingeniería de Sistemas (FIISI) de la UNJFSC.',
      en: 'Web platform that digitizes the entire pre-professional internship process for the Systems Engineering School (FIISI) at UNJFSC.',
    },
    summary: {
      es: 'Gestión completa de prácticas: expediente del estudiante, validación de empresas por RUC, plan e informe, supervisión docente y evaluación. 5 perfiles de usuario.',
      en: 'End-to-end internship management: student records, company validation by RUC, plan and report, faculty supervision and grading. 5 user profiles.',
    },
    overview: [
      {
        es: 'Antes, las prácticas se gestionaban con documentos físicos, correos y hojas de cálculo: el estudiante no sabía en qué estado estaba su trámite y los docentes revisaban expedientes a mano. Esta plataforma centraliza todo el flujo en un solo lugar, con estados claros y trazabilidad de cada documento.',
        en: 'Internships used to be handled with paper documents, emails and spreadsheets: students did not know the status of their process and faculty reviewed files by hand. This platform centralizes the whole flow in one place, with clear statuses and traceability for every document.',
      },
      {
        es: 'Como Developer Lead coordino al equipo de desarrollo, lideré la reorganización del código, que estaba desordenado, a una arquitectura modular por dominios, reviso cada Pull Request y me encargo del despliegue automatizado en producción.',
        en: 'As Developer Lead I coordinate the development team, led the reorganization of a messy codebase into a domain-based modular architecture, review every Pull Request and own the automated production deployment.',
      },
    ],
    stats: [
      { value: '13', label: { es: 'Módulos funcionales', en: 'Functional modules' } },
      { value: '5',  label: { es: 'Perfiles de usuario', en: 'User profiles' } },
      { value: '120+', label: { es: 'Pruebas automatizadas', en: 'Automated tests' } },
      { value: 'CI/CD', label: { es: 'Despliegue en cada merge', en: 'Deploy on every merge' } },
    ],
    users: [
      { icon: GraduationCap, name: { es: 'Estudiante', en: 'Student' },
        desc: { es: 'Sube su expediente, registra su empresa por RUC, entrega plan e informe y sigue su avance en un panel con tareas pendientes.', en: 'Uploads their records, registers their company by RUC, submits plan and report, and tracks progress on a dashboard with pending tasks.' } },
      { icon: Presentation, name: { es: 'Docente titular', en: 'Lead professor' },
        desc: { es: 'Aprueba, observa o rechaza las empresas propuestas y configura las etapas y requisitos documentales del ciclo.', en: 'Approves, flags or rejects proposed companies and configures the stages and document requirements of each term.' } },
      { icon: ClipboardCheck, name: { es: 'Docente supervisor', en: 'Supervising professor' },
        desc: { es: 'Supervisa a sus grupos de estudiantes, revisa entregas y registra la evaluación de cada práctica.', en: 'Supervises student groups, reviews submissions and records the grade for each internship.' } },
      { icon: Building2, name: { es: 'Empresa', en: 'Company' },
        desc: { es: 'Activa su cuenta por invitación y acepta o rechaza a los estudiantes que quieren hacer prácticas con ella.', en: 'Activates its account via invitation and accepts or rejects students who want to intern there.' } },
      { icon: ShieldCheck, name: { es: 'Administrador', en: 'Administrator' },
        desc: { es: 'Gestiona usuarios, facultades, escuelas, semestres y secciones, y publica recursos para cada perfil.', en: 'Manages users, faculties, schools, terms and sections, and publishes resources for each profile.' } },
    ],
    modules: [
      { icon: KeyRound, name: { es: 'Identidad y accesos', en: 'Identity & access' }, desc: { es: 'Login, perfiles, roles y permisos por tipo de usuario.', en: 'Login, profiles, roles and per-user-type permissions.' } },
      { icon: School, name: { es: 'Gestión académica', en: 'Academic management' }, desc: { es: 'Facultades, escuelas, semestres y secciones.', en: 'Faculties, schools, terms and sections.' } },
      { icon: FolderOpen, name: { es: 'Expediente', en: 'Student records' }, desc: { es: 'Carga y validación de ficha de matrícula y récord académico.', en: 'Upload and validation of enrollment form and transcript.' } },
      { icon: BadgeCheck, name: { es: 'Validación de empresas', en: 'Company validation' }, desc: { es: 'Consulta de RUC, revisión del titular, invitación y activación de la empresa.', en: 'RUC lookup, professor review, company invitation and activation.' } },
      { icon: FileText, name: { es: 'Pasantía y formalización', en: 'Internship & formalization' }, desc: { es: 'Datos de la práctica, jefe inmediato y documentos de formalización.', en: 'Internship details, direct supervisor and formalization documents.' } },
      { icon: ChartColumn, name: { es: 'Plan e informe', en: 'Plan & report' }, desc: { es: 'Entrega y revisión del plan y del informe final de prácticas.', en: 'Submission and review of the internship plan and final report.' } },
      { icon: Users, name: { es: 'Supervisión y evaluación', en: 'Supervision & grading' }, desc: { es: 'Grupos de supervisión, seguimiento y calificación.', en: 'Supervision groups, follow-up and grading.' } },
      { icon: Bell, name: { es: 'Notificaciones y recursos', en: 'Notifications & resources' }, desc: { es: 'Avisos por correo y en la plataforma, y material por perfil.', en: 'Email and in-app notices, plus per-profile materials.' } },
    ],
    highlights: [
      { es: 'Arquitectura modular por dominios: cada área (identidad, académico, expediente, empresas, supervisión…) tiene sus páginas, componentes y API pública propios.', en: 'Domain-based modular architecture: each area (identity, academic, records, companies, supervision…) owns its pages, components and public API.' },
      { es: 'Flujo de validación de empresas con 13 endpoints: consulta de RUC, revisión, invitación con token de un solo uso y aceptación del estudiante.', en: 'Company validation flow with 13 endpoints: RUC lookup, review, single-use token invitation and student acceptance.' },
      { es: 'Reglas de negocio aplicadas también en el servidor: un estudiante no puede subir plan ni informe sin aceptación empresarial, ni siquiera con una petición directa.', en: 'Business rules enforced on the server too: a student cannot upload a plan or report without company acceptance, even with a direct request.' },
      { es: 'CI/CD con GitHub Actions: build de la imagen Docker, publicación en GHCR, despliegue por SSH y migraciones automáticas en cada merge a main.', en: 'CI/CD with GitHub Actions: Docker image build, GHCR publishing, SSH deploy and automatic migrations on every merge to main.' },
      { es: 'Trabajo en equipo con Pull Requests, code review, ESLint, Prettier, Laravel Pint y pruebas con Pest.', en: 'Team workflow with Pull Requests, code review, ESLint, Prettier, Laravel Pint and Pest tests.' },
      { es: 'Producción detrás de Cloudflare (proxy y túnel): el servidor no expone puertos públicos.', en: 'Production behind Cloudflare (proxy and tunnel): the server exposes no public ports.' },
    ],
    tech: [
      { group: { es: 'Frontend', en: 'Frontend' }, items: ['React 19', 'TypeScript', 'Inertia.js', 'Tailwind CSS', 'shadcn/ui', 'React Hook Form', 'Zod'] },
      { group: { es: 'Backend', en: 'Backend' }, items: ['Laravel 12', 'PHP 8.2', 'Laravel Fortify', 'Sanctum', 'Wayfinder'] },
      { group: { es: 'Base de datos', en: 'Database' }, items: ['MariaDB 10.11'] },
      { group: { es: 'DevOps y calidad', en: 'DevOps & quality' }, items: ['Docker', 'GitHub Actions', 'GHCR', 'Caddy', 'Cloudflare', 'Pest', 'ESLint', 'Prettier'] },
    ],
    cardTags: ['Laravel', 'React', 'TypeScript', 'Inertia.js', 'MariaDB', 'Docker'],
    gallery: [
      { src: pppLanding,    caption: { es: 'Página de inicio pública', en: 'Public landing page' } },
      { src: pppEstPanel,   caption: { es: 'Panel del estudiante con avance por área y tareas pendientes', en: 'Student dashboard with progress by area and pending tasks' } },
      { src: pppExpediente, caption: { es: 'Expediente: carga y validación de documentos', en: 'Records: document upload and validation' } },
      { src: pppPasantia,   caption: { es: 'Pasantía: consulta de la empresa por RUC', en: 'Internship: company lookup by RUC' } },
      { src: pppTitPanel,   caption: { es: 'Panel del docente titular', en: 'Lead professor dashboard' } },
      { src: pppTitConfig,  caption: { es: 'Configuración de etapas y requisitos del ciclo', en: 'Term stages and requirements configuration' } },
    ],
    team: [
      { name: 'Jean Piers Smith Fernández Pardo', role: { es: 'Desarrollador Full Stack', en: 'Full Stack Developer' }, linkedin: 'https://www.linkedin.com/in/jeans-fp15/' },
      { name: 'Yefferson Marcelo Quiñonez Espinoza', role: { es: 'Desarrollador Full Stack', en: 'Full Stack Developer' }, linkedin: 'https://www.linkedin.com/in/yefferson-qui%C3%B1onez-60b159286/' },
      { name: 'Aldo Juan Rios Chaccara', role: { es: 'Desarrollador Full Stack', en: 'Full Stack Developer' }, linkedin: 'https://www.linkedin.com/in/aldo-rios-chaccara-5506093b9/' },
      { name: 'Mirko Fabrizio Torres Díaz', role: { es: 'Desarrollador Full Stack', en: 'Full Stack Developer' }, linkedin: 'https://www.linkedin.com/in/mirko-torres-diaz-885773376/' },
      { name: 'Renzo Eddye Villavicencio Romero', role: { es: 'Desarrollador Full Stack', en: 'Full Stack Developer' } },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  {
    slug: 'fundo-castillo',
    name: 'Fundo Castillo — AgroERP',
    url: 'fundocastillo.brunocastillo.dev',
    href: 'https://fundocastillo.brunocastillo.dev/',
    logo: fundoLogo,
    cover: fundoCover,
    video: { src: fundoDemo, note: { es: 'Recorrido de poco más de 3 minutos, en 1080p, grabado en local con datos inventados: el dueño en la computadora y el operador en el celular, también sin señal. Sin audio, con rótulos.', en: 'Walkthrough of just over 3 minutes, in 1080p, recorded locally with made-up data: the owner on desktop and the operator on a phone, including offline. No audio; captions in Spanish.' } },
    context: { es: 'Proyecto propio · En producción', en: 'Own project · In production' },
    role:    { es: 'Desarrollador Full Stack', en: 'Full Stack Developer' },
    period:  { es: 'Jul 2026 – Actualidad', en: 'Jul 2026 – Present' },
    tagline: {
      es: 'ERP agrícola para un productor con varios fundos (propios y alquilados) de mandarina, palta, pecana y kumquat: planifica labores, lleva el cuaderno fitosanitario, pesa y vende camiones de fruta, paga la planilla semanal y calcula el costo y la rentabilidad de cada lote. Funciona desde el celular, incluso sin señal en el campo.',
      en: 'Agricultural ERP for a grower with several owned and leased farms (mandarin, avocado, pecan and kumquat): plans field work, keeps the phytosanitary log, weighs and sells fruit trucks, runs weekly payroll and calculates the cost and profitability of each plot. Works from a phone, even with no signal in the field.',
    },
    summary: {
      es: 'ERP agrícola con 25 módulos: labores de campo, cuaderno fitosanitario, pesaje y venta de camiones, asistencia, planilla semanal, inventario y rentabilidad por lote. PWA que funciona sin internet.',
      en: 'Agricultural ERP with 25 modules: field work, phytosanitary log, truck weighing and sales, attendance, weekly payroll, inventory and per-plot profitability. PWA that works offline.',
    },
    overview: [
      {
        es: 'En un fundo, las labores (riego, fumigación, abonamiento, poda, cosecha) se anotaban en cuadernos, los camiones de fruta se pesaban con hojas sueltas y la planilla se calculaba a mano. Así era difícil saber cuánto costaba realmente cada lote, cuánto se le debía a cada trabajador o cuándo se podía cosechar después de una fumigación.',
        en: 'On a farm, field work (irrigation, spraying, fertilizing, pruning, harvest) was written down in notebooks, fruit trucks were weighed on loose sheets and payroll was calculated by hand. That made it hard to know the real cost of each plot, what each worker was owed, or when it was safe to harvest after spraying.',
      },
      {
        es: 'AgroERP lo resuelve con una app pensada para el operador en el campo: registra labores y asistencia desde el celular (aunque no haya señal), descuenta los insumos del inventario, bloquea la cosecha durante la carencia y arma la planilla, el pesaje y los reportes de rentabilidad solo. El dueño ve el dinero; el operador trabaja sin ver precios ni sueldos. Lo diseñé, desarrollé y desplegué de punta a punta, y sigue creciendo con planes de trabajo y Pull Requests.',
        en: 'AgroERP solves this with an app built for the operator in the field: they log tasks and attendance from a phone (even without signal), inputs are deducted from inventory, harvest is blocked during the pre-harvest interval, and payroll, truck weighing and profitability reports are built automatically. The owner sees the money; the operator works without seeing prices or wages. I designed, built and deployed it end to end, and it keeps growing through work plans and Pull Requests.',
      },
    ],
    stats: [
      { value: '25', label: { es: 'Módulos de negocio', en: 'Business modules' } },
      { value: '950+', label: { es: 'Pruebas automatizadas', en: 'Automated tests' } },
      { value: 'PWA', label: { es: 'Funciona sin internet', en: 'Works offline' } },
      { value: '24/7', label: { es: 'En producción con HTTPS y respaldos', en: 'In production with HTTPS and backups' } },
    ],
    users: [
      { icon: UserCog, name: { es: 'Dueño (administrador)', en: 'Owner (administrator)' },
        desc: { es: 'Acceso total: fundos propios y alquilados, acuerdos y cobros, planilla, finanzas, rentabilidad, usuarios y auditoría. Es el único que ve precios, montos y sueldos.', en: 'Full access: owned and leased farms, deals and collections, payroll, finance, profitability, users and audit log. The only one who sees prices, amounts and wages.' } },
      { icon: HardHat, name: { es: 'Operador de campo', en: 'Field operator' },
        desc: { es: 'Planifica y registra labores, asistencia, insumos y materiales desde el celular, con o sin señal, y ayuda a pesar camiones. El servidor no le envía precios, montos ni sueldos.', en: 'Plans and logs field work, attendance, inputs and materials from a phone, online or offline, and helps weigh trucks. The server never sends them prices, amounts or wages.' } },
    ],
    modules: [
      { icon: Trees, name: { es: 'Fundos y lotes', en: 'Farms & plots' }, desc: { es: 'Fundos propios o alquilados con cuota anual, contrato y renovación; hectáreas y lotes.', en: 'Owned or leased farms with annual fee, lease contract and renewal; hectares and plots.' } },
      { icon: Sprout, name: { es: 'Cultivos y variedades', en: 'Crops & varieties' }, desc: { es: 'Cultivos, variedades y número de plantas por variedad en cada lote.', en: 'Crops, varieties and plant count per variety in each plot.' } },
      { icon: CalendarDays, name: { es: 'Planificación', en: 'Planning' }, desc: { es: 'Programa, reprograma o cancela labores y ejecútalas con el formulario ya lleno.', en: 'Schedule, reschedule or cancel tasks and run them with the form prefilled.' } },
      { icon: Tractor, name: { es: 'Labores de campo', en: 'Field work' }, desc: { es: '14 tipos de labor más los que crea el dueño; labores de varios días, herramientas usadas y rendimiento de fumigación.', en: '14 task types plus the owner\'s custom ones; multi-day tasks, tools used and spraying performance.' } },
      { icon: BookOpen, name: { es: 'Cuaderno fitosanitario', en: 'Phytosanitary log' }, desc: { es: 'Registro SENASA, carencia y reingreso; hoja en PDF para la certificadora y Excel.', en: 'SENASA registry, pre-harvest and re-entry intervals; PDF sheet for the certifier and Excel.' } },
      { icon: Truck, name: { es: 'Pesaje y venta de camiones', en: 'Truck weighing & sales' }, desc: { es: 'Acuerdos con precio por calidad, pesadas por jaba con tara, cobros y salida; PDF y WhatsApp.', en: 'Deals with price per quality, crate weighings with tare, collections and dispatch; PDF and WhatsApp.' } },
      { icon: Users, name: { es: 'Trabajadores y asistencia', en: 'Workers & attendance' }, desc: { es: 'Personal en varios fundos; asistencia por labor donde solo se marcan las excepciones, y faltas con motivo y evidencia.', en: 'Staff across farms; attendance grouped by task where only exceptions are marked, plus absences with reason and evidence.' } },
      { icon: Wallet, name: { es: 'Planilla semanal', en: 'Weekly payroll' }, desc: { es: 'Jornal o sueldo fijo, adelantos, pagos en efectivo o Yape y boletas impresas.', en: 'Daily or fixed wage, advances, cash or Yape payments and printed pay slips.' } },
      { icon: Package, name: { es: 'Inventario', en: 'Inventory' }, desc: { es: 'Insumos a costo promedio, producto "en aplicación", materiales y alertas de stock.', en: 'Inputs at average cost, "in application" product, materials and low-stock alerts.' } },
      { icon: TrendingUp, name: { es: 'Costos y rentabilidad', en: 'Costs & profitability' }, desc: { es: 'Costo por hectárea y por kg, presupuesto por lote y cierre de campaña.', en: 'Cost per hectare and per kg, budget per plot and season close.' } },
      { icon: ChartColumn, name: { es: 'Finanzas y cuentas por pagar', en: 'Finance & payables' }, desc: { es: 'Ingresos, gastos, deudas con proveedores, compradores y jabas prestadas; exporta a Excel y PDF por rango de fechas.', en: 'Income, expenses, supplier debts, buyers and lent crates; Excel and PDF export by date range.' } },
      { icon: Bell, name: { es: 'Avisos y auditoría', en: 'Alerts & audit log' }, desc: { es: 'Notificaciones push, mensajes de la web, usuarios e historial de cada cambio.', en: 'Push notifications, website messages, users and a history of every change.' } },
    ],
    highlights: [
      { es: 'PWA offline-first: Service Worker para la interfaz y una cola en IndexedDB que guarda labores y asistencia sin señal; el backend usa claves de idempotencia para no duplicar nada al sincronizar.', en: 'Offline-first PWA: Service Worker for the UI plus an IndexedDB queue that stores tasks and attendance without signal; the backend uses idempotency keys so nothing is duplicated on sync.' },
      { es: 'Reglas de negocio reales en el servidor: al fumigar se descuenta el stock (si un producto no alcanza, no se guarda nada), la cosecha y los camiones se bloquean durante la carencia y un fundo alquilado sin renovar pasa a solo lectura.', en: 'Real business rules on the server: spraying deducts stock (nothing is saved if a product runs short), harvest and trucks are blocked during the pre-harvest interval, and a leased farm that is not renewed becomes read-only.' },
      { es: 'Permisos denegados por defecto: un endpoint nuevo nace cerrado para el operador y una prueba recorre todos los endpoints; las respuestas se arman según el rol para no enviar precios ni sueldos.', en: 'Deny-by-default permissions: a new endpoint is closed to the operator until opened, and a test walks every endpoint; responses are built per role so prices and wages are never sent.' },
      { es: 'Seguridad: sesión en cookie HttpOnly con JWT, bloqueo por intentos fallidos, auditoría de cambios, CSP estricta y una revisión automática diaria del servidor.', en: 'Security: HttpOnly cookie session with JWT, lockout after failed attempts, change auditing, strict CSP and an automated daily server security check.' },
      { es: 'Calidad: 37 migraciones versionadas con Flyway y más de 950 pruebas (JUnit, Testcontainers con PostgreSQL real, Vitest y Playwright) que corren en cada Pull Request.', en: 'Quality: 37 versioned Flyway migrations and 950+ tests (JUnit, Testcontainers with real PostgreSQL, Vitest and Playwright) running on every Pull Request.' },
      { es: 'Infraestructura en un VPS con Docker Compose y Caddy (HTTPS automático); despliegue con GitHub Actions, monitoreo cada 15 minutos y respaldos cifrados con prueba de restauración mensual.', en: 'Infrastructure on a VPS with Docker Compose and Caddy (automatic HTTPS); GitHub Actions deployment, uptime checks every 15 minutes and encrypted backups with a monthly restore test.' },
      { es: 'Carga inicial desde Excel (trabajadores, insumos, lotes, materiales y compradores) con vista previa: si una fila tiene un error no se guarda nada. Las exportaciones quedan en la auditoría.', en: 'Initial data load from Excel (workers, inputs, plots, materials and buyers) with a preview: if any row has an error, nothing is saved. Exports are recorded in the audit log.' },
      { es: 'Páginas públicas de privacidad, cookies y términos enlazadas desde la web y el formulario de contacto.', en: 'Public privacy, cookies and terms pages linked from the website and the contact form.' },
    ],
    tech: [
      { group: { es: 'Frontend', en: 'Frontend' }, items: ['Angular 21', 'TypeScript', 'Angular Material', 'RxJS', 'Service Worker (PWA)', 'IndexedDB', 'Web Push'] },
      { group: { es: 'Backend', en: 'Backend' }, items: ['Java 21', 'Spring Boot 4', 'Spring Security 7', 'JWT', 'Spring Data JPA', 'Hibernate 7', 'Flyway', 'Apache POI'] },
      { group: { es: 'Base de datos', en: 'Database' }, items: ['PostgreSQL 16'] },
      { group: { es: 'DevOps y calidad', en: 'DevOps & quality' }, items: ['Docker Compose', 'Caddy', 'GitHub Actions', 'Cloudflare R2', 'JUnit', 'Testcontainers', 'Vitest', 'Playwright'] },
    ],
    cardTags: ['Angular', 'Spring Boot', 'Java', 'PostgreSQL', 'Docker', 'PWA'],
    gallery: [
      { src: fundoLanding,     caption: { es: 'Página de inicio pública renovada', en: 'Redesigned public landing page' } },
      { src: fundoDashboard,   caption: { es: 'Dashboard con labores programadas, cobros pendientes, stock y tendencias', en: 'Dashboard with scheduled tasks, pending collections, stock and trends' } },
      { src: fundoPlanif,      caption: { es: 'Planificación de labores por lote', en: 'Field task planning by plot' } },
      { src: fundoLabores,     caption: { es: 'Registro de labores de campo', en: 'Field work log' } },
      { src: fundoHerramientas, caption: { es: 'Herramientas usadas en cada labor', en: 'Tools used on each task' } },
      { src: fundoCuaderno,    caption: { es: 'Cuaderno de campo fitosanitario con hoja para la certificadora', en: 'Phytosanitary field log with a sheet for the certifier' } },
      { src: fundoPesaje,      caption: { es: 'Pesaje de camiones: pesadas por jaba, tara, neto y monto', en: 'Truck weighing: crate weighings, tare, net weight and amount' } },
      { src: fundoAsistencia,  caption: { es: 'Asistencia diaria agrupada por labor', en: 'Daily attendance grouped by task' } },
      { src: fundoPlanilla,    caption: { es: 'Planilla semanal con adelantos y pagos en efectivo o Yape', en: 'Weekly payroll with advances and cash or Yape payments' } },
      { src: fundoInsumos,     caption: { es: 'Inventario de insumos con carencia, stock mínimo y producto en aplicación', en: 'Input inventory with pre-harvest interval, minimum stock and in-application product' } },
      { src: fundoRentab,      caption: { es: 'Costos y rentabilidad por lote', en: 'Costs and profitability per plot' } },
      { src: fundoImportar,    caption: { es: 'Carga desde Excel con revisión antes de guardar', en: 'Excel import with a check before saving' } },
      { src: fundoExportar,    caption: { es: 'Exportar a Excel o PDF por rango de fechas', en: 'Export to Excel or PDF by date range' } },
      { src: fundoMovil,       caption: { es: 'Asistencia desde el celular del operador', en: 'Attendance from the operator\'s phone' }, mobile: true },
      { src: fundoMovilPesaje, caption: { es: 'Pesaje de camiones desde el celular', en: 'Truck weighing from a phone' }, mobile: true },
    ],
  },
];

export const findProject = (slug: string) => featuredProjects.find((p) => p.slug === slug);
