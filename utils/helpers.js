// helpers básicos
export const GRID_SIZE = 20; // 20x20 (puedes ajustar)
export const INITIAL_DELAY = 200; // ms por movimiento (velocidad inicial)

/** Genera un color HEX aleatorio */
export function randomColor() {
  const r = Math.floor(Math.random() * 256).toString(16).padStart(2, '0');
  const g = Math.floor(Math.random() * 256).toString(16).padStart(2, '0');
  const b = Math.floor(Math.random() * 256).toString(16).padStart(2, '0');
  return `#${r}${g}${b}`;
}

/** Genera una posición random dentro del grid evitando posiciones en `avoid` (array de {x,y}) */
export function randomPosition(avoid = []) {
  function isInAvoid(pos) {
    return avoid.some(a => a.x === pos.x && a.y === pos.y);
  }
  let pos;
  do {
    pos = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE)
    };
  } while (isInAvoid(pos));
  return pos;
}
