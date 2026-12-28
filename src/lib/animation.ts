// Shared by everything that moves on the home page. It runs in the browser.

/** True when the device asks for less motion. The home page then stands still. */
export const lessMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A random number between these two. */
export const random = (from: number, to: number) => from + Math.random() * (to - from);

let running = Promise.resolve();
let resume = () => {};

/** Stops or restarts everything that moves by itself. Styles can look for [data-paused] on the page. */
export function setPaused(paused: boolean) {
  document.documentElement.toggleAttribute('data-paused', paused);
  resume();
  if (paused) running = new Promise((resolve) => (resume = resolve));
}

/** Waits this long, and then for as long as the page is paused. */
export async function wait(milliseconds: number) {
  await new Promise((resolve) => setTimeout(resolve, milliseconds));
  await running;
}

/** Waits for the next frame, and then for as long as the page is paused. Returns the frame's time in milliseconds. */
export async function nextFrame() {
  const time = await new Promise<number>(requestAnimationFrame);
  await running;
  return time;
}

/** Settles once the loading animation is over, or at once when it does not play. */
export const bootFinished = new Promise<void>((resolve) => {
  if (!document.documentElement.classList.contains('booting')) return resolve();
  addEventListener('boot-finished', () => resolve(), { once: true });
});
