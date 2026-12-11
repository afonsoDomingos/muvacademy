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
        photo: null
      },
      {
        name: 'Gil Vilanculo',
        role: 'CEO',
        photo: null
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
        photo: null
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
        photo: null
      },
      {
        name: 'Yulen Maguimbe',
        role: 'Assistente Comercial',
        photo: null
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
        photo: null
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
        photo: null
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
        photo: null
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
        photo: null
      },
      {
        name: 'Afonso Domingos',
        role: 'Formador',
        specialization: 'Inteligência Artificial para Negócios e Data Science.',
        photo: null
      },
      {
        name: 'Fanuel Uamba',
        role: 'Formador',
        specialization: 'Robótica.',
        photo: null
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
        photo: null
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
