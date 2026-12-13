// The travel route is dashed because it costs an hour to walk.
export function routePath(points = [[150, 108], [370, 74], [570, 122], [772, 82]]) {
  return `M${points.map(([x, y]) => `${x} ${y}`).join(" L")}`;
}
export function routeHours(stops = 3) {
  return { stops, hours: stops, text: `${stops} STOPS · ${stops}H WALK` };
}

export function travelPrice(stops = 3) {
  const hours = routeHours(stops);
  return { stops, hours: hours.hours ?? hours,
    text: `ROUTE ${stops} STOPS · ${hours.text ?? hours}` };
}
export const routeFitsDaylight = (stops = 3, hour = 16) =>
  hour + (routeHours(stops).hours ?? 1) <= 18;
