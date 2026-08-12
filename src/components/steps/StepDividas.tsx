import type { DividasData } from '../../types'
import { FormField } from '../FormField'

interface Props {
  dados: DividasData
  onChange: (dados: DividasData) => void
}

export function StepDividas({ dados, onChange }: Props) {
  return (
    <div className="step-panel">
      <h2 className="step-panel__title">03 · Dívidas e compromissos</h2>
      <p className="step-panel__desc">Sem julgamentos — entender o cenário completo é o primeiro passo para reorganizar.</p>

      <div className="form-grid">
        <FormField label="Você possui dívidas ativas?">
          <div className="toggle-group">
            <button
              type="button"
              className={dados.possuiDividas ? 'toggle-btn toggle-btn--active' : 'toggle-btn'}
              onClick={() => onChange({ ...dados, possuiDividas: true })}
            >
              Sim
            </button>
            <button
              type="button"
              className={!dados.possuiDividas ? 'toggle-btn toggle-btn--active' : 'toggle-btn'}
              onClick={() => onChange({ ...dados, possuiDividas: false, valorTotalDividas: 0, parcelaMensal: 0 })}
            >
              Não
            </button>
          </div>
        </FormField>

        {dados.possuiDividas && (
          <>
            <FormField label="Valor total das dívidas (R$)">
              <input
                type="number"
                min={0}
                step={0.01}
                value={dados.valorTotalDividas || ''}
                placeholder="0,00"
                onChange={(e) => onChange({ ...dados, valorTotalDividas: Number(e.target.value) })}
              />
            </FormField>

            <FormField label="Parcela mensal total (R$)">
              <input
                type="number"
                min={0}
                step={0.01}
                value={dados.parcelaMensal || ''}
                placeholder="0,00"
                onChange={(e) => onChange({ ...dados, parcelaMensal: Number(e.target.value) })}
              />
            </FormField>

            <FormField label="Tipo principal de dívida" hint="Ex.: cartão de crédito, financiamento, empréstimo pessoal">
              <input
                type="text"
                value={dados.tipoDivida}
                placeholder="Cartão de crédito"
                onChange={(e) => onChange({ ...dados, tipoDivida: e.target.value })}
              />
            </FormField>
          </>
        )}
      </div>
    </div>
  )
}
