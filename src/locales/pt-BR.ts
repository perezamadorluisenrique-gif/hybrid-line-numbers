import type { Messages } from '../i18n.ts';

const ptBR: Messages = {
  'command.toggle': 'Mostrar ou ocultar os números de linha',
  'command.nextMode': 'Mudar para o próximo modo de numeração',
  'command.goTo': 'Ir para uma linha relativa…',

  'modal.title': 'Ir para uma linha relativa',
  'modal.placeholder': '+12, -5 ou 42',
  'modal.label': 'Linhas a mover, ou um número de linha',
  'modal.hint': '+ desce e - sobe essa quantidade de linhas, e uma seção recolhida conta como uma. Um número simples vai para essa linha.',
  'modal.invalid': 'Digite +12 para descer, -5 para subir ou 42 para ir à linha 42.',

  'mode.hybrid': 'Híbrido: número da linha na linha do cursor, distância nas demais',
  'mode.relative': 'Relativo: 0 na linha do cursor, distância nas demais',
  'mode.absolute': 'Absoluto: apenas números de linha',
  'setting.enabled.name': 'Mostrar números de linha',
  'setting.enabled.desc': 'Substitui os números de linha do próprio Obsidian enquanto estiver ativado, estejam eles ativados ou não em Editor.',
  'setting.mode.name': 'Numeração',
  'setting.mode.desc': 'Uma seção recolhida conta como uma linha, do jeito que o Vim conta um salto como 5j.',
  'setting.absoluteInInsert.name': 'Números absolutos no modo de inserção do Vim',
  'setting.absoluteInInsert.desc': 'Números relativos nos modos normal e visual, números de linha enquanto você digita. Requer as teclas de atalho do Vim.',
  'setting.selectLines.name': 'Selecionar linhas clicando nos números',
  'setting.selectLines.desc': 'Clique em um número para selecionar a linha, arraste para selecionar várias, Shift+clique para ampliar a seleção e Alt+clique (Option no Mac) para adicionar uma linha como outra seleção.',
};

export default ptBR;
