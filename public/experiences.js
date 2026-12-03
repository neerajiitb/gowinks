import { feedMarkup } from "./vertical-feed.js";
import { listingTile, featuredSequence, uniqueListings, syncTileFilms } from "./listing-tiles.js";
import { icon } from "./icons.js";

const labels = { activity: "Activities", spot: "Spots", property: "Stays" };
const listingKind = p => p.editorial && ["Workshop","Wellness"].includes(p.vibe) ? "activity" : p.kind;
const singular = { activity: "Activity", spot: "Spot", property: "Stay" };

export function mountExperiences(main, listings, id, { esc, fmt, night=false, settings={} }) {
  if (id) {
    const item = listings.find((entry) => entry.id === id);
    if (!item) {
      main.innerHTML = '<section class="xp-shell xp-empty"><h1>Listing unavailable</h1><p>This experience may have been taken off the list.</p><a class="btn" href="#/experiences">Explore other experiences</a></section>';
      return;
    }
    showListing(main, item, { esc, fmt, night });
    return;
  }

  const root = night ? "#/after-dark" : "#";
  listings = listings.filter(p => !["studio-clay-date","hillside-cabin","twilight-picnic","courtyard-cafe"].includes(p.id) || p.revision);
  const params = new URLSearchParams(location.hash.split("?")[1] || "");
  const chosenKind = Object.hasOwn(labels, params.get("kind")) ? params.get("kind") : "";
  const select = (key, title, all, options) =>
    `<label>${title}<select name="${key}"><option value="">${all}</option>${options.map(value => `<option value="${esc(value)}"${value === params.get(key) ? " selected" : ""}>${esc(value)}</option>`).join("")}</select></label>`;
  const unique = key => [...new Set(listings.map(entry => entry[key]).filter(Boolean))].sort();
  main.innerHTML = `<div class="xp-directory">
    <section class="date-cover"><img class="date-art" fetchpriority="high" src="${esc(night ? "/images/ncr/stay.webp" : settings.experienceCover || "/images/knit-couple-date.webp")}" alt="">
      <div class="date-copy"><p class="garden-label">${night ? "After Dark · 18+" : "Winks Experience · Delhi NCR"}</p>
      <h1>${night ? "Just the" : esc(settings.experienceTitle || "A city made")} <em>${night ? "two of you." : esc(settings.experienceAccent || "for two.")}</em></h1>
      <p>${night ? "Explore private honeymoon stays and evening rituals for two." : esc(settings.experienceIntro || "Discover intimate dinners, quiet escapes and dates worth sharing across Delhi NCR.")}</p>
      <div class="garden-actions"><button class="garden-shop" data-browse>Explore the dates</button><a class="garden-explore" href="#/plans">Date concierge</a></div></div></section>
    <div class="xp-shell"><div class="date-section-head"><h2>${night ? "Honeymoon ideas" : "Find your next date"}</h2><a href="${root}/invites">My invitations</a></div><form class="xp-filters" aria-label="Filter experiences">
      <fieldset><legend class="visually-hidden">Listing type</legend>${Object.entries({"":"All", ...labels}).map(([key,label]) => `<label><input type="radio" name="kind" value="${key}" ${key === chosenKind ? "checked" : ""}><span>${label}</span></label>`).join("")}</fieldset>
      <div class="xp-fields"><label>Search<input type="search" name="q" placeholder="Search dates, places, cities…" maxlength="100" value="${esc(params.get("q") || "")}"></label>
      ${select("city","City","All cities",unique("city"))}${select("vibe","Mood","Any mood",unique("vibe"))}
      <button type="reset" class="xp-clear">Clear filters</button></div>
    </form><section class="xp-results" aria-label="Experience listings"><p class="xp-count" role="status"></p><div class="xp-grid"></div></section></div></div>`;
  const form = main.querySelector(".xp-filters");
  main.querySelector("[data-browse]").onclick=()=>form.querySelector("input[type=search]").focus();
  function filter(updateUrl) {
    const values = Object.fromEntries(new FormData(form));
    const q = (values.q || "").trim().toLowerCase();
    const visible = uniqueListings(listings.filter(item =>
      (!values.kind || listingKind(item) === values.kind) && (!values.city || item.city === values.city) &&
      (!values.vibe || item.vibe === values.vibe) && (!q || [item.name, item.city, item.location, item.detail, item.vibe].join(" ").toLowerCase().includes(q))));
    if (updateUrl) {
      const query = new URLSearchParams(Object.entries(values).filter(([, value]) => value));
      window.history.replaceState(null, "", root+"/experiences" + (query.size ? "?" + query : ""));
    }
    main.querySelector(".xp-count").textContent = visible.length + (visible.length === 1 ? " listing" : " listings");
    main.querySelector(".xp-grid").innerHTML = feedMarkup(featuredSequence(visible), item => listingTile({
      item, href:root+"/experiences/"+encodeURIComponent(item.id), esc, video:item.video,
      label:[singular[listingKind(item)],item.city].filter(Boolean).join(" · "),
      detail:[item.vibe,item.duration,item.preview?"Preview":""].filter(Boolean).join(" · "),
      amount:item.kind==="activity" && !item.preview ? fmt(item.price)+" for two" : "",
    }), syncTileFilms) ||
      '<div class="xp-empty"><h2>No matches</h2><p>Try a different city, mood, or listing type.</p></div>';
    syncTileFilms();
  }
  form.oninput = () => filter(true);
  form.onsubmit = event => { event.preventDefault(); filter(true); };
  form.onreset = event => {
    event.preventDefault();
    form.elements.namedItem("q").value = "";
    for (const key of ["city", "vibe"]) form.elements.namedItem(key).value = "";
    form.querySelector('input[name="kind"][value=""]').checked = true;
    filter(true);
  };
  filter(false);
}

