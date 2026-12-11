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
