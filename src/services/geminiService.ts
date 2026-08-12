import type { SimulacaoData, DiagnosticoIA } from '../types'

const GEMINI_MODEL = 'gemini-2.0-flash'
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`

function montarPrompt(dados: SimulacaoData): string {
  const rendaTotal = dados.renda.rendaMensal + dados.renda.rendaExtra
  const despesasTotal =
    dados.despesas.moradia +
    dados.despesas.alimentacao +
    dados.despesas.transporte +
    dados.despesas.lazer +
    dados.despesas.saude +
    dados.despesas.outras
  const saldoMensal = rendaTotal - despesasTotal - (dados.dividas.possuiDividas ? dados.dividas.parcelaMensal : 0)

  return `
Você é um educador financeiro experiente, didático e direto. Analise a simulação financeira abaixo e responda APENAS com um JSON válido (sem markdown, sem texto fora do JSON), seguindo exatamente este formato:

{
  "diagnostico": "um parágrafo (3-5 frases) explicando a situação financeira atual da pessoa de forma clara e empática",
  "pontosFortesEFracos": {
    "pontosFortes": ["ponto forte 1", "ponto forte 2"],
    "pontosFracos": ["ponto fraco 1", "ponto fraco 2"]
  },
  "recomendacoes": ["recomendação prática 1", "recomendação prática 2", "recomendação prática 3"],
  "proximosPassos": ["passo objetivo 1", "passo objetivo 2", "passo objetivo 3"],
  "saudeFinanceira": "critica" | "atencao" | "estavel" | "saudavel"
}

Dados da simulação:
- Nome: ${dados.renda.nome || 'não informado'}
- Renda mensal: R$ ${dados.renda.rendaMensal.toFixed(2)}
- Renda extra: R$ ${dados.renda.rendaExtra.toFixed(2)}
- Dependentes: ${dados.renda.dependentes}
- Despesas com moradia: R$ ${dados.despesas.moradia.toFixed(2)}
- Despesas com alimentação: R$ ${dados.despesas.alimentacao.toFixed(2)}
- Despesas com transporte: R$ ${dados.despesas.transporte.toFixed(2)}
- Despesas com lazer: R$ ${dados.despesas.lazer.toFixed(2)}
- Despesas com saúde: R$ ${dados.despesas.saude.toFixed(2)}
- Outras despesas: R$ ${dados.despesas.outras.toFixed(2)}
- Possui dívidas: ${dados.dividas.possuiDividas ? 'sim' : 'não'}
- Valor total das dívidas: R$ ${dados.dividas.valorTotalDividas.toFixed(2)}
- Parcela mensal das dívidas: R$ ${dados.dividas.parcelaMensal.toFixed(2)}
- Tipo de dívida: ${dados.dividas.tipoDivida || 'não informado'}
- Objetivo principal: ${dados.objetivos.objetivoPrincipal || 'não informado'}
- Prazo do objetivo: ${dados.objetivos.prazoMeses} meses
- Valor desejado para o objetivo: R$ ${dados.objetivos.valorDesejado.toFixed(2)}
- Perfil de risco: ${dados.objetivos.perfilRisco}
- Saldo mensal calculado (renda - despesas - dívidas): R$ ${saldoMensal.toFixed(2)}

Seja específico, use os números fornecidos, e adapte o tom aos dados (não seja genérico). Responda somente com o JSON.
`.trim()
}

function extrairJSON(texto: string): DiagnosticoIA {
  const limpo = texto.replace(/```json/gi, '').replace(/```/g, '').trim()
  const inicio = limpo.indexOf('{')
  const fim = limpo.lastIndexOf('}')
  if (inicio === -1 || fim === -1) throw new Error('A resposta da IA não continha um JSON válido.')
  return JSON.parse(limpo.slice(inicio, fim + 1)) as DiagnosticoIA
}

export async function gerarDiagnostico(dados: SimulacaoData, apiKey: string): Promise<DiagnosticoIA> {
  if (!apiKey) {
    throw new Error('Chave de API do Gemini não configurada. Adicione sua chave nas configurações.')
  }

  const response = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: montarPrompt(dados) }] }],
      generationConfig: { temperature: 0.7, maxOutputTokens: 1024 },
    }),
  })

  if (!response.ok) {
    const erro = await response.text()
    throw new Error(`Erro ao consultar a IA (${response.status}): ${erro}`)
  }

  const data = await response.json()
  const texto: string | undefined = data?.candidates?.[0]?.content?.parts?.[0]?.text
  if (!texto) throw new Error('A IA não retornou nenhum conteúdo. Tente novamente.')

  return extrairJSON(texto)
}
