export const swaggerDocument = {
  openapi: "3.0.3",
  info: {
    title: "APP.CHAVE API",
    version: "1.0.0",
    description: "Documentacao do endpoint de validacao de serial"
  },
  servers: [
    {
      url: "/"
    }
  ],
  components: {
    securitySchemes: {
      basicAuth: {
        type: "http",
        scheme: "basic"
      }
    }
  },
  paths: {
    "/api/serial/exists": {
      get: {
        summary: "Valida se um serial existe",
        description: "Retorna true se o serial existir na VW_GETSERIAL, senao false.",
        security: [
          {
            basicAuth: []
          }
        ],
        parameters: [
          {
            name: "code",
            in: "query",
            required: true,
            schema: {
              type: "string"
            },
            description: "Codigo serial para validacao"
          }
        ],
        responses: {
          "200": {
            description: "Resultado da validacao",
            content: {
              "application/json": {
                schema: {
                  type: "boolean",
                  example: true
                }
              }
            }
          },
          "400": {
            description: "Parametro code ausente ou invalido",
            content: {
              "application/json": {
                schema: {
                  type: "boolean",
                  example: false
                }
              }
            }
          },
          "401": {
            description: "Credenciais invalidas ou nao informadas"
          }
        }
      }
    }
  }
};
