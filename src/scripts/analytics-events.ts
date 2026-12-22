// Privacy-respecting event hooks. No analytics tool is active yet: events are
// only pushed to window.dataLayer when a tag manager / GA4 is installed by
// Ahmed (measurement ID required). Without it this is a no-op and no data
// leaves the browser.
type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

function track(event: string, detail: Record<string, unknown> = {}) {
  const w = window as DataLayerWindow;
  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({ event, ...detail, page_path: window.location.pathname });
  }
}

document.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLElement>('[data-track]');
  if (el?.dataset.track) track(el.dataset.track, { link_url: el.getAttribute('href') ?? undefined });
});

document.addEventListener('submit', (e) => {
  const form = e.target as HTMLFormElement;
  if (form?.dataset?.trackForm) track(form.dataset.trackForm);
}, true);
