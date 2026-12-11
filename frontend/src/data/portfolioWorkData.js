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
