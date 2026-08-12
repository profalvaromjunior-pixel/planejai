interface StepIndicatorProps {
  etapas: string[]
  etapaAtual: number
}

export function StepIndicator({ etapas, etapaAtual }: StepIndicatorProps) {
  return (
    <div className="step-indicator" role="list" aria-label="Progresso da simulação">
      {etapas.map((etapa, index) => {
        const status = index < etapaAtual ? 'concluida' : index === etapaAtual ? 'atual' : 'pendente'
        return (
          <div className="step-indicator__item" data-status={status} key={etapa} role="listitem">
            <span className="step-indicator__marker">
              {status === 'concluida' ? '✓' : String(index + 1).padStart(2, '0')}
            </span>
            <span className="step-indicator__label">{etapa}</span>
            {index < etapas.length - 1 && <span className="step-indicator__connector" />}
          </div>
        )
      })}
    </div>
  )
}
