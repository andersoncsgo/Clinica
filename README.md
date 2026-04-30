# Clinica - API de Agendamentos

API REST + frontend Angular para controle de agendamentos de uma clinica medica.
Backend persiste em **Oracle 23ai Free** rodando em Docker.

```
backend/    Spring Boot 3 + Java 21 + JPA
frontend/   Angular 17
```

## Pre-requisitos

- Java 21 com `JAVA_HOME` configurado
- Node.js 18+
- Docker Desktop

Maven e Angular CLI nao precisam estar instalados globalmente: `mvnw` ja vem
no projeto e o frontend usa o `ng` local via `npm start`.

### Configurar JAVA_HOME no Windows

```powershell
$jdk = 'C:\Program Files\Eclipse Adoptium\jdk-21.0.11.10-hotspot'
[Environment]::SetEnvironmentVariable('JAVA_HOME', $jdk, 'User')
[Environment]::SetEnvironmentVariable('Path', "$env:Path;$jdk\bin", 'User')
$env:JAVA_HOME = $jdk
$env:Path = "$env:Path;$jdk\bin"
java -version
```

Ajuste o caminho conforme a versao do JDK que voce tem instalada.

## Subindo o banco (Oracle no Docker)

Tudo configurado no `docker-compose.yml` na raiz do projeto.

```powershell
docker compose up -d
```

Na primeira vez baixa a imagem (~2,6 GB) e leva uns 2-3 min ate o
banco terminar de inicializar. Acompanhe pelo log:

```powershell
docker compose logs -f oracle
```

Esta pronto quando aparecer `DATABASE IS READY TO USE!` ou quando
o `docker ps` mostrar o container como `(healthy)`.

Comandos uteis:

```powershell
docker compose stop      # para o container, mantem os dados
docker compose start     # sobe de novo, dados intactos
docker compose down      # remove o container, volume permanece
docker compose down -v   # apaga tudo, inclusive os dados
```

## Rodando o backend

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

API em `http://localhost:8080`. Na primeira subida o Hibernate cria as
tabelas e sequences no Oracle, e o `DataLoader` insere 2 pacientes e 2
profissionais de exemplo.

Swagger UI: http://localhost:8080/swagger-ui.html

## Rodando o frontend

```powershell
cd frontend
npm install
npm start
```

App em `http://localhost:4200`.

## Inspecionar o banco

**SQLPlus dentro do container:**

```powershell
docker exec -it oracle-clinica sqlplus clinica/clinica@//localhost:1521/FREEPDB1
```

**DBeaver (GUI):**
- Driver: Oracle
- Host: `localhost` &middot; Port: `1521` &middot; Service Name: `FREEPDB1`
- User: `clinica` &middot; Password: `clinica`

## Endpoints

### Pacientes

```bash
# Cadastrar
curl -X POST http://localhost:8080/api/pacientes \
  -H "Content-Type: application/json" \
  -d '{"nome":"Carla Pereira","cpf":"11122233344","telefone":"11955554444","email":"carla@email.com"}'

# Listar
curl http://localhost:8080/api/pacientes
```

### Profissionais

```bash
curl http://localhost:8080/api/profissionais
```

### Agendamentos

```bash
# Criar (data/hora futura, ISO local)
curl -X POST http://localhost:8080/api/agendamentos \
  -H "Content-Type: application/json" \
  -d '{"pacienteId":1,"profissionalId":1,"dataHora":"2026-12-31T10:30:00","tipoAtendimento":"CONSULTA"}'

# Listar com filtros opcionais
curl http://localhost:8080/api/agendamentos
curl "http://localhost:8080/api/agendamentos?pacienteId=1"
curl "http://localhost:8080/api/agendamentos?profissionalId=2&status=AGENDADO"

# Cancelar
curl -X PATCH http://localhost:8080/api/agendamentos/1/cancelar \
  -H "Content-Type: application/json" \
  -d '{"motivoCancelamento":"Paciente solicitou remarcacao."}'
```

## Regras de negocio

1. Profissional nao pode ter dois agendamentos no mesmo horario
2. Nao e permitido criar agendamento com `dataHora` no passado
3. Cancelamento exige motivo nao vazio
4. Ao cancelar, o registro e mantido com `status = CANCELADO`
5. Listagem aceita filtros por `pacienteId`, `profissionalId` e `status`

## Testes

```powershell
cd backend
.\mvnw.cmd test
```

`AgendamentoServiceTest` cobre os tres cenarios criticos:
criar valido, agendar no passado, conflito de horario.

## Dados iniciais

`DataLoader.java` insere 2 pacientes e 2 profissionais quando as tabelas
estao vazias. E idempotente: nao duplica em reinicios.

## Resetar tudo

Pra zerar o banco completamente (apaga todos os dados):

```powershell
docker compose down -v
docker compose up -d
```
