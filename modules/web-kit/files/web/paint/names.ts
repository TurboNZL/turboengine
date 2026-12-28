// Written by the screens module (WRITE=1 cargo test, in modules/screens/files/native/screens). Do not edit.
export type PartKind = 'text' | 'switch' | 'choices' | 'pick' | 'swatches' | 'slider' | 'number' | 'buttons' | 'field' | 'line' | 'tile' | 'picture' | 'shelf' | 'links' | 'step' | 'prose' | 'remark' | 'map' | 'numbers' | 'bars' | 'heat' | 'meter' | 'code' | 'busy' | 'blank' | 'appearance' | 'lookSample' | 'textSample' | 'own';
export type Tone = 'plain' | 'quiet' | 'title' | 'big' | 'figure' | 'strong' | 'warn' | 'bad';
export type MarkKind = 'none' | 'good' | 'warn' | 'bad' | 'accent';
export type SetKind = 'card' | 'bare' | 'lines' | 'grid';
export type Spread = 'chips' | 'line' | 'tiles' | 'pill';
export type Typing = 'words' | 'title' | 'number' | 'address' | 'secret' | 'code';
export type Step = 'welcome' | 'working' | 'done' | 'failed';
export type Lettering = 'default' | 'smallcaps' | 'mono';
export type Edges = 'none' | 'shadow' | 'outline';
export type Area = 'main' | 'side' | 'bar' | 'title';
export interface Words { back: string; cancel: string; close: string; undo: string; clear: string; menu: string; loading: string; less: string; more: string; ticked: string; not_ticked: string; chosen: string; on: string; off: string; step_finished: string; change: string; up_to: string; most: string; show_more: string; show_less: string; preview: string; look: string; look_note: string; colours: string; colours_note: string; dark: string; light: string; follow: string; welcome: string; line: string; scan: string; type_code: string; find_code: string; code: string; use_code: string; other: string; looking: string; connecting: string; found: string; done: string; ready: string; failed: string; details: string; copy: string; how: string[] }
