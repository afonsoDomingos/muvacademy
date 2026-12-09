import mongoose from 'mongoose';
import Project from './src/models/Project.js';
import dotenv from 'dotenv';

dotenv.config();

const projects = [
  {
    title: 'EDM – Project Management',
    category: 'system',
    description: 'Plataforma destinada à gestão, monitoria e acompanhamento executivo de projectos estratégicos.',
    images: ['https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'],
    tags: ['Project Management', 'Executivo', 'Monitoria'],
    link: 'https://edm-project-management.vercel.app/',
    order: 1
  },
  {
    title: 'OCR MUV – Inteligência Documental Corporativa',
    category: 'web',
    description: 'Solução de inteligência documental corporativa que utiliza redes neuronais privadas para optimizar o processamento, a análise e a gestão de documentos empresariais.',
    images: ['https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=1200&q=80'],
    tags: ['OCR', 'Redes Neuronais', 'Automação'],
    link: 'https://ocrmuv.vercel.app/',
    order: 2
  },
  {
    title: 'GetPrediction – Análise Preditiva de Tráfego Cibernético',
    category: 'system',
    description: 'Sistema orientado para a análise preditiva de tráfego cibernético, permitindo apoiar a interpretação de padrões e a identificação de tendências.',
    images: ['https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80'],
    tags: ['Análise Preditiva', 'Cibersegurança', 'Dados'],
    link: 'https://getprediction.vercel.app/',
    order: 3
  },
  {
    title: 'Aegis Moçambique – Forecasting',
    category: 'system',
    description: 'Plataforma de previsão e inteligência de mercado concebida para apoiar a análise de tendências e o crescimento da indústria moçambicana.',
    images: ['https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80'],
    tags: ['Forecasting', 'Mercado', 'Indústria MZ'],
    link: 'https://aegis-forecasting.vercel.app/',
    order: 4
  },
  {
    title: 'Sistema de Gestão de Reclamações – Murex',
    category: 'system',
    description: 'Sistema desenvolvido para facilitar o registo, a organização, a gestão e o acompanhamento de reclamações.',
    images: ['https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80'],
    tags: ['Atendimento', 'Workflow', 'Rastreamento'],
    link: 'https://reclama-murex.vercel.app/',
    order: 5
  },
  {
    title: 'Planeador de Manutenção',
    category: 'system',
    description: 'Plataforma destinada ao planeamento, organização e acompanhamento de actividades de manutenção, contribuindo para uma gestão operacional mais eficiente.',
    images: ['https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80'],
    tags: ['Manutenção', 'Operações', 'Engenharia'],
    link: 'https://planeador-de-manuntencao.vercel.app/',
    order: 6
  },
  {
    title: 'Sistema de Monitoramento de Humidade',
    category: 'system',
    description: 'Solução tecnológica para o acompanhamento e monitoramento dos níveis de humidade, apoiando a gestão e o controlo das condições ambientais.',
    images: ['https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=1200&q=80'],
    tags: ['IoT', 'Sensores', 'Ambiente'],
    link: 'https://sistema-de-monitoramento-de-umidade.vercel.app/',
    order: 7
  },
  {
    title: 'SIGDREN – Sistema de Gestão de Drenagem',
    category: 'system',
    description: 'Plataforma institucional da EMSAAM destinada ao cadastro, monitoria de riscos, inspecção digital e manutenção da rede de drenagem pluvial da Matola.',
    images: ['https://images.unsplash.com/photo-1548345666-a5aa716f4e6a?auto=format&fit=crop&w=1200&q=80'],
    tags: ['GIS', 'EMSAAM', 'Matola', 'Drenagem'],
    link: 'https://sigdren.vercel.app/',
    order: 8
  },
  {
    title: 'NEZA GROUP – Plataforma Institucional',
    category: 'web',
    description: 'Plataforma institucional que apresenta soluções profissionais nas áreas de engenharia, infraestruturas, tecnologia e serviços integrados, com foco no desenvolvimento sustentável em Moçambique, África Austral e além-fronteiras.',
    images: ['https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80'],
    tags: ['Engenharia', 'Infraestruturas', 'Tecnologia'],
    link: 'https://nezagroup.vercel.app/',
    order: 9
  },
  {
    title: 'AM MUV – Aprendizagem em Inglês',
    category: 'web',
    description: 'Plataforma digital interactiva de aprendizagem em inglês desenvolvida pela MUV para capacitação linguística prática e acessível.',
    images: ['https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1200&q=80'],
    tags: ['EdTech', 'Inglês', 'E-Learning'],
    link: 'https://ammuv.vercel.app/',
    order: 10
  }
];

async function seedProjects() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Project.deleteMany({});
    console.log('Deleted existing projects');

    await Project.insertMany(projects);
    console.log('Inserted seed projects');

    mongoose.connection.close();
    console.log('Connection closed');
  } catch (error) {
    console.error('Error seeding projects:', error);
    process.exit(1);
  }
}

seedProjects();
