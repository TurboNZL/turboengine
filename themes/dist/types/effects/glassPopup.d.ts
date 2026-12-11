export declare const kitPopupOn: () => boolean;
/** The button a menu was opened from, if it was opened from one. */
export declare function triggerOf(menu: HTMLElement): HTMLElement | null;
/** Attaches the popup to a menu that just opened. Returns false when it cannot (the caller then uses the CSS unfold). */
export declare function attachGlassPopup(menu: HTMLElement, trig: HTMLElement): boolean;
