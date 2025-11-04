## Contato na Nuvem

Aplicação Next.js com um formulário que salva nome, e-mail e mensagem em um banco PostgreSQL na nuvem usando Prisma.

### Pré-requisitos

- Node.js 18+
- Banco PostgreSQL acessível via URL (`DATABASE_URL`)

### Configuração

1. Instale dependências:

```bash
npm install
```

2. Configure as variáveis de ambiente criando um arquivo `.env` na raiz com:

```bash
DATABASE_URL="postgresql://usuario:senha@host:porta/banco?schema=public"
```

3. Aplique o schema ao banco:

```bash
npx prisma migrate deploy
```

### Executar localmente

```bash
npm run dev
```

Acesse `http://localhost:3000` e envie o formulário. Os envios ficam registrados na tabela `Submission`.

### Deploy

Configure a variável `DATABASE_URL` na plataforma de hospedagem e execute `npx prisma migrate deploy` durante o build ou via script `postinstall` para garantir que a tabela exista.
