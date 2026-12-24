// As abas ficam lado a lado, e só a atual cabe na tela. Quando o foco vai para algo de uma aba ao
// lado, o navegador rola a área cortada para mostrá-lo e o app inteiro sai do lugar. Nada no app
// rola para os lados: qualquer rolagem horizontal é desfeita.
export function keepPagesInPlace(): void {
  document.addEventListener(
    'scroll',
    ({ target }) => {
      const element = target instanceof Document ? target.scrollingElement : target;
      if (element instanceof Element && element.scrollLeft !== 0) {
        element.scrollLeft = 0;
      }
    },
    true,
  );
}
