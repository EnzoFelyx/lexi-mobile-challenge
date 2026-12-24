// Movimento, em pontos, a partir do qual segurar e soltar é arrastar, e não tocar.
const DRAG_DISTANCE = 8;

// No navegador, soltar o mouse depois de arrastar também conta como clique, e contaria como
// toque depois de trocar de palavra ou rolar pela barrinha. No celular, o arrasto já cancela o toque.
export function ignoreClickAfterDrag(): void {
  let start = { x: 0, y: 0 };

  document.addEventListener(
    'pointerdown',
    ({ clientX, clientY }) => {
      start = { x: clientX, y: clientY };
    },
    true,
  );
  document.addEventListener(
    'click',
    (event) => {
      // Clique pelo teclado (detail 0) não tem posição.
      if (event.detail === 0) return;
      const distance = Math.hypot(event.clientX - start.x, event.clientY - start.y);
      if (distance <= DRAG_DISTANCE) return;
      event.stopPropagation();
      event.preventDefault();
    },
    true,
  );
}
