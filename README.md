# Sistema de Cadastro com Banco de Dados em Nuvem

Sistema completo de cadastro com banco de dados Firebase (nuvem), desenvolvido com Next.js, React, TypeScript e Tailwind CSS.

## 🚀 Funcionalidades

- ✅ Cadastro de dados (Nome, E-mail, Mensagem)
- ✅ Listagem em tempo real dos registros
- ✅ Edição de registros existentes
- ✅ Exclusão de registros
- ✅ Armazenamento seguro na nuvem (Firebase Firestore)
- ✅ Interface responsiva e moderna
- ✅ Modo claro/escuro automático
- ✅ Validação de formulários

## 📋 Pré-requisitos

- Node.js 18+ instalado
- Conta Firebase (gratuita)

## 🔧 Configuração do Firebase

### 1. Criar Projeto Firebase

1. Acesse [Firebase Console](https://console.firebase.google.com/)
2. Clique em "Adicionar projeto"
3. Siga os passos para criar seu projeto

### 2. Configurar Firestore Database

1. No menu lateral, vá em **Firestore Database**
2. Clique em "Criar banco de dados"
3. Escolha o modo de produção ou teste:
   - **Modo teste**: Permite leitura/escrita por 30 dias (ideal para desenvolvimento)
   - **Modo produção**: Requer configuração de regras de segurança

### 3. Obter Credenciais

1. Vá em **Project Settings** (ícone de engrenagem)
2. Na aba **General**, role até "Seus apps"
3. Clique no ícone **</>** (Web)
4. Registre seu app com um nome
5. Copie as credenciais do `firebaseConfig`

### 4. Configurar Variáveis de Ambiente

1. Copie o arquivo de exemplo:
   ```bash
   cp .env.local.example .env.local
   ```

2. Edite `.env.local` e adicione suas credenciais:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=sua_api_key_aqui
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=seu_projeto.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=seu_projeto_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=seu_projeto.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=seu_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=seu_app_id
   ```

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Executar em modo de desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar servidor de produção
npm start
```

## 🌐 Acessar o Sistema

Após iniciar o servidor, acesse:
- **Desenvolvimento**: http://localhost:3000
- **Produção**: Após deploy na Vercel ou outro serviço

## 🎨 Tecnologias Utilizadas

- **Next.js 14** - Framework React
- **React 18** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **Firebase Firestore** - Banco de dados em nuvem
- **Firebase SDK** - Integração com Firebase

## 📱 Estrutura do Projeto

```
/vercel/sandbox/
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Layout principal
│   │   ├── page.tsx         # Página inicial
│   │   └── globals.css      # Estilos globais
│   ├── components/
│   │   ├── DataForm.tsx     # Formulário de cadastro
│   │   └── DataList.tsx     # Lista de registros
│   └── lib/
│       ├── firebase.ts      # Configuração Firebase
│       └── firestore.ts     # Funções CRUD
├── .env.local.example       # Exemplo de variáveis
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.ts
```

## 🔒 Segurança

### Regras do Firestore (Recomendadas para Produção)

No Firebase Console, vá em **Firestore Database → Rules** e configure:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /cadastros/{document=**} {
      allow read, write: if true; // Para desenvolvimento
      // Para produção, adicione autenticação:
      // allow read, write: if request.auth != null;
    }
  }
}
```

## 🚀 Deploy

### Vercel (Recomendado)

1. Instale a CLI da Vercel:
   ```bash
   npm i -g vercel
   ```

2. Faça deploy:
   ```bash
   vercel
   ```

3. Configure as variáveis de ambiente no painel da Vercel

### Outras Plataformas

O projeto pode ser deployado em qualquer plataforma que suporte Next.js:
- Netlify
- AWS Amplify
- Google Cloud Run
- Railway

## 📝 Licença

Este projeto é de código aberto e está disponível para uso livre.

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests.

## 📧 Suporte

Para dúvidas ou problemas, abra uma issue no repositório.

---

Desenvolvido com ❤️ usando Next.js e Firebase
