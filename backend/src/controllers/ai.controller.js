import Course from '../models/Course.js';
import Service from '../models/Service.js';
import Project from '../models/Project.js';
import Product from '../models/Product.js';
import Workshop from '../models/Workshop.js';
import Setting from '../models/Setting.js';

const CACHE_TTL_MS = 60 * 1000; // 1 minute cache
let knowledgeCache = {
  timestamp: 0,
  data: null
};

const PUBLIC_SETTING_KEYS = [
  'about_us',
  'partners',
  'impact_stats',
  'enterprise_systems',
  'youtube_shorts',
  'site_contact',
  'contact_info',
  'home_hero'
];

const STOP_WORDS = new Set([
  'a', 'o', 'os', 'as', 'de', 'do', 'da', 'dos', 'das', 'em', 'no', 'na', 'nos', 'nas',
  'um', 'uma', 'uns', 'umas', 'e', 'ou', 'que', 'qual', 'quais', 'como', 'onde', 'para',
  'por', 'com', 'sem', 'sobre', 'tem', 'têm', 'quero', 'preciso', 'gostaria', 'saber',
  'ver', 'mostrar', 'me', 'meu', 'minha', 'seu', 'sua', 'the', 'is', 'are', 'of', 'to',
  'in', 'for', 'and', 'or', 'with', 'about', 'what', 'which', 'how', 'do', 'does'
]);

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function tokenize(query) {
  return normalizeText(query)
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter(token => token.length >= 2 && !STOP_WORDS.has(token));
}

function resolveAiConfig() {
  const explicitUrl = process.env.AI_API_URL?.trim();
  const explicitKey = process.env.AI_API_KEY?.trim();
  const groqKey = process.env.GROQ_API_KEY?.trim();
  const openRouterKey = process.env.OPENROUTER_API_KEY?.trim();

  let apiUrl = explicitUrl;
  let apiKey = explicitKey || groqKey || openRouterKey || '';
  let provider = process.env.AI_PROVIDER?.trim() || '';

  if (!apiUrl) {
    if (groqKey || (!openRouterKey && provider !== 'openrouter' && provider !== 'ollama')) {
      apiUrl = 'https://api.groq.com/openai/v1/chat/completions';
      provider = provider || 'groq';
    } else if (openRouterKey || provider === 'openrouter') {
      apiUrl = 'https://openrouter.ai/api/v1/chat/completions';
      provider = provider || 'openrouter';
    } else if (provider === 'ollama') {
      apiUrl = 'http://localhost:11434/v1/chat/completions';
    }
  } else if (!provider) {
    if (apiUrl.includes('groq.com')) provider = 'groq';
    else if (apiUrl.includes('openrouter.ai')) provider = 'openrouter';
    else if (apiUrl.includes('11434') || apiUrl.includes('ollama')) provider = 'ollama';
    else provider = 'openai-compatible';
  }

  const defaultModel = provider === 'ollama' ? 'gpt-oss:20b' : 'openai/gpt-oss-20b';
  const model = process.env.AI_MODEL?.trim() || defaultModel;
  const enabled = Boolean(apiKey) || provider === 'ollama';

  return { apiUrl, apiKey, model, provider, enabled };
}

function formatPriceMZN(price) {
  if (typeof price !== 'number' || Number.isNaN(price) || price <= 0) return null;
  return `${price.toLocaleString('pt-MZ')} MZN`;
}

async function getSiteKnowledgeBase() {
  const now = Date.now();
  if (knowledgeCache.data && now - knowledgeCache.timestamp < CACHE_TTL_MS) {
    return knowledgeCache.data;
  }

  const [courses, services, projects, products, workshops, settings] = await Promise.all([
    Course.find({ published: true })
      .select('title slug shortDescription description priceMZN priceUSD discountMZN categories level duration tags objectives certificate image')
      .sort({ featured: -1, createdAt: -1 })
      .lean()
      .catch(() => []),
    Service.find({})
      .select('title description category slug image featured')
      .sort({ order: 1, createdAt: -1 })
      .lean()
      .catch(() => []),
    Project.find({})
      .select('title category description tags link images')
      .sort({ order: 1, createdAt: -1 })
      .lean()
      .catch(() => []),
    Product.find({ isActive: { $ne: false } })
      .select('name description price category stock images')
      .sort({ order: 1, createdAt: -1 })
      .lean()
      .catch(() => []),
    Workshop.find({ isActive: { $ne: false } })
      .select('title description date location link image')
      .sort({ date: -1 })
      .lean()
      .catch(() => []),
    Setting.find({ key: { $in: PUBLIC_SETTING_KEYS } })
      .select('key value')
      .lean()
      .catch(() => [])
  ]);

  const settingsMap = {};
  for (const s of settings) {
    settingsMap[s.key] = s.value;
  }

  const data = {
    courses,
    services,
    projects,
    products,
    workshops,
    settings: settingsMap
  };

  knowledgeCache = { timestamp: now, data };
  return data;
}

