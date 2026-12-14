import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Workshop from './src/models/Workshop.js';

dotenv.config({ path: 'backend/.env' });

const workshops = [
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
