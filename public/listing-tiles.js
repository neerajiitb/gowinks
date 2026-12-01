import { mountFeeds } from "./vertical-feed.js";
import { icon } from "./icons.js";

const keyPart = value => String(value || "").normalize("NFKC").toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu, " ").trim();

export function uniqueListings(items) {
  const ids = new Set(), records = new Map();
  for (const item of items) {
    if (!item || ids.has(item.id)) continue;
    ids.add(item.id);
    const identity = item.kind ? [item.name,item.kind,item.city,item.location] : [item.name,item.category,item.variant,item.size];
    const key = identity.map(keyPart).join("|");
    const previous = records.get(key);
    if (!previous || (!previous.available && item.available)) records.set(key,item);
  }
  return [...records.values()];
}

// Spread shared collection photographs across the featured feed when another is available.
export function featuredSequence(items) {
  const queue = [...items], ordered = [], recent = [];
  while (queue.length) {
    const next = queue.findIndex(item => !recent.includes(item.image));
    const [item] = queue.splice(Math.max(0,next),1);
    ordered.push(item);
    recent.push(item.image);
    if (recent.length > 2) recent.shift();
  }
  return ordered;
}

export function listingTile({item,href,video,label,detail,amount="",heart="",badges="",esc}) {
  const action = video ? `<button class="tile-play" type="button" aria-label="Play preview of ${esc(item.name)}"><span class="play-icon">${icon("play")}</span><span class="pause-icon">${icon("pause")}</span></button>` : "";
  return `<article class="listing-tile ${item.kind ? "xp-card" : "product"}">
    <div class="tile-stage"><a class="tile-photo pimage" href="${esc(href)}" aria-label="View ${esc(item.name)}">
      <img src="${esc(item.image)}" alt="" loading="lazy" decoding="async">
      ${video ? `<video muted playsinline loop preload="none" aria-hidden="true" data-tile-film="${esc(video)}"></video>` : ""}
    </a>${video?.startsWith("/images/previews/") ? '<span class="tile-source">Photo preview</span>' : ""}${heart}${action}</div>
    <div class="tile-caption">${badges}<span class="tile-kicker">${esc(label)}</span>
    <h3><a href="${esc(href)}">${esc(item.name)}</a></h3><div class="tile-meta">${amount ? `<strong>${esc(amount)}</strong>` : ""}<span>${esc(detail)}</span></div></div>
  </article>`;
}

let observer, mounted = [], motion;
function playback(video, play) {
  if (!play) { if (!video.paused) video.pause(); return; }
  if (!video.paused) return;
  if (!video.src) video.src = video.dataset.tileFilm;
  video.play().catch(() => {});
}
function updatePlayback() {
  for (const video of mounted) playback(video, !document.hidden && video.dataset.visible === "yes" &&
    video.dataset.choice !== "pause" && (!motion.matches || video.dataset.choice === "play"));
}
export function syncTileFilms() {
  mountFeeds();
  observer?.disconnect();
  mounted.forEach(v=>{if (!v.isConnected) v.pause();});
  mounted = [...document.querySelectorAll("#main video[data-tile-film]")];
  if (!mounted.length) return;
  if (!motion) {
    motion = matchMedia("(prefers-reduced-motion: reduce)");
    motion.addEventListener("change",updatePlayback);
    document.addEventListener("visibilitychange",updatePlayback);
  }
  observer = "IntersectionObserver" in window ? new IntersectionObserver(entries=>{
    for (const e of entries) e.target.dataset.visible = e.isIntersecting && e.intersectionRatio >= .35 ? "yes" : "no";
    updatePlayback();
  },{threshold:[0,.35]}) : null;
  for (const video of mounted) {
    const card = video.closest(".listing-tile"), button = card.querySelector(".tile-play");
    const name = card.querySelector("h3").textContent;
    function state(playing) {
      button.dataset.playing = String(playing);
      button.setAttribute("aria-label",(playing ? "Pause" : "Play")+" preview of "+name);
    }
    video.onplaying=()=>{video.classList.add("has-frame");state(true);};
    video.onpause=()=>state(false);
    video.onerror=()=>{video.classList.remove("has-frame");button.hidden=true;};
    button.onclick=()=>{
      const play=video.paused;
      video.dataset.choice=play ? "play" : "pause";
      if (play) video.dataset.visible="yes";
      playback(video,play);
    };
    observer?.observe(video);
  }
}
