export const anchoFiguraChef = (anchoPantalla, altoPantalla) =>
  Math.min(Math.max(190, Math.min(anchoPantalla * 0.32, 360)), altoPantalla * 0.4)

export const altoFiguraChef = (anchoPantalla, altoPantalla) => (anchoFiguraChef(anchoPantalla, altoPantalla) * 280) / 300

export const giroHaciaProducto = ({ left, top }) => ({
  y: (left / 100 - 0.5) * 1.3,
  x: (top / 100 - 0.55) * 0.9,
})
