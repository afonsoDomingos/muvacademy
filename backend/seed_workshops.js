import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Workshop from './src/models/Workshop.js';

dotenv.config({ path: 'backend/.env' });

const workshops = [
    {
        title: {
            pt: 'WORKSHOP: Inteligência Artificial para Negócios',
            en: 'WORKSHOP: Artificial Intelligence for Business'
        },
        description: {
            pt: 'A MUV Educação & Engenharia convida-o a participar num workshop dedicado à Inteligência Artificial e às suas aplicações no contexto empresarial. Uma oportunidade para aprofundar conhecimentos, explorar novas ferramentas tecnológicas e compreender como a Inteligência Artificial pode contribuir para a inovação e o crescimento dos negócios. Palestrantes: Afonso Domingos e Gil Vilanculo. Temas: Inteligência Artificial e Estratégia Empresarial, Transformação Digital e Novos Modelos de Negócio, Inteligência Artificial Generativa e Engenharia de Prompts, entre outros. Duração: 1h30min. Modalidade: On-line (Google Meet). Inscrições gratuitas. Informações: +258 84 958 8704 / +258 87 810 0981.',
            en: 'MUV Educação & Engenharia invites you to a workshop dedicated to Artificial Intelligence and its business applications. An opportunity to deepen knowledge, explore new technological tools and understand how AI can drive innovation and business growth. Speakers: Afonso Domingos and Gil Vilanculo. Topics: AI & Business Strategy, Digital Transformation & New Business Models, Generative AI & Prompt Engineering, among others. Duration: 1h30min. Format: Online (Google Meet). Free registration. Info: +258 84 958 8704 / +258 87 810 0981.'
        },
        date: new Date('2026-12-17T18:00:00+02:00'),
        location: { pt: 'On-line (Google Meet) | 1h30min | Gratuito', en: 'Online (Google Meet) | 1h30min | Free' },
        image: '/images/workshops/workshop-ia-negocios-dez-2026.jpg',
        link: 'https://forms.gle/H1NehdQvB3VnCHRL8',
        isActive: true
    },
    {
        title: {
            pt: 'WORKSHOP: Data Science, AI & Business Analytics',
            en: 'WORKSHOP: Data Science, AI & Business Analytics'
        },
        description: {
            pt: 'A MUV Educação & Engenharia convida-o a participar num workshop dedicado à Ciência de Dados, Inteligência Artificial e Business Analytics. Descubra como estas tecnologias estão a transformar empresas, indústrias e mercados, impulsionando a análise de dados, a inovação e a tomada de decisões estratégicas. Palestrante: Gil Vilanculos. Temas: Ciência de Dados e Estatística Aplicada, Machine Learning e Deep Learning, Séries Temporais e Modelos de Previsão, entre outros. Horário: 18h00 às 19h30. Inscrições gratuitas. Informações: +258 84 958 8704 / +258 87 810 0981.',
            en: 'MUV Educação & Engenharia invites you to a workshop dedicated to Data Science, Artificial Intelligence and Business Analytics. Discover how these technologies are transforming companies, industries and markets, driving data analysis, innovation and strategic decision-making. Speaker: Gil Vilanculos. Topics: Data Science & Applied Statistics, Machine Learning & Deep Learning, Time Series & Forecasting Models, among others. Time: 18:00 to 19:30. Free registration. Info: +258 84 958 8704 / +258 87 810 0981.'
        },
        date: new Date('2026-12-22T18:00:00+02:00'),
        location: { pt: 'On-line | 18h00 - 19h30 | Gratuito', en: 'Online | 18:00 - 19:30 | Free' },
        image: '/images/workshops/workshop-data-science-ai.jpg',
        link: 'https://forms.gle/7rTwfJStbWkhczYT6',
        isActive: true
    },
    {
        title: { pt: 'Workshop: Dimensionamento Fotovoltaico', en: 'Workshop: Photovoltaic Sizing' },
        description: { pt: 'Aprenda a projetar sistemas solares do zero com especialistas.', en: 'Learn to design solar systems from scratch with experts.' },
        date: new Date('2026-04-12T14:30:00Z'),
        location: { pt: 'Online / Zoom', en: 'Online / Zoom' },
        image: '/images/courses/pvsyst.jpg',
        link: 'https://zoom.us/j/muv-academy-solar',
        isActive: true
    },
    {
        title: { pt: 'Masterclass: Agile em Engenharia', en: 'Masterclass: Agile in Engineering' },
        description: { pt: 'Gestão de projetos complexos utilizando metodologias ágeis.', en: 'Complex project management using agile methodologies.' },
        date: new Date('2026-04-19T10:00:00Z'),
        location: { pt: 'MUV Hub - Maputo', en: 'MUV Hub - Maputo' },
        image: '/images/courses/ai-business.jpg',
        link: 'https://muv.co.mz/workshops/agile',
        isActive: true
    }
];

const seedWorkshops = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        await Workshop.deleteMany();
        await Workshop.insertMany(workshops);
        console.log('Workshops seeded successfully!');
        process.exit();
    } catch (error) {
        console.error('Error seeding workshops:', error);
        process.exit(1);
    }
};

seedWorkshops();
