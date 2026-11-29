import type { Messages } from '../i18n.ts';

const es: Messages = {
  'command.toggle': 'Mostrar u ocultar los números de línea',
  'command.nextMode': 'Pasar al siguiente modo de numeración',
  'command.goTo': 'Ir a una línea relativa…',

  'modal.title': 'Ir a una línea relativa',
  'modal.placeholder': '+12, -5 o 42',
  'modal.label': 'Filas que mover, o un número de línea',
  'modal.hint': '+ baja y - sube esa cantidad de líneas, y una sección plegada cuenta como una. Un número solo va a esa línea.',
  'modal.invalid': 'Escribe +12 para bajar, -5 para subir o 42 para ir a la línea 42.',

  'mode.hybrid': 'Híbrido: número de línea en la línea del cursor, distancia en el resto',
  'mode.relative': 'Relativo: 0 en la línea del cursor, distancia en el resto',
  'mode.absolute': 'Absoluto: solo números de línea',
  'setting.enabled.name': 'Mostrar números de línea',
  'setting.enabled.desc': 'Sustituye los números de línea de Obsidian mientras está activado, estén o no activados en Editor.',
  'setting.mode.name': 'Numeración',
  'setting.mode.desc': 'Una sección plegada cuenta como una línea, igual que Vim cuenta un salto como 5j.',
  'setting.absoluteInInsert.name': 'Números absolutos en el modo de inserción de Vim',
  'setting.absoluteInInsert.desc': 'Números relativos en los modos normal y visual, números de línea mientras escribes. Requiere los atajos de teclado de Vim.',
  'setting.selectLines.name': 'Seleccionar líneas haciendo clic en los números',
  'setting.selectLines.desc': 'Haz clic en un número para seleccionar su línea, arrastra para seleccionar varias, Mayús+clic para ampliar la selección y Alt+clic (Opción en Mac) para añadir una línea como otra selección.',
};

export default es;
