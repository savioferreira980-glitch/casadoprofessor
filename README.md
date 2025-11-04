# Sistema de Cadastro com Banco de Dados na Nuvem

Um sistema completo de cadastro de usuários com backend Node.js, frontend responsivo e banco de dados PostgreSQL na nuvem.

## Características

- **Backend robusto**: Node.js + Express
- **Banco de dados**: PostgreSQL (pode ser hospedado em nuvem)
- **Frontend moderno**: HTML5, CSS3, JavaScript vanilla
- **API RESTful**: CRUD completo de usuários
- **Design responsivo**: Funciona em desktop e mobile
- **Segurança**: Proteção contra SQL Injection e XSS
- **Auto-refresh**: Lista de usuários atualiza automaticamente

## Tecnologias Utilizadas

- Node.js
- Express.js
- PostgreSQL
- HTML5/CSS3/JavaScript
- dotenv para variáveis de ambiente

## Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn
- Conta em um serviço de banco de dados PostgreSQL na nuvem (ver opções abaixo)

## Serviços de Banco de Dados Gratuitos

Você pode usar um destes serviços gratuitos para hospedar seu PostgreSQL:

1. **Supabase** (Recomendado)
   - Website: https://supabase.com
   - Plano gratuito: 500 MB de banco
   - Muito fácil de configurar

2. **Neon**
   - Website: https://neon.tech
   - Plano gratuito: 3 GB
   - Serverless PostgreSQL

3. **Railway**
   - Website: https://railway.app
   - Plano gratuito disponível
   - Deploy fácil

4. **ElephantSQL**
   - Website: https://www.elephantsql.com
   - Plano gratuito: 20 MB

## Como Configurar

### 1. Instalar Dependências

```bash
npm install
```

### 2. Configurar Banco de Dados

#### Opção A: Usando Supabase (Recomendado)

1. Acesse https://supabase.com e crie uma conta
2. Crie um novo projeto
3. Aguarde a criação do banco (2-3 minutos)
4. Vá em "Settings" > "Database"
5. Copie a "Connection string" (modo URI)
6. A string terá este formato:
   ```
   postgresql://postgres:[SUA-SENHA]@db.xxxxx.supabase.co:5432/postgres
   ```

#### Opção B: Usando Neon

1. Acesse https://neon.tech e crie uma conta
2. Crie um novo projeto
3. Copie a connection string fornecida

#### Opção C: Usando Railway

1. Acesse https://railway.app
2. Crie um novo projeto
3. Adicione um PostgreSQL
4. Copie a DATABASE_URL das variáveis

### 3. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```bash
cp .env.example .env
```

Edite o arquivo `.env` e adicione sua connection string:

```env
DATABASE_URL=postgresql://usuario:senha@host:5432/nome_do_banco
PORT=3000
```

**Importante**: Substitua com suas credenciais reais!

### 4. Iniciar o Servidor

```bash
npm start
```

Ou para desenvolvimento com auto-reload:

```bash
npm run dev
```

### 5. Acessar o Sistema

Abra seu navegador e acesse:

```
http://localhost:3000
```

## Estrutura do Projeto

```
.
├── server.js              # Servidor Express e API
├── package.json           # Dependências do projeto
├── .env                   # Variáveis de ambiente (não commitar!)
├── .env.example          # Exemplo de variáveis
├── README.md             # Este arquivo
├── public/
│   └── index.html        # Página principal
├── css/
│   └── styles.css        # Estilos
└── js/
    └── app.js            # Lógica frontend
```

## API Endpoints

### Verificar Conexão
```
GET /api/health
```

### Criar Usuário
```
POST /api/usuarios
Body: {
  "nome": "João Silva",
  "email": "joao@example.com",
  "telefone": "(11) 99999-9999",
  "mensagem": "Olá!"
}
```

### Listar Todos Usuários
```
GET /api/usuarios
```

### Buscar Usuário por ID
```
GET /api/usuarios/:id
```

### Atualizar Usuário
```
PUT /api/usuarios/:id
Body: {
  "nome": "João Silva Atualizado",
  "email": "joao@example.com",
  "telefone": "(11) 88888-8888",
  "mensagem": "Mensagem atualizada"
}
```

### Deletar Usuário
```
DELETE /api/usuarios/:id
```

## Funcionalidades

### Frontend
- Formulário de cadastro com validação
- Lista de usuários em tempo real
- Botão para atualizar lista
- Botão para deletar usuário
- Indicador de status de conexão
- Design responsivo
- Mensagens de sucesso/erro
- Auto-refresh a cada 30 segundos

### Backend
- CRUD completo de usuários
- Validação de dados
- Tratamento de erros
- Proteção contra SQL Injection
- Criação automática de tabelas
- API RESTful

### Segurança
- Parametrized queries (previne SQL Injection)
- Escape de HTML (previne XSS)
- Validação de entrada
- Tratamento de erros
- CORS configurado

## Tabela do Banco de Dados

A tabela `usuarios` é criada automaticamente com a seguinte estrutura:

```sql
CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  telefone VARCHAR(20),
  mensagem TEXT,
  data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Deploy

### Deploy do Backend (Railway)

1. Crie conta no Railway
2. Conecte seu repositório GitHub
3. Railway detectará automaticamente Node.js
4. Adicione a variável DATABASE_URL nas configurações
5. Deploy automático!

### Deploy do Backend (Render)

1. Crie conta no Render
2. Crie um novo Web Service
3. Conecte seu repositório
4. Configure:
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Adicione variáveis de ambiente

## Troubleshooting

### Erro de conexão com banco

- Verifique se a DATABASE_URL está correta no `.env`
- Certifique-se de que o serviço de banco está ativo
- Verifique se há firewall bloqueando a conexão

### Porta já em uso

Altere a porta no arquivo `.env`:
```env
PORT=3001
```

### Módulos não encontrados

Execute novamente:
```bash
npm install
```

## Melhorias Futuras

- [ ] Autenticação de usuários
- [ ] Paginação da lista
- [ ] Busca e filtros
- [ ] Edição inline de usuários
- [ ] Upload de avatar
- [ ] Exportar dados (CSV, Excel)
- [ ] Dashboard com estatísticas
- [ ] Modo dark/light

## Licença

MIT

## Suporte

Para problemas ou dúvidas, abra uma issue no repositório.

---

Desenvolvido com Node.js, Express e PostgreSQL
