import React from 'react';
import { useLang } from '../context/LangContext';
import { featuredProjects } from '../data/featuredProjects';
import { linkTo } from '../router';

import logoEffetha       from '../assets/marcas/Effetha.svg';
import logoCV            from '../assets/marcas/ConsigueVentas.svg';
import logoTicorp        from '../assets/marcas/Ticorp.webp';
import logoKare          from '../assets/marcas/Kare.svg';
import logoPVElectronica from '../assets/marcas/PVElectronica.svg';
import logoSergenind     from '../assets/marcas/Sergenind.svg';

const logoMap: Record<string, string> = {
  'effetha.com':          logoEffetha,
  'consigueventas.com':   logoCV,
  'ticorperu.net':        logoTicorp,
  'karesaludrenal.com':   logoKare,
  'pvelectronica.com.pe': logoPVElectronica,
  'sergenind.com':        logoSergenind,
};

// Tamaño extra para logos con mucho margen interno
const logoStyleMap: Record<string, React.CSSProperties> = {
  'ticorperu.net': { maxWidth: '85%', maxHeight: '76px' },
};

interface Project {
  name: string;
  url: string;
  href?: string;        // sin enlace si el sitio ya no está en línea
  desc: { es: string; en: string };
  tags: string[];
}

const projectsData: Project[] = [
  {
    name: 'Effetha',
    url: 'effetha.com',
    href: 'https://effetha.com',
    desc: {
      es: 'Landing page de una agencia de comunicación y servicios lingüísticos. Hecha por el equipo de Effetha.',
      en: 'Landing page for a communications and language services agency. Built by the Effetha team.',
    },
    tags: ['WordPress', 'HTML5', 'CSS3', 'JavaScript', 'PHP'],
  },
  {
    name: 'Consigue Ventas',
    url: 'consigueventas.com',
    href: 'https://consigueventas.com',
    desc: {
      es: 'Sitio de varias páginas de una agencia de marketing digital. Hecho por el equipo de Consigue Ventas.',
      en: 'Multi-page site for a digital marketing agency. Built by the Consigue Ventas team.',
    },
    tags: ['WordPress', 'HTML5', 'CSS3', 'JavaScript', 'PHP'],
  },
  {
    name: 'Ticorp Perú',
    url: 'ticorperu.net',
    href: 'https://ticorperu.net',
    desc: {
      es: 'Sitio de varias páginas de una empresa de aire acondicionado.',
      en: 'Multi-page site for an air conditioning company.',
    },
    tags: ['WordPress', 'HTML5', 'CSS3', 'JavaScript', 'PHP'],
  },
  {
    name: 'Kare Salud Renal',
    url: 'karesaludrenal.com',
    desc: {
      es: 'Landing page de un servicio de salud renal. El sitio ya no está en línea.',
      en: 'Landing page for a kidney care service. The site is no longer online.',
    },
    tags: ['WordPress', 'HTML5', 'CSS3', 'JavaScript', 'PHP'],
  },
  {
    name: 'PV Electrónica',
    url: 'pvelectronica.com.pe',
    href: 'https://pvelectronica.com.pe/',
    desc: {
      es: 'Sitio de varias páginas de una empresa de videovigilancia y seguridad.',
      en: 'Multi-page site for a video surveillance and security company.',
    },
    tags: ['WordPress', 'HTML5', 'CSS3', 'JavaScript', 'PHP'],
  },
  {
    name: 'Sergenind',
    url: 'sergenind.com',
    href: 'https://sergenind.com',
    desc: {
      es: 'Sitio de varias páginas de una empresa de servicios generales: agua potable, desagüe y soporte técnico.',
      en: 'Multi-page site for a general services company: drinking water, drainage and technical support.',
    },
    tags: ['WordPress', 'HTML5', 'CSS3', 'JavaScript', 'PHP'],
  },
];

const ExternalIcon: React.FC = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);

const Projects: React.FC = () => {
  const { lang, t } = useLang();

  return (
    <section id="proyectos" className="section projects">
      <div className="wrap">
        <div className="sec-label">{t.projects.label}</div>
        <h2 className="sec-title">{t.projects.title} <strong>{t.projects.strong}</strong></h2>
        <p className="projects__sub">{t.projects.sub}</p>

        {/* ── Plataformas destacadas: abren su página de detalle ── */}
        <h3 className="projects__group-title">{t.projects.featured}</h3>
        <div className="featured__grid">
          {featuredProjects.map((proj) => (
            <a
              key={proj.slug}
              href={`/proyectos/${proj.slug}`}
              onClick={linkTo(`/proyectos/${proj.slug}`)}
              className="featured-card"
            >
              <div className="featured-card__preview">
                <div className="proj-card__browser-bar">
                  <div className="dot dot--r" />
                  <div className="dot dot--y" />
                  <div className="dot dot--g" />
                  <span className="proj-card__url">{proj.url}</span>
                </div>
                <img src={proj.cover} alt={lang === 'es' ? `Captura de ${proj.name}` : `Screenshot of ${proj.name}`} className="featured-card__img" loading="lazy" />
              </div>
              <div className="featured-card__body">
                <div className="proj-card__company">{proj.context[lang]}</div>
                <div className="featured-card__name">{proj.name}</div>
                <p className="featured-card__desc">{proj.summary[lang]}</p>
                <div className="tag-row">
                  {proj.cardTags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
                <div className="featured-card__link">
                  {t.projects.caseStudy}
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* ── Sitios para clientes (Consigue Ventas) ── */}
        <h3 className="projects__group-title">{t.projects.clients}</h3>
        <p className="projects__sub">
          {t.projects.clientsSub} <strong>Consigue Ventas</strong>.
        </p>

        <div className="projects__grid">
          {projectsData.map((proj) => {
            const Card = proj.href ? 'a' : 'div';
            return (
            <Card
              key={proj.name}
              {...(proj.href ? { href: proj.href, target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="proj-card"
            >
              <div className="proj-card__preview">
                <div className="proj-card__browser-bar">
                  <div className="dot dot--r" />
                  <div className="dot dot--y" />
                  <div className="dot dot--g" />
                  <span className="proj-card__url">{proj.url}</span>
                </div>
                <div className="proj-card__logo-wrap">
                  <img
                    src={logoMap[proj.url]}
                    alt={`Logo ${proj.name}`}
                    className="proj-card__logo-img"
                    loading="lazy"
                    style={logoStyleMap[proj.url]}
                  />
                </div>
              </div>

              <div className="proj-card__body">
                <div className="proj-card__name">{proj.name}</div>
                <div className="proj-card__company">Consigue Ventas</div>
                <div className="proj-card__desc">{proj.desc[lang]}</div>
                <div className="tag-row">
                  {proj.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
                {proj.href && (
                  <div className="proj-card__link">
                    {t.projects.see} <ExternalIcon />
                  </div>
                )}
              </div>
            </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
