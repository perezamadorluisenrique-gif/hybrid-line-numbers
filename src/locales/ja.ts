import type { Messages } from '../i18n.ts';

const ja: Messages = {
  'command.toggle': '行番号の表示を切り替え',
  'command.nextMode': '次の番号モードに切り替え',
  'command.goTo': '相対行へ移動…',

  'modal.title': '相対行へ移動',
  'modal.placeholder': '+12、-5、または 42',
  'modal.label': '移動する行数、または行番号',
  'modal.hint': '+ は下へ、- は上へその行数だけ移動します（折りたたんだ部分は 1 行として数えます）。数字だけならその行へ移動します。',
  'modal.invalid': '+12 で下へ、-5 で上へ移動、42 で 42 行目へ移動します。',

  'mode.hybrid': 'ハイブリッド: カーソル行は行番号、それ以外は距離',
  'mode.relative': '相対: カーソル行は 0、それ以外は距離',
  'mode.absolute': '絶対: 行番号のみ',
  'setting.enabled.name': '行番号を表示',
  'setting.enabled.desc': 'オンの間は Obsidian 標準の行番号を置き換えます。「エディタ」で標準の行番号がオンかどうかは関係ありません。',
  'setting.mode.name': '番号の付け方',
  'setting.mode.desc': '折りたたんだ部分は 1 行として数えます。Vim が 5j のような移動を数えるのと同じです。',
  'setting.absoluteInInsert.name': 'Vim の挿入モードでは絶対番号を使う',
  'setting.absoluteInInsert.desc': 'ノーマルモードとビジュアルモードでは相対番号、入力中は行番号になります。Vim キーバインドが必要です。',
  'setting.selectLines.name': '番号をクリックして行を選択',
  'setting.selectLines.desc': '番号をクリックするとその行を選択し、ドラッグで複数行を選択します。Shift+クリックで選択を拡張、Alt+クリック（Mac では Option）で別の選択として行を追加します。',
};

export default ja;
