# Decisões do Lexi

O detalhe por trás do [README](../README.md): design, interação e o motivo de cada escolha.

**Português** · [English](decisions.md)

## Design

As telas partiram deste [arquivo do Figma](https://www.figma.com/design/2SH7Dc3Qpr9ZjIw0iv8GGv/Untitled?node-id=0-1) (versões clara e escura, estados de carregamento e erro e uma vitrine de componentes), e a interface segue o wireframe do desafio. Onde o app difere do Figma de propósito, o motivo está registrado no [`CLAUDE.md`](../CLAUDE.md).

O layout do Figma foi adaptado durante o desenvolvimento das telas no aplicativo, para uma melhor experiência do usuário. Quando há diferença, a referência é o app.

## Navegação e interação

Pequenas mudanças para deixar a navegação entre palavras e o uso do app mais rápidos e previsíveis. Quem estuda vocabulário passa por muitas palavras seguidas, então os botões do Figma continuam sendo o caminho principal (e acessível), com alguns atalhos por cima:

- **Previous/Next em todas as abas.** O detalhe da palavra anda pela lista da aba de onde foi aberto: Word list, History ou Favorites. Em History e Favorites, a ordem que o usuário viu é mantida enquanto o detalhe está aberto, então abrir uma palavra (que a leva ao topo do histórico) ou desfavoritá-la não faz o "Next" pular palavras.
- **Limpar o histórico** pela aba History, sempre com confirmação.
- **Toque duplo para favoritar**, como num post de rede social. Toque duplo em qualquer parte do card da palavra ou dos significados alterna o favorito, igual ao coração da barra. Ao favoritar, um coração aparece no meio da tela; ao desfavoritar, só o coração da barra muda. Os botões do detalhe (play, "Show more") continuam com o toque deles, e quem usa leitor de tela segue com o coração da barra.
- **Arrastar para os lados troca de palavra.** No detalhe, um arrasto horizontal vai para a próxima palavra (para a esquerda) ou para a anterior (para a direita), na mesma lista do Previous/Next. Basta um arrasto curto, e a tela não se mexe; arrastos na diagonal são ignorados, então rolar os significados e fechar a folha continuam iguais.

## Processo e decisões

O desafio pede que o processo de investigação e as decisões fiquem documentados. Este repositório foi criado a partir do [template do desafio da Coodesh](https://github.com/coodesh/mobile-challenge-20240202); o enunciado original está no [`CHALLENGE.md`](../CHALLENGE.md), com o [wireframe](../img/wireframe.png). O processo está em arquivos versionados:

- [`CLAUDE.md`](../CLAUDE.md): contexto do projeto, requisitos do desafio, cada decisão com data e motivo, tokens do design, stack e arquitetura.
- [`REGRAS.md`](../REGRAS.md): regras de código (camadas, injeção de dependência, tema centralizado, chamadas assíncronas seguras, zero duplicidade).
- [`todo.md`](../todo.md): roteiro dividido em etapas, cada uma com o critério de "pronto quando".
- [`CHANGELOG.md`](../CHANGELOG.md): o que mudou em cada etapa, com os hashes dos commits.

As principais decisões:

- **Palavras comuns primeiro, em ordem aleatória e estável.** Em ordem alfabética a lista começaria por "a", "aa", "aaa"…, e o arquivo do dwyl tem muitas palavras raras, sem resultado na API. Como no wireframe (hello, today, great…), a lista abre com o Basic English de Ogden, depois as palavras mais frequentes do inglês e por fim o resto. Cada palavra recebe uma chave aleatória dentro do seu grupo ao ser gravada, então a ordem é variada, mas não muda entre as sessões.
- **Palavras sem resultado continuam na lista.** O 404 da API nem sempre é definitivo: "every" chegou a responder 404 por um cache do CDN. Por isso, o card só fica apagado, a resposta guardada vale por 7 dias, e a tela oferece Retry e Next.
- **Login como primeira tela, mas opcional.** A primeira tela é o login, que apresenta o diferencial da conta, com a opção de continuar como visitante em um toque: nenhum caso de uso exige conta. A escolha fica salva, e nas próximas aberturas o app vai direto para a lista.
- **E-mail e senha no lugar de "usuário e senha".** O e-mail faz o papel de usuário, e é o que o Supabase Auth oferece. Não há login social, porque o desafio não pede e o retorno do login muda entre o Expo Go e o app compilado. Também não há confirmação de e-mail, para o avaliador criar a conta e entrar na hora.
- **Local-first com sincronização.** Favoritos e histórico sempre passam pelo SQLite. Ao entrar, os dados do visitante são mesclados na conta: favoritos por união e, no histórico, vale a visita mais recente de cada palavra. Cada mudança entra numa fila local e é enviada quando houver conexão, então o app continua usável offline.
- **Ao sair da conta,** a pessoa continua no app como visitante, e os dados da conta saem do aparelho depois de enviados. Eles voltam ao entrar de novo, e outra pessoa no mesmo celular não os vê.
- **Roda no Expo Go.** Sem código nativo próprio, para o avaliador testar no iOS sem conta paga da Apple. No Android, há também um APK.
- **Interface em inglês por padrão, com opção de português.** O wireframe do desafio mistura idiomas (abas e "Meanings" em inglês, "Voltar/Próximo" em português). Como todas as definições, exemplos e classes gramaticais da Free Dictionary API vêm em inglês, o padrão é inglês, por consistência; "Previous/Next" mantêm a função do wireframe. Em Ajustes dá para trocar os textos do app para português; o conteúdo da API continua em inglês.
- **Detalhe em tela cheia abaixo do Android 13.** A folha nativa não abriu num Android 12 real, então, abaixo do Android 13, o detalhe abre como modal.
- **Acessibilidade.** O contraste AA da WCAG é conferido por um teste em cada par de cores, e o texto secundário do tema claro foi escurecido um pouco em relação ao Figma para passar no trilho das abas. A fonte do sistema escala até 200% (130% no header, nas abas e na barra do detalhe), e o app respeita "Reduzir movimento".

## Outros limites

- **Barra de rolagem rápida:** cobre só as palavras já carregadas; arrastando até o fim, a próxima página entra como na rolagem normal.
- **iOS 26:** a folha do detalhe cresce um pouco ao ser tocada. É um comportamento do sistema, sem opção para desligar.
- **Splash:** o Expo Go mostra a tela de carregamento dele; a splash do Lexi só aparece no app compilado.

## Pastas

```text
src/
  app/        # rotas do Expo Router (finas: só compõem as telas)
  features/   # words, favorites, history, auth, sync, settings → domain / data / hooks / components
  core/       # tema, container de injeção, clients do banco e do Supabase
  shared/     # componentes, hooks e utilitários reutilizáveis
  i18n/       # todos os textos da interface, em inglês e português
  constants/  # valores nomeados (tamanho da página, altura da folha…)
```