function showListing(main, item, { esc, fmt, night }) {
  const root = night ? "#/after-dark" : "#";
  const url = new URL(root+"/experiences/"+encodeURIComponent(item.id),location.href).href;
  const summary = night ? "An adults-only date idea on Go Winks" : item.name+" on Winks Experience";
  const entries = [...new Set([item.image, ...(item.photos || [])].filter(Boolean))].map(src => ({src, type:"photo"}));
  if (item.video) entries.push({src:item.video, type:"video"});
  const isActivity = item.kind === "activity";
  const buy = root + "/activity-checkout/" + esc(item.id);
  const cost = isActivity && !item.preview ? `<p class="xp-cost"><strong>${fmt(item.price)}</strong> for two</p>` : "";
  main.innerHTML = `<article class="xp-shell xp-detail">
    <a class="xp-back" href="${root}/experiences">${icon("left")} All experiences</a>
    <div class="xp-detail-grid"><div class="xp-gallery">
      <div class="xp-gallery-stage"></div>
      ${entries.length > 1 ? `<div class="xp-thumbs" aria-label="Listing media">${entries.map((m,i) => `<button type="button" data-media="${i}" aria-label="${m.type === "video" ? "Play listing video" : "Show photo " + (i+1)}" aria-pressed="false">${m.type === "video" ? icon("play") : `<img alt="" src="${esc(m.src)}">`}</button>`).join("")}</div>` : ""}
    </div><div class="xp-description"><p class="xp-location">${esc([singular[listingKind(item)],item.city].filter(Boolean).join(" · "))}</p>
      <h1>${esc(item.name)}</h1><p class="xp-tags">${[item.vibe,item.duration].filter(Boolean).map(t => `<span>${esc(t)}</span>`).join("")}</p>
      <p class="xp-copy">${esc(item.detail)}</p>
      ${item.location ? `<p><strong>Where</strong> · ${esc(item.location)}</p>` : ""}
      ${item.spec ? `<p class="xp-copy">${esc(item.spec)}</p>` : ""}
      <div class="xp-external">${item.sourceUrl ? `<a href="${esc(item.sourceUrl)}" target="_blank" rel="noopener noreferrer">Venue details & availability</a>` : ""}${item.mapUrl ? `<a href="${esc(item.mapUrl)}" target="_blank" rel="noopener noreferrer">Open map ↗</a>` : ""}
      ${item.reel ? `<a href="${esc(item.reel)}" target="_blank" rel="noopener noreferrer">Watch on Instagram ↗</a>` : ""}</div>
      ${item.editorial ? '<p class="xp-preview-note">Check timings, prices and reservations directly with the venue. Photography illustrates the type of experience.</p>' : ""}
      ${item.preview ? '<p class="xp-preview-note">Preview listing · Bookings are closed.</p>' : ""}
      ${cost}<div class="xp-actions">
      ${isActivity && !item.preview && item.available > 0 ? `<a class="btn" href="${buy}">Buy activity</a><button class="btn outline" data-add-pass="${esc(item.id)}">Add pass to bag</button>${night ? "" : `<a class="text-link" href="${buy}/gift">Gift this activity</a>`}` : ""}
      ${isActivity && !item.preview && !item.available ? "<span>Sold out</span>" : ""}
      <a class="btn outline" href="${root}/invite/new/${esc(item.id)}">Invite someone special</a></div>
      <div class="date-share"><strong>Share this date</strong><a target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=${encodeURIComponent(summary+" "+url)}">WhatsApp</a><a target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}">Facebook</a><button class="text-link" data-share-date>Share or copy for Instagram</button><span role="status"></span></div>
    </div></div></article>`;
  function select(index) {
    const media = entries[index];
    if (!media) return;
    main.querySelector(".xp-gallery-stage").innerHTML = media.type === "video"
      ? `<video controls playsinline preload="metadata" src="${esc(media.src)}" aria-label="${esc(item.name)} video"></video>`
      : `<img src="${esc(media.src)}" alt="${esc(item.name)} · photo ${index+1}">`;
    for (const b of main.querySelectorAll("[data-media]")) b.setAttribute("aria-pressed", String(Number(b.dataset.media) === index));
  }
  main.querySelector("[data-share-date]").onclick=async()=>{
    const output=main.querySelector(".date-share [role=status]");
    try {
      if(navigator.share) await navigator.share({title:summary,url});
      else {await navigator.clipboard.writeText(url);output.textContent="Link copied. Paste it into a message or Instagram Story.";}
    } catch(e){if(e.name!=="AbortError"){const input=document.createElement("input");input.readOnly=true;input.value=url;output.replaceChildren(input);input.select();}}
  };
  select(0);
  for (const b of main.querySelectorAll("[data-media]")) b.onclick = () => select(Number(b.dataset.media));
}
