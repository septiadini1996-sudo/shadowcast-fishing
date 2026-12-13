// Moving spots trades an hour for a different shadow rule.
export function moveTrade(stayEv = 99, moveEv = 124, travelHours = 1) {
  const net = moveEv - stayEv - travelHours * 8;
  return { net, text: `MOVE NET ${net >= 0 ? "+" : ""}${net} EV AFTER TRAVEL` };
}
export function shouldMove(stayEv = 99, moveEv = 124) {
  return moveTrade(stayEv, moveEv).net > 0;
}

export function moveVerdict(stayEv = 99, moveEv = 124, walkMin = 20) {
  const net = moveEv - stayEv - Math.round(walkMin / 10);
  return { net, text: net > 0 ? `MOVE PAYS +${net} EV AFTER THE WALK`
    : `STAY · MOVING NETS ${net} EV` };
}
export const movePays = (stayEv, moveEv) => moveVerdict(stayEv, moveEv).net > 0;
