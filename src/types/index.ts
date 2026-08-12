export type Theme = 'dark' | 'light'

export interface RendaData {
  nome: string
  rendaMensal: number
  rendaExtra: number
  dependentes: number
}

export interface DespesasData {
  moradia: number
  alimentacao: number
  transporte: number
  lazer: number
  saude: number
  outras: number
}

export interface DividasData {
  possuiDividas: boolean
  valorTotalDividas: number
  parcelaMensal: number
  tipoDivida: string
}

export interface ObjetivosData {
  objetivoPrincipal: string
  prazoMeses: number
  valorDesejado: number
  perfilRisco: 'conservador' | 'moderado' | 'arrojado'
}

export interface SimulacaoData {
  renda: RendaData
  despesas: DespesasData
  dividas: DividasData
  objetivos: ObjetivosData
}

export interface DiagnosticoIA {
  diagnostico: string
  pontosFortesEFracos: {
    pontosFortes: string[]
    pontosFracos: string[]
  }
  recomendacoes: string[]
  proximosPassos: string[]
  saudeFinanceira: 'critica' | 'atencao' | 'estavel' | 'saudavel'
}

export const SIMULACAO_INICIAL: SimulacaoData = {
  renda: { nome: '', rendaMensal: 0, rendaExtra: 0, dependentes: 0 },
  despesas: { moradia: 0, alimentacao: 0, transporte: 0, lazer: 0, saude: 0, outras: 0 },
  dividas: { possuiDividas: false, valorTotalDividas: 0, parcelaMensal: 0, tipoDivida: '' },
  objetivos: { objetivoPrincipal: '', prazoMeses: 12, valorDesejado: 0, perfilRisco: 'moderado' },
}
