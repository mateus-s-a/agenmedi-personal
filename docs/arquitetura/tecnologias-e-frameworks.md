## Tecnologias e Framework


> Esta estrutura está sujeita a mudanças no decorrer do desenvolvimento do projeto.


![NestJS](https://img.shields.io/badge/nestjs-%23E0234E.svg?style=for-the-badge&logo=nestjs&logod)

> Para **Node.js** baseado em **TypeScript** que utiliza decorators e arquitetura modular inspirada no Angular.

**NestJS** serve como a base da API backend, fornecendo a estrutura escalável para gerenciamento dos `hospitais`, `usuários` (`diretores`, `secretários` e `médicos`), `pacientes` e `relatórios médicos`. O framework implementa endpoints RESTful organizados em módulos: `hospital`, `usuario` e `cadastro` - utilizando pipes de validação global e tratamento de erros estruturado.

<br>

---

<br>

![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)

> **ORM (Object-Relational Mapping)** moderno para **TypeScript** e **Node.js** que facilita o acesso e manipulação de bancos de dados.

Responsável por toda a camada de acesso aos dados, definindo o schema do banco de dados com modelos: (`Usuario`, `Hospital`, `Medico`, `Paciente`, `Especialidade` e `Relatorio`). Utiliza **PostgreSQL** como banco de dados e gera automaticamente o cliente **TypeScript** type-safe, garantindo integridade dos dados e facilidade de desenvolvimento através de migrações automáticas.

<br>

---

<br>

![Swagger](https://img.shields.io/badge/-Swagger-%23Clojure?style=for-the-badge&logo=swagger&logoColor=white)

> Ferramenta de documentação de **APIs** que gera automaticamente interfaces interativas para exploração e teste de endpoints.

Fornece uma interface web acessível na rota `/api` que documenta todos os endpoints disponíveis, facilitando o desenvolvimento frontend e a integração com a API.

<br>

---

<br>

![Docker](https://img.shields.io/badge/docker-257bd6?style=for-the-badge&logo=docker&logoColor=white)

> Empacota aplicações e suas dependências em containers portáteis e isolados.

Configura o ambiente de desenvolvimento através do `docker-compose.yml`, criando um container **PostgreSQL** isolado. Facilitando a configuração inicial do projeto sem necessidade de instalação local do SGBD.

<br>

---

<br>

![PostgreSQL](https://img.shields.io/badge/postgresql-4169e1?style=for-the-badge&logo=postgresql&logoColor=white)

> Sistema de Gerenciamento de Banco de Dados relacional.

Serve como o banco de dados principal do sistema **AgenMedi**, armazenando todas as informações sobre hospitais, usuários, pacientes, especialidades médicas e relatórios. Está configurado para rodar em container **Docker**.

<br>

---

<br>

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

> Superset do **JavaScript** que adiciona tipagem estática opcional, melhorando a detecção de erros em tempo de desenvolvimento do projeto.

Todo o backend do **AgenMedi** é desenvolvido em **TypeScript**, proporcionando type safety em tempo de compilação, melhor experiência de desenvolvimento com IntelliSense e redução de bugs relacionados a tipos. Integra-se perfeitamente com o **NestJS** e **Prisma** com consistência de tipos desde a definição do schema do banco até os **DTOs** e `controllers` da API.

<br>

---

<br>

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)

> Biblioteca JavaScript para interfaces de usuário.

Utilizado no **AgenMedi** para a criação da interface frontend do sistema e dos **UIs** dos usuários.

<br>

---

<br>

![Tailwind CSS](https://img.shields.io/badge/tailwindcss-%2338BDF8.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)

> Framework CSS utilitário para estilos responsivos.

Agiliza e facilita a **estilização** da interface frontend do sistema e dos **UIs** dos usuários.

<br>

---

<br>

![Radix UI](https://img.shields.io/badge/-Radix%20UI-%2338BDF8?style=for-the-badge&logo=radix-ui)

> Biblioteca de componentes acessíveis para React.

Utilizado no **AgenMedi** para a criação de componentes acessíveis e reutilizáveis para a interface frontend do sistema e dos UIs dos usuários.

<br>

---

<br>

![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)

> JSON Web Token é um padrão aberto (RFC 7519) que define uma maneira compacta e autossuficiente de representar informações entre duas partes: um emissor e um receptor. O token é assinado (ou "codificado", em inglês) usando um hash seguro e pode ser verificado e considerado autêntico pelo receptor.

Utilizado no **AgenMedi** para autenticação de usuários. O token é assinado usando um hash seguro e pode ser verificado e considerado autêntico pelo receptor.

<br>

---

<br>

![Vitest](https://img.shields.io/badge/vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)

> Ferramenta de **testes** moderno e rápido para projetos **JavaScript/TypeScript**.

Implementa no projeto a execução de testes unitários. Oferece cobertura de código e suporte a debugging de forma mais eficiente e rápida com qualidade e confiabilidade do código da API.

<br>

---

<br>

![ESLint](https://img.shields.io/badge/ESLint-3A33D1?style=for-the-badge&logo=eslint)

> Formatação de código para consistência de estilo e identificam problemas potenciais no código. (**Linting**).

Estabelece padrões de codificação para toda a equipe de desenvolvimento. Identifica problemas de qualidade de código e possíveis bugs, enquanto o **Prettier** formata o escopo para melhor consistência.