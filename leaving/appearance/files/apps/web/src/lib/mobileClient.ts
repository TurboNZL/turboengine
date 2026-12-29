/** A phone or tablet browser, or the Android app: these always use the bottom dock, so no other layout is offered there. */
export function isMobileClient(): boolean {
  if (typeof navigator === 'undefined') return false;
  if ((window as unknown as { TurboMusicAndroid?: unknown }).TurboMusicAndroid) return true;
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
}
