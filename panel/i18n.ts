/**
 * Extension-owned translations.
 *
 * AiWorker sends its UI locale in every `ready` message, and sends `ready`
 * again when the user changes the language in Settings. The panel has no direct
 * access to the host's locale store, so this module remembers the last locale
 * the host announced and exposes plain `translate()` lookups. The panel
 * re-renders when the language actually changes; see `applyHostLocale`.
 *
 * Simplified Chinese and English are bundled. Any other host locale falls back
 * to English. Agent-facing prompt text stays in English — it is data sent to
 * the model, not UI copy. Host-owned chrome (the extension page menu label and
 * Settings name) is not translated by the SDK; the page menu label is set in
 * `package.json` as `contributes.page.title`.
 */

export type Lang = 'en' | 'zh';

/** Exact English UI strings, keyed by the source string so existing call sites
 * keep their language-neutral shape. Only strings listed here are translated;
 * everything else passes through unchanged. */
const zh: Record<string, string> = {
  // shell / common
  'Loading…': '加载中…',
  'Loading projects…': '正在加载项目…',
  'Working…': '处理中…',
  'Checking…': '检查中…',
  'Retry': '重试',
  'Add': '添加',
  'Preview': '预览',
  'Checking that the file is accessible…': '正在检查文件是否可访问…',
  'Checking the preview dev server…': '正在检查预览开发服务器…',
  'Still checking. Close this menu to cancel, then retry.': '仍在检查。关闭此菜单可取消，然后重试。',
  'This is taking longer than expected. Close the reference menu to cancel, then retry.': '用时超出预期。关闭引用菜单可取消，然后重试。',
  'Wait for the reference to finish checking': '等待引用检查完成',
  'Design Studio': '设计工作室',
  'Design Mode': '设计模式',
  'Design brief': '设计简报',
  'Design types': '设计类型',
  'Design systems': '设计系统',
  'Working directory': '工作目录',
  'File path': '文件路径',
  'Your design work': '你的设计成果',
  'Ideas': '创意示例',
  'Show all': '显示全部',
  'Show every design project and chat': '显示所有设计项目和会话',
  'Open sessions': '打开会话',
  'Choose a design system': '选择设计系统',
  'Choose the design type': '选择设计类型',
  'Choose the working directory': '选择工作目录',
  'Start the design session': '启动设计会话',
  'Starting the design session…': '正在启动设计会话…',
  'Add a reference': '添加引用',
  'Add references by ⌘-clicking an element in the live preview window.': '在实时预览窗口中按住 ⌘ 点击元素即可添加引用。',
  'References included with this design brief': '此设计简报中包含的引用',
  'Register or select a project to add references': '先注册或选择项目，再添加引用',
  'Register or select a project to add references.': '先注册或选择项目，再添加引用。',
  'Register or select a project, then paste the file path again.': '先注册或选择项目，然后重新粘贴文件路径。',
  'Paste a project-relative or full file path.': '粘贴项目相对路径或完整文件路径。',
  'Paste a project-relative or full path. Files are referenced, never uploaded.': '粘贴项目相对路径或完整路径。文件仅被引用，不会上传。',
  'Paste an accessible file path using + → File path. Dropped filenames do not include their filesystem path.': '请通过 + → 文件路径粘贴可访问的文件路径。拖入的文件名不包含文件系统路径。',
  'File reference added to the composer.': '文件引用已添加到输入框。',
  'Project reference added to the composer.': '项目引用已添加到输入框。',
  'Reference added to the chat composer.': '引用已添加到对话输入框。',
  'Design session started — its controls are in Work Status.': '设计会话已启动——控制项位于“工作状态”中。',
  'Good work starts here': '好作品从这里开始',
  "Let's create ": '让我们创建',
  'No design system': '无设计系统',
  'No design systems match your search.': '没有符合搜索条件的设计系统。',
  'Start from scratch — no preset. The design system comes out of the brief.': '从零开始——不使用预设。设计系统由简报生成。',
  'Custom design systems are not available yet': '自定义设计系统尚未开放',
  'Create a design system': '创建设计系统',
  'Search design systems': '搜索设计系统',
  'Start preview dev server': '启动预览开发服务器',
  'Stop preview dev server': '停止预览开发服务器',
  'Preview dev server is running.': '预览开发服务器正在运行。',
  'Preview dev server started.': '预览开发服务器已启动。',
  'Preview dev server stopped.': '预览开发服务器已停止。',
  'Preview dev server status unavailable — click to retry.': '无法获取预览开发服务器状态——点击重试。',
  'Preview dev server error — click to retry': '预览开发服务器出错——点击重试',
  'Could not start the preview dev server.': '无法启动预览开发服务器。',
  'Another active design session is using this preview server.': '另一个正在进行的设计会话正在使用此预览服务器。',
  'Could not verify other design sessions — the queued stop stays pending.': '无法确认其他设计会话——已排队停止操作仍待处理。',
  'Could not verify other design sessions — the preview server was left running.': '无法确认其他设计会话——预览服务器保持运行。',
  'No preview dev server to stop.': '没有可停止的预览开发服务器。',
  'The service did not record this server; it was not started by Design Studio.': '本地服务未记录此服务器；它不是由设计工作室启动的。',
  'Session is busy again — the queued stop was cancelled.': '会话再次忙碌——已取消排队的停止操作。',
  'Session is busy — stop queued for when it becomes idle.': '会话正在忙碌——停止操作已排队，待空闲时执行。',
  'Design Mode is off.': '设计模式已关闭。',
  'Design Mode is off — click to turn it on': '设计模式已关闭——点击开启',
  'Design Mode is on — click to turn it off': '设计模式已开启——点击关闭',
  'Design Mode: ON': '设计模式：开启',
  'Design Mode: OFF': '设计模式：关闭',
  '⌘-click an element to add a reference': '按住 ⌘ 点击元素以添加引用',

  // status row / list states from api.ts
  'No project open': '未打开项目',
  'No config yet': '尚无配置',
  'Design ready': '设计已就绪',
  'Window open': '窗口已打开',
  'Window closed': '窗口已关闭',
  'References need an http(s) url from .design-studio.json.': '引用需要 .design-studio.json 中的 http(s) 地址。',
  'Dev server started · window open': '开发服务器已启动 · 窗口已打开',
  'Design session · no .design-studio.json url yet': '设计会话 · 尚无 .design-studio.json 地址',
  'no page open': '未打开页面',
  'no url': '无地址',
  'no other session': '无其他会话',
  'project exists': '项目已存在',
  'Starting dev server…': '正在启动开发服务器…',
  'Design mode is off — start a design session to pick elements': '设计模式已关闭——启动设计会话后即可选取元素',
  'No .design-studio.json here — Design Studio isn\'t set up in this project.': '此项目没有 .design-studio.json——设计工作室尚未配置。',
  'No .design-studio.json url for this project — add one, or turn the dev server on first': '此项目没有 .design-studio.json 地址——请添加地址，或先启动开发服务器',
  'No design work yet. Create one above.': '尚无设计成果。请在上方创建。',
  'Design Studio opens from the sidebar.': '设计工作室从侧边栏打开。',
  'Extension pages → Design Studio': '扩展页面 → 设计工作室',
  'Add this folder to AiWorker as a project first — design sessions live in registered projects.': '请先把此文件夹作为项目添加到 AiWorker——设计会话仅存在于已注册的项目中。',
  'Could not load projects.': '无法加载项目。',
  'Could not open the window': '无法打开窗口',
  'Fix contrast': '修正对比度',
  'Current styles:': '当前样式：',
  'Reference from Design Studio': '来自设计工作室的引用',
  'Not a registered project': '不是已注册的项目',
  'No design sessions in this project yet.': '此项目尚无设计会话。',
  'No registered projects yet.': '尚无已注册的项目。',
  'Showing': '正在显示',

  // idea cards (titles and descriptions; their prompts stay English for the model)
  'Gamified Habit App': '游戏化习惯应用',
  'Daily streaks with playful rewards': '每日连续打卡与趣味奖励',
  'Interactive Dashboard': '交互式仪表盘',
  'Live metrics, filters and charts': '实时指标、筛选与图表',
  'Booking Flow': '预约流程',
  'Pick a slot, confirm, pay': '选择时段、确认并支付',
  'Luxury Property Website': '高端房产网站',
  'Elegant listings and detail pages': '精致的房源列表与详情页',
  'Product Pricing Page': '产品定价页',
  'Three tiers, clear comparison': '三档套餐，对比清晰',
  'Marketing Landing Page': '营销落地页',
  'Hero, features and a call to action': '主视觉、功能亮点与行动号召',
  'New Hire Onboarding Guide': '新员工入职指南',
  'A welcome deck for the first week': '第一周的欢迎演示文稿',
  'Q3 Product Review': '第三季度产品复盘',
  'Results, learnings and next bets': '成果、经验与下一步投入',
  'Sales Pitch': '销售提案',
  'Problem, solution, proof, pricing': '问题、方案、证明、定价',
  'Checkout Flow': '结算流程',
  'Cart to confirmation, boxes only': '从购物车到确认，仅线框',
  'Onboarding Steps': '新手引导步骤',
  'Sign-up to first value': '从注册到首次体验价值',
  'App Navigation': '应用导航',
  'Tabs, menus and top-level screens': '标签、菜单与顶层页面',
  'Marketing Page': '营销页面',
  'A single page that sells': '一个能说服用户的页面',
  'Mobile App': '移动应用',
  'A multi-screen product': '多屏幕产品',
  'Data Tool': '数据工具',
  'A dashboard or console': '仪表盘或控制台',

  // design type labels and fidelity hints
  'Wireframe': '线框图',
  'Hi-fi screens': '高保真界面',
  'Prototype': '交互原型',
  'Slide deck': '演示文稿',
  'Custom': '自定义',
  'wireframe': '线框图',
  'hi-fi': '高保真',
  'prototype': '交互原型',
  'deck': '演示文稿',
  'custom': '自定义',
  'auto': '自动',
};

