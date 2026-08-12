# Planej.aí — Educador Financeiro Inteligente

Aplicação web em **React + TypeScript** que analisa uma simulação financeira feita pela
pessoa usuária e gera um diagnóstico personalizado usando a **API do Google Gemini**
(IA Generativa).

## ✨ Funcionalidades

- Formulário em 4 etapas (Renda → Despesas → Dívidas → Objetivos) com barra de progresso
- Diagnóstico gerado por IA: pontos fortes/fracos, recomendações e próximos passos
- Classificação de saúde financeira (crítica / atenção / estável / saudável)
- Tema claro e escuro (padrão "Cyber Ops", com alternância e persistência)
- Persistência total no navegador via `localStorage` (simulação, tema e chave de API)
- Chave de API do Gemini configurada pela própria pessoa usuária, direto no navegador
  (nunca trafega por nenhum servidor da aplicação)

## 🧱 Stack

- React 18 + TypeScript
- Vite
- CSS puro com variáveis (design tokens), sem framework de UI
- API do Google Gemini (`gemini-2.0-flash`) via `fetch`

## ▶️ Como rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

Para build de produção:

```bash
npm run build
npm run preview
```

## 🔑 Configurando a chave da API do Gemini

1. Gere uma chave gratuita em https://aistudio.google.com/app/apikey
2. Abra a aplicação, clique em **"⚙ Chave da API"** no topo
3. Cole a chave — ela é salva apenas no `localStorage` do seu navegador

Não é necessário `.env` nem backend: a chamada à API do Gemini é feita direto do
navegador para `generativelanguage.googleapis.com`.

## 📁 Estrutura do projeto

```
src/
  components/
    steps/            → StepRenda, StepDespesas, StepDividas, StepObjetivos
    StepIndicator.tsx  → barra de progresso das etapas
    ResultsPanel.tsx   → resumo numérico + diagnóstico da IA
    ApiKeyField.tsx    → campo para configurar a chave do Gemini
    ThemeToggle.tsx    → alternância claro/escuro
    FormField.tsx      → input reutilizável com label/hint
  context/
    ThemeContext.tsx   → provider de tema (claro/escuro) com persistência
  hooks/
    useLocalStorage.ts → hook genérico de persistência no navegador
  services/
    geminiService.ts   → monta o prompt e chama a API do Gemini
  utils/
    financeCalculations.ts → cálculos de renda, despesas, saldo e comprometimento
  types/
    index.ts           → tipos da simulação e do diagnóstico da IA
  App.tsx               → orquestra o wizard de etapas
  index.css             → design tokens e estilos globais
```

## 🚀 Deploy (Vercel/Netlify)

Como é uma SPA puramente client-side (sem backend), qualquer serviço de hosting
estático funciona:

```bash
npm run build
```

Publique a pasta `dist/`. Na Vercel: `Framework preset: Vite`, `Build command: npm run
build`, `Output directory: dist`.

## 📌 Sobre o formulário de entrega do desafio

No campo **"Repositório do projeto"**, cole a URL do repositório GitHub público
depois de subir este código (`git init`, `git add .`, `git commit`, `git push`).
No campo **"Descrição"**, um resumo sugerido:

> Educador Financeiro Inteligente desenvolvido em React + TypeScript, com formulário
> em etapas, temas claro/escuro, persistência no navegador via localStorage e
> integração com a API do Google Gemini para gerar diagnóstico financeiro
> personalizado a partir dos dados simulados pela pessoa usuária.

## 📄 Licença

Projeto educacional — livre para estudo e adaptação.
