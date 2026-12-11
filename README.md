# APP.CHAVE Backend

Backend base em Node.js com Express, TypeScript e SQL Server. O projeto expoe endpoints de saude, endpoints de exemplo para validar a conexao com o banco e um endpoint protegido por Basic Auth para consultar se um serial existe.

## Tecnologias

- Node.js
- Express
- TypeScript
- SQL Server via `mssql`
- Swagger UI via `swagger-ui-express`
- Dotenv para configuracao por variaveis de ambiente

## Estrutura do projeto

```text
src/
  app.ts                         # Configura Express, middlewares, rotas e Swagger
  server.ts                      # Inicializa banco e servidor HTTP
  config/
    database.ts                  # Pool de conexao com SQL Server
    env.ts                       # Leitura e normalizacao das variaveis de ambiente
  controllers/
    health.controller.ts         # Controller do health check
    sample.controller.ts         # Controllers de sample, sample/data e serial
  docs/
    swagger.ts                   # Documento OpenAPI usado em /docs
  middlewares/
    basic-auth.middleware.ts     # Basic Auth para endpoint protegido
    error.middleware.ts          # Resposta padrao para erros
    not-found.middleware.ts      # Resposta para rotas inexistentes
  repositories/
    sample.repository.ts         # Consultas SQL
  routes/
    index.ts                     # Agrega as rotas
    health.routes.ts             # Rotas de saude
    sample.routes.ts             # Rotas /api
  services/
    sample.service.ts            # Regras de servico
  types/
    api-response.ts              # Tipo padrao de resposta
  utils/
    async-handler.ts             # Captura erros em controllers async
```

## Requisitos

- Node.js instalado
- Acesso a uma instancia SQL Server
- Banco com a view usada pelo endpoint de serial: `sch_selectbi.VW_GETSERIAL`

## Configuracao

Crie um arquivo `.env` na raiz do projeto usando o `.env.example` como base.

```bash
cp .env.example .env
```

Variaveis disponiveis:

| Variavel | Obrigatoria | Padrao | Descricao |
| --- | --- | --- | --- |
| `PORT` | Nao | `3000` | Porta HTTP da API |
| `NODE_ENV` | Nao | `development` | Ambiente da aplicacao |
| `DB_HOST` | Sim | - | Host ou IP do SQL Server |
| `DB_INSTANCE` | Nao | - | Nome da instancia SQL Server |
| `DB_PORT` | Nao | `1433` | Porta do SQL Server, ignorada quando `DB_INSTANCE` e informada |
| `DB_NAME` | Sim | - | Nome do banco de dados |
| `DB_USER` | Sim | - | Usuario do SQL Server |
| `DB_PASSWORD` | Sim | - | Senha do SQL Server |
| `DB_ENCRYPT` | Nao | `true` | Habilita criptografia na conexao |
| `DB_TRUST_SERVER_CERTIFICATE` | Nao | `false` | Confia no certificado do servidor |
| `DB_POOL_MAX` | Nao | `10` | Maximo de conexoes no pool |
| `DB_POOL_MIN` | Nao | `0` | Minimo de conexoes no pool |
| `DB_POOL_IDLE_TIMEOUT_MS` | Nao | `30000` | Tempo ocioso do pool em milissegundos |
| `SWAGGER_USER` | Nao | `admin` | Usuario do Basic Auth |
| `SWAGGER_PASSWORD` | Nao | `admin123` | Senha do Basic Auth |

## Instalacao

```bash
npm install
```

## Executar em desenvolvimento

```bash
npm run dev
```

Servidor padrao:

```text
http://localhost:3000
```

## Build e producao

Gerar JavaScript em `dist/`:

```bash
npm run build
```

Executar build:

```bash
npm start
```

## Endpoints

### `GET /health`

Verifica se a API esta online.

Resposta:

```json
{
  "success": true,
  "message": "API online"
}
```

### `GET /api/sample`

Valida a conexao com o SQL Server executando `SELECT GETDATE() AS serverTime`.

Resposta:

```json
{
  "success": true,
  "message": "Status carregado com sucesso",
  "data": {
    "service": "ok",
    "database": "ok",
    "serverTime": "2026-05-28T12:00:00.000Z"
  }
}
```

### `GET /api/sample/data?limit=10`

Executa uma consulta de exemplo para retornar dados limitados. O parametro `limit` aceita valores de `1` a `100`; quando ausente ou invalido, usa `10`.

Resposta esperada:

```json
{
  "success": true,
  "message": "Select executado com sucesso",
  "data": {
    "table": "schema.tabela",
    "total": 10,
    "rows": []
  }
}
```

### `GET /api/serial/exists?code=SERIAL`

Verifica se um serial existe em `sch_selectbi.VW_GETSERIAL`, filtrando a coluna `sn`.

Este endpoint exige Basic Auth com `SWAGGER_USER` e `SWAGGER_PASSWORD`.

Respostas:

```json
true
```

```json
false
```

Exemplo com `curl`:

```bash
curl -u admin:admin123 "http://localhost:3000/api/serial/exists?code=ABC123"
```

## Swagger

A documentacao interativa fica disponivel em:

```text
http://localhost:3000/docs
```

Atualmente o Swagger documenta o endpoint:

- `GET /api/serial/exists`

## Padrao de respostas

A maior parte dos endpoints usa o formato:

```ts
interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
}
```

O endpoint `/api/serial/exists` retorna diretamente um booleano (`true` ou `false`).

## Tratamento de erros

- Rotas inexistentes retornam HTTP `404` com `{ "success": false, "message": "Rota nao encontrada" }`.
- Erros internos retornam HTTP `500` com `{ "success": false, "message": "..." }`.
- Falha de autenticacao no endpoint protegido retorna HTTP `401`.

## Observacoes para desenvolvimento

- Novas rotas devem ser registradas em `src/routes`.
- Regras de negocio devem ficar em `src/services`.
- Consultas SQL devem ficar em `src/repositories`.
- Controllers devem apenas receber a requisicao, chamar o servico e montar a resposta HTTP.
