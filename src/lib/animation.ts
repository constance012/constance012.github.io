// Shared by the animated cards of the home page. It runs in the browser.

export const wait = (milliseconds: number) => new Promise<void>((resolve) => setTimeout(resolve, milliseconds));

/** Settles once the loading animation is over, or at once when it does not play. */
export const bootFinished = new Promise<void>((resolve) => {
  if (!document.documentElement.classList.contains('booting')) return resolve();
  addEventListener('boot-finished', () => resolve(), { once: true });
});
