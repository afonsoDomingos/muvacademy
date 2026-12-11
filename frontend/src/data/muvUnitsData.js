import { MUV_GROUP_PILLARS } from '@/data/aboutData'
import { DEFAULT_MUV_SYSTEMS } from '@/utils/muvSystems'
import { WORK_PORTFOLIO_SECTIONS, PUBLIC_WORK_DOCUMENTS } from '@/data/portfolioWorkData'

export function toSlug(name = '') {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/°/g, '360')
    .replace(/\+/g, '-plus')
    .replace(/&/g, 'e')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const CUSTOM_UNIT_DATA = {
  'muv-tech': {
    banner: '/images/banners/tech-banner.jpg',
    highlights: [
      'Transformação digital para empresas e instituições públicas',
      'Arquitectura de soluções tecnológicas modernas e escaláveis',
      'Integração de sistemas corporativos e automação de processos'
    ],
    systemTitles: ['NEZA GROUP – Plataforma Institucional', 'Sistema de Gestão de Reclamações – Murex']
  },
  'muv-data-ai': {
    banner: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80',
    highlights: [
      'Redes neuronais aplicadas e inteligência documental corporativa (OCR)',
      'Modelos preditivos e inteligência de mercado para a indústria moçambicana',
      'Formação executiva em Inteligência Artificial para Negócios e Data Science'
    ],
    systemTitles: [
      'OCR MUV – Inteligência Documental Corporativa',
      'Aegis Moçambique – Forecasting',
      'GetPrediction – Análise Preditiva de Tráfego Cibernético'
    ],
    trainers: ['Afonso Domingos', 'Gil Vilanculos']
  },
  'muv-cybersecurity': {
    banner: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=80',
    highlights: [
      'Análise preditiva de tráfego cibernético e detecção de anomalias',
      'Protecção de infra-estruturas críticas e continuidade operacional',
      'Auditoria e conformidade de sistemas empresariais'
    ],
    systemTitles: ['GetPrediction – Análise Preditiva de Tráfego Cibernético']
  },
  'muv-sap-solutions': {
    banner: '/images/courses/sap.jpg',
    highlights: [
      'Consultoria, parametrização e implementação de sistemas SAP S/4HANA',
      'Capacitação prática de equipas financeiras, logísticas e operacionais',
      'Alinhamento de processos corporativos com boas práticas globais'
    ],
    trainers: ['Gil Vilanculos'],
    ctaLink: '/courses',
    ctaLabel: 'Ver Formações SAP'
  },
  'muv-robotics': {
    banner: 'https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=1600&q=80',
    highlights: [
      'Sistemas de automação, sensores inteligentes e Internet das Coisas (IoT)',
      'Monitorização ambiental e industrial em tempo real',
      'Capacitação técnica em Robótica aplicada'
    ],
    systemTitles: ['Sistema de Monitoramento de Humidade'],
    trainers: ['Fanuel Uamba']
  },
  'muv-digital': {
    banner: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80',
    highlights: [
      'Desenvolvimento de plataformas web, aplicações empresariais e portais institucionais',
      'Sistemas de atendimento, gestão de reclamações e fluxos digitais',
      'Presença digital estratégica e posicionamento de marca'
    ],
    systemTitles: [
      'NEZA GROUP – Plataforma Institucional',
      'Sistema de Gestão de Reclamações – Murex',
      'AM MUV – Aprendizagem em Inglês'
    ]
  },
  'muv-engineering': {
    banner: '/images/courses/autocad.jpg',
    highlights: [
      'Consultoria técnica, estudos de viabilidade e projectos de engenharia',
      'Inspecção técnica e diagnóstico de quadros e instalações eléctricas',
      'Avaliação técnica e visitas de campo para infra-estruturas energéticas'
    ],
    workTitles: [
      'Avaliação Técnica e Visita ao Local para Projetos de Micro-redes Solares em Sistemas Isolados em Megaza e Chire',
      'Inspecção Técnica e Diagnóstico de Quadros Eléctricos'
    ],
    docIds: ['gte-carta-abonatoria', 'consultoria-megaza-chire', 'megaza-chire-site-visit'],
    trainers: ['Fanuel Uamba', 'Gonsalves Manjeje']
  },
  'muv-energy-mining': {
    banner: '/images/courses/pvsyst.jpg',
    highlights: [
      'Projectos de micro-redes solares fotovoltaicas e sistemas isolados (off-grid)',
      'Fornecimento e montagem de sistemas de iluminação solar LED e armazenamento de energia',
      'Dimensionamento fotovoltaico profissional com PVsyst'
    ],
    workTitles: [
      'Avaliação Técnica e Visita ao Local para Projetos de Micro-redes Solares em Sistemas Isolados em Megaza e Chire',
      'Modelo de Financiamento & Negócio para os Projectos das centrais solares de MEGAZA e CHIRE',
      'Fornecimento e Montagem de Iluminação Solar LED (90W)'
    ],
    docIds: ['solar-12kw', 'solar-6-5kw-nampula', 'solar-6-5kw', 'megaza-chire-site-visit'],
    trainers: ['Gil Vilanculos', 'Mario Deus']
  },
  'muv-reliability': {
    banner: '/images/banners/engineering-banner.jpg',
    highlights: [
      'Planeamento e gestão de manutenção preventiva e correctiva',
      'Engenharia de fiabilidade e optimização do ciclo de vida de activos',
      'Inspecção técnica de equipamentos e quadros eléctricos'
    ],
    systemTitles: ['Planeador de Manutenção'],
    workTitles: ['Inspecção Técnica e Diagnóstico de Quadros Eléctricos']
  },
  'muv-geospatial': {
    banner: '/images/courses/gis.jpg',
    highlights: [
      'Sistemas de Informação Geográfica (GIS) aplicados a infra-estruturas e território',
      'Cadastro técnico, monitoria de riscos e inspecção digital de redes',
      'Capacitação especializada em GIS'
    ],
    systemTitles: ['SIGDREN – Sistema de Gestão de Drenagem'],
    trainers: ['Antonio Luis']
  },
  'muv-advisory': {
    banner: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80',
    highlights: [
      'Estruturação financeira em regime de Project Finance e modelagem económica',
      'Estudos de viabilidade e alinhamento com quadros legais para PPP e mini-redes',
      'Consultoria estratégica para projectos de infra-estrutura e energia'
    ],
    workTitles: ['Modelo de Financiamento & Negócio para os Projectos das centrais solares de MEGAZA e CHIRE'],
    docIds: ['gte-carta-abonatoria', 'carta-abonatoria-muv'],
    trainers: ['Gil Vilanculos']
  },
  'muv-project-management': {
    banner: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80',
    highlights: [
      'Gestão, monitoria e acompanhamento executivo de projectos estratégicos',
      'Controlo de riscos, custos, prazos e logística operacional',
      'Plataformas digitais de gestão de portefólio de projectos'
    ],
    systemTitles: ['EDM – Project Management']
  },
  'muv-academy': {
    banner: '/images/courses/sap.jpg',
    highlights: [
      'Formação técnico-profissional certificada em Engenharia, Energia, SAP, Data Science e IA',
      'Oito escolas especializadas orientadas para as exigências reais do mercado',
      'Plataformas interactivas de e-learning e capacitação presencial'
    ],
    systemTitles: ['AM MUV – Aprendizagem em Inglês'],
    ctaLink: '/courses',
    ctaLabel: 'Explorar Todos os Cursos'
  },
  'muv-research': {
    banner: '/images/banners/education-banner.jpg',
    highlights: [
      'Investigação científica aplicada em energia, inteligência artificial e transformação digital',
      'Estudos técnico-económicos, avaliações de campo e publicações institucionais',
      'Cooperação académica com parceiros nacionais e internacionais (UP, Unizambezi, Brighten)'
    ],
    docIds: ['consultoria-megaza-chire', 'megaza-chire-site-visit']
  }
}

