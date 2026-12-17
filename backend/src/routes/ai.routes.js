import express from 'express';
import rateLimit from 'express-rate-limit';
import { askMuvAi, getAiStatus } from '../controllers/ai.controller.js';

const router = express.Router();

const aiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minuto
  max: 30,             // máx 30 perguntas por minuto por IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Demasiadas pesquisas seguidas. Aguarde alguns segundos e tente novamente.'
  }
});

router.get('/status', getAiStatus);
router.post('/ask', aiLimiter, askMuvAi);

export default router;
