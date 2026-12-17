/**
 * Dados institucionais da secção "Sobre Nós" (Equipa, Departamentos e Parceiros).
 *
 * Para adicionar a fotografia real de um profissional:
 *   1. Coloque a imagem em `frontend/public/images/team/` (ex: `/images/team/fanuel-uamba.jpg`)
 *      ou importe-a de `src/assets/team/`.
 *   2. Substitua `photo: null` pelo caminho da imagem (ex: `photo: '/images/team/fanuel-uamba.jpg'`).
 *   Enquanto `photo` for `null` ou vazio, será apresentado o espaço reservado (placeholder) uniforme.
 */

export const TEAM_DEPARTMENTS = [
  {
    id: 'direccao',
    title: 'DIRECÇÃO',
    subtitle: 'Liderança executiva, estratégia institucional e orientação técnica.',
    icon: 'pi pi-shield',
    members: [
      {
        name: 'Fanuel Uamba',
        role: 'Director Técnico',
        photo: '/images/team/fanuel-uamba.jpg'
      },
      {
        name: 'Gil Vilanculo',
        role: 'CEO',
        photo: '/images/team/gil-vilanculo.jpg'
      },
      {
        name: 'Yolanda Mahumae',
        role: 'Directora Geral',
        photo: null
      }
    ]
  },
  {
    id: 'rh',
    title: 'RECURSOS HUMANOS (RH)',
    subtitle: 'Gestão de pessoas, talento e desenvolvimento organizacional.',
    icon: 'pi pi-users',
    members: [
      {
        name: 'Eriva Mavile',
        role: 'Recursos Humanos',
        photo: '/images/team/eriva-mavile.jpg'
      }
    ]
  },
  {
    id: 'comercial',
    title: 'DEPARTAMENTO COMERCIAL',
    subtitle: 'Relacionamento com clientes, parcerias e desenvolvimento de negócios.',
    icon: 'pi pi-briefcase',
    members: [
      {
        name: 'Luis Last',
        role: 'Líder e Gestor Comercial',
        photo: null
      },
      {
        name: 'Leila Manteiga',
        role: 'Assistente Comercial',
        photo: '/images/team/leila-manteiga.jpg'
      },
      {
        name: 'Yulen Maguimbe',
        role: 'Assistente Comercial',
        photo: '/images/team/yulen-maguimbe.jpg'
      }
    ]
  },
  {
    id: 'suporte-tecnico',
    title: 'SUPORTE TÉCNICO',
    subtitle: 'Assistência especializada e continuidade operacional.',
    icon: 'pi pi-wrench',
    members: [
      {
        name: 'Fanuel Uamba',
        role: 'Suporte Técnico',
        photo: '/images/team/fanuel-uamba.jpg'
      }
    ]
  },
  {
    id: 'ti',
    title: 'TECNOLOGIAS DE INFORMAÇÃO (TI)',
    subtitle: 'Infraestrutura tecnológica, sistemas digitais e inovação.',
    icon: 'pi pi-desktop',
    members: [
      {
        name: 'Afonso Domingos',
        role: 'Tecnologias de Informação',
        photo: '/images/team/afonso-domingos.jpg'
      }
    ]
  },
  {
    id: 'projectos-logistica',
    title: 'GESTÃO DE PROJECTOS E LOGÍSTICA',
    subtitle: 'Planeamento, coordenação de entregas e execução operacional.',
    icon: 'pi pi-sitemap',
    members: [
      {
        name: 'Fanuel Uamba',
        role: 'Gestão de Projectos e Logística',
        photo: '/images/team/fanuel-uamba.jpg'
      }
    ]
  },
  {
    id: 'formadores',
    title: 'EQUIPA DE FORMADORES',
    subtitle: 'Especialistas certificados responsáveis pela capacitação técnica e académica.',
    icon: 'pi pi-graduation-cap',
    members: [
      {
        name: 'Gil Vilanculos',
        role: 'Formador',
        specialization: 'SAP S/4HANA, PVsyst, Data Science e Engenharia Financeira.',
        photo: '/images/team/gil-vilanculo.jpg'
      },
      {
        name: 'Afonso Domingos',
        role: 'Formador',
        specialization: 'Inteligência Artificial para Negócios e Data Science.',
        photo: '/images/team/afonso-domingos.jpg'
      },
      {
        name: 'Fanuel Uamba',
        role: 'Formador',
        specialization: 'Robótica.',
        photo: '/images/team/fanuel-uamba.jpg'
      },
      {
        name: 'Gonsalves Manjeje',
        role: 'Formador',
        specialization: 'Electricidade e Electrónica.',
        photo: null
      },
      {
        name: 'Mario Deus',
        role: 'Formador',
        specialization: 'PVsyst.',
        photo: null
      },
      {
        name: 'Antonio Luis',
        role: 'Formador',
        specialization: 'GIS.',
        photo: '/images/team/antonio-luis.jpg'
      }
    ]
  }
]

