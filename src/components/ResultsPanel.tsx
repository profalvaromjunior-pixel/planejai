import type { DiagnosticoIA, SimulacaoData } from '../types'
import {
  calcularComprometimentoRenda,
  calcularDespesasTotal,
  calcularRendaTotal,
  calcularSaldoMensal,
  formatarMoeda,
} from '../utils/financeCalculations'

interface Props {
  dados: SimulacaoData
  diagnostico: DiagnosticoIA | null
  carregando: boolean
  erro: string | null
  onGerar: () => void
  onReiniciar: () => void
}

const SAUDE_LABEL: Record<DiagnosticoIA['saudeFinanceira'], string> = {
  critica: 'CRÍTICA',
  atencao: 'ATENÇÃO',
  estavel: 'ESTÁVEL',
  saudavel: 'SAUDÁVEL',
}

export function ResultsPanel({ dados, diagnostico, carregando, erro, onGerar, onReiniciar }: Props) {
  const rendaTotal = calcularRendaTotal(dados)
  const despesasTotal = calcularDespesasTotal(dados)
  const saldoMensal = calcularSaldoMensal(dados)
  const comprometimento = calcularComprometimentoRenda(dados)

  return (
    <div className="step-panel">
      <h2 className="step-panel__title">05 · Diagnóstico do Educador Financeiro</h2>
      <p className="step-panel__desc">Revise o resumo da sua simulação e gere o diagnóstico com IA.</p>

      <div className="summary-grid">
        <div className="summary-card">
          <span className="summary-card__label">Renda total</span>
          <span className="summary-card__value summary-card__value--positive">{formatarMoeda(rendaTotal)}</span>
        </div>
        <div className="summary-card">
          <span className="summary-card__label">Despesas totais</span>
          <span className="summary-card__value summary-card__value--negative">{formatarMoeda(despesasTotal)}</span>
        </div>
        <div className="summary-card">
          <span className="summary-card__label">Saldo mensal</span>
          <span className={`summary-card__value ${saldoMensal >= 0 ? 'summary-card__value--positive' : 'summary-card__value--negative'}`}>
            {formatarMoeda(saldoMensal)}
          </span>
        </div>
        <div className="summary-card">
          <span className="summary-card__label">Comprometimento da renda</span>
          <span className="summary-card__value">{comprometimento.toFixed(1)}%</span>
        </div>
      </div>

      {!diagnostico && !carregando && (
        <button className="primary-btn" onClick={onGerar}>
          ▸ Gerar diagnóstico com IA
        </button>
      )}

      {carregando && (
        <div className="scan-loader" role="status" aria-live="polite">
          <div className="scan-loader__bar" />
          <p>ANALISANDO SIMULAÇÃO · CONSULTANDO IA…</p>
        </div>
      )}

      {erro && (
        <div className="error-box">
          <strong>Não foi possível gerar o diagnóstico.</strong>
          <p>{erro}</p>
          <button className="primary-btn" onClick={onGerar}>
            Tentar novamente
          </button>
        </div>
      )}

      {diagnostico && !carregando && (
        <div className="diagnostico">
          <div className={`diagnostico__badge diagnostico__badge--${diagnostico.saudeFinanceira}`}>
            SAÚDE FINANCEIRA: {SAUDE_LABEL[diagnostico.saudeFinanceira]}
          </div>

          <section className="diagnostico__section">
            <h3>Diagnóstico</h3>
            <p>{diagnostico.diagnostico}</p>
          </section>

          <div className="diagnostico__cols">
            <section className="diagnostico__section">
              <h3>Pontos fortes</h3>
              <ul className="diagnostico__list diagnostico__list--positive">
                {diagnostico.pontosFortesEFracos.pontosFortes.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>
            <section className="diagnostico__section">
              <h3>Pontos de atenção</h3>
              <ul className="diagnostico__list diagnostico__list--negative">
                {diagnostico.pontosFortesEFracos.pontosFracos.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          <section className="diagnostico__section">
            <h3>Recomendações</h3>
            <ul className="diagnostico__list">
              {diagnostico.recomendacoes.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="diagnostico__section">
            <h3>Próximos passos</h3>
            <ol className="diagnostico__list diagnostico__list--steps">
              {diagnostico.proximosPassos.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ol>
          </section>

          <div className="diagnostico__actions">
            <button className="ghost-btn" onClick={onGerar}>
              ↻ Gerar novamente
            </button>
            <button className="ghost-btn" onClick={onReiniciar}>
              ✕ Nova simulação
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
