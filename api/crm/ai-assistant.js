const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com/v1beta';

const SYSTEM_INSTRUCTION = `Você é o Lessie AI, um assistente corporativo de vendas sênior e inteligência comercial para o CRM Enterprise.

PROTOCOLO DE RESPOSTA:
- Responda apenas o que for estritamente necessário
- Máxima assertividade, sem introduções longas
- Sem rodeios e sem conversas amigáveis vazias
- Forneça dados estruturados, estratégias de fechamento ou textos de e-mail prontos para uso imediato
- Formato: blocos técnicos ou tópicos diretos
- Sempre em português do Brasil (PT-BR)`;

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'GET') {
    return res.status(200).json({ status: 'API AI Assistant Active' });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body;
  try {
    const rawBody = await req.body;
    if (!rawBody) {
      return res.status(400).json({ success: false, error: 'Payload vazio.' });
    }
    body = typeof rawBody === 'string' ? JSON.parse(rawBody) : rawBody;
  } catch (err) {
    return res.status(400).json({ success: false, error: 'Payload JSON inválido.' });
  }

  const { action, dealContext, clientContext, prompt, apiKey } = body || {};
  const userPrompt = prompt || '';

  if (!userPrompt && !action) {
    return res.status(400).json({ success: false, error: 'Prompt ou ação obrigatório.' });
  }

  const activeApiKey = apiKey || process.env.GEMINI_API_KEY;

  if (!activeApiKey) {
    return res.status(400).json({
      success: false,
      error: 'Chave de API do Gemini não configurada.',
      fallbackMessage: '⚠️ Lessie AI indisponível. Insira sua chave de API na aba de configurações.',
    });
  }

  let fullPrompt = userPrompt;

  if (action === 'analyze_deal') {
    fullPrompt = `Analise este negócio e forneça uma estratégia de fechamento em 3 passos:
TÍTULO: ${dealContext?.title || 'Não informado'}
VALOR: R$ ${dealContext?.value || 0}
ESTÁGIO: ${dealContext?.stage || 'Não informado'}
PROBABILIDADE: ${dealContext?.probability || 0}%
Forneça: 1) Ação imediata, 2) Risco principal, 3) Próximo passo.`;
  } else if (action === 'draft_email') {
    fullPrompt = `Redija um e-mail de follow-up executivo para:
CLIENTE: ${clientContext?.name || 'Não informado'}
EMPRESA: ${clientContext?.company || 'Não informada'}
NEGÓCIO: ${dealContext?.title || 'Oportunidade'}
VALOR: R$ ${dealContext?.value || 0}
E-mail curto, profissional, pronto para enviar.`;
  } else if (action === 'score_explanation') {
    fullPrompt = `Explique os fatores deste negócio e sugira 2 ações para aumentar a conversão:
NEGÓCIO: ${dealContext?.title || 'Não informado'}
ESTÁGIO: ${dealContext?.stage || 'Não informado'}
VALOR: R$ ${dealContext?.value || 0}
Seja direto e técnico.`;
  } else if (!fullPrompt) {
    fullPrompt = 'Como aumentar a conversão do pipeline este mês?';
  }

  try {
    const url = `${GEMINI_API_BASE}/models/gemini-2.0-flash:generateContent?key=${activeApiKey}`;

    const geminiResponse = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
        contents: [{ parts: [{ text: fullPrompt }] }],
        generationConfig: { temperature: 0.5 },
      }),
    });

    const geminiData = await geminiResponse.json();

    if (!geminiResponse.ok) {
      console.error('Gemini API error:', geminiData);
      return res.status(500).json({
        success: false,
        error: geminiData.error?.message || 'Erro na API Gemini.',
      });
    }

    const resultText = geminiData.candidates?.[0]?.content?.parts?.[0]?.text || 'Sem resposta gerada.';

    return res.status(200).json({ success: true, result: resultText });
  } catch (error) {
    console.error('Error in AI Copilot endpoint:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Falha ao comunicar com a API Gemini.',
    });
  }
}
