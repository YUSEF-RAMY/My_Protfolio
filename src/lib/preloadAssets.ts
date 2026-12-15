const warmed = new Set<string>();
let running = false;
const queue: string[] = [];

const isImage = (url: string) => /\.(png|jpe?g|webp|gif|avif|svg)(\?|$)/i.test(url);

function scheduleNext() {
  if (running) return;
  running = true;

  const run = async () => {
    // yield to the browser so we don't compete with initial paint/input
    await new Promise<void>((r) => setTimeout(r, 600));

    while (queue.length > 0) {
      const url = queue.shift()!;
      if (warmed.has(url)) continue;
      warmed.add(url);
      try {
        await loadOne(url);
      } catch {
        // ignore; we'll just fall back to normal loading
      }
      // small gap between items to keep the UI/network smooth
      await new Promise<void>((r) => setTimeout(r, 250));
    }

    running = false;
  };

  const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => void }).requestIdleCallback;
  if (typeof ric === 'function') {
    ric(() => { void run(); }, { timeout: 1500 });
  } else {
    void run();
  }
}

function loadOne(url: string): Promise<void> {
  if (isImage(url)) {
    return new Promise<void>((resolve) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = url;
    });
  }

  // PDFs/other: fetch into browser cache, then discard body
  return fetch(url, { cache: 'force-cache', credentials: 'same-origin' })
    .then(async (res) => {
      if (!res.ok) return;
      await res.blob();
    })
    .catch(() => undefined);
}

export function preloadAssetsSequential(urls: string[]) {
  for (const url of urls) {
    if (!url || warmed.has(url) || queue.includes(url)) continue;
    queue.push(url);
  }
  if (queue.length > 0) scheduleNext();
}
