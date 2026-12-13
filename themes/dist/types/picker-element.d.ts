import type { Picker } from './picker.ts';
declare const Base: typeof HTMLElement;
export declare class TurboThemesPicker extends Base {
    picker: Picker;
    private off;
    private busy;
    private open;
    private moreOpen;
    private message;
    /** which colours the swatches show; follows the kept colour until the user flips the switch */
    private tone;
    /** what the preview shows instead of the kept look, while the pointer or focus is on a choice */
    private hover;
    private seen;
    private frame;
    private about;
    connectedCallback(): void;
    disconnectedCallback(): void;
    static get observedAttributes(): string[];
    attributeChangedCallback(): void;
    private wanted;
    private changed;
    private render;
    private panel;
    private previewBox;
    /** Writes the mock into the iframe once the iframe is in the page. */
    private startFrame;
    /** The iframe gets a copy of every stylesheet of the page (but the picker's own), so the mock wears the real look. */
    private copyStyles;
    private shape;
    private wantShape;
    private fit;
    /** What the preview shows: the choice under the pointer, else the kept one. Hover changes only the preview, never the page. */
    private drawPreview;
    private describe;
    private setHover;
    /** A small generic app: a top bar, a list of pages, tiles, a card of rows, a menu and a bar with a slider. It names no app. */
    private mock;
    /** The same generic app as a phone: a top bar, a heading, tiles and a card of rows, and a bottom tab bar. */
    private mockTall;
    private section;
    private tile;
    private lookSection;
    private glassRow;
    /** Some looks come with colours made for them. The button names no colour: colours have no names. */
    private matchingButton;
    private colourSection;
    /** A round swatch with no text and no name: the colour's background and accent. */
    private swatch;
    private wallpaperSection;
    private updatesSection;
}
/** Registers <turbo-themes-picker>. Safe to call more than once. start({ picker: true }) does it. */
export declare function definePicker(): void;
export {};
