// The source of the message keys and the fallback language. Every other file in
// this folder must have exactly these keys and the same {placeholders}; the
// build fails on a missing or extra key and `tests/i18n.test.ts` checks the rest.
// Not here: the Vim option names (`nu`, `rnu`).
const en = {
  // Commands
  'command.toggle': 'Toggle line numbers',
  'command.nextMode': 'Switch to the next numbering mode',
  'command.goTo': 'Go to relative line…',

  // The go-to-line dialog
  'modal.title': 'Go to relative line',
  'modal.placeholder': '+12, -5 or 42',
  'modal.label': 'Rows to move, or a line number',
  'modal.hint': '+ moves down and - moves up that many lines, a folded section counting as one. A plain number goes to that line.',
  'modal.invalid': 'Type +12 to move down, -5 to move up, or 42 to go to line 42.',

  // Settings
  'mode.hybrid': 'Hybrid: line number on the cursor line, distance elsewhere',
  'mode.relative': 'Relative: 0 on the cursor line, distance elsewhere',
  'mode.absolute': 'Absolute: line numbers only',
  'setting.enabled.name': 'Show line numbers',
  'setting.enabled.desc': "Replaces Obsidian's own line numbers while it is on, whether or not those are switched on under Editor.",
  'setting.mode.name': 'Numbering',
  'setting.mode.desc': 'A folded section counts as one line, the way Vim counts a jump such as 5j.',
  'setting.absoluteInInsert.name': 'Absolute numbers in Vim insert mode',
  'setting.absoluteInInsert.desc': 'Relative numbers in normal and visual mode, line numbers while typing. Needs Vim key bindings.',
  'setting.selectLines.name': 'Select lines by clicking the numbers',
  'setting.selectLines.desc': 'Click a number to select its line, drag to select several, Shift-click to extend the selection, Alt-click (Option on a Mac) to add a line as another selection.',
} as const;

export default en;
