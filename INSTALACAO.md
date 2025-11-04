# Guia de Instalação Passo a Passo

Este guia irá te ajudar a configurar o sistema do zero, mesmo sem experiência prévia.

## Passo 1: Instalar Node.js

1. Acesse https://nodejs.org
2. Baixe a versão LTS (recomendada)
3. Instale seguindo o assistente
4. Verifique a instalação abrindo o terminal/cmd e digitando:
   ```bash
   node --version
   npm --version
   ```

## Passo 2: Baixar o Projeto

Se você tem o código:
1. Extraia o ZIP ou clone o repositório
2. Abra o terminal na pasta do projeto

## Passo 3: Criar Banco de Dados (Supabase - Mais Fácil)

### 3.1 - Criar Conta no Supabase

1. Acesse https://supabase.com
2. Clique em "Start your project"
3. Faça login com GitHub, Google ou Email

### 3.2 - Criar Novo Projeto

1. Clique em "New Project"
2. Preencha:
   - **Name**: Nome do seu projeto (ex: "meu-site-cadastro")
   - **Database Password**: Crie uma senha forte e **ANOTE**
   - **Region**: Escolha "South America (São Paulo)" para melhor performance
3. Clique em "Create new project"
4. Aguarde 2-3 minutos até o projeto ser criado

### 3.3 - Obter Connection String

1. No menu lateral, vá em "Settings" (ícone de engrenagem)
2. Clique em "Database"
3. Role até encontrar "Connection string"
4. Selecione a aba "URI"
5. Copie a string que aparece (algo como):
   ```
   postgresql://postgres.xxxxx:[YOUR-PASSWORD]@xxx.pooler.supabase.com:5432/postgres
   ```
6. **IMPORTANTE**: Substitua `[YOUR-PASSWORD]` pela senha que você criou

### 3.4 - Connection String Final

Sua connection string deve ficar assim (exemplo):
```
postgresql://postgres.abcdefgh:MinhaSenh@123@db.abcdefgh.supabase.co:5432/postgres
```

## Passo 4: Configurar o Projeto

### 4.1 - Instalar Dependências

No terminal, dentro da pasta do projeto:

```bash
npm install
```

Aguarde a instalação terminar (pode levar alguns minutos).

### 4.2 - Criar Arquivo .env

1. Duplique o arquivo `.env.example`
2. Renomeie a cópia para `.env`
3. Abra o arquivo `.env` com um editor de texto
4. Cole sua connection string:

```env
DATABASE_URL=postgresql://postgres.abcdefgh:MinhaSenh@123@db.abcdefgh.supabase.co:5432/postgres
PORT=3000
```

**IMPORTANTE**: Use SUA connection string real do Supabase!

### 4.3 - Salvar e Fechar

Salve o arquivo `.env` e feche.

## Passo 5: Iniciar o Servidor

No terminal:

```bash
npm start
```

Você deve ver:
```
✅ Tabela de usuários criada/verificada com sucesso!
🚀 Servidor rodando em http://localhost:3000
📊 API disponível em http://localhost:3000/api
```

## Passo 6: Acessar o Sistema

1. Abra seu navegador
2. Acesse: http://localhost:3000
3. Pronto! O sistema está funcionando!

## Verificações

### ✅ Tudo Funcionando?

Você deve ver:
- Status "Conectado ao banco de dados" no topo (em verde)
- Formulário de cadastro
- Lista de usuários (vazia inicialmente)

### ❌ Problemas?

#### Erro: "Erro na conexão com banco"

- Verifique se a DATABASE_URL está correta no `.env`
- Confirme que colocou a senha correta
- Verifique se o projeto Supabase está ativo

#### Erro: "Port 3000 already in use"

Alguém já está usando a porta 3000. Mude no `.env`:
```env
PORT=3001
```

E acesse http://localhost:3001

#### Erro: "Cannot find module"

Execute novamente:
```bash
npm install
```

## Testando o Sistema

### Teste 1: Cadastrar Usuário

1. Preencha o formulário:
   - Nome: João Silva
   - Email: joao@teste.com
   - Telefone: (11) 99999-9999
   - Mensagem: Testando o sistema
2. Clique em "Cadastrar"
3. Deve aparecer "Usuário cadastrado com sucesso!"
4. O usuário deve aparecer na lista abaixo

### Teste 2: Deletar Usuário

1. Clique no botão "Deletar" de um usuário
2. Confirme
3. O usuário deve ser removido da lista

### Teste 3: Verificar no Supabase

1. Acesse https://supabase.com
2. Entre no seu projeto
3. Vá em "Table Editor"
4. Você verá a tabela "usuarios" com os dados cadastrados!

## Próximos Passos

Agora que está funcionando, você pode:

1. **Personalizar o Design**: Edite `/css/styles.css`
2. **Adicionar Campos**: Modifique `/server.js` e `/public/index.html`
3. **Fazer Deploy**: Publique online usando Railway ou Render

## Dicas

- **Sempre** mantenha o arquivo `.env` seguro e nunca compartilhe
- O arquivo `.gitignore` já está configurado para não commitar o `.env`
- Faça backup da sua DATABASE_URL
- Para parar o servidor, pressione `Ctrl + C` no terminal

## Alternativas ao Supabase

Se preferir outro serviço:

### Neon (https://neon.tech)
1. Crie conta
2. Crie projeto
3. Copie a connection string
4. Cole no `.env`

### Railway (https://railway.app)
1. Crie conta
2. New Project > PostgreSQL
3. Copie a DATABASE_URL
4. Cole no `.env`

## Comandos Úteis

```bash
# Instalar dependências
npm install

# Iniciar servidor (modo produção)
npm start

# Iniciar servidor (modo desenvolvimento com auto-reload)
npm run dev

# Parar servidor
Ctrl + C
```

## Ajuda

Se encontrar problemas:

1. Verifique os logs no terminal
2. Teste a conexão em http://localhost:3000/api/health
3. Verifique se o Supabase está online
4. Confirme que todas as dependências foram instaladas

---

**Parabéns! Seu sistema está funcionando! 🎉**
