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
      // Exemplo de estrutura para adicionar novos projectos de consultoria:
      // {
      //   title: 'Nome do Projecto de Consultoria',
      //   client: 'Nome da Entidade / Cliente',
      //   year: '2026',
      //   description: 'Breve descrição do âmbito e impacto da consultoria.'
      // }
    ]
  },
  {
    id: 'fornecimento',
    number: '02',
    title: 'Fornecimento de Bens e Materiais',
    subtitle: 'Fornecimento de equipamentos eléctricos, sistemas de energia, materiais técnicos e soluções tecnológicas.',
    icon: 'pi pi-box',
    items: [
      // Exemplo de estrutura para adicionar novos fornecimentos:
      // {
      //   title: 'Nome do Fornecimento / Contrato',
      //   client: 'Nome da Entidade / Cliente',
      //   year: '2026',
      //   description: 'Breve descrição dos bens e materiais fornecidos.'
      // }
    ]
  }
]