function parseScopeFromQuery(rawQuery, explicitScope) {
  const scopeAliases = {
    cursos: 'courses',
    curso: 'courses',
    courses: 'courses',
    servicos: 'services',
    servico: 'services',
    services: 'services',
    portfolio: 'portfolio',
    portifolio: 'portfolio',
    projetos: 'portfolio',
    projectos: 'portfolio',
    loja: 'shop',
    produtos: 'shop',
    vendas: 'shop',
    shop: 'shop',
    workshops: 'workshops',
    workshop: 'workshops',
    eventos: 'workshops',
    sobre: 'about',
    about: 'about',
    empresa: 'about'
  };

  let scope = explicitScope && explicitScope !== 'all' ? explicitScope : 'all';
  let cleanQuery = String(rawQuery || '').trim();

  const match = cleanQuery.match(/@([a-zA-ZÀ-ÿ0-9_-]+)/);
  if (match) {
    const alias = normalizeText(match[1]);
    if (scopeAliases[alias]) {
      scope = scopeAliases[alias];
      cleanQuery = cleanQuery.replace(match[0], '').trim();
    }
  }

  return { scope, cleanQuery: cleanQuery || rawQuery.trim() };
}

function scoreText(haystack, tokens, fullQueryNorm, weight = 1) {
  const norm = normalizeText(haystack);
  if (!norm) return 0;
  let score = 0;
  if (fullQueryNorm.length >= 3 && norm.includes(fullQueryNorm)) {
    score += 10 * weight;
  }
  for (const token of tokens) {
    if (norm.includes(token)) {
      score += 3 * weight;
    }
  }
  return score;
}

