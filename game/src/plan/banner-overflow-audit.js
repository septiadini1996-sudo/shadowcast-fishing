// Banner overflow audit: no text leaves its chip, banner or panel,
// and no element leaves the 1024x640 stage. Run with ?audit=1.
export function auditOverflow(stage) {
  const bad = [];
  stage.querySelectorAll("div,span,button,h1,p").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width && (r.left < -1 || r.right > 1025 || r.top < -1 || r.bottom > 641))
      bad.push(`out:${el.className}:${el.textContent.slice(0, 24)}`);
    if (el.children.length === 0 && el.scrollWidth > el.clientWidth + 2 && el.clientWidth > 0)
      bad.push(`text:${el.className}:${el.textContent.slice(0, 24)}`);
  });
  return bad;
}
