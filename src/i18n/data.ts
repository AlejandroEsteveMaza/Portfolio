import type { Lang } from './config';

type ProjectTechIcon = 'apple' | 'android';
type ProjectActionIcon = 'github' | 'apple' | 'playStore';
type ProjectActionLabel =
  | 'projects.iosCodeLabel'
  | 'projects.appStoreLabel'
  | 'projects.androidCodeLabel'
  | 'projects.googlePlayLabel';

interface ProjectTechnology {
  label: string;
  icon?: ProjectTechIcon;
}

interface ProjectAction {
  href: string;
  labelKey: ProjectActionLabel;
  icon: ProjectActionIcon;
  featured?: boolean;
}

const PROJECT_ACTIONS = Object.freeze({
  gymtimerpro: Object.freeze([
    {
      href: 'https://github.com/AlejandroEsteveMaza/GymTimerPro',
      labelKey: 'projects.iosCodeLabel',
      icon: 'github',
    },
    {
      href: 'https://apps.apple.com/es/app/gym-timer-pro/id6757653183',
      labelKey: 'projects.appStoreLabel',
      icon: 'apple',
      featured: true,
    },
    {
      href: 'https://github.com/AlejandroEsteveMaza/GymTimerPro-Android',
      labelKey: 'projects.androidCodeLabel',
      icon: 'github',
    },
    {
      href: 'https://play.google.com/store/apps/details?id=com.alejandroestevemaza.gymtimerpro',
      labelKey: 'projects.googlePlayLabel',
      icon: 'playStore',
    },
  ] satisfies readonly ProjectAction[]),
});

interface ResumePosition {
  role: string;
  period: string;
}

interface ResumeItem {
  period: string;
  role: string;
  company: string;
  description: string;
  positions?: ResumePosition[];
}

interface ProjectItem {
  title: string;
  description: string;
  tech: readonly ProjectTechnology[];
  image: string;
  imageAlt: string;
  actions?: readonly ProjectAction[];
}

interface SiteData {
  showProjects: boolean;
  showContact: boolean;
  resume: { items: ResumeItem[] };
  projects: { items: ProjectItem[] };
}

const siteData: Record<Lang, SiteData> = {
  es: {
    showProjects: true,
    showContact: true,
    projects: {
      items: [
        {
          title: 'GymTimerPro',
          description:
            'Identifique una necesidad real, defini el flujo de producto, desarrolle las apps nativas en Swift y Kotlin y las publique en App Store y Google Play. Temporizadores de entrenamiento con bloques de trabajo y descanso configurables — de la idea al lanzamiento en produccion.',
          tech: [
            { label: 'Swift', icon: 'apple' },
            { label: 'Kotlin', icon: 'android' },
          ],
          image: '/images/Projects/GymTimerPro.png',
          imageAlt: 'Preview de GymTimerPro',
          actions: PROJECT_ACTIONS.gymtimerpro,
        },
      ],
    },
    resume: {
      items: [
        {
          period: '2025 - Actualmente',
          role: 'Project Manager & Product Engineer',
          company: 'ED AVIATION',
          description:
            'Liderazgo del roadmap de producto y coordinacion entre negocio y equipo tecnico. Toma de decisiones de arquitectura, priorizacion de entregas y aplicacion de IA para optimizar procesos internos.',
        },
        {
          period: '2022 - 2025',
          role: 'Full-Stack Developer → Tech Lead AWS',
          company: 'VIEWNEXT',
          description:
            'Evolucione de desarrollador a lider tecnico del equipo backend. Meje la calidad de arquitectura en AWS, implante CI/CD y mentorize al equipo para reducir el tiempo de entrega y elevar los estandares tecnicos.',
          positions: [
            { role: 'Lider Tecnico Backend AWS', period: '2024 - 2025' },
            { role: 'Analista Desarrollador AWS', period: '2022 - 2024' },
          ],
        },
        {
          period: '2020 - 2022',
          role: 'Full-Stack Developer .NET',
          company: 'AYDAI',
          description:
            'Desarrollo full-stack de aplicaciones internas con .NET. Integre APIs externas y optimice rendimiento, reduciendo los tiempos de carga de los modulos criticos.',
        },
        {
          period: '2018',
          role: 'Front-End Developer',
          company: 'Fourvenues',
          description:
            'Desarrollo de interfaces para producto web B2B en el sector del ocio nocturno. Mejore la experiencia de usuario y construi componentes reutilizables que acelero el ciclo de desarrollo del equipo.',
        },
      ],
    },
  },
  en: {
    showProjects: true,
    showContact: true,
    projects: {
      items: [
        {
          title: 'GymTimerPro',
          description:
            'Identified a real need, defined the product flow, built the native apps in Swift and Kotlin, and shipped them to the App Store and Google Play. Workout timers with configurable work and rest blocks — from idea to production launch.',
          tech: [
            { label: 'Swift', icon: 'apple' },
            { label: 'Kotlin', icon: 'android' },
          ],
          image: '/images/Projects/GymTimerPro.png',
          imageAlt: 'GymTimerPro preview',
          actions: PROJECT_ACTIONS.gymtimerpro,
        },
      ],
    },
    resume: {
      items: [
        {
          period: '2025 - Present',
          role: 'Project Manager & Product Engineer',
          company: 'ED AVIATION',
          description:
            'Leading the product roadmap and bridging business and engineering teams. Making architecture decisions, prioritizing delivery, and applying AI to optimize internal processes.',
        },
        {
          period: '2022 - 2025',
          role: 'Full-Stack Developer → Tech Lead AWS',
          company: 'VIEWNEXT',
          description:
            'Grew from developer to backend tech lead. Improved AWS architecture quality, introduced CI/CD practices, and mentored the team to reduce delivery time and raise technical standards.',
          positions: [
            { role: 'Backend Tech Lead AWS', period: '2024 - 2025' },
            { role: 'AWS Developer Analyst', period: '2022 - 2024' },
          ],
        },
        {
          period: '2020 - 2022',
          role: 'Full-Stack Developer .NET',
          company: 'AYDAI',
          description:
            'Full-stack development of internal applications with .NET. Integrated external APIs and optimized performance, reducing load times on critical modules.',
        },
        {
          period: '2018',
          role: 'Front-End Developer',
          company: 'Fourvenues',
          description:
            'Built interfaces for a B2B web product in the nightlife industry. Improved UX and created reusable components that accelerated the team\'s development cycle.',
        },
      ],
    },
  },
};

export function getSiteData(lang: Lang): SiteData {
  return siteData[lang];
}
