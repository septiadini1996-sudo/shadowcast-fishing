// Moving spot costs daylight: near spots are a short walk, the
// pier is the whole afternoon. Travel is priced against waiting.
export function travelCost(fromId, toId) {
  const steps = Math.abs(toId - fromId);
  const hours = steps <= 3 ? 0 : steps <= 10 ? 1 : 2;
  return { hours,
    text: hours === 0 ? "SHORT WALK · SAME HOUR"
      : `TRAVEL ${hours}h · SUN MOVES WITH YOU` };
}
export function moveOrWait(fromId, toId, waitGain) {
  const cost = travelCost(fromId, toId);
  return cost.hours === 0 || waitGain <= 0
    ? "move: the spot beats the wait"
    : "wait: sunset casts further than your feet";
}
