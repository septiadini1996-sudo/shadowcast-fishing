// Feel: the keeper leans into the cast and rocks back on the
// hook, one readable silhouette doing the whole verb.
export function keeperPose(action) {
  const poses = {
    cast: { lean: 18, text: "KEEPER LEANS INTO THE CAST" },
    wait: { lean: 2, text: "KEEPER WATCHES THE SHADOW GROW" },
    hook: { lean: -14, text: "KEEPER ROCKS BACK — HOOK SET" },
    land: { lean: -6, text: "KEEPER LIFTS — WEIGHT IN HAND" },
  };
  return poses[action] || poses.wait;
}
export function scarfFlutter(hour) {
  return hour >= 16 ? "scarf lifts in the evening breeze"
    : "scarf hangs in the still air";
}
