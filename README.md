# [catalogo-produtos]

> Breve descrição do projeto: o que ele faz, qual seu objetivo e para quem se destina. Por exemplo: "Uma plataforma de e-commerce para a venda de produtos artesanais, construída com Vue.js e Vite."

## 📜 Índice

- [Visão Geral](#-visão-geral)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Como Rodar o Projeto](#-como-rodar-o-projeto)
- [Desafios Técnicos](#-desafios-técnicos)
- [Funcionalidades Desenvolvidas](#-funcionalidades-desenvolvidas)
- [Melhorias Futuras](#-melhorias-futuras)

## ✨ Visão Geral

Este repositório contém a resolução do desafio técnico. O projeto foi desenvolvido para demonstrar proficiência no ecossistema moderno do Vue.js, utilizando Vite.

## 🚀 Tecnologias Utilizadas

- **Vue.js (v3)**: Framework principal para a construção da interface.
- **Vite**: Ferramenta de build extremamente rápida para desenvolvimento e produção.
- **Vue Router**: Para gerenciamento de rotas e navegação na aplicação.
- **Pinia**: Para gerenciamento de estado global de forma simples e intuitiva.
- **Tailwind CSS / Sass**: Para estilização (escolha a que você usou).
- **ESLint / Prettier**: Para padronização e qualidade de código.
- **Vitest**: Para testes unitários (se aplicável).

## 🛠️ Como Rodar o Projeto

Siga os passos abaixo para clonar e executar o projeto em sua máquina local.

**Pré-requisitos:**
- [Node.js](https://nodejs.org/) (versão LTS recomendada)
- [Git](https://git-scm.com/)
- Um gerenciador de pacotes como `npm`, `yarn` ou `pnpm`.

**Passo a passo:**

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/seu-usuario/nome-do-repositorio.git](https://github.com/seu-usuario/nome-do-repositorio.git)
    ```

2.  **Acesse o diretório do projeto:**
    ```bash
    cd nome-do-repositorio
    ```

3.  **Instale as dependências:**
    ```bash
    npm install
    # ou com yarn
    # yarn install
    # ou com pnpm
    # pnpm install
    ```

4.  **Execute o servidor de desenvolvimento:**
    O Vite iniciará um servidor local com Hot Module Replacement (HMR) para uma experiência de desenvolvimento fluida.
    ```bash
    npm run dev
    ```

5.  **Acesse a aplicação:**
    Abra seu navegador e acesse o endereço fornecido no terminal (geralmente `http://localhost:5173`).

**Outros Scripts:**

- **Build para produção:**
  ```bash
  npm run build



  Implementação do Carrinho de Compras:
Devido ao tempo limitado do desafio, a funcionalidade do carrinho de compras não foi implementada. O próximo passo seria desenvolver o fluxo completo, permitindo ao usuário adicionar, remover, alterar a quantidade e visualizar os produtos selecionados, além de calcular o valor total da compra. O estado do carrinho seria gerenciado com o Pinia para garantir a consistência em toda a aplicação.

Cobertura de Testes Abrangente:
Implementar testes unitários com Vitest para os composables e stores do Pinia, e testes de componentes com Vue Testing Library para garantir a robustez e evitar regressões.

Acessibilidade (a11y):
Realizar uma auditoria completa de acessibilidade, garantindo que a aplicação seja totalmente navegável via teclado, compatível com leitores de tela e siga as diretrizes do WCAG.

Otimização de Performance:
Aplicar técnicas de code-splitting por rota (lazy loading) para reduzir o tamanho do bundle inicial e otimizar o carregamento de imagens.