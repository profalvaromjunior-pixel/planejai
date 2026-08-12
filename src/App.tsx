import { useState } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { ThemeToggle } from './components/ThemeToggle'
import { StepIndicator } from './components/StepIndicator'
import { StepRenda } from './components/steps/StepRenda'
import { StepDespesas } from './components/steps/StepDespesas'
import { StepDividas } from './components/steps/StepDividas'
import { StepObjetivos } from './components/steps/StepObjetivos'
import { ResultsPanel } from './components/ResultsPanel'
import { ApiKeyField } from './components/ApiKeyField'
import { useLocalStorage } from './hooks/useLocalStorage'
import { gerarDiagnostico } from './services/geminiService'
import { SIMULACAO_INICIAL, type DiagnosticoIA, type SimulacaoData } from './types'

const ETAPAS = ['Renda', 'Despesas', 'Dívidas', 'Objetivos', 'Diagnóstico']

function AppContent() {
  const [dados, setDados] = useLocalStorage<SimulacaoData>('planejai:simulacao', SIMULACAO_INICIAL)
  const [apiKey, setApiKey] = useLocalStorage<string>('planejai:apiKey', '')
  const [etapaAtual, setEtapaAtual] = useState(0)
  const [diagnostico, setDiagnostico] = useState<DiagnosticoIA | null>(null)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)
  const [mostrarConfig, setMostrarConfig] = useState(false)

  const avancar = () => setEtapaAtual((e) => Math.min(e + 1, ETAPAS.length - 1))
  const voltar = () => setEtapaAtual((e) => Math.max(e - 1, 0))

  const handleGerar = async () => {
    setCarregando(true)
    setErro(null)
    try {
      const resultado = await gerarDiagnostico(dados, apiKey)
      setDiagnostico(resultado)
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Erro desconhecido ao gerar o diagnóstico.')
    } finally {
      setCarregando(false)
    }
  }

  const handleReiniciar = () => {
    setDados(SIMULACAO_INICIAL)
    setDiagnostico(null)
    setErro(null)
    setEtapaAtual(0)
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header__brand">
          <span className="app-header__logo">▣</span>
          <div>
            <h1>Planej.aí</h1>
            <p>Educador Financeiro Inteligente</p>
          </div>
        </div>
        <div className="app-header__actions">
          <button className="ghost-btn" onClick={() => setMostrarConfig((v) => !v)}>
            ⚙ Chave da API
          </button>
          <ThemeToggle />
        </div>
      </header>

      {mostrarConfig && (
        <div className="config-panel">
          <ApiKeyField apiKey={apiKey} onChange={setApiKey} />
        </div>
      )}

      <main className="app-main">
        <StepIndicator etapas={ETAPAS} etapaAtual={etapaAtual} />

        <div className="card">
          {etapaAtual === 0 && (
            <StepRenda dados={dados.renda} onChange={(renda) => setDados({ ...dados, renda })} />
          )}
          {etapaAtual === 1 && (
            <StepDespesas dados={dados.despesas} onChange={(despesas) => setDados({ ...dados, despesas })} />
          )}
          {etapaAtual === 2 && (
            <StepDividas dados={dados.dividas} onChange={(dividas) => setDados({ ...dados, dividas })} />
          )}
          {etapaAtual === 3 && (
            <StepObjetivos dados={dados.objetivos} onChange={(objetivos) => setDados({ ...dados, objetivos })} />
          )}
          {etapaAtual === 4 && (
            <ResultsPanel
              dados={dados}
              diagnostico={diagnostico}
              carregando={carregando}
              erro={erro}
              onGerar={handleGerar}
              onReiniciar={handleReiniciar}
            />
          )}

          <div className="card__nav">
            <button className="ghost-btn" onClick={voltar} disabled={etapaAtual === 0}>
              ← Voltar
            </button>
            {etapaAtual < ETAPAS.length - 1 && (
              <button className="primary-btn" onClick={avancar}>
                Avançar →
              </button>
            )}
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>Planej.aí · Projeto educacional com React, TypeScript e IA Generativa (Google Gemini)</p>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}