function searchDatabaseRecords(kb, query, scope = 'all') {
  const tokens = tokenize(query);
  const fullNorm = normalizeText(query);
  const matches = [];

  const allow = (type) => scope === 'all' || scope === type;

  if (allow('courses')) {
    for (const c of kb.courses) {
      const titlePt = c.title?.pt || c.title?.en || '';
      const titleEn = c.title?.en || '';
      const desc = `${c.shortDescription?.pt || ''} ${c.description?.pt || ''} ${(c.categories || []).join(' ')} ${(c.tags || []).join(' ')}`;
      const score =
        scoreText(`${titlePt} ${titleEn}`, tokens, fullNorm, 2.5) +
        scoreText(desc, tokens, fullNorm, 1);

      if (score > 0 || (scope === 'courses' && tokens.length === 0)) {
        const finalPrice = c.discountMZN > 0 && c.discountMZN < c.priceMZN ? c.discountMZN : c.priceMZN;
        matches.push({
          type: 'course',
          badge: 'Curso',
          title: titlePt,
          subtitle: c.shortDescription?.pt || (c.description?.pt || '').slice(0, 140),
          price: formatPriceMZN(finalPrice),
          meta: c.level ? `Nível: ${c.level}` : null,
          route: `/courses/${c.slug || c._id}`,
          image: c.image || null,
          score: score || 1
        });
      }
    }
  }

  if (allow('services')) {
    for (const s of kb.services) {
      const titlePt = s.title?.pt || s.title?.en || '';
      const desc = `${s.description?.pt || ''} ${s.description?.en || ''} ${s.category || ''}`;
      const score =
        scoreText(titlePt, tokens, fullNorm, 2.5) +
        scoreText(desc, tokens, fullNorm, 1);

      if (score > 0 || (scope === 'services' && tokens.length === 0)) {
        matches.push({
          type: 'service',
          badge: 'Serviço',
          title: titlePt,
          subtitle: (s.description?.pt || '').slice(0, 140),
          price: null,
          meta: s.category || null,
          route: '/services',
          image: s.image || null,
          score: score || 1
        });
      }
    }
  }

  if (allow('portfolio')) {
    for (const p of kb.projects) {
      const desc = `${p.description || ''} ${p.category || ''} ${(p.tags || []).join(' ')}`;
      const score =
        scoreText(p.title, tokens, fullNorm, 2.5) +
        scoreText(desc, tokens, fullNorm, 1);

      if (score > 0 || (scope === 'portfolio' && tokens.length === 0)) {
        matches.push({
          type: 'project',
          badge: 'Portfólio',
          title: p.title,
          subtitle: (p.description || '').slice(0, 140),
          price: null,
          meta: p.category || null,
          route: '/portifolio',
          image: p.images?.[0] || null,
          score: score || 1
        });
      }
    }
  }

  if (allow('shop')) {
    for (const prod of kb.products) {
      const desc = `${prod.description || ''} ${prod.category || ''}`;
      const score =
        scoreText(prod.name, tokens, fullNorm, 2.5) +
        scoreText(desc, tokens, fullNorm, 1);

      if (score > 0 || (scope === 'shop' && tokens.length === 0)) {
        matches.push({
          type: 'product',
          badge: 'Loja',
          title: prod.name,
          subtitle: (prod.description || '').slice(0, 140),
          price: formatPriceMZN(prod.price),
          meta: prod.category || null,
          route: '/vendas',
          image: prod.images?.[0] || null,
          score: score || 1
        });
      }
    }
  }

  if (allow('workshops')) {
    for (const w of kb.workshops) {
      const titlePt = w.title?.pt || w.title?.en || '';
      const desc = `${w.description?.pt || ''} ${w.location?.pt || ''}`;
      const score =
        scoreText(titlePt, tokens, fullNorm, 2.5) +
        scoreText(desc, tokens, fullNorm, 1);

      if (score > 0 || (scope === 'workshops' && tokens.length === 0)) {
        matches.push({
          type: 'workshop',
          badge: 'Workshop',
          title: titlePt,
          subtitle: (w.description?.pt || w.location?.pt || '').slice(0, 140),
          price: null,
          meta: w.date ? new Date(w.date).toLocaleDateString('pt-MZ') : null,
          route: '/',
          externalLink: w.link || null,
          image: w.image || null,
          score: score || 1
        });
      }
    }
  }

  matches.sort((a, b) => b.score - a.score);
  return matches.slice(0, 6);
}

function buildCompactContext(kb) {
  const lines = [];

  lines.push('=== SOBRE A MUV GROUP / MUV EDUCAÇÃO E ENGENHARIA ===');
  lines.push('Plataforma de cursos técnicos, engenharia, energia solar/renovável, consultoria, sistemas empresariais e loja técnica em Moçambique.');
  lines.push('Rotas do site: Início (/), Cursos (/courses), Serviços (/services), Portfólio (/portifolio), Loja (/vendas), Sobre Nós (/about).');

  if (kb.settings?.about_us) {
    const about = kb.settings.about_us;
    const aboutText = typeof about === 'string'
      ? about
      : JSON.stringify(about).slice(0, 1200);
    lines.push(`Sobre nós (BD): ${aboutText}`);
  }

  if (kb.courses.length > 0) {
    lines.push('\n=== CURSOS DISPONÍVEIS ===');
    for (const c of kb.courses.slice(0, 35)) {
      const title = c.title?.pt || c.title?.en;
      const price = formatPriceMZN(c.discountMZN > 0 && c.discountMZN < c.priceMZN ? c.discountMZN : c.priceMZN) || 'Sob consulta';
      const cats = (c.categories || []).join(', ');
      const shortDesc = (c.shortDescription?.pt || c.description?.pt || '').replace(/\s+/g, ' ').slice(0, 160);
      lines.push(`- ${title} | Preço: ${price} | Nível: ${c.level || 'todos'} | Categorias: ${cats} | Rota: /courses/${c.slug || c._id} | Resumo: ${shortDesc}`);
    }
  }

  if (kb.services.length > 0) {
    lines.push('\n=== SERVIÇOS ===');
    for (const s of kb.services.slice(0, 25)) {
      const title = s.title?.pt || s.title?.en;
      const desc = (s.description?.pt || '').replace(/\s+/g, ' ').slice(0, 160);
      lines.push(`- ${title} (${s.category}) | Rota: /services | ${desc}`);
    }
  }

  if (kb.projects.length > 0) {
    lines.push('\n=== PORTFÓLIO / PROJETOS ===');
    for (const p of kb.projects.slice(0, 20)) {
      const desc = (p.description || '').replace(/\s+/g, ' ').slice(0, 140);
      lines.push(`- ${p.title} (${p.category}) | Rota: /portifolio | ${desc}`);
    }
  }

  if (kb.products.length > 0) {
    lines.push('\n=== LOJA / PRODUTOS ===');
    for (const prod of kb.products.slice(0, 25)) {
      const price = formatPriceMZN(prod.price) || 'Sob consulta';
      const desc = (prod.description || '').replace(/\s+/g, ' ').slice(0, 140);
      lines.push(`- ${prod.name} (${prod.category}) | Preço: ${price} | Stock: ${prod.stock ?? 'N/D'} | Rota: /vendas | ${desc}`);
    }
  }

  if (kb.workshops.length > 0) {
    lines.push('\n=== WORKSHOPS ===');
    for (const w of kb.workshops.slice(0, 10)) {
      const title = w.title?.pt || w.title?.en;
      const dateStr = w.date ? new Date(w.date).toLocaleDateString('pt-MZ') : '';
      lines.push(`- ${title} | Data: ${dateStr} | Local: ${w.location?.pt || ''} | ${(w.description?.pt || '').slice(0, 120)}`);
    }
  }

  return lines.join('\n');
}

