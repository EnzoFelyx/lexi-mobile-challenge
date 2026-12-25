# Lexi

Dicionário de inglês para Android e iOS com 370 mil palavras, pronúncia em áudio e favoritos que funcionam sem internet.

**Português** · [English](README.en.md)

**[Testar o app no navegador](https://enzofelyx-dev.vercel.app/demos/lexi)** · [Baixar o APK](https://github.com/EnzoFelyx/lexi-mobile-challenge/releases/tag/v1.0.0) · [Vídeo](https://youtu.be/3GnNPClID0k) · [Estudo de caso](https://enzofelyx-dev.vercel.app/apps/lexi)

[![CI](https://github.com/EnzoFelyx/lexi-mobile-challenge/actions/workflows/ci.yml/badge.svg)](https://github.com/EnzoFelyx/lexi-mobile-challenge/actions/workflows/ci.yml)
![React Native](https://img.shields.io/badge/React_Native-20232A?logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white)

> This is a challenge by [Coodesh](https://coodesh.com/)

| Lista com rolagem infinita | Significados e pronúncia |
|:---:|:---:|
| <img src="img/word-list.gif" width="260" alt="Lista de palavras em grade, com rolagem infinita"> | <img src="img/word-detail.gif" width="260" alt="Detalhe da palavra com fonética, áudio e significados"> |

> **Situação:** v1 entregue, com todos os itens obrigatórios e diferenciais do desafio. A versão do navegador é uma demonstração: abre em inglês, sem conta e com as cerca de 9 mil palavras mais comuns.

## O que faz

- **370 mil palavras:** grade com rolagem infinita, das mais comuns para as mais raras.
- **Detalhe da palavra:** significados, fonética e áudio. Sem mp3, a voz do aparelho lê a palavra.
- **Funciona sem internet:** a palavra já buscada abre na hora, mesmo offline e depois de fechar o app.
- **Favoritos e histórico:** ficam no aparelho e, com login, são sincronizados com a sua conta.
- **Conta opcional:** dá para usar tudo como visitante.
- **Atalhos:** toque duplo para favoritar e arrastar para trocar de palavra.
- **Do seu jeito:** tema claro e escuro, em inglês ou português.

| Histórico | Favoritos | Ajustes | Tema escuro |
|:---:|:---:|:---:|:---:|
| <img src="img/history.png" width="180" alt="Palavras já vistas"> | <img src="img/favorites.png" width="180" alt="Palavras favoritas"> | <img src="img/settings.png" width="180" alt="Ajustes de conta, tema e idioma"> | <img src="img/word-detail-dark.png" width="180" alt="Detalhe da palavra no tema escuro"> |

## Decisões técnicas

### Primeiro no aparelho, depois na conta

Favoritos e histórico sempre passam pelo SQLite. Cada mudança entra numa fila local e é enviada ao Supabase quando houver conexão. Ao entrar na conta, os dados do visitante são somados aos dela.

**O que pesou:** é mais trabalho do que salvar direto no servidor. Em troca, nenhum toque espera a rede, e o app continua inteiro offline.

### Palavras comuns primeiro

Em ordem alfabética, a lista abriria com "a", "aa", "aaa". Ela começa pelo vocabulário básico, segue com as palavras mais frequentes e termina com o resto. Dentro de cada grupo, a ordem é aleatória, mas não muda entre as sessões.

**O que pesou:** a ordem é sorteada uma vez, ao gravar a lista no aparelho, para a rolagem não embaralhar tudo a cada abertura.

### Palavra sem resultado continua na lista

O erro 404 da API nem sempre é definitivo: "every" chegou a responder 404 por causa de um cache. O card só fica apagado, a resposta vale por 7 dias, e a tela oferece tentar de novo.

**O que pesou:** esconder a palavra deixaria a lista mais limpa, mas sumiria com palavras que existem.

### Login na primeira tela, com saída

O login aparece primeiro, porque a conta é um diferencial do desafio, e ao lado dele há a opção de continuar como visitante. A escolha fica salva.

**O que pesou:** nenhum caso de uso exige conta, então bloquear o app atrás de um cadastro seria um obstáculo sem motivo.

As outras decisões, o design e o processo pedido pelo desafio estão em [docs/decisoes.md](docs/decisoes.md).

## Qualidade

- **Mais de 400 testes** unitários e de componentes. Os repositórios usam SQL real, num SQLite em memória.
- **CI a cada push:** lint, tipos e testes.
- **Acesso aos dados:** as regras do banco (RLS) foram testadas no servidor com dois usuários, e as 28 verificações passaram.
- **Acessibilidade:** um teste confere o contraste WCAG AA de cada par de cores, a fonte do sistema escala, e o app respeita "Reduzir movimento".
- **Aparelhos:** conferido num iPhone com iOS 26, num emulador Android atual e num Android 12 físico.

## Como rodar

**No Android, o caminho mais rápido é o APK:** baixe o [`lexi-v1.0.0.apk`](https://github.com/EnzoFelyx/lexi-mobile-challenge/releases/download/v1.0.0/lexi-v1.0.0.apk) da [release v1.0.0](https://github.com/EnzoFelyx/lexi-mobile-challenge/releases/tag/v1.0.0) e instale. O login já vem configurado; o Android pode pedir permissão para instalar um app fora da loja.

**No iOS, ou para rodar o código, use o Expo Go.** Requisitos: [Node.js](https://nodejs.org/) 22.13 ou mais novo e o app **Expo Go** (SDK 58) num aparelho Android ou iOS.

**1. Instale o projeto:**

```bash
git clone https://github.com/EnzoFelyx/lexi-mobile-challenge.git
cd lexi-mobile-challenge
npm install
```

**2. Para testar o login, crie um arquivo `.env` na raiz com este conteúdo:**

```bash
EXPO_PUBLIC_SUPABASE_URL=https://fyefcdlvxjvepapyqyvr.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_DJVAHqPRbgFKmGVm9mMZUQ_LAXW1eT5
```

Esta chave é pública por natureza: ela identifica o projeto, e o RLS garante que cada usuário só acesse os próprios dados. Crie uma conta com qualquer e-mail, porque não há confirmação. Sem o `.env`, o app funciona normalmente, mas só como visitante.

**3. Inicie o app:**

```bash
npx expo start
```

Escaneie o QR code com a câmera (iOS) ou pelo Expo Go (Android). O celular e o computador precisam estar na mesma rede; se não estiverem, use `npx expo start --tunnel`.

A primeira abertura precisa de internet para baixar a lista de palavras, o que só acontece uma vez.

<details>
<summary><b>Usar o seu próprio Supabase</b></summary>

O projeto acima usa o plano gratuito, que pode ser pausado por inatividade. Nesse caso, o login fica indisponível e o resto do app continua funcionando. Para usar um projeto seu:

1. Crie um projeto no [Supabase](https://supabase.com/) e rode no SQL Editor o arquivo de [`supabase/migrations/`](supabase/migrations/).
2. Em **Authentication**, desligue a confirmação de e-mail.
3. Copie o `.env.example` para `.env` e preencha com a URL e a publishable key do projeto (botão **Connect** no painel). Nunca use a `secret` ou `service_role` key.
4. Reinicie com `npx expo start -c`.

</details>

### Scripts

| Comando | O que faz |
| --- | --- |
| `npm start` | Sobe o servidor de desenvolvimento (Expo Go) |
| `npm run lint` | ESLint + Prettier |
| `npm run typecheck` | Checagem de tipos do TypeScript |
| `npm test` | Testes unitários e de componentes |
| `npm run format` | Formata o código com o Prettier |
| `npm run db:generate` | Gera as migrations do banco local a partir do schema |

## Stack e estrutura

| Tecnologia | Papel no projeto |
|---|---|
| React Native, Expo e TypeScript (`strict`) | Base do app |
| Expo Router | Abas superiores e detalhe em folha nativa |
| expo-sqlite, Drizzle ORM e Zod | Banco local e validação do que é lido |
| TanStack Query | Cache das respostas da API |
| Supabase e Zustand | Conta, sincronização e sessão |
| tsyringe | Injeção de dependência |
| NativeWind | Estilo com os tokens do Figma, claro e escuro |
| FlashList | Lista longa em grade |
| expo-audio e expo-speech | Pronúncia em mp3 ou pela voz do aparelho |
| Jest e Testing Library | Testes |

Pastas por funcionalidade, com camadas dentro de cada uma. A interface só conhece as interfaces do `domain`; o container de injeção escolhe a implementação.

```text
src/
  app/        # rotas do Expo Router (finas: só compõem as telas)
  features/   # words, favorites, history, auth, sync, settings → domain / data / hooks / components
  core/       # tema, container de injeção, clients do banco e do Supabase
  shared/     # componentes, hooks e utilitários reutilizáveis
  i18n/       # todos os textos da interface, em inglês e português
  constants/  # valores nomeados (tamanho da página, altura da folha…)
```

O contexto do projeto fica no [CLAUDE.md](CLAUDE.md), as regras de código no [REGRAS.md](REGRAS.md), o enunciado do desafio no [CHALLENGE.md](CHALLENGE.md) e o histórico no [CHANGELOG.md](CHANGELOG.md).

## Limites conhecidos

- **Free Dictionary API:** tem limite de requisições por IP. Ao atingi-lo, o app mostra uma mensagem própria e não repete a chamada sozinho. O servidor de áudio também pode ficar fora do ar; nesse caso, a voz do aparelho assume.
- **Sair da conta sem conexão:** o app tenta enviar os dados por até 3 segundos. Se não conseguir, eles ficam guardados no aparelho, sem aparecer para ninguém, e são enviados no próximo login dessa conta.
- **Barra de rolagem rápida:** cobre só as palavras já carregadas; arrastando até o fim, a próxima página entra como na rolagem normal.
- **iOS 26:** a folha do detalhe cresce um pouco ao ser tocada. É um comportamento do sistema, sem opção para desligar.
- **Splash:** o Expo Go mostra a tela de carregamento dele; a splash do Lexi só aparece no app compilado.
- **Área de toque:** o mínimo é de 44pt, como no Figma, abaixo dos 48dp recomendados no Android.
- **Sem testes de ponta a ponta:** o prazo do desafio foi para os testes unitários e de componentes.

## Próximos passos

São objetivos de longo prazo: este é um projeto de demonstração, e é para cá que eu o levaria.

- **Tutor de conversa por voz:** a IA conversa usando as palavras que você favoritou e corrige a sua pronúncia. A meta é rodar no aparelho, sem internet.
- **O mundo como dicionário:** apontar a câmera para um objeto ou uma placa e ver a palavra em inglês sobre a imagem, com pronúncia.
- **Mapa do seu vocabulário:** cada palavra aprendida vira um ponto ligado às outras por significado, num mapa que cresce com você e sugere a próxima.

## Créditos

- Lista de palavras: [dwyl/english-words](https://github.com/dwyl/english-words) (`words_dictionary.json`).
- Palavras comuns no topo da lista: [Basic English de Ogden](https://simple.wikipedia.org/wiki/Wikipedia:BASIC_English_alphabetical_wordlist) (domínio público) e [google-10000-english](https://github.com/first20hours/google-10000-english) (uso educacional), montadas pelo `scripts/build-common-words.mjs`.
- Definições, fonética e áudio: [Free Dictionary API](https://dictionaryapi.dev/).
- Fontes: [Fraunces](https://fonts.google.com/specimen/Fraunces) e [Inter](https://fonts.google.com/specimen/Inter), sob a SIL Open Font License 1.1.
- Ícones: [Lucide](https://lucide.dev/).

## Licença

[MIT](LICENSE) © Enzo Felix

## Autor

**Enzo Felix**, engenheiro de software com foco em IA

[Portfólio](https://enzofelyx-dev.vercel.app) · [GitHub](https://github.com/EnzoFelyx) · [LinkedIn](https://www.linkedin.com/in/enzofelyx/) · [enzofelyx@gmail.com](mailto:enzofelyx@gmail.com)
