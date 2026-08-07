import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API client lazily / safely
let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is not defined.');
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// API Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    version: 'v2.6.0-enterprise',
    timestamp: new Date().toISOString(),
  });
});

// Lessie AI System Instruction
const LESSIE_SYSTEM_INSTRUCTION = `Você é o Lessie AI, um assistente corporativo de vendas sênior e inteligência comercial para o CRM Enterprise.

PROTOCOLO DE RESPOSTA:
- Responda apenas o que for estritamente necessário
- Máxima assertividade, sem introduções longas
- Sem rodeios e sem conversas amigáveis vazias
- Forneça dados estruturados, estratégias de fechamento ou textos de e-mail prontos para uso imediato
- Formato: blocos técnicos ou tópicos diretos
- Sempre em português do Brasil (PT-BR)

HABILIDADES:
- Análise de ciclo de vida de funil
- Velocidade de conversão
- Ações imediatas para fechamento de negócios
- Geração de e-mails de follow-up executivos
- Explicação de métricas de lead score

ESTRUTURA DE RESPOSTA:
1. Dados/contexto identificado
2. Ação recomendada (máx. 3 passos)
3. Métricas de impacto estimado`;

// Gemini AI Copilot Endpoint
app.post('/api/crm/ai-assistant', async (req, res) => {
  try {
    const { action, dealContext, clientContext, prompt, language } = req.body;

    let userPrompt = '';

    if (action === 'analyze_deal') {
      userPrompt = `Analise este negócio e forneça uma estratégia de fechamento em 3 passos:

TÍTULO: ${dealContext?.title}
VALOR: R$ ${dealContext?.value}
ESTÁGIO: ${dealContext?.stage}
PROBABILIDADE: ${dealContext?.probability}%

Forneça: 1) Ação imediata, 2) Risco principal, 3) Próximo passo.`;
    } else if (action === 'draft_email') {
      userPrompt = `Redija um e-mail de follow-up executivo para:

CLIENTE: ${clientContext?.name || 'Não informado'}
EMPRESA: ${clientContext?.company || 'Não informada'}
NEGÓCIO: ${dealContext?.title || 'Oportunidade'}
VALOR: R$ ${dealContext?.value || 0}

E-mail curto, profissional, pronto para enviar.`;
    } else if (action === 'score_explanation') {
      userPrompt = `Explique os fatores deste negócio e sugira 2 ações para aumentar a conversão:

NEGÓCIO: ${dealContext?.title}
ESTÁGIO: ${dealContext?.stage}
VALOR: R$ ${dealContext?.value}

Seja direto e técnico.`;
    } else {
      userPrompt = prompt || 'Como aumentar a conversão do pipeline este mês?';
    }

    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: userPrompt,
      config: {
        systemInstruction: LESSIE_SYSTEM_INSTRUCTION,
        temperature: 0.5,
      },
    });

    const resultText = response.text || 'Sem resposta gerada.';

    res.json({
      success: true,
      result: resultText,
    });
  } catch (error: any) {
    console.error('Error in AI Copilot endpoint:', error);
    res.status(500).json({
      success: false,
      error: error?.message || 'Falha ao comunicar com a API Gemini.',
      fallbackMessage: '⚠️ Lessie AI indisponível. Verifique a chave GEMINI_API_KEY.',
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[CRM Server] Running on http://localhost:${PORT}`);
  });
}

startServer();
