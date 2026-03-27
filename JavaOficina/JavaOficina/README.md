# 🚗 Oficina de Carros - API REST com Spring Boot

Este projeto é uma API REST desenvolvida em Spring Boot para gerenciar uma oficina de automóveis. Permite operações CRUD (Criar, Ler, Atualizar, Deletar) para clientes, veículos, serviços e agendamentos. Inclui um frontend simples em HTML/JavaScript para testar os endpoints diretamente no navegador.

## 🎯 Problema Resolvido

O projeto resolve o desafio de gerenciar uma oficina de carros, permitindo:

- ✅ **Cadastro e controle de clientes**
- ✅ **Registro de veículos associados a clientes**
- ✅ **Definição de serviços oferecidos** (ex.: troca de óleo, reparos)
- ✅ **Agendamento de serviços** para veículos específicos
- ✅ **Integração com banco de dados H2** em memória para testes rápidos

É ideal para pequenas oficinas ou como base para sistemas maiores, com foco em simplicidade e escalabilidade.

## 🛠 Tecnologias Utilizadas

### Backend
- **Spring Boot 3.2.0** (Java 17+)
- **Spring Data JPA**
- **H2 Database**

### Frontend
- **HTML, CSS (Bootstrap)**
- **JavaScript** (vanilla, com fetch API)

### Ferramentas
- **Maven** para build
- **Lombok** para reduzir boilerplate
- **VS Code** para desenvolvimento

### Banco
- **H2 em memória** (dados perdidos ao reiniciar; fácil migração para MySQL/PostgreSQL)

## 📋 Pré-requisitos

- **Java 17 ou superior** instalado (verifique com `java -version`)
- **Maven** instalado e configurado no PATH (verifique com `mvn -version`)
- **VS Code** com extensões recomendadas: Java Extension Pack, Live Server
- **Navegador web** (Chrome/Firefox) para testar o frontend

## 🚀 Como Executar

```bash
# Clone o repositório
git clone [url-do-repositorio]

# Navegue até o diretório
cd oficina-carros

# Execute a aplicação
mvn spring-boot:run

📚 Endpoints da API
Clientes

    GET /api/clientes - Listar todos os clientes

    GET /api/clientes/{id} - Buscar cliente por ID

    POST /api/clientes - Criar novo cliente

    PUT /api/clientes/{id} - Atualizar cliente

    DELETE /api/clientes/{id} - Deletar cliente

Veículos

    GET /api/veiculos - Listar todos os veículos

    GET /api/veiculos/{id} - Buscar veículo por ID

    POST /api/veiculos - Criar novo veículo

    PUT /api/veiculos/{id} - Atualizar veículo

    DELETE /api/veiculos/{id} - Deletar veículo

Serviços

    GET /api/servicos - Listar todos os serviços

    GET /api/servicos/{id} - Buscar serviço por ID

    POST /api/servicos - Criar novo serviço

    PUT /api/servicos/{id} - Atualizar serviço

    DELETE /api/servicos/{id} - Deletar serviço

Agendamentos

    GET /api/agendamentos - Listar todos os agendamentos

    GET /api/agendamentos/{id} - Buscar agendamento por ID

    POST /api/agendamentos - Criar novo agendamento

    PUT /api/agendamentos/{id} - Atualizar agendamento

    DELETE /api/agendamentos/{id} - Deletar agendamento

🗄 Estrutura do Banco

A aplicação utiliza o banco H2 em memória. Para acessar o console do H2 durante a execução:
text

URL: http://localhost:8080/h2-console
JDBC URL: jdbc:h2:mem:oficinadb
Username: sa
Password: (vazio)

📁 Estrutura do Projeto
text

oficina-carros/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/
│   │   │       └── oficina/
│   │   │           ├── controller/
│   │   │           ├── model/
│   │   │           ├── repository/
│   │   │           ├── service/
│   │   │           └── OficinaApplication.java
│   │   └── resources/
│   │       ├── static/          # Frontend files
│   │       └── application.properties
│   └── test/
├── pom.xml
└── README.md

🎨 Frontend

O frontend está localizado em src/main/resources/static/ e inclui:

    index.html - Página principal com interface para testar a API

    CSS Bootstrap para estilização

    JavaScript vanilla para consumir a API REST

🔧 Configuração
application.properties
properties

# Configuração do H2
spring.datasource.url=jdbc:h2:mem:oficinadb
spring.datasource.driverClassName=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=

# Console H2
spring.h2.console.enabled=true
spring.h2.console.path=/h2-console

# JPA
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.jpa.hibernate.ddl-auto=create-drop
spring.jpa.show-sql=true

📝 Exemplo de Uso
Criar Cliente
json

POST /api/clientes
{
  "nome": "João Silva",
  "email": "joao@email.com",
  "telefone": "(11) 99999-9999"
}

Criar Veículo
json

POST /api/veiculos
{
  "marca": "Toyota",
  "modelo": "Corolla",
  "ano": 2022,
  "placa": "ABC-1234",
  "clienteId": 1
}


