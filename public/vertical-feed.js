// The catalogue is already available for filtering. Create only the next screenful of cards on phones.
const mobileQuery = "(max-width: 767px), (max-width: 969px) and (pointer: coarse)";
const batchSize = 6;
const feeds = new Map();
let nextId = 0;

export function feedMarkup(items, card, afterAppend) {
  if (items.length <= batchSize || !window.matchMedia(mobileQuery).matches)
    return items.map(card).join("");

  const id = String(++nextId);
  feeds.set(id, { items, card, afterAppend, offset: batchSize });
  return items.slice(0,batchSize).map(card).join("") +
    `<button class="feed-more" type="button" data-feed="${id}">Load more</button>`;
}

function release(id, feed) {
  feed.observer?.disconnect();
  feed.viewport?.removeEventListener("change", feed.onResize);
  feeds.delete(id);
}

export function mountFeeds() {
  for (const [id, feed] of feeds) {
    const button = document.querySelector(`#main [data-feed="${id}"]`);
    if (!button) { release(id, feed); continue; }
    if (feed.button === button) continue;
    feed.button = button;
    const append = (limit, focusNew = false) => {
      if (!button.isConnected || !feeds.has(id)) return;
      const previous = button.previousElementSibling;
      const batch = feed.items.slice(feed.offset, feed.offset + limit);
      button.insertAdjacentHTML("beforebegin", batch.map(feed.card).join(""));
      feed.offset += batch.length;
      if (focusNew) previous?.nextElementSibling?.querySelector("a,button")?.focus({preventScroll:true});
      if (feed.offset >= feed.items.length) {
        release(id, feed);
        button.remove();
      }
      feed.afterAppend?.();
    };
    button.onclick = () => append(batchSize, true);
    feed.viewport = window.matchMedia(mobileQuery);
    feed.onResize = () => { if (!feed.viewport.matches) append(feed.items.length); };
    feed.viewport.addEventListener("change", feed.onResize);
    if ("IntersectionObserver" in window) {
      feed.observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) append(batchSize);
      }, {rootMargin: "0px 0px 600px 0px"});
      feed.observer.observe(button);
    }
    feed.onResize();
  }
}
