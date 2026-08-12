import { useState } from 'react'

interface Props {
  apiKey: string
  onChange: (key: string) => void
}

export function ApiKeyField({ apiKey, onChange }: Props) {
  const [visivel, setVisivel] = useState(false)

  return (
    <div className="api-key-field">
      <div className="api-key-field__row">
        <input
          type={visivel ? 'text' : 'password'}
          value={apiKey}
          placeholder="Cole aqui sua chave da API do Google Gemini"
          onChange={(e) => onChange(e.target.value)}
          aria-label="Chave da API do Google Gemini"
        />
        <button type="button" className="ghost-btn" onClick={() => setVisivel((v) => !v)}>
          {visivel ? 'Ocultar' : 'Mostrar'}
        </button>
      </div>
      <p className="api-key-field__hint">
        Sua chave fica salva apenas no seu navegador (localStorage) e é enviada diretamente à API do Google —
        nunca passa por nenhum servidor nosso.{' '}
        <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer">
          Gerar chave gratuita no Google AI Studio ↗
        </a>
      </p>
    </div>
  )
}
