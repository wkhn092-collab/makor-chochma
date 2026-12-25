/**
 * One playing media item per page: any `<video data-exclusive>` that starts
 * pauses every other one, and embeds (YouTube) are told to close.
 */
const EVENT = "mc:media-play";
let installed = false;

export function announceMediaPlay(source: object) {
  document
    .querySelectorAll<HTMLVideoElement>("video[data-exclusive]")
    .forEach((v) => {
      if (v !== source && !v.paused) v.pause();
    });
  window.dispatchEvent(new CustomEvent(EVENT, { detail: source }));
}

/** Capture listener — `play` does not bubble, so one document handler covers every video. */
export function installExclusivePlayback() {
  if (installed || typeof document === "undefined") return;
  installed = true;
  document.addEventListener(
    "play",
    (e) => {
      const t = e.target;
      /* Skip stale events from a video another one already paused in the same tick. */
      if (t instanceof HTMLVideoElement && t.hasAttribute("data-exclusive") && !t.paused) {
        announceMediaPlay(t);
      }
    },
    true,
  );
}

export function onMediaPlay(cb: (source: unknown) => void) {
  const h = (e: Event) => cb((e as CustomEvent).detail);
  window.addEventListener(EVENT, h);
  return () => window.removeEventListener(EVENT, h);
}
