# IMAC

## Instalação

Instalar dependências.

```shell
npm install
```

Iniciar aplicação.

```shell
yarn start
```
OU

```shell
npm start
```

A aplicação será iniciada em [http://localhost:3000](http://localhost:3000).

## Build

Build do projeto para produção.

```shell
npm run build
```

## Estrutura

O código-fonte utilizado para criar a aplicação web deve ficar em `src`, com exceção dos arquivos de imagem são servidos a partir da pasta `public`.

Toda a lógica de comunicação com APIs externas deve ficar dentro de `services`, e para requisições HTTP, existe um wrapper para o `axios` no arquivo `useAxios.js`, que deve ser utilizado para qualquer requisição.

Todos os `components` e `services` estão também nas suas respectivas páginas, as estilizações de cada componente são feitas da pasta `components/styled` utilizando `styled components` e `styled system`.

Todos os scripts podem ser visualizados no arquivo `package.json` 

## Configuração

A base do projeto foi construído utilizando o Create React App.

O arquivo `.env` lista todas as variáveis de ambientes necessárias para o projeto.

## Dependências

As dependências são explicitadas no `package.json`.

## Contribuição

Merge requests devem ser enviados primeiro para a branch `develop`, seguindo padrão Gitflow.

## Author

👤 **Gustavo Braga**
