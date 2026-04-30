# Decisoes tecnicas

## Quais foram as principais decisoes tecnicas

- Spring Boot 3.3 com Java 21, Spring Data JPA e Bean Validation. Oracle
  23ai Free rodando em Docker como banco relacional.
- Separacao em camadas: controller, service, repository. DTOs como records
  imutaveis, sem Lombok nem MapStruct.
- Excecoes de dominio (`ConflitoHorarioException`, `AgendamentoNoPassadoException`,
  etc.) tratadas por um `GlobalExceptionHandler` que retorna respostas JSON
  padronizadas com status HTTP adequado.
- `Clock` injetado no service pra permitir testes deterministicos sem
  depender do relogio do sistema.
- Dados iniciais via `DataLoader` (CommandLineRunner) que insere pacientes
  e profissionais de exemplo se as tabelas estiverem vazias.
- Swagger/OpenAPI com `@Operation`, `@ApiResponses` e `@Schema` nos DTOs.
- Frontend em Angular 17 consumindo a API.

## O que priorizei e o que ficou de fora

**Priorizei:**
- Todos os requisitos obrigatorios: entidades, 5 endpoints, 5 regras de
  negocio, tratamento de erros e dados iniciais.
- 3 testes unitarios cobrindo as regras criticas (criar valido, data no
  passado, conflito de horario).
- Banco Oracle real em vez de H2 — mais proximo de producao.
- Frontend Angular completo com filtros, cadastro de paciente, criacao
  de agendamento e cancelamento com modal.
- Documentacao dos endpoints via Swagger UI.

**Ficou de fora:**
- Autenticacao e autorizacao.
- CRUD completo de profissional (so listagem e seed, a spec nao pedia).
- Update e delete de paciente.
- Flyway/Liquibase para versionamento de schema.
- Testes de integracao e E2E.

## Se utilizou IA, em quais partes e como validou o resultado

Sim, usei o Claude (Anthropic) como assistente durante o desenvolvimento.

- **Frontend Angular:** a IA ajudou na construcao das telas (cadastro,
  listagem, filtros, modal de cancelamento) e na definicao da paleta de
  cores e tipografia.
- **README e DECISOES:** redigidos com auxilio da IA.
- **Revisao geral:** a IA apontou inconsistencias de naming e configs do
  Hibernate 6.

**Validacao:** toda a logica de negocio e os testes foram revisados linha
a linha. O backend foi rodado contra o Oracle real e testado via Swagger
UI e pelo frontend, conferindo que cada endpoint retorna o esperado.
