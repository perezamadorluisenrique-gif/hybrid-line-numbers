import type { Messages } from '../i18n.ts';

const zh: Messages = {
  'command.toggle': '显示或隐藏行号',
  'command.nextMode': '切换到下一种编号模式',
  'command.goTo': '跳转到相对行…',

  'modal.title': '跳转到相对行',
  'modal.placeholder': '+12、-5 或 42',
  'modal.label': '要移动的行数，或行号',
  'modal.hint': '+ 向下、- 向上移动相应行数，折叠的部分算一行。直接输入数字则跳转到该行。',
  'modal.invalid': '输入 +12 向下移动，-5 向上移动，或输入 42 跳转到第 42 行。',

  'mode.hybrid': '混合：光标所在行显示行号，其他行显示距离',
  'mode.relative': '相对：光标所在行为 0，其他行显示距离',
  'mode.absolute': '绝对：仅显示行号',
  'setting.enabled.name': '显示行号',
  'setting.enabled.desc': '开启时会替换 Obsidian 自带的行号，无论“编辑器”中是否已开启自带行号。',
  'setting.mode.name': '编号方式',
  'setting.mode.desc': '折叠的部分算一行，就像 Vim 计算 5j 这样的跳转一样。',
  'setting.absoluteInInsert.name': 'Vim 插入模式下使用绝对行号',
  'setting.absoluteInInsert.desc': '普通和可视模式下显示相对行号，输入时显示行号。需要 Vim 键位。',
  'setting.selectLines.name': '点击行号选择行',
  'setting.selectLines.desc': '点击行号选中该行，拖动可选中多行，Shift 加点击可扩展选区，Alt 加点击（Mac 上为 Option）可把一行添加为另一个选区。',
};

export default zh;
