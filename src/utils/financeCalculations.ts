import type { SimulacaoData } from '../types'

export function calcularRendaTotal(dados: SimulacaoData): number {
  return dados.renda.rendaMensal + dados.renda.rendaExtra
}

export function calcularDespesasTotal(dados: SimulacaoData): number {
  const d = dados.despesas
  return d.moradia + d.alimentacao + d.transporte + d.lazer + d.saude + d.outras
}

export function calcularSaldoMensal(dados: SimulacaoData): number {
  const parcela = dados.dividas.possuiDividas ? dados.dividas.parcelaMensal : 0
  return calcularRendaTotal(dados) - calcularDespesasTotal(dados) - parcela
}

export function calcularComprometimentoRenda(dados: SimulacaoData): number {
  const renda = calcularRendaTotal(dados)
  if (renda <= 0) return 0
  const parcela = dados.dividas.possuiDividas ? dados.dividas.parcelaMensal : 0
  return ((calcularDespesasTotal(dados) + parcela) / renda) * 100
}

export function formatarMoeda(valor: number): string {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}
