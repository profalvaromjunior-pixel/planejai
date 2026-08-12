import type { ObjetivosData } from '../../types'
import { FormField } from '../FormField'

interface Props {
  dados: ObjetivosData
  onChange: (dados: ObjetivosData) => void
}

const PERFIS: { valor: ObjetivosData['perfilRisco']; label: string }[] = [
  { valor: 'conservador', label: 'Conservador' },
  { valor: 'moderado', label: 'Moderado' },
  { valor: 'arrojado', label: 'Arrojado' },
]

export function StepObjetivos({ dados, onChange }: Props) {
  return (
    <div className="step-panel">
      <h2 className="step-panel__title">04 · Objetivos financeiros</h2>
      <p className="step-panel__desc">Para onde você quer ir? A IA vai usar isso para traçar o caminho.</p>

      <div className="form-grid">
        <FormField label="Objetivo principal" hint="Ex.: reserva de emergência, quitar dívidas, viagem, entrada de imóvel">
          <input
            type="text"
            value={dados.objetivoPrincipal}
            placeholder="Descreva seu objetivo"
            onChange={(e) => onChange({ ...dados, objetivoPrincipal: e.target.value })}
          />
        </FormField>

        <FormField label="Prazo desejado (meses)">
          <input
            type="number"
            min={1}
            value={dados.prazoMeses || ''}
            placeholder="12"
            onChange={(e) => onChange({ ...dados, prazoMeses: Number(e.target.value) })}
          />
        </FormField>

        <FormField label="Valor desejado (R$)">
          <input
            type="number"
            min={0}
            step={0.01}
            value={dados.valorDesejado || ''}
            placeholder="0,00"
            onChange={(e) => onChange({ ...dados, valorDesejado: Number(e.target.value) })}
          />
        </FormField>

        <FormField label="Perfil de risco">
          <div className="toggle-group">
            {PERFIS.map((perfil) => (
              <button
                key={perfil.valor}
                type="button"
                className={dados.perfilRisco === perfil.valor ? 'toggle-btn toggle-btn--active' : 'toggle-btn'}
                onClick={() => onChange({ ...dados, perfilRisco: perfil.valor })}
              >
                {perfil.label}
              </button>
            ))}
          </div>
        </FormField>
      </div>
    </div>
  )
}