/**
 * Parceiros Institucionais (Nacionais e Internacionais).
 * Para adicionar logótipos reais no futuro, substitua `logo: null` pelo caminho da imagem.
 */
export const PARTNERS_GROUPS = [
  {
    id: 'nacionais',
    title: 'Parceiros Nacionais',
    subtitle: 'Instituições de ensino e cooperação estratégica em Moçambique.',
    badge: 'Moçambique',
    partners: [
      {
        name: 'UP',
        country: 'Moçambique',
        type: 'Parceiro Nacional',
        logo: null
      },
      {
        name: 'Unizambezi',
        country: 'Moçambique',
        type: 'Parceiro Nacional',
        logo: null
      }
    ]
  },
  {
    id: 'internacionais',
    title: 'Parceiros Internacionais',
    subtitle: 'Alianças globais para transferência de tecnologia e excelência académica.',
    badge: 'Internacional',
    partners: [
      {
        name: 'Brighten',
        country: 'Portugal',
        type: 'Parceiro Internacional',
        logo: null
      }
    ]
  }
]

/**
 * MUV GROUP – Mapeamento das iniciativas empresariais.
 */
export const MUV_GROUP_META = {
  title: 'MUV GROUP',
  subtitle: 'Mapeamento das iniciativas empresariais',
  tagline: 'Educação, Engenharia, Tecnologia, Finanças e Inovação.',
  note: 'Nota: algumas designações correspondem a marcas anteriormente discutidas, enquanto outras representam propostas de consolidação comercial dos serviços desenvolvidos. A sua formalização jurídica e comercial deverá ser validada.'
}

