# Gerenciador de Produtos

Aplicação web para cadastro, edição, exclusão, listagem e filtragem de produtos de um e-commerce.

O projeto foi desenvolvido com Angular, TypeScript, SCSS e consumo de API REST mockada com `json-server`.

## Funcionalidades

- Cadastro de produto.
- Edição de produto existente.
- Exclusão de produto.
- Listagem de produtos.
- Filtros por categoria, status e faixa de preço.
- Feedback visual para carregamento, erro e sucesso.
- Layout responsivo básico.
- Testes unitários para formulário e filtros.

## Tecnologias

- Angular 21
- TypeScript
- SCSS
- Angular Reactive Forms
- Angular Signals
- json-server
- Vitest via Angular CLI

## Como Rodar

Instale as dependências:

```bash
npm install

Suba a API mock:

npm run mock:api

Em outro terminal, suba a aplicação:

npm start

A aplicação ficará disponível em:

http://localhost:4200
Scripts
npm start

Executa o servidor de desenvolvimento Angular.

npm run mock:api

Executa o json-server usando o arquivo mock/db.json.

npm run build

Gera a build da aplicação.

npm test

Executa os testes unitários.

Estrutura do Projeto

O projeto usa uma organização feature-based, agrupando arquivos pelo domínio funcional da aplicação.

src/app
├── features
│   └── produtos
│       ├── enums
│       ├── models
│       ├── pages
│       ├── services
│       └── utils
├── shared
│   ├── components
│   └── services
├── app.config.ts
├── app.routes.ts
└── app.html
features/produtos

Contém os arquivos relacionados ao domínio de produtos, como telas, service, models, enums e funções utilitárias.

shared

Contém recursos reutilizáveis por mais de uma parte da aplicação, como componentes e services compartilhados.

Decisões Técnicas
Formulário Reativo

O cadastro de produto usa Reactive Forms para centralizar as validações no TypeScript.

As principais regras são:

nome obrigatório com mínimo de 3 caracteres;
descrição obrigatória com mínimo de 10 caracteres;
preço obrigatório e maior que zero;
marca obrigatória;
categoria obrigatória;
quantidade em estoque obrigatória e não negativa;
status obrigatório.

No cadastro, todo produto novo é criado com status Ativo. Na edição, o campo de status fica disponível para permitir ativar ou inativar o produto.

Filtros via API

Os filtros foram implementados como parâmetros de consulta, simulando o comportamento de uma API real.

Exemplo:

/produtos?status=Ativo&preco_gte=100&preco_lte=3000

Mapeamento usado:

categoria    -> categoria
status       -> status
precoMinimo  -> preco_gte
precoMaximo  -> preco_lte

A montagem dos parâmetros foi extraída para a função montarParametrosFiltrosProduto, facilitando testes e separando a regra de conversão dos filtros da chamada HTTP.

Feedback Visual

Foi criado um componente compartilhado de feedback para substituir o uso de alert, mantendo as mensagens dentro do layout e permitindo reutilização em outras telas.

Estado com Angular Signals

O projeto usa Angular Signals para controlar estados locais da interface, como produtos carregados, carregamento, erros, filtros e mensagens de feedback.

A escolha por Signals foi feita porque o estado do projeto é simples e majoritariamente local, evitando a necessidade de uma biblioteca externa de gerenciamento de estado.

Testes

Os testes cobrem regras importantes do domínio de produtos.

Formulário de Produto
produto novo deve nascer com status Ativo;
formulário vazio deve ser inválido;
nome deve ter pelo menos 3 caracteres;
descrição deve ter pelo menos 10 caracteres;
preço zero ou negativo deve ser inválido;
estoque negativo deve ser inválido;
formulário válido deve ser aceito;
formulário inválido não deve chamar cadastro.

Filtros
sem filtros, os parâmetros devem ser vazios;
categoria e status devem virar parâmetros da API;
preço mínimo deve virar preco_gte;
preço máximo deve virar preco_lte;
filtros combinados devem gerar todos os parâmetros esperados.