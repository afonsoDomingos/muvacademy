/**
 * Portefólio de Trabalhos da MUV (1. Consultorias | 2. Fornecimento de Bens e Materiais).
 *
 * Para adicionar novos registos facilmente no futuro, basta acrescentar um objecto
 * ao array `items` da respectiva categoria abaixo (ou cadastrar no Painel Admin
 * seleccionando as categorias "Consultorias" ou "Fornecimento de Bens e Materiais").
 */

export const WORK_PORTFOLIO_SECTIONS = [
  {
    id: 'consultorias',
    number: '01',
    title: 'Consultorias',
    subtitle: 'Consultoria técnica, financeira, estratégica e de engenharia para instituições e empresas.',
    icon: 'pi pi-briefcase',
    items: [
      {
        title: 'Avaliação Técnica e Visita ao Local para Projetos de Micro-redes Solares em Sistemas Isolados em Megaza e Chire',
        client: 'Cliente: Globaltec (Representante: José Maria Peleja)',
        category: 'Consultorias',
        description: 'Avaliação técnica preliminar e visita de campo para a implementação de micro-redes solares fotovoltaicas em sistemas isolados nos postos administrativos de Megaza e Chire, distrito de Morrumbala, província da Zambézia, abrangendo caracterização institucional, socioeconómica e geográfica, recurso solar, estimativa da procura energética, configurações técnicas e estimativa de custos.',
        image: '/images/portfolio/globaltec-megaza-chire-avaliacao.jpg',
        link: 'https://globaltecingenieria.com',
        tags: ['Globaltec', 'Micro-redes Solares', 'Zambézia']
      },
      {
        title: 'Modelo de Financiamento & Negócio para os Projectos das centrais solares de MEGAZA e CHIRE',
        client: 'Cliente: Globaltec (Representante: José Maria Peleja)',
        category: 'Consultorias',
        description: 'Estudo técnico-económico e institucional que definiu o modelo de financiamento e de negócio para a implementação de centrais solares em sistemas isolados em Megaza (1 MW) e Chire (2 MW), província da Zambézia, incluindo estruturação em project finance, estimativas de investimento e alinhamento com o quadro legal moçambicano para mini-redes e parcerias público-privadas.',
        image: '/images/portfolio/globaltec-megaza-chire-financiamento.jpg',
        link: 'https://globaltecingenieria.com',
        tags: ['Globaltec', 'Project Finance', 'Centrais Solares']
      },
      {
        title: 'Inspecção Técnica e Diagnóstico de Quadros Eléctricos',
        client: 'Engenharia & Consultoria Eléctrica',
        category: 'Consultorias',
        description: 'Avaliação técnica, medições eléctricas, verificação de disjuntores e conformidade em quadros de distribuição.',
        image: '/images/portfolio/quadro-electrico-inspecao.jpg'
      }
    ]
  },
  {
    id: 'fornecimento',
    number: '02',
    title: 'Fornecimento de Bens e Materiais',
    subtitle: 'Fornecimento de equipamentos eléctricos, sistemas de energia, materiais técnicos e soluções tecnológicas.',
    icon: 'pi pi-box',
    items: [
      {
        title: 'Fornecimento e Montagem de Iluminação Solar LED (90W)',
        client: 'Energia Solar & Iluminação Pública',
        category: 'Fornecimento de Bens e Materiais',
        description: 'Fornecimento e instalação de luminárias solares autónomas de 90W para iluminação exterior eficiente e sustentável.',
        image: '/images/portfolio/iluminacao-solar-90w.jpg'
      }
    ]
  }
]

/**
 * Documentos Públicos de Trabalhos Realizados (Cartas Abonatórias, Relatórios e Projectos).
 * Ficheiros armazenados em `frontend/public/docs/trabalhos-realizados/`.
 */