const PILLAR_DEFAULT_BANNERS = {
  tecnologia: '/images/banners/tech-banner.jpg',
  engenharia: '/images/banners/engineering-banner.jpg',
  financas: '/images/banners/business-banner.jpg',
  inovacao: '/images/banners/smart-solutions-banner.jpg',
  educacao: '/images/banners/education-banner.jpg',
  escolas: '/images/banners/education-banner.jpg',
  produtos: '/images/banners/business-banner.jpg',
  associadas: '/images/banners/engineering-banner.jpg'
}

export function getAllMuvUnits(
  pillarsSource = MUV_GROUP_PILLARS,
  overridesMap = {},
  workSectionsSource = WORK_PORTFOLIO_SECTIONS,
  docsSource = PUBLIC_WORK_DOCUMENTS
) {
  const allUnits = []
  const allWorks = (workSectionsSource || []).flatMap((s) => s.allItems || s.items || [])

  ;(pillarsSource || []).forEach((pillar) => {
    ;(pillar.items || []).forEach((item) => {
      const slug = toSlug(item.name)
      const baseCustom = CUSTOM_UNIT_DATA[slug] || {}
      const adminOverride = (overridesMap && overridesMap[slug]) || {}
      const custom = { ...baseCustom, ...adminOverride }

      const relatedSystems = (custom.systemTitles || [])
        .map((title) => DEFAULT_MUV_SYSTEMS.find((s) => s.title === title))
        .filter(Boolean)

      const relatedWorks = (custom.workTitles || [])
        .map((title) => allWorks.find((w) => w.title === title))
        .filter(Boolean)

      const relatedDocs = (custom.docIds || [])
        .map((id) => (docsSource || []).find((d) => d.id === id))
        .filter(Boolean)

      allUnits.push({
        slug,
        name: adminOverride.name || item.name,
        description:
          adminOverride.description ||
          item.description ||
          `${item.name} integra o ecossistema estratégico do MUV GROUP na área de ${pillar.title}, oferecendo soluções especializadas e orientadas para resultados.`,
        pillarId: pillar.id,
        pillarNumber: pillar.number,
        pillarTitle: pillar.title,
        pillarIcon: pillar.icon,
        banner: custom.banner || PILLAR_DEFAULT_BANNERS[pillar.id] || '/images/banners/tech-banner.jpg',
        highlights:
          Array.isArray(custom.highlights) && custom.highlights.length > 0
            ? custom.highlights
            : [
                `Soluções integradas em ${pillar.title}`,
                'Equipa técnica multidisciplinar com experiência comprovada',
                'Atendimento personalizado para empresas, instituições e projectos estratégicos'
              ],
        relatedSystems,
        relatedWorks,
        relatedDocs,
        trainers: custom.trainers || [],
        ctaLink: custom.ctaLink || '/services',
        ctaLabel: custom.ctaLabel || 'Solicitar Proposta / Serviço'
      })
    })
  })

  return allUnits
}

export function findMuvUnitBySlug(slug, pillarsSource, overridesMap, workSectionsSource, docsSource) {
  return (
    getAllMuvUnits(pillarsSource, overridesMap, workSectionsSource, docsSource).find(
      (u) => u.slug === slug
    ) || null
  )
}
