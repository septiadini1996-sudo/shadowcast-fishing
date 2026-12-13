// Feel: the strike throws a splash crown exactly at the shadow
// tip, so the frame proves where the fish thought the food was.
export function splashCrown(kg) {
  const drops = Math.min(18, 6 + Math.round(kg * 3));
  const height = Math.min(90, 30 + Math.round(kg * 12));
  return { drops, height,
    text: `SPLASH CROWN ${height}cm · ${drops} DROPS AT THE TIP` };
}
export function crownDrops(kg, cx = 0, cy = 0) {
  const { drops, height } = splashCrown(kg);
  return Array.from({ length: drops }, (_, i) => {
    const a = (i / drops) * Math.PI;
    return { x: Math.round(cx + Math.cos(a) * height * 0.7),
      y: Math.round(cy - Math.sin(a) * height) };
  });
}
