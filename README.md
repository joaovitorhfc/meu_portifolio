# Meu Portfólio Pessoal

## Visão Geral

Este projeto é um **Portfólio Pessoal** desenvolvido para apresentar minha trajetória profissional, habilidades técnicas e principais projetos de desenvolvimento.

O site foi construído com foco em uma experiência moderna, responsiva e intuitiva, reunindo em um único lugar informações sobre minha formação, experiência profissional, tecnologias que utilizo e formas de contato.

Entre os principais recursos estão:

- **Design Responsivo:** Interface adaptada para computadores, tablets e smartphones.
- **Apresentação Profissional:** Resumo da minha trajetória acadêmica, profissional e objetivos de carreira.
- **Seção de Especialidades:** Destaque para minhas principais áreas de atuação.
- **Menu de Navegação Funcional:** Rolagem suave (smooth scroll) até cada seção ao clicar nos links do menu.
- **Portfólio de Projetos:** Exibição dos projetos desenvolvidos com layout moderno, interativo e clicável.
- **Formulário de Contato:** Canal direto para recrutadores, empresas e clientes entrarem em contato.
- **Animações e Efeitos Visuais:** Transições suaves, animações CSS e interface inspirada em tendências modernas de UI.

---

## Estrutura do Projeto

O projeto possui uma estrutura simples e organizada:

- `index.html` → Estrutura principal da aplicação.
- `style.css` → Estilização completa do site.
- `script.js` → Funcionalidades interativas em JavaScript (rolagem suave do menu).
- `images/` → Imagens utilizadas no portfólio, incluindo fotos pessoais, logotipo e projetos.
- `README.md` → Documentação do projeto.

---

## Tecnologias Utilizadas

- **Frontend**
  - HTML5
  - CSS3
  - JavaScript (ES6+)

- **Design**
  - Flexbox
  - Media Queries
  - CSS Animations
  - Google Fonts (Inter)
  - Bootstrap Icons

---

## Funcionalidades

### Página Inicial

Apresentação profissional com destaque para meu nome, objetivo e identidade visual.

### Menu de Navegação (Smooth Scroll)

Os links do menu (`Início`, `Especialidades`, `Sobre`, `Projetos`) são funcionais e levam o usuário diretamente até a seção correspondente da página.

A rolagem não usa o comportamento padrão do navegador — foi implementada uma animação própria em JavaScript (`script.js`), com uma curva de aceleração/desaceleração (`easeInOutQuad`) e duração de **1,2 segundos**, deixando o deslocamento mais lento e suave do que o scroll instantâneo ou o `scroll-behavior: smooth` nativo.

A duração pode ser ajustada facilmente através da constante `DURACAO_SCROLL` no início do arquivo `script.js`.

### Especialidades

Área destinada às principais competências desenvolvidas ao longo da graduação e experiência profissional:

- Desenvolvimento Web
- Data Analytics
- Hardware e Suporte Técnico

### Sobre Mim

Apresentação da minha trajetória profissional, formação acadêmica, experiências e interesses na área de tecnologia.

### Projetos

Galeria com alguns dos projetos desenvolvidos. Cada imagem da galeria é clicável e redireciona, em uma nova aba, para o link do respectivo projeto:

- **Projeto 1 — PedalLocker:** protótipo no Figma.
- **Projeto 2 — Sabor Urbano:** aplicação publicada via GitHub Pages.
- **Projeto 3 — Quitutes da Vovó:** aplicação publicada via GitHub Pages.

### Contato

Formulário para envio de mensagens contendo:

- Nome
- Email
- Telefone
- Mensagem

---

## Como Executar

Clone o repositório:

```bash
git clone https://github.com/joaovitorhfc/meu_portifolio.git
```

Entre na pasta do projeto:

```bash
cd meu_portifolio
```

Abra o arquivo **index.html** em qualquer navegador.

Ou utilize a extensão **Live Server** do VS Code para uma melhor experiência durante o desenvolvimento.

---

## Layout

O projeto segue um estilo moderno utilizando:

- Tema Dark
- Azul como cor principal (#1565F5)
- Tipografia Inter
- Layout responsivo
- Ícones Bootstrap Icons
- Efeitos de hover
- Animações suaves
- Seções organizadas para facilitar a navegação

---

## Responsividade

O site foi desenvolvido utilizando **Media Queries**, garantindo uma boa experiência em diferentes tamanhos de tela.

As adaptações incluem:

- Reorganização dos elementos em dispositivos móveis;
- Redimensionamento de imagens;
- Ajuste automático das seções;
- Melhor usabilidade em smartphones e tablets.

---

## Objetivo

Este portfólio foi criado com o objetivo de apresentar minhas habilidades como desenvolvedor, compartilhar meus projetos e facilitar o contato com recrutadores, empresas e potenciais clientes.

Além disso, o projeto demonstra conhecimentos em desenvolvimento Front-End, organização de código, responsividade e criação de interfaces modernas.

---

## Autor

**João Vitor Hermes Fonseca Coelho**

- Inspirado no projeto do canal Bruno Rodrigues • Dev Web

- GitHub: https://github.com/joaovitorhfc
- LinkedIn: https://www.linkedin.com/in/joaovitorhermes/
- Email: joaovitorhfc@gmail.com
