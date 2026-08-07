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

// Gemini AI Copilot Endpoint
app.post('/api/crm/ai-assistant', async (req, res) => {
  try {
    const { action, dealContext, clientContext, prompt, language } = req.body;

    const isPt = language === 'pt-BR';

    let systemInstruction = `You are the Enterprise CRM Sales Intelligence AI powered by Gemini.
You analyze deal opportunities, lead scores, buyer personas, closing strategies, and draft high-converting corporate emails.
Keep responses highly professional, concise, structured with bullet points or numbered recommendations, and styled in an authoritative Cyber-Industrial CRM advisory tone.
Always reply in ${isPt ? 'Portuguese (pt-BR)' : 'English'}.`;

    let userPrompt = '';

    if (action === 'analyze_deal') {
      userPrompt = `Analyze the following sales deal and provide a concrete 3-step Closing Strategy and Risk Analysis:
Deal Title: ${dealContext?.title}
Company: ${dealContext?.company}
Value: $${dealContext?.value}
Stage: ${dealContext?.stage}
Probability: ${dealContext?.probability}%
Lead Score: ${dealContext?.leadScore}/100
Tags: ${dealContext?.tags?.join(', ')}
Summary: ${dealContext?.summary}`;
    } else if (action === 'draft_email') {
      userPrompt = `Draft a personalized, high-converting enterprise follow-up email for this client:
Client: ${clientContext?.name || dealContext?.clientName}
Company: ${clientContext?.company || dealContext?.company}
Industry: ${clientContext?.industry || 'Technology'}
Deal Context: ${dealContext?.title || 'Enterprise Software Solution'}
Value: $${dealContext?.value || 100000}`;
    } else if (action === 'score_explanation') {
      userPrompt = `Explain why this client received a Lead Score of ${clientContext?.leadScore || dealContext?.leadScore}/100 and suggest 2 actions to increase it:
Client/Company: ${clientContext?.company || dealContext?.company}
Tier: ${clientContext?.tier || 'Enterprise'}
MRR Estimate: $${clientContext?.mrr || dealContext?.value}`;
    } else {
      userPrompt = prompt || (isPt ? 'Como otimizar a conversão do pipeline este mês?' : 'How to optimize pipeline conversion this month?');
    }

    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const resultText = response.text || (isPt ? 'Sem resposta gerada.' : 'No response generated.');

    res.json({
      success: true,
      result: resultText,
    });
  } catch (error: any) {
    console.error('Error in AI Copilot endpoint:', error);
    res.status(500).json({
      success: false,
      error: error?.message || 'Failed to communicate with Gemini API.',
      fallbackMessage: req.body?.language === 'pt-BR' 
        ? '⚠️ O assistente de IA necessita da chave GEMINI_API_KEY configurada. Análise baseada em regras internas: Aumentar engajamento e enviar minuta de proposta.' 
        : '⚠️ AI Assistant requires a valid GEMINI_API_KEY. Rule-based recommendation: Increase engagement and send proposal draft.',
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
