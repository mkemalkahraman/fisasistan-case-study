/* Ortak kalıp v1. Dört case study'de birebir aynıdır; elle değiştirilmez. <head> içinde defer ile yüklenir. */
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || !("IntersectionObserver" in window)) return;

  const play = (el, i) => {
    el.style.setProperty("--i", i);
    el.classList.remove("wait");
    el.classList.add("enter");
    // Bitince sınıf kalkar; ekran çevrilince animasyon baştan oynamaz.
    el.addEventListener("animationend", function done(e) {
      if (e.target !== el) return;
      el.classList.remove("enter");
      el.removeEventListener("animationend", done);
    });
  };

  // Giriş: yazı satır satır, ardından telefonlar soldan sağa.
  const hero = document.querySelector(".hero");
  const opening = hero ? [...hero.querySelectorAll(":scope > div:first-child > *, .stage .phone")] : [];

  // Aşağı indikçe: her parça ekrana girince bir kez.
  const groups = "main section:not(:first-of-type)";
  const parts = [...document.querySelectorAll(
    `${groups} > .label, ${groups} > h2, ${groups} > p, ${groups} .text, ${groups} .phone, ${groups} .stats, ${groups} .card, ${groups} .wide-shot, ${groups} .timeline`
  )].filter((el) => !el.parentElement.closest(".card, .text"));

  const seen = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      seen.unobserve(e.target);
      play(e.target, Math.min(i, 5));
    });
  }, { rootMargin: "0px 0px -8% 0px" });

  document.documentElement.classList.add("js");
  opening.forEach(play);
  parts.forEach((el) => {
    // Ekranın üstünde kalan parça (bağlantıyla aşağıdan açılış) bekletilmez.
    if (el.getBoundingClientRect().bottom < 0) return;
    el.classList.add("wait");
    seen.observe(el);
  });
})();
