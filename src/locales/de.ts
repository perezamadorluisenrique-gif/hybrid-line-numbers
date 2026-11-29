import type { Messages } from '../i18n.ts';

const de: Messages = {
  'command.toggle': 'Zeilennummern ein- oder ausblenden',
  'command.nextMode': 'Zum nächsten Nummerierungsmodus wechseln',
  'command.goTo': 'Zu relativer Zeile springen …',

  'modal.title': 'Zu relativer Zeile springen',
  'modal.placeholder': '+12, -5 oder 42',
  'modal.label': 'Zeilen zum Verschieben oder eine Zeilennummer',
  'modal.hint': '+ geht so viele Zeilen nach unten, - nach oben; ein eingeklappter Abschnitt zählt als eine Zeile. Eine einfache Zahl springt zu dieser Zeile.',
  'modal.invalid': 'Gib +12 für abwärts, -5 für aufwärts oder 42 für Zeile 42 ein.',

  'mode.hybrid': 'Hybrid: Zeilennummer in der Cursorzeile, sonst der Abstand',
  'mode.relative': 'Relativ: 0 in der Cursorzeile, sonst der Abstand',
  'mode.absolute': 'Absolut: nur Zeilennummern',
  'setting.enabled.name': 'Zeilennummern anzeigen',
  'setting.enabled.desc': 'Ersetzt die Zeilennummern von Obsidian, solange es eingeschaltet ist – unabhängig davon, ob diese unter „Editor“ aktiviert sind.',
  'setting.mode.name': 'Nummerierung',
  'setting.mode.desc': 'Ein eingeklappter Abschnitt zählt als eine Zeile, so wie Vim einen Sprung wie 5j zählt.',
  'setting.absoluteInInsert.name': 'Absolute Nummern im Vim-Einfügemodus',
  'setting.absoluteInInsert.desc': 'Relative Nummern im Normal- und Visuell-Modus, Zeilennummern beim Tippen. Erfordert Vim-Tastenbelegung.',
  'setting.selectLines.name': 'Zeilen per Klick auf die Nummern auswählen',
  'setting.selectLines.desc': 'Klicke auf eine Nummer, um ihre Zeile auszuwählen, ziehe, um mehrere auszuwählen, Umschalt+Klick erweitert die Auswahl, Alt+Klick (Option auf dem Mac) fügt eine Zeile als weitere Auswahl hinzu.',
};

export default de;
