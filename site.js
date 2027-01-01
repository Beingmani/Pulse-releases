// Live parts of the Pulse website: the mood picker, the screens gallery, and on the text pages the contents list
// that follows you and the support search.
{
  // Mood picker: tap a sticker, the big one and its name change to that mood.
  const NAMES = { great: "Great", good: "Good", okay: "Okay", low: "Low", rough: "Rough" };
  const big = document.getElementById("big"), name = document.getElementById("bigname"), stage = document.querySelector(".moods-stage");
  document.querySelectorAll(".mood").forEach((b) => b.addEventListener("click", () => {
    const m = b.dataset.mood;
    document.querySelectorAll(".mood").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    big.classList.add("pop");
    setTimeout(() => { big.src = `img/sticker-${m}.png`; big.classList.remove("pop"); }, 140);
    name.textContent = NAMES[m];
    stage.style.setProperty("--c", `var(--${m})`);
  }));

  // Gallery: buttons and arrow keys move one screen at a time.
  const g = document.getElementById("gallery");
  if (g) {
    const step = (d) => g.scrollBy({ left: d * ((g.querySelector(".shot")?.offsetWidth || 260) + 16), behavior: "smooth" });
    document.querySelectorAll(".arrows [data-dir]").forEach((b) => b.addEventListener("click", () => step(+b.dataset.dir)));
    g.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });
  }

  // Text pages: highlight the section you're reading in the contents list.
  const links = [...document.querySelectorAll(".toc a")];
  if (links.length) {
    const seen = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-20% 0px -70% 0px" });
    document.querySelectorAll(".prose section[id]").forEach((s) => seen.observe(s));
  }

  // Support: filter the questions as you type; topics with nothing left are hidden.
  const q = document.getElementById("q"), empty = document.querySelector(".empty");
  if (q) q.addEventListener("input", () => {
    const t = q.value.trim().toLowerCase();
    let any = false;
    document.querySelectorAll(".prose section").forEach((s) => {
      let shown = 0;
      s.querySelectorAll("details").forEach((d) => {
        const hit = !t || d.textContent.toLowerCase().includes(t);
        d.hidden = !hit; if (hit) shown++;
        d.open = !!t && hit;
      });
      s.hidden = !shown; if (shown) any = true;
    });
    empty.hidden = any;
  });
}
