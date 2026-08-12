import type { RendaData } from '../../types'
import { FormField } from '../FormField'

interface Props {
  dados: RendaData
  onChange: (dados: RendaData) => void
}

export function StepRenda({ dados, onChange }: Props) {
  return (
    <div className="step-panel">
      <h2 className="step-panel__title">01 · Identificação e renda</h2>
      <p className="step-panel__desc">Vamos começar entendendo quanto entra no seu orçamento por mês.</p>

      <div className="form-grid">
        <FormField label="Como podemos te chamar?">
          <input
            type="text"
            value={dados.nome}
            placeholder="Seu nome"
            onChange={(e) => onChange({ ...dados, nome: e.target.value })}
          />
        </FormField>

        <FormField label="Renda mensal fixa (R$)" hint="Salário líquido ou renda principal">
          <input
            type="number"
            min={0}
            step={0.01}
            value={dados.rendaMensal || ''}
            placeholder="0,00"
            onChange={(e) => onChange({ ...dados, rendaMensal: Number(e.target.value) })}
          />
        </FormField>

        <FormField label="Renda extra mensal (R$)" hint="Freelas, benefícios, rendimentos etc.">
          <input
            type="number"
            min={0}
            step={0.01}
            value={dados.rendaExtra || ''}
            placeholder="0,00"
            onChange={(e) => onChange({ ...dados, rendaExtra: Number(e.target.value) })}
          />
        </FormField>

        <FormField label="Número de dependentes">
          <input
            type="number"
            min={0}
            value={dados.dependentes || ''}
            placeholder="0"
            onChange={(e) => onChange({ ...dados, dependentes: Number(e.target.value) })}
          />
        </FormField>
      </div>
    </div>
  )
}