function buildFallbackAnswer(query, scope, results, kb) {
  if (results.length > 0) {
    const list = results
      .slice(0, 4)
      .map(r => `• **${r.title}** (${r.badge}${r.price ? ` — ${r.price}` : ''})`)
      .join('\n');

    return `Encontrei **${results.length}** resultado${results.length > 1 ? 's' : ''} na base de dados da MUV para "${query}":\n\n${list}\n\nClique em qualquer cartão abaixo para abrir diretamente a página correspondente.`;
  }

  const counts = [
    kb.courses.length ? `${kb.courses.length} cursos` : null,
    kb.services.length ? `${kb.services.length} serviços` : null,
    kb.projects.length ? `${kb.projects.length} projetos` : null,
    kb.products.length ? `${kb.products.length} produtos na loja` : null,
    kb.workshops.length ? `${kb.workshops.length} workshops` : null
  ].filter(Boolean).join(', ');

  return `Não encontrei correspondência exata na base de dados para "${query}"${scope !== 'all' ? ` na secção selecionada` : ''}. Atualmente temos catalogados ${counts || 'os conteúdos da MUV'}. Experimente usar palavras-chave como **AutoCAD**, **Solar**, **Revit**, **Consultoria** ou usar filtros como **@cursos**, **@serviços**, **@loja** ou **@portfólio**.`;
}