export const MUV_GROUP_PILLARS = [
  {
    id: 'tecnologia',
    number: '01',
    title: 'Tecnologia e Transformação Digital',
    icon: 'pi pi-microchip-ai',
    items: [
      { name: 'MUV Tech', description: 'Tecnologia, inovação e transformação digital.' },
      { name: 'MUV Data & AI', description: 'Data Science, inteligência artificial e análise de dados.' },
      { name: 'MUV Cybersecurity', description: 'Cibersegurança e protecção de infra-estruturas críticas.' },
      { name: 'MUV SAP Solutions', description: 'Consultoria e implementação de sistemas SAP S/4HANA.' },
      { name: 'MUV Robotics', description: 'Robótica, automação e Internet das Coisas (IoT).' },
      { name: 'MUV Digital', description: 'Desenvolvimento de software, websites e marketing digital.' }
    ]
  },
  {
    id: 'engenharia',
    number: '02',
    title: 'Engenharia, Energia e Indústria',
    icon: 'pi pi-bolt',
    items: [
      { name: 'MUV Engineering', description: 'Consultoria, estudos e projectos de engenharia.' },
      { name: 'MUV Energy & Mining', description: 'Energia, mineração, petróleo e gás.' },
      { name: 'MUV Reliability', description: 'Engenharia de fiabilidade, manutenção e gestão de activos.' },
      { name: 'MUV Industrial', description: 'Indústria inteligente e automação industrial.' },
      { name: 'MUV Infrastructure', description: 'Desenvolvimento de infra-estruturas e PPP.' },
      { name: 'MUV GeoSpatial', description: 'Sistemas de informação geográfica, drones e cartografia.' },
      { name: 'MUV Environment', description: 'Estudos ambientais, sustentabilidade, ESG e créditos de carbono.' }
    ]
  },
  {
    id: 'financas',
    number: '03',
    title: 'Finanças e Gestão Empresarial',
    icon: 'pi pi-chart-line',
    items: [
      { name: 'MUV Fintech', description: 'Tecnologia financeira, sistemas de pagamento e inclusão financeira.' },
      { name: 'MUV Advisory', description: 'Consultoria estratégica, Project Finance e estruturação de investimentos.' },
      { name: 'MUV Excellence', description: 'Lean Six Sigma, gestão da qualidade e excelência operacional.' },
      { name: 'MUV Business Solutions', description: 'Contabilidade, fiscalidade, recursos humanos e gestão empresarial.' },
      { name: 'MUV Project Management', description: 'Gestão de projectos, riscos, custos e planeamento.' }
    ]
  },
  {
    id: 'inovacao',
    number: '04',
    title: 'Soluções Inteligentes e Inovação',
    icon: 'pi pi-sparkles',
    items: [
      { name: 'MUV Health', description: 'Saúde inteligente, engenharia biomédica, telemedicina e informática biomédica.' },
      { name: 'MUV Agro', description: 'Agricultura inteligente, agronegócios e agricultura de precisão.' },
      { name: 'MUV Innovation Lab', description: 'Investigação aplicada, incubação de negócios e desenvolvimento de soluções tecnológicas.' }
    ]
  },
  {
    id: 'educacao',
    number: '05',
    title: 'Educação e Investigação',
    icon: 'pi pi-book',
    items: [
      { name: 'MUV Academy', description: 'Formação profissional, capacitação técnica e certificações.' },
      { name: 'MUV Research', description: 'Investigação científica, publicações e desenvolvimento tecnológico.' }
    ]
  },
  {
    id: 'escolas',
    number: '06',
    title: 'Escolas especializadas da MUV Academy',
    icon: 'pi pi-graduation-cap',
    items: [
      { name: 'MUV School of Engineering & Energy' },
      { name: 'MUV School of Finance & Economics' },
      { name: 'MUV School of Data Science & AI' },
      { name: 'MUV School of SAP & Enterprise Systems' },
      { name: 'MUV School of Business & Management' },
      { name: 'MUV School of Agribusiness & Smart Agriculture' },
      { name: 'MUV School of Technology & Innovation' },
      { name: 'MUV School of Environment & Sustainability' }
    ]
  },
  {
    id: 'produtos',
    number: '07',
    title: 'Produtos e pacotes comerciais',
    icon: 'pi pi-box',
    items: [
      { name: 'MUV Start', description: 'Constituição e legalização de empresas.' },
      { name: 'MUV Admin', description: 'Serviços administrativos e contabilísticos.' },
      { name: 'MUV Growth', description: 'Crescimento e expansão empresarial.' },
      { name: 'MUV Systems', description: 'Sistemas integrados de gestão.' },
      { name: 'MUV 360°', description: 'Gestão empresarial integrada.' },
      { name: 'MUV Digital Start', description: 'Digitalização inicial.' },
      { name: 'MUV Digital Growth', description: 'Expansão digital.' },
      { name: 'MUV Business Systems', description: 'Sistemas de gestão empresarial.' },
      { name: 'MUV Digital Enterprise', description: 'Transformação digital corporativa.' },
      { name: 'MUV Business 360°', description: 'Outsourcing empresarial integrado.' }
    ]
  },
  {
    id: 'associadas',
    number: '08',
    title: 'Outras iniciativas empresariais associadas',
    icon: 'pi pi-building',
    items: [
      { name: 'Green Transition Energy, Lda.' },
      { name: 'GAV360+' },
      { name: 'Aroma Natural, Lda.' }
    ]
  }
]
