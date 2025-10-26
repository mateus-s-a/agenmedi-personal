## Tecnologias e Framework


> Esta estrutura está sujeita a mudanças no decorrer do desenvolvimento do projeto.


![NestJS](https://img.shields.io/badge/nestjs-%23E0234E.svg?style=for-the-badge&logo=nestjs&logod)

> Para **Node.js** baseado em **TypeScript** que utiliza decorators e arquitetura modular inspirada no Angular.

**NestJS** serve como a base da API backend, fornecendo a estrutura escalável para gerenciamento dos `hospitais`, `usuários` (`diretores`, `secretários` e `médicos`), `pacientes` e `relatórios médicos`. O framework implementa endpoints RESTful organizados em módulos: `hospital`, `usuario` e `cadastro` - utilizando pipes de validação global e tratamento de erros estruturado.

---

![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)

> **ORM (Object-Relational Mapping)** moderno para **TypeScript** e **Node.js** que facilita o acesso e manipulação de bancos de dados.

Responsável por toda a camada de acesso aos dados, definindo o schema do banco de dados com modelos: (`Usuario`, `Hospital`, `Medico`, `Paciente`, `Especialidade` e `Relatorio`). Utiliza **PostgreSQL** como banco de dados e gera automaticamente o cliente **TypeScript** type-safe, garantindo integridade dos dados e facilidade de desenvolvimento através de migrações automáticas.

---

![Swagger](https://img.shields.io/badge/-Swagger-%23Clojure?style=for-the-badge&logo=swagger&logoColor=white)

> Ferramenta de documentação de **APIs** que gera automaticamente interfaces interativas para exploração e teste de endpoints.

Fornece uma interface web acessível na rota `/api` que documenta todos os endpoints disponíveis, facilitando o desenvolvimento frontend e a integração com a API.

---

![Docker](https://img.shields.io/badge/docker-257bd6?style=for-the-badge&logo=docker&logoColor=white)

> Empacota aplicações e suas dependências em containers portáteis e isolados.

Configura o ambiente de desenvolvimento através do `docker-compose.yml`, criando um container **PostgreSQL** isolado. Facilitando a configuração inicial do projeto sem necessidade de instalação local do SGBD.

---

![PostgreSQL](https://img.shields.io/badge/postgresql-4169e1?style=for-the-badge&logo=postgresql&logoColor=white)

> Sistema de Gerenciamento de Banco de Dados relacional.

Serve como o banco de dados principal do sistema **AgenMedi**, armazenando todas as informações sobre hospitais, usuários, pacientes, especialidades médicas e relatórios. Está configurado para rodar em container **Docker**.

---

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

> Superset do **JavaScript** que adiciona tipagem estática opcional, melhorando a detecção de erros em tempo de desenvolvimento do projeto.

Todo o backend do **AgenMedi** é desenvolvido em **TypeScript**, proporcionando type safety em tempo de compilação, melhor experiência de desenvolvimento com IntelliSense e redução de bugs relacionados a tipos. Integra-se perfeitamente com o **NestJS** e **Prisma** com consistência de tipos desde a definição do schema do banco até os **DTOs** e `controllers` da API.

---

![Vitest](https://img.shields.io/badge/vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)

> Ferramenta de **testes** moderno e rápido para projetos **JavaScript/TypeScript**.

Implementa no projeto a execução de testes unitários. Oferece cobertura de código e suporte a debugging de forma mais eficiente e rápida com qualidade e confiabilidade do código da API.

---

![ESLing](https://img.shields.io/badge/ESLint-3A33D1?logo=eslint)

> Formatação de código para consistência de estilo e identificam problemas potenciais no código. (**Linting**).

Estabelece padrões de codificação para toda a equipe de desenvolvimento. Identifica problemas de qualidade de código e possíveis bugs, enquanto o **Prettier** formata o escopo para melhor consistência.