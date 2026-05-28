# APP.CHAVE Backend

Estrutura base pronta para criar endpoints com SQL Server.

## 1. Configurar ambiente

1. Copie `.env.example` para `.env`
2. Preencha os campos de conexao SQL Server

## 2. Instalar dependencias

```bash
npm install
```

## 3. Rodar em desenvolvimento

```bash
npm run dev
```

## Endpoints iniciais

- `GET /health` (status da API)
- `GET /api/sample` (teste de conexao no SQL Server com `GETDATE()`)
- `GET /api/serial/exists?code=...` (valida serial, exige Basic Auth)

## Swagger

- UI: `GET /docs`
- Endpoint documentado: `GET /api/serial/exists`
- Credenciais Basic Auth via `.env`:
  - `SWAGGER_USER` (padrao: `admin`)
  - `SWAGGER_PASSWORD` (padrao: `admin123`)
