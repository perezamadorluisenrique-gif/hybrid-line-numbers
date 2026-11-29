import type { Messages } from '../i18n.ts';

const fr: Messages = {
  'command.toggle': 'Afficher ou masquer les numéros de ligne',
  'command.nextMode': 'Passer au mode de numérotation suivant',
  'command.goTo': 'Aller à une ligne relative…',

  'modal.title': 'Aller à une ligne relative',
  'modal.placeholder': '+12, -5 ou 42',
  'modal.label': 'Lignes à parcourir, ou un numéro de ligne',
  'modal.hint': '+ descend et - monte de ce nombre de lignes, une section repliée comptant pour une. Un nombre seul mène à cette ligne.',
  'modal.invalid': 'Tapez +12 pour descendre, -5 pour monter, ou 42 pour aller à la ligne 42.',

  'mode.hybrid': 'Hybride : numéro de ligne sur la ligne du curseur, distance ailleurs',
  'mode.relative': 'Relatif : 0 sur la ligne du curseur, distance ailleurs',
  'mode.absolute': 'Absolu : numéros de ligne uniquement',
  'setting.enabled.name': 'Afficher les numéros de ligne',
  'setting.enabled.desc': 'Remplace les numéros de ligne d’Obsidian tant que c’est activé, qu’ils soient activés ou non dans Éditeur.',
  'setting.mode.name': 'Numérotation',
  'setting.mode.desc': 'Une section repliée compte pour une ligne, comme Vim compte un saut tel que 5j.',
  'setting.absoluteInInsert.name': 'Numéros absolus en mode insertion de Vim',
  'setting.absoluteInInsert.desc': 'Numéros relatifs en modes normal et visuel, numéros de ligne pendant la saisie. Nécessite les raccourcis clavier Vim.',
  'setting.selectLines.name': 'Sélectionner des lignes en cliquant sur les numéros',
  'setting.selectLines.desc': 'Cliquez sur un numéro pour sélectionner sa ligne, faites glisser pour en sélectionner plusieurs, Maj+clic pour étendre la sélection, Alt+clic (Option sur Mac) pour ajouter une ligne comme sélection supplémentaire.',
};

export default fr;
