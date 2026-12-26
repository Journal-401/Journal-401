// Journal 401 — fun features: Reviewer 2 quotes, toast messages, hidden easter egg.

const REVIEWER2 = [
  "The authors should cite my 14 papers, especially the ones that are not related.",
  "The result is correct, but I would have done it differently.",
  "Why did the authors not use quantum computing?",
  "The proof is too short. Please make it longer.",
  "The proof is too long. Please make it shorter.",
  "I did not read the paper, but I have strong opinions.",
  "Please add more experiments. (This is a pure maths paper.)",
  "The novelty is unclear. Also, I had this idea in 2009 but did not write it down.",
  "Reject. Also, can I be a co-author?",
  "Minor comment: the entire paper should be rewritten.",
  "It is trivial. (Reviewer did not say why.)",
  "The authors assume N and P commute. This is a very strong assumption.",
  "Accept, if the tea in Lab 401 is still good."
];

function toast(msg, ms = 2600) {
  let t = document.querySelector(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), ms);
}

function confetti(chars = ["∑","∫","π","∞","√","☕","∎","ℵ","∂","λ"]) {
  for (let i = 0; i < 40; i++) {
    const s = document.createElement("span");
    s.className = "confetti";
    s.textContent = chars[Math.floor(Math.random() * chars.length)];
    s.style.left = Math.random() * 100 + "vw";
    s.style.animationDuration = 2 + Math.random() * 2.5 + "s";
    s.style.color = ["#7a1f2b","#c0392b","#1d1d1f","#7c4dff","#ff8f00"][i % 5];
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 5000);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Reviewer 2 box
  const r2 = document.getElementById("r2-quote");
  const r2btn = document.getElementById("r2-next");
  if (r2) {
    const pick = () => r2.textContent = "“" + REVIEWER2[Math.floor(Math.random() * REVIEWER2.length)] + "”";
    pick(); if (r2btn) r2btn.addEventListener("click", pick);
  }

  // Easter egg: click the LAB 401 logo 4 times
  const logo = document.querySelector(".masthead .logo");
  if (logo) {
    let n = 0; logo.style.cursor = "pointer";
    logo.addEventListener("click", () => {
      n++;
      if (n < 4) toast(["Hmm?", "Stop poking the logo.", "One more and you'll regret it…"][n - 1], 1200);
      else { n = 0; confetti(); toast("🎉 You found the hidden lemma: every proof is easier after tea. ∎", 4000); }
    });
  }

  // News ticker: keep the same reading speed however many headlines there are.
  // The duration is worked out from the length of the line.
  const track = document.querySelector(".ticker .track");
  if (track) {
    const SPEED = 50; // pixels per second; larger = faster, smaller = slower
    const setDuration = () => {
      track.style.animationDuration = Math.max(20, track.offsetWidth / SPEED) + "s";
    };
    setDuration();
    window.addEventListener("load", setDuration);   // again once fonts have loaded
    window.addEventListener("resize", setDuration);
  }

  // Joke buttons
  document.querySelectorAll("[data-toast]").forEach(el =>
    el.addEventListener("click", e => { e.preventDefault(); toast(el.dataset.toast); }));
});
