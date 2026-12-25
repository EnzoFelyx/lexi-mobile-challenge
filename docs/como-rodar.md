# Como rodar o Lexi

Complemento do [README](../README.md). [English](running.md)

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

## Usar o seu próprio Supabase

O projeto acima usa o plano gratuito, que pode ser pausado por inatividade. Nesse caso, o login fica indisponível e o resto do app continua funcionando. Para usar um projeto seu:

1. Crie um projeto no [Supabase](https://supabase.com/) e rode no SQL Editor o arquivo de [`supabase/migrations/`](../supabase/migrations/).
2. Em **Authentication**, desligue a confirmação de e-mail.
3. Copie o `.env.example` para `.env` e preencha com a URL e a publishable key do projeto (botão **Connect** no painel). Nunca use a `secret` ou `service_role` key.
4. Reinicie com `npx expo start -c`.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm start` | Sobe o servidor de desenvolvimento (Expo Go) |
| `npm run lint` | ESLint + Prettier |
| `npm run typecheck` | Checagem de tipos do TypeScript |
| `npm test` | Testes unitários e de componentes |
| `npm run format` | Formata o código com o Prettier |
| `npm run db:generate` | Gera as migrations do banco local a partir do schema |