/** Dynamic messages that carry a variable suffix/prefix. Order matters. */
const patterns: Array<[RegExp, (m: RegExpMatchArray) => string]> = [
  [/^Window open · (.*) — (.*)$/, (m) => `窗口已打开 · ${m[1]} — ${m[2]}`],
  [/^Window open · (.*)$/, (m) => `窗口已打开 · ${m[1]}`],
  [/^Design session · \.design-studio\.json found · (.*)$/, (m) => `设计会话 · 已找到 .design-studio.json · ${m[1]}`],
  [/^Could not open (.*)$/, (m) => `无法打开 ${m[1]}`],
  [/^Could not start session: (.*)$/, (m) => `无法启动会话：${m[1]}`],
  [/^Focus failed: (.*)$/, (m) => `聚焦窗口失败：${m[1]}`],
  [/^Could not attach: (.*)$/, (m) => `无法附加引用：${m[1]}`],
  [/^Config error: (.*)$/, (m) => `配置读取失败：${m[1]}`],
  [/^Local service not ready: (.*)$/, (m) => `本地服务尚未就绪：${m[1]}`],
  [/^Could not stop the preview: (.*)$/, (m) => `无法停止预览：${m[1]}`],
  [/^Could not list projects: (.*)$/, (m) => `无法列出项目：${m[1]}`],
  [/^Could not load design chats for (.*)\.$/, (m) => `无法加载以下项目的设计会话：${m[1]}。`],
  [/^Could not read \.design-studio\.json: (.*)$/, (m) => `无法读取 .design-studio.json：${m[1]}`],
  [/^The brief was sent, but the chat could not open\. (.*)$/, (m) => `简报已发送，但对话未能打开。${m[1]}`],
  [/^Project scaffolded at (.*)$/, (m) => `项目脚手架已创建于 ${m[1]}`],
  [/^The design brief was not sent\. Choose a model in AiWorker, then try again\. Your draft is unchanged\.$/, () => '设计简报未发送。请在 AiWorker 中选择模型后重试。草稿已保留。'],
  [/^The design brief was not sent \((.*)\)\. Your draft is unchanged; try again\.$/, (m) => `设计简报未发送（${m[1]}）。草稿已保留，请重试。`],
  [/^(.*)\nSource: (.*)$/, (m) => `${m[1]}\n来源：${m[2]}`],
  [/^(.*); source: (.*)\. Show full path$/, (m) => `${m[1]}；来源：${m[2]}。显示全部路径`],
  [/^Source: (.*)$/, (m) => `来源：${m[1]}`],
  [/^Remove (.*)$/, (m) => `移除 ${m[1]}`],
  [/^Design system: (.*)$/, (m) => `设计系统：${m[1]}`],
  [/^Show the design sessions in (.*)$/, (m) => `显示“${m[1]}”中的设计会话`],
  [/^Open the (.*) preview$/, (m) => `打开“${m[1]}”的预览`],
  [/^Open the design chat (.*) in (.*)$/, (m) => `在“${m[2]}”中打开设计会话“${m[1]}”`],
];

let current: Lang = 'en';

/** True only when the language changed, so callers can re-render translated UI. */
export const applyHostLocale = (locale: string | null | undefined): boolean => {
  const value = (locale ?? '').toLowerCase().replace(/_/g, '-');
  const next: Lang = value.startsWith('zh') ? 'zh' : 'en';
  if (next === current) return false;
  current = next;
  if (typeof document !== 'undefined') {
    document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
    document.documentElement.dir = 'ltr';
  }
  return true;
};

export const currentLang = (): Lang => current;

/** Translate a UI string. Unknown strings pass through unchanged. */
export const translate = (text: string): string => {
  if (current === 'en') return text;
  if (Object.prototype.hasOwnProperty.call(zh, text)) return zh[text] ?? text;
  for (const [pattern, render] of patterns) {
    const found = text.match(pattern);
    if (found) return render(found);
  }
  return text;
};

/** Named-key lookup for call sites that prefer explicit message keys. */
export const t = (key: string, vars: Record<string, string | number> = {}): string =>
  translate(key).replace(/\{(\w+)\}/g, (_all, name: string) => {
    const value = vars[name];
    return value === undefined ? `{${name}}` : String(value);
  });
