import type { DespesasData } from '../../types'
import { FormField } from '../FormField'

interface Props {
  dados: DespesasData
  onChange: (dados: DespesasData) => void
}

const CAMPOS: { chave: keyof DespesasData; label: string }[] = [
  { chave: 'moradia', label: 'Moradia (aluguel, contas, condomínio)' },
  { chave: 'alimentacao', label: 'Alimentação' },
  { chave: 'transporte', label: 'Transporte' },
  { chave: 'lazer', label: 'Lazer' },
  { chave: 'saude', label: 'Saúde' },
  { chave: 'outras', label: 'Outras despesas' },
]

export function StepDespesas({ dados, onChange }: Props) {
  return (
    <div className="step-panel">
      <h2 className="step-panel__title">02 · Despesas mensais</h2>
      <p className="step-panel__desc">Agora mapeie para onde o seu dinheiro está indo todo mês.</p>

      <div className="form-grid">
        {CAMPOS.map(({ chave, label }) => (
          <FormField key={chave} label={`${label} (R$)`}>
            <input
              type="number"
              min={0}
              step={0.01}
              value={dados[chave] || ''}
              placeholder="0,00"
              onChange={(e) => onChange({ ...dados, [chave]: Number(e.target.value) })}
            />
          </FormField>
        ))}
      </div>
    </div>
  )
}
