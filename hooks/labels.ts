// Every word the dashboard shows, in two sets: the author's English (used by the `theme` and
// `pastel` palettes, unchanged) and a Vietnamese xianxia set (used by the `xianxia` palette).
// Only display text lives here. Keys that the dashboard's logic compares against (a consult's
// moment, a card's status) stay as the engine names them; the sets only translate how they read.

export type Unit = 'agent' | 'edit' | 'error'

export type Labels = {
  architect: string
  gate: string
  /** The same names with the original English after them, for the panels' own headers. */
  architectTitle: string
  gateTitle: string
  main: string
  mainTitle: string
  working: string
  idle: string
  workingTitle: string
  idleTitle: string
  /** The same two without the English, for a pane too narrow to hold it. */
  workingShort: string
  idleShort: string
  allowedShort: string
  pendingShort: string
  deniedShort: string
  worksUpper: string
  idleUpper: string
  effort: string
  mode: string
  req: string
  ctx: string
  ctxShort: string
  /** The smallest form, for a row that has room for three letters. */
  ctxTiny: string
  /** Shown beside a nearly full context gauge ('' for none). */
  ctxLow: string
  title: string
  /** A centred rule under the header ('' for none). */
  divider: string
  usesMoon: boolean
  effortOn: string
  effortOff: string
  /** The effort setting as the pane names it. */
  realm: (effort: string) => string
  /** A formatted amount (`$23.40`) as the pane writes money. */
  money: (usd: string) => string
  /** A rate-limit window's short name (`5h`) as the pane writes it. */
  limit: (label: string) => string
  out: string
  estimated: string
  lastReq: string
  advising: string
  onCall: string
  advisingUpper: string
  onCallUpper: string
  consults: string
  consultingSince: (clock: string) => string
  lastConsult: (ago: string, took: string) => string
  notConsulted: string
  moments: Record<string, string>
  inferred: string
  permissions: string
  checks: string
  noChecks: string
  allowed: string
  classifier: string
  you: string
  pending: string
  denied: string
  dimInSubagents: string
  buckets: Record<'file' | 'shell' | 'other', string>
  agentsLegend: string
  agentsNarrow: (running: number, total: number) => string
  agentsWide: (running: number, total: number) => string
  expand: string
  noSubagents: string
  earlier: (n: number) => string
  starting: string
  stepsShort: string
  steps: string
  status: Record<string, string>
  noToolCalls: string
  loopsShort: string
  loopsLong: string
  loopsCount: (seen: number, active: number, isNarrow: boolean) => string
  moreAgents: (n: number) => string
  backTo: (model: string) => string
  lastTurn: string
  noTurn: string
  reviewing: (who: string) => string
  sessionLog: string
  sessionLogAgent: string
  nothingYet: string
  count: (n: number, unit: Unit) => string
  consulted: string
  advice: string
  adviceReturned: string
  compactedEstimated: string
  compacted: (trigger: string) => string
  deniedByRule: string
  resumed: string
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`

export const ENGLISH: Labels = {
  architect: 'ARCHITECT',
  gate: 'GATE',
  architectTitle: 'ARCHITECT',
  gateTitle: 'GATE',
  main: 'main',
  mainTitle: 'main',
  working: 'working',
  idle: 'idle',
  workingTitle: 'working',
  idleTitle: 'idle',
  workingShort: 'working',
  idleShort: 'idle',
  allowedShort: 'allowed',
  pendingShort: 'pending',
  deniedShort: 'denied',
  worksUpper: ' WORKS',
  idleUpper: ' IDLE',
  effort: 'effort',
  mode: 'mode',
  req: 'req',
  ctx: 'ctx',
  ctxShort: 'ctx',
  ctxTiny: 'ctx',
  ctxLow: '',
  title: 'FLIGHTDECK',
  divider: '',
  usesMoon: false,
  effortOn: '▮',
  effortOff: '▯',
  realm: effort => effort || '—',
  money: usd => usd,
  limit: label => label,
  out: 'out',
  estimated: '(estimated)',
  lastReq: 'last req',
  advising: 'advising',
  onCall: 'on call',
  advisingUpper: ' ADVISING',
  onCallUpper: ' ON CALL',
  consults: 'consults',
  consultingSince: clock => `consulting since ${clock}`,
  lastConsult: (ago, took) => `last ${ago} ago · took ${took}`,
  notConsulted: 'not consulted yet',
  moments: { 'before a plan': 'before a plan', 'error repeats': 'error repeats', 'before done': 'before done' },
  inferred: '(inferred)',
  permissions: 'permissions',
  checks: 'checks',
  noChecks: 'no checks yet',
  allowed: 'allowed',
  classifier: 'classifier',
  you: 'you',
  pending: 'pending',
  denied: 'denied',
  dimInSubagents: 'dim: in subagents',
  buckets: { file: 'file', shell: 'shell', other: 'other' },
  agentsLegend: 'agents',
  agentsNarrow: (running, total) => `agents · ${running}/${total}`,
  agentsWide: (running, total) => `agents · ${running} running · ${total} total`,
  expand: 'expand',
  noSubagents: 'no subagents yet',
  earlier: n => `+${n} earlier`,
  starting: 'starting…',
  stepsShort: 'st',
  steps: 'steps',
  status: {},
  noToolCalls: 'no tool calls yet',
  loopsShort: 'loops',
  loopsLong: 'other loops',
  loopsCount: (seen, active, isNarrow) => (isNarrow ? `${seen} · ${active} active` : `${seen} seen · ${active} active`),
  moreAgents: n => `+${n} more agents · /flightdeck layout compact for all`,
  backTo: model => `◐ back to ${model} · turn`,
  lastTurn: 'last turn',
  noTurn: 'no turn finished yet',
  reviewing: who => `${who} reviewing before done (inferred)`,
  sessionLog: 'session log',
  sessionLogAgent: 'session log · this agent',
  nothingYet: 'nothing yet',
  count: plural,
  consulted: 'consulted',
  advice: 'advice',
  adviceReturned: 'advice returned',
  compactedEstimated: 'context compacted (estimated)',
  compacted: trigger => `context compacted (${trigger})`,
  deniedByRule: 'denied by rule',
  resumed: 'resumed',
}

/** A Vietnamese term followed by its original English name in double quotes. */
const bi = (vi: string, en: string) => `${vi} "${en}"`

/** A status word followed by its original English name in parentheses. */
const bp = (vi: string, en: string) => `${vi} (${en})`

/** Effort is the cultivation realm: Luyện Khí, Trúc Cơ, Kim Đan, Nguyên Anh, Hóa Thần. */
const REALMS: Record<string, string> = { low: 'Luyện Khí', medium: 'Trúc Cơ', high: 'Kim Đan', xhigh: 'Nguyên Anh', max: 'Hóa Thần' }

const UNITS_VI: Record<Unit, string> = { agent: 'phân thần', edit: 'lần sửa', error: 'lỗi' }

/** Xianxia HUD: main agent is the Bản Tôn, subagents are Phân Thần / Đệ Tử, context is Linh Lực, tools are Pháp Bảo. */
export const XIANXIA: Labels = {
  architect: 'QUÂN SƯ',
  gate: 'CẤM CHẾ',
  architectTitle: bi('QUÂN SƯ', 'ARCHITECT'),
  gateTitle: bi('CẤM CHẾ', 'GATE'),
  main: 'Bản Tôn',
  mainTitle: bi('Bản Tôn', 'main'),
  working: bp('Đang Vận Công', 'working'),
  idle: bp('Tĩnh Tọa', 'idle'),
  workingTitle: bp('Đang Vận Công', 'working'),
  idleTitle: bp('Tĩnh Tọa', 'idle'),
  workingShort: 'Đang Vận Công',
  idleShort: 'Tĩnh Tọa',
  allowedShort: 'cho phép',
  pendingShort: 'chờ lệnh',
  deniedShort: 'bị chặn',
  worksUpper: ' ĐANG VẬN CÔNG',
  idleUpper: ' TĨNH TỌA',
  effort: 'Công Lực',
  mode: 'Thế',
  req: 'lượt',
  ctx: 'Linh Lực',
  ctxShort: 'Linh Lực',
  ctxTiny: 'lực',
  ctxLow: '(linh lực sắp cạn)',
  title: '✦ KIẾM ĐÀI ✦',
  divider: '───── ☯ ─────',
  usesMoon: true,
  effortOn: '◆',
  effortOff: '◇',
  realm: effort => REALMS[effort] ?? (effort || '—'),
  money: usd => `${usd.replace('$', '')} linh thạch`,
  limit: label => label.replace(/^5h/, 'Tiểu Chu Thiên').replace(/^7d/, 'Đại Chu Thiên'),
  out: 'xuất',
  estimated: '(ước tính)',
  lastReq: 'lượt trước',
  advising: bp('đang chỉ điểm', 'advising'),
  onCall: bp('sẵn sàng', 'on call'),
  advisingUpper: ' ĐANG CHỈ ĐIỂM',
  onCallUpper: ' SẴN SÀNG',
  consults: 'lần thỉnh giáo',
  consultingSince: clock => `đang thỉnh giáo từ ${clock}`,
  lastConsult: (ago, took) => `lần cuối ${ago} trước · mất ${took}`,
  notConsulted: 'chưa thỉnh giáo',
  moments: { 'before a plan': 'trước khi lập kế', 'error repeats': 'lỗi lặp lại', 'before done': 'trước khi xong' },
  inferred: '(suy đoán)',
  permissions: bi('giới luật', 'permissions'),
  checks: 'lượt kiểm',
  noChecks: 'chưa có lượt kiểm',
  allowed: bp('cho phép', 'allowed'),
  classifier: 'tự duyệt',
  you: 'chủ nhân',
  pending: bp('chờ lệnh', 'pending'),
  denied: bp('bị chặn', 'denied'),
  dimInSubagents: 'mờ: trong phân thần',
  buckets: { file: 'Thư Tịch', shell: 'Pháp Bảo', other: 'Linh Vật' },
  agentsLegend: 'phân thần',
  agentsNarrow: (running, total) => `Phân Thần · ${running}/${total}`,
  agentsWide: (running, total) => `${bi('Phân Thần / Đệ Tử', 'subagents')} · ${running} đang vận công · ${total} tổng`,
  expand: 'mở rộng',
  noSubagents: 'chưa có phân thần',
  earlier: n => `+${n} trước đó`,
  starting: 'đang khởi động…',
  stepsShort: 'bước',
  steps: 'bước',
  status: { running: bp('bế quan', 'running'), done: bp('xuất quan', 'done'), failed: bp('tẩu hỏa nhập ma', 'failed') },
  noToolCalls: 'chưa dùng pháp bảo',
  loopsShort: 'vòng',
  loopsLong: 'vòng khác',
  loopsCount: (seen, active, isNarrow) => (isNarrow ? `${seen} · ${active} vận công` : `${seen} đã thấy · ${active} vận công`),
  moreAgents: n => `+${n} phân thần nữa · /flightdeck layout compact để xem hết`,
  backTo: model => `◐ trở về ${model} · lượt`,
  lastTurn: 'chiến tích',
  noTurn: 'chưa xong lượt nào',
  reviewing: who => `${who} đang duyệt trước khi xong (suy đoán)`,
  sessionLog: bi('Ngọc Giản', 'session log'),
  sessionLogAgent: `${bi('Ngọc Giản', 'session log')} · phân thần này`,
  nothingYet: 'chưa có gì',
  count: (n, unit) => `${n} ${UNITS_VI[unit]}`,
  consulted: 'đã thỉnh giáo',
  advice: 'chỉ điểm',
  adviceReturned: 'đã nhận chỉ điểm',
  compactedEstimated: 'Linh Lực được nén (ước tính)',
  compacted: trigger => `Linh Lực được nén (${trigger})`,
  deniedByRule: 'bị cấm chế chặn',
  resumed: 'tiếp tục',
}