export const PUBLIC_WORK_DOCUMENTS = [
  {
    id: 'gte-carta-abonatoria',
    title: 'Carta Abonatória - Globaltec (GTE)',
    category: 'Cartas Abonatórias',
    description: 'Declaração abonatória emitida pela Globaltec referente aos serviços de consultoria e engenharia prestados.',
    url: '/docs/trabalhos-realizados/202411-gte-carta-abonatoria.pdf'
  },
  {
    id: 'carta-abonatoria-muv',
    title: 'Carta Abonatória - MUV',
    category: 'Cartas Abonatórias',
    description: 'Carta abonatória institucional comprovando a qualidade e cumprimento dos trabalhos realizados pela MUV.',
    url: '/docs/trabalhos-realizados/carta-abonatoria-muv.pdf'
  },
  {
    id: 'carta-abonatoria-muvneza',
    title: 'Carta Abonatória - MUV / NEZA',
    category: 'Cartas Abonatórias',
    description: 'Carta abonatória referente a projectos realizados em parceria MUV e NEZA.',
    url: '/docs/trabalhos-realizados/carta-abonatoria-muvneza.pdf'
  },
  {
    id: 'neza-carta-abonatoria',
    title: 'Carta Abonatória - NEZA',
    category: 'Cartas Abonatórias',
    description: 'Documento de reconhecimento técnico e satisfação de cliente referente aos serviços prestados.',
    url: '/docs/trabalhos-realizados/neza-carta-abonatoria.pdf'
  },
  {
    id: 'consultoria-megaza-chire',
    title: 'Consultoria: Avaliação Técnica e Visita ao Local - Micro-redes Solares de Megaza e Chire',
    category: 'Relatórios & Consultorias',
    description: 'Relatório de avaliação técnica e visita de campo para projectos de micro-redes solares em sistemas isolados.',
    url: '/docs/trabalhos-realizados/consultoria-megaza-chire-avaliacao.pdf'
  },
  {
    id: 'megaza-chire-site-visit',
    title: 'Megaza & Chire Off-grid Project - Site Visit Final Report',
    category: 'Relatórios & Consultorias',
    description: 'Relatório final de visita ao local do projecto off-grid de Megaza e Chire (Zambézia).',
    url: '/docs/trabalhos-realizados/megaza-chire-site-visit-report.pdf'
  },
  {
    id: 'solar-12kw',
    title: 'Trabalho Similar - Energia Solar 12 kW',
    category: 'Projectos Solares',
    description: 'Documentação de referência de sistema de energia solar fotovoltaica de 12 kW.',
    url: '/docs/trabalhos-realizados/trabalho-energia-solar-12kw.pdf'
  },
  {
    id: 'solar-6-5kw-nampula',
    title: 'Trabalho Similar - Energia Solar 6.5 kW (Nampula)',
    category: 'Projectos Solares',
    description: 'Documentação técnica de sistema de energia solar de 6.5 kW implementado em Nampula.',
    url: '/docs/trabalhos-realizados/trabalho-energia-solar-6-5kw-nampula.pdf'
  },
  {
    id: 'solar-6-5kw',
    title: 'Trabalho Similar - Energia Solar 6.5 kW',
    category: 'Projectos Solares',
    description: 'Documentação de referência de projecto de energia solar fotovoltaica de 6.5 kW.',
    url: '/docs/trabalhos-realizados/trabalho-energia-solar-6-5kw.pdf'
  },
  {
    id: 'checklist-importacao-solutions',
    title: 'Checklist de Importação - Solutions Importadora',
    category: 'Documentos & Guias',
    description: 'Guia e checklist técnico de processos de importação e logística.',
    url: '/docs/trabalhos-realizados/checklist-importacao-solutions-importadora.pdf'
  },
  {
    id: 'checklist-importacao',
    title: 'Checklist de Importação',
    category: 'Documentos & Guias',
    description: 'Documento de apoio operacional para procedimentos de importação de bens e materiais.',
    url: '/docs/trabalhos-realizados/checklist-importacao.pdf'
  }
]