async function callGptOss20b({ config, query, scope, history, kb, results }) {
  const systemPrompt = [
    'És o Assistente IA oficial da MUV Group (MUV Educação e Engenharia) em Moçambique.',
    'Responde sempre no mesmo idioma do utilizador (por defeito Português de Moçambique/Portugal).',
    'Usa EXCLUSIVAMENTE os dados reais da base de dados do site fornecidos abaixo. Nunca inventes preços, cursos, produtos ou serviços que não estejam listados.',
    'Sê claro, útil, direto e objetivo (máximo ~180 palavras, usa listas curtas com marcadores quando ajudar).',
    'Quando recomendares itens, menciona o nome exato e preço (se disponível) e indica que o utilizador pode clicar nos cartões abaixo para aceder.',
    scope !== 'all' ? `O utilizador filtrou a pesquisa especificamente para: ${scope}.` : '',
    '',
    buildCompactContext(kb)
  ].filter(Boolean).join('\n');

  const safeHistory = Array.isArray(history)
    ? history
        .slice(-6)
        .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
        .map(m => ({ role: m.role, content: m.content.slice(0, 1000) }))
    : [];

  const messages = [
    { role: 'system', content: systemPrompt },
    ...safeHistory,
    { role: 'user', content: query }
  ];

  const headers = {
    'Content-Type': 'application/json'
  };
  if (config.apiKey) {
    headers.Authorization = `Bearer ${config.apiKey}`;
  }
  if (config.provider === 'openrouter') {
    headers['HTTP-Referer'] = process.env.FRONTEND_URL || 'https://muv.co.mz';
    headers['X-Title'] = 'MUV Academy AI Search';
  }

  const modelsToTry = [config.model];
  if (config.provider === 'openrouter') {
    if (config.model === 'openai/gpt-oss-20b') {
      modelsToTry.push('openai/gpt-oss-20b:free');
    } else if (config.model === 'openai/gpt-oss-20b:free') {
      modelsToTry.push('openai/gpt-oss-20b');
    }
  }

  let lastError = null;
  for (const candidateModel of modelsToTry) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);

    try {
      const response = await fetch(config.apiUrl, {
        method: 'POST',
        headers,
        signal: controller.signal,
        body: JSON.stringify({
          model: candidateModel,
          messages,
          temperature: 0.3,
          max_tokens: 1200
        })
      });

      if (!response.ok) {
        const errorBody = await response.text().catch(() => '');
        lastError = new Error(`AI provider HTTP ${response.status} (${candidateModel}): ${errorBody.slice(0, 200)}`);
        continue;
      }

      const payload = await response.json();
      const content = payload?.choices?.[0]?.message?.content?.trim();
      if (!content) {
        lastError = new Error(`Empty response from AI provider (${candidateModel})`);
        continue;
      }
      return content;
    } catch (err) {
      lastError = err;
    } finally {
      clearTimeout(timeout);
    }
  }

  throw lastError || new Error('AI inference failed');
}

export const getAiStatus = async (req, res) => {
  try {
    const config = resolveAiConfig();
    const kb = await getSiteKnowledgeBase();

    res.status(200).json({
      success: true,
      data: {
        model: config.model,
        provider: config.provider,
        aiEnabled: config.enabled,
        indexed: {
          courses: kb.courses.length,
          services: kb.services.length,
          projects: kb.projects.length,
          products: kb.products.length,
          workshops: kb.workshops.length
        }
      }
    });
  } catch (error) {
    console.error('AI Status Error:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao verificar estado da IA.'
    });
  }
};

export const askMuvAi = async (req, res) => {
  try {
    const rawQuery = typeof req.body?.query === 'string' ? req.body.query.trim() : '';
    const explicitScope = typeof req.body?.scope === 'string' ? req.body.scope : 'all';
    const history = Array.isArray(req.body?.history) ? req.body.history : [];

    if (!rawQuery) {
      return res.status(400).json({
        success: false,
        message: 'Por favor, escreva uma pergunta ou termo de pesquisa.'
      });
    }

    if (rawQuery.length > 600) {
      return res.status(400).json({
        success: false,
        message: 'A pergunta é muito longa (máximo 600 caracteres).'
      });
    }

    const { scope, cleanQuery } = parseScopeFromQuery(rawQuery, explicitScope);
    const kb = await getSiteKnowledgeBase();
    const results = searchDatabaseRecords(kb, cleanQuery, scope);
    const config = resolveAiConfig();

    let answer = '';
    let mode = 'database';
    let warning = null;

    if (config.enabled) {
      try {
        answer = await callGptOss20b({
          config,
          query: cleanQuery,
          scope,
          history,
          kb,
          results
        });
        mode = 'ai';
      } catch (aiError) {
        console.error('GPT-OSS-20B inference error (falling back to DB search):', aiError.message);
        answer = buildFallbackAnswer(cleanQuery, scope, results, kb);
        warning = 'Modelo IA temporariamente indisponível; a mostrar resultados diretos da base de dados.';
      }
    } else {
      answer = buildFallbackAnswer(cleanQuery, scope, results, kb);
      warning = 'Pesquisa direta na base de dados (configure AI_API_KEY ou GROQ_API_KEY no servidor para ativar gpt-oss-20b).';
    }

    res.status(200).json({
      success: true,
      data: {
        answer,
        results,
        scope,
        mode,
        model: config.model,
        warning
      }
    });
  } catch (error) {
    console.error('Ask MUV AI Error:', error);
    res.status(500).json({
      success: false,
      message: 'Erro ao processar a pesquisa com IA.'
    });
  }
};
