// Moving spots trades an hour for a different shadow rule.
export function moveTrade(stayEv = 99, moveEv = 124, travelHours = 1) {
  const net = moveEv - stayEv - travelHours * 8;
  return { net, text: `MOVE NET ${net >= 0 ? "+" : ""}${net} EV AFTER TRAVEL` };
}
export function shouldMove(stayEv = 99, moveEv = 124) {
  return moveTrade(stayEv, moveEv).net > 0;
}
