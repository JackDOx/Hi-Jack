const vibes = [
  "🍜 elite. you are radiating Pho energy.",
  "🎮 mid lane mid life crisis — 9/10",
  "🥾 mountain main. Vancouver misses you.",
  "🍟 poutine acquired. Toronto papers granted.",
  "🏸 shuttlecock smashing detected ✅",
  "🎱 you sunk the 8-ball. spiritually.",
  "🐲 Faker just whispered your name in his sleep.",
  "🌶️ extra spicy. proceed with bib.",
  "🦝 raccoon-tier confidence today.",
  "💻 your code compiles. on the first try. unbelievable.",
];

const btn = document.getElementById("vibe-check");
const out = document.getElementById("vibe-output");
if (btn && out) {
  btn.addEventListener("click", () => {
    const pick = vibes[Math.floor(Math.random() * vibes.length)];
    out.textContent = pick;
    out.animate(
      [{ transform: "scale(0.85)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }],
      { duration: 250, easing: "ease-out" }
    );
  });
}

// Tiny Konami-ish easter egg: type "pho" anywhere
let buf = "";
window.addEventListener("keydown", (e) => {
  buf = (buf + e.key.toLowerCase()).slice(-3);
  if (buf === "pho") {
    document.body.style.transition = "filter 0.4s";
    document.body.style.filter = "hue-rotate(180deg) saturate(1.3)";
    setTimeout(() => (document.body.style.filter = ""), 1500);
  }
});
