import { GoogleGenAI } from '@google/genai';

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { action, dealContext, clientContext, prompt, apiKey } = req.body;

    const activeApiKey = apiKey || process.env.GEMINI_API_KEY;

    if (!activeApiKey) {
      return res.status(400).json({
        success: false,
        error: 'Chave de API do Gemini não configurada. Insira sua chave na aba de IA.',
      });
    }

    const ai = new GoogleGenAI({ apiKey: activeApiKey });

    const systemInstruction = `Você é o Lessie AI, um assistente corporativo de vendas sênior e inteligência comercial para o CRM Enterprise.

PROTOCOLO DE RESPOSTA:
- Responda apenas o que for estritamente necessário
- Máxima assertividade, sem introduções longas
- Sem rodeios e sem conversas amigáveis vazias
- Forneça dados estruturados, estratégias de fechamento ou textos de e-mail prontos para uso imediato
- Formato: blocos técnicos ou tópicos diretos
- Sempre em português do Brasil (PT-BR)`;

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

    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.5,
      },
    });

    const resultText = response.text || 'Sem resposta gerada.';

    return res.status(200).json({
      success: true,
      result: resultText,
    });
  } catch (error) {
    console.error('Error in AI Copilot endpoint:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Falha ao comunicar com a API Gemini.',
      fallbackMessage: '⚠️ Lessie AI indisponível. Verifique a chave GEMINI_API_KEY.',
    });
  }
}
