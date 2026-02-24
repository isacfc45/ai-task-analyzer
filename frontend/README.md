# 🚀 AI Task Analyzer

Aplicação fullstack que utiliza Inteligência Artificial para analisar tarefas cadastradas pelo usuário, classificá-las automaticamente, estimar nível de dificuldade, sugerir próximos passos e disparar fluxos de automação via webhook.

---

## 📌 Visão Geral

O AI Task Analyzer permite que usuários criem tarefas e recebam insights gerados por IA em tempo real. O sistema integra um frontend moderno com um backend estruturado, persistência em banco de dados, integração com a OpenAI e automação via n8n.

---

## 🏗️ Stack Tecnológica

### Frontend

- React (Vite)
- Axios
- Tailwind CSS

### Backend

- Node.js
- Express
- SQLite
- OpenAI API

### Automação

- n8n (integração via webhook)

---

## 🎯 Funcionalidades

- Criar tarefas com título e descrição
- Classificação automática baseada em IA:
  - Categoria (Estudo, Trabalho, Pessoal, etc.)
  - Nível de dificuldade (Baixa, Média, Alta)
  - Sugestão de próximo passo

- Persistência em SQLite
- Listagem de todas as tarefas criadas
- Disparo automático de webhook para o n8n ao criar uma tarefa
- Interface limpa e responsiva
- Arquitetura backend organizada (controllers, services, routes)

---

## 🔄 Fluxo da Aplicação

1. Usuário envia uma tarefa pelo frontend
2. Backend recebe a requisição
3. A OpenAI analisa a descrição da tarefa
4. A resposta estruturada da IA é retornada
5. A tarefa é salva no SQLite
6. Um webhook é disparado para o n8n
7. O workflow do n8n processa os dados

---

## 📂 Estrutura do Projeto

```
ai-task-analyzer/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── routes/
│   │   └── database/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── services/
│   │   └── components/
│
└── README.md
```

---

## ⚙️ Instalação e Configuração

### 1️⃣ Clonar o repositório

```
git clone https://github.com/isacfc45/ai-task-analyzer.git
cd ai-task-analyzer
```

---

## 🔧 Configuração do Backend

```
cd backend
npm install
```

Crie um arquivo `.env` dentro de `/backend`:

```
PORT=3000
OPENAI_API_KEY=sua_chave_openai
WEBHOOK_URL=http://localhost:5678/webhook/ai-task
```

Rodar o backend:

```
npm run dev
```

---

## 🎨 Configuração do Frontend

```
cd frontend
npm install
npm run dev
```

O frontend será executado em:

```
http://localhost:5173
```

---

## 🔁 Configuração do n8n (Local)

Executar via Docker:

```
docker run -it --rm -p 5678:5678 n8nio/n8n
```

Criar um workflow:

- Adicionar node Webhook
- Método: POST
- Path: ai-task
- Ativar o workflow

Utilize a URL de produção do webhook no `.env` do backend.

---

## 🔐 Variáveis de Ambiente

Dados sensíveis são armazenados por meio de variáveis de ambiente.

Nunca exponha a chave da API no frontend.

---

## 🛡️ Boas Práticas Aplicadas

- Arquitetura backend em camadas
- Separação de responsabilidades
- Configuração baseada em ambiente
- Tratamento de erros
- Integração assíncrona resiliente com webhook
- Proteção de dados sensíveis

---

## 📈 Possíveis Melhorias Futuras

- Sistema de autenticação
- Contas de usuário
- Controle de status das tarefas
- Paginação
- Docker Compose para ambiente completo
- Deploy (Render / Railway / Vercel)

---

## 👨‍💻 Autor

Desenvolvido como projeto de desafio técnico fullstack.

---

## 📜 Licença

Este projeto é destinado a fins de estudo e avaliação técnica.
