import { artwork } from "./art.js?v=20261121-phone-first";
import { calendarFile, calendarLinks, countdown } from "./event.js?v=20261121-bride-copy";
import { BackgroundMusic } from "./music.js";
import { invitationVariant } from "./variants.js?v=20261122-bride-signature";
import { invitationLanguage, invitationText, languageSearch } from "./languages.js?v=20261122-bride-signature";

const variant = invitationVariant(location.search);
let language = invitationLanguage(location.search);
let text = invitationText(language, variant);
document.body.dataset.from = variant.id;
if (variant.id === "bride") {
  const names = document.querySelector("#couple-names");
  names.replaceChildren(...Array.from(names.children).reverse());
}
document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.body).getPropertyValue("--paper").trim();
document.querySelector(".hero-art").innerHTML = artwork("garden", "hero", true);
document.querySelector(".closing-botanical").innerHTML = artwork("garden", "closing");

const opening = document.querySelector(".opening");
const main = document.querySelector("main");
const musicToggle = document.querySelector(".music-toggle");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
function updateMusicLabel(playing) {
  musicToggle.setAttribute("aria-pressed", String(playing));
  musicToggle.setAttribute("aria-label", playing ? text.pauseMusic : text.playMusic);
  musicToggle.title = text.musicTitle;
  musicToggle.querySelector(".music-label").textContent = playing ? text.pauseMusicShort : text.playMusicShort;
  musicToggle.querySelector(".music-icon").textContent = playing ? "Ⅱ" : "♫";
}
const music = new BackgroundMusic(updateMusicLabel);
musicToggle.hidden = !music.supported;
musicToggle.addEventListener("click", () => { void music.toggle(); });

function setLanguage(next, updateUrl = false) {
  language = next;
  text = invitationText(language, variant);
  document.documentElement.lang = language;
  document.body.dataset.language = language;
  document.title = text.pageTitle;
  for (const element of document.querySelectorAll("[data-i18n]")) {
    element.textContent = text[element.dataset.i18n];
  }
  for (const [selector, value] of [
    [".hero-kicker", text.kicker], [".hero-prelude", text.prelude],
    [".invitation-message", text.message], [".small-signature", text.signature],
    [".opening-caption", text.openingCaption],
  ]) document.querySelector(selector).textContent = value;
  document.querySelector(".invitation-nav .wordmark").setAttribute("aria-label", text.coupleLabel);
  for (const image of document.querySelectorAll(".opening-logo, .hero-logo")) image.alt = text.logoAlt;
  const switcher = document.querySelector(".language-switcher");
  switcher.hidden = false;
  switcher.setAttribute("aria-label", text.languageLabel);
  for (const button of switcher.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  }
  document.querySelector(".countdown").setAttribute("aria-label", text.countdownLabel);
  updateMusicLabel(musicToggle.getAttribute("aria-pressed") === "true");
  updateCountdown();
  if (updateUrl) {
    const url = new URL(location.href);
    url.search = languageSearch(url.search, language);
    history.replaceState(null, "", url);
  }
}

for (const button of document.querySelectorAll(".language-switcher button")) {
  button.addEventListener("click", () => setLanguage(button.dataset.language, true));
}
setLanguage(language);

function openInvitation(scrollToDetails = false) {
  if (opening.classList.contains("is-opening")) return;
  void music.play();
  opening.classList.add("is-opening");
  document.querySelector(".open-invitation").disabled = true;
  main.inert = false;
  musicToggle.inert = false;
  document.body.classList.remove("is-sealed");
  window.setTimeout(() => {
    opening.hidden = true;
    const target = document.querySelector(scrollToDetails ? "#celebration" : "#couple-names");
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
    if (scrollToDetails) target.scrollIntoView({ behavior: "instant" });
  }, reducedMotion.matches ? 0 : 1000);
}

if (!location.hash) {
  opening.hidden = false;
  main.inert = true;
  musicToggle.inert = true;
  document.body.classList.add("is-sealed");
} else {
  const firstInteraction = new AbortController();
  const startMusic = (event) => {
    if (event.type === "keydown" && (event.repeat || ["Shift", "Control", "Alt", "Meta", "Escape"].includes(event.key))) return;
    firstInteraction.abort();
    if (!musicToggle.contains(event.target)) void music.play();
  };
  document.addEventListener("click", startMusic, { signal: firstInteraction.signal });
  document.addEventListener("keydown", startMusic, { signal: firstInteraction.signal });
}
document.querySelector(".open-invitation").addEventListener("click", () => openInvitation());
document.querySelector(".opening-details").addEventListener("click", (event) => {
  event.preventDefault();
  openInvitation(true);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !opening.hidden) openInvitation();
});

function updateCountdown() {
  const remaining = countdown();
  for (const name of ["days", "hours", "minutes", "seconds"]) {
    document.querySelector(`[data-count="${name}"]`).textContent = String(remaining[name]).padStart(2, "0");
  }
  if (remaining.started) {
    document.querySelector("#countdown-heading").textContent = text.countdownEnded;
  }
}
window.setInterval(updateCountdown, 1000);

for (const [provider, href] of Object.entries(calendarLinks())) {
  document.querySelector(`[data-calendar="${provider}"]`).href = href;
}
document.querySelector(".calendar-actions").hidden = false;

document.querySelector(".add-calendar").addEventListener("click", () => {
  const file = new Blob([calendarFile()], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Likith-and-Ruthu-Engagement.ics";
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
});

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach((element) => {
    element.classList.add("will-reveal");
    observer.observe(element);
  });
}
