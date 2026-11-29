import type { Messages } from '../i18n.ts';

const ko: Messages = {
  'command.toggle': '줄 번호 표시 전환',
  'command.nextMode': '다음 번호 모드로 전환',
  'command.goTo': '상대 줄로 이동…',

  'modal.title': '상대 줄로 이동',
  'modal.placeholder': '+12, -5 또는 42',
  'modal.label': '이동할 줄 수 또는 줄 번호',
  'modal.hint': '+는 아래로, -는 위로 그 줄 수만큼 이동하며 접힌 구역은 한 줄로 셉니다. 숫자만 입력하면 그 줄로 이동합니다.',
  'modal.invalid': '아래로 이동하려면 +12, 위로 이동하려면 -5, 42번째 줄로 가려면 42를 입력하세요.',

  'mode.hybrid': '혼합: 커서 줄에는 줄 번호, 나머지는 거리',
  'mode.relative': '상대: 커서 줄은 0, 나머지는 거리',
  'mode.absolute': '절대: 줄 번호만',
  'setting.enabled.name': '줄 번호 표시',
  'setting.enabled.desc': '켜져 있는 동안 Obsidian 자체 줄 번호를 대신합니다. 편집기에서 자체 줄 번호가 켜져 있는지는 상관없습니다.',
  'setting.mode.name': '번호 매기기',
  'setting.mode.desc': '접힌 구역은 한 줄로 셉니다. Vim이 5j 같은 이동을 세는 방식과 같습니다.',
  'setting.absoluteInInsert.name': 'Vim 삽입 모드에서 절대 번호 사용',
  'setting.absoluteInInsert.desc': '일반 및 비주얼 모드에서는 상대 번호, 입력하는 동안은 줄 번호를 표시합니다. Vim 키 바인딩이 필요합니다.',
  'setting.selectLines.name': '번호를 클릭해 줄 선택',
  'setting.selectLines.desc': '번호를 클릭하면 그 줄이 선택되고, 끌면 여러 줄이 선택됩니다. Shift+클릭은 선택을 확장하고, Alt+클릭(Mac은 Option)은 줄을 별도 선택으로 추가합니다.',
};

export default ko;
