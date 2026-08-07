const GROQ_API_BASE = 'https://api.groq.com/openai/v1';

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
    return res.status(200).json({ status: 'API AI Assistant Active - Groq Free' });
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

  const activeApiKey = apiKey || process.env.GROQ_API_KEY;

  if (!activeApiKey) {
    return res.status(400).json({
      success: false,
      error: 'Chave de API Groq não configurada.',
      fallbackMessage: '⚠️ Lessie AI indisponível. Obtenha uma chave gratuita em console.groq.com',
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
    const groqResponse = await fetch(`${GROQ_API_BASE}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${activeApiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: SYSTEM_INSTRUCTION },
          { role: 'user', content: fullPrompt },
        ],
        temperature: 0.5,
        max_tokens: 1024,
      }),
    });

    const groqData = await groqResponse.json();

    if (!groqResponse.ok) {
      console.error('Groq API error:', groqData);
      return res.status(500).json({
        success: false,
        error: groqData.error?.message || 'Erro na API Groq.',
      });
    }

    const resultText = groqData.choices?.[0]?.message?.content || 'Sem resposta gerada.';

    return res.status(200).json({ success: true, result: resultText });
  } catch (error) {
    console.error('Error in AI Copilot endpoint:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Falha ao comunicar com a API Groq.',
    });
  }
}
