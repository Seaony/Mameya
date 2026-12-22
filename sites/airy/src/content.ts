// 双语文案和下载入口都在这里改；标题写成数组，每项占一行
export type Lang = 'en' | 'zh';
export const langs: Lang[] = ['en', 'zh'];

export const locales = {
  en: { path: '/', htmlLang: 'en', hreflang: 'en', ogLocale: 'en_US', label: 'English' },
  zh: { path: '/zh/', htmlLang: 'zh-CN', hreflang: 'zh', ogLocale: 'zh_CN', label: '中文' },
} as const;

export const links = {
  // 还没有下载地址，先跳到页尾；有了只改这一行
  download: '#get',
  home: 'https://mameya.app/',
};

// 四块积木对应四个章节，形状和颜色见 site.css 的 .pc
export const sections = ['sort', 'ask', 'many', 'keep'] as const;

// 首屏四个标签对应的窗口截图
export const tour = ['win-group', 'win-ask', 'win-history', 'win-pr'];

export const projects = [
  { id: 'momento', name: 'Momento', shot: 'win-group' },
  { id: 'codeedge', name: 'CodeEdge', shot: 'win-code' },
  { id: 'daybie', name: 'Daybie', shot: 'win-conflict' },
  { id: 'fanito', name: 'Fanito', shot: 'theme-github-light-default' },
  { id: 'tartkit', name: 'Tartkit', shot: 'win-commit' },
  { id: 'diskit', name: 'Diskit', shot: 'win-clean' },
] as const;

// 内置主题：底色、文字色和四个高亮色，取自 Airy 仓库的 Sources/Airy/Themes
export const themes = [
  { id: 'github-light-default', name: 'GitHub Light', colors: ['#ffffff', '#1f2328', '#cf222e', '#0a3069', '#8250df', '#1a7f37'] },
  { id: 'one-light', name: 'One Light', colors: ['#fafafa', '#383a42', '#a626a4', '#50a14f', '#4078f2', '#c18401'] },
  { id: 'catppuccin-latte', name: 'Catppuccin Latte', colors: ['#eff1f5', '#4c4f69', '#8839ef', '#40a02b', '#1e66f5', '#df8e1d'] },
  { id: 'rose-pine-dawn', name: 'Rosé Pine Dawn', colors: ['#faf4ed', '#575279', '#286983', '#ea9d34', '#d7827e', '#56949f'] },
  { id: 'solarized-light', name: 'Solarized Light', colors: ['#fdf6e3', '#40545b', '#859900', '#2aa198', '#268bd2', '#cb4b16'] },
  { id: 'vitesse-light', name: 'Vitesse Light', colors: ['#ffffff', '#393a34', '#1e754f', '#b56959', '#59873a', '#2e8f82'] },
  { id: 'github-light-high-contrast', name: 'GitHub Light High Contrast', colors: ['#ffffff', '#0e1116', '#a0111f', '#032563', '#622cbc', '#055d20'] },
  { id: 'github-dark-default', name: 'GitHub Dark', colors: ['#0d1117', '#e6edf3', '#ff7b72', '#a5d6ff', '#d2a8ff', '#7ee787'], dark: true },
  { id: 'one-dark-pro', name: 'One Dark Pro', colors: ['#282c34', '#c8cdd6', '#c678dd', '#98c379', '#61afef', '#e5c07b'], dark: true },
  { id: 'catppuccin-mocha', name: 'Catppuccin Mocha', colors: ['#1e1e2e', '#cdd6f4', '#cba6f7', '#a6e3a1', '#89b4fa', '#f9e2af'], dark: true },
  { id: 'rose-pine-moon', name: 'Rosé Pine Moon', colors: ['#232136', '#e0def4', '#3e8fb0', '#f6c177', '#ea9a97', '#9ccfd8'], dark: true },
  { id: 'solarized-dark', name: 'Solarized Dark', colors: ['#002b36', '#a9b7b8', '#859900', '#2aa198', '#268bd2', '#cb4b16'], dark: true },
  { id: 'vitesse-dark', name: 'Vitesse Dark', colors: ['#121212', '#dbd7ca', '#4d9375', '#c98a7d', '#80a665', '#5da994'], dark: true },
  { id: 'github-dark-high-contrast', name: 'GitHub Dark High Contrast', colors: ['#0a0c10', '#f0f3f6', '#ff9492', '#addcff', '#dbb7ff', '#72f088'], dark: true },
];
export const firstTheme = 'rose-pine-moon';

export const keys = ['⇧⌘O', '⌘1', '⌘2', '⌘4', '⌘↩', '⌘B', '⌘F', '⇧⌘F'];

const en = {
  title: 'Airy · A light Git client for Mac that keeps up with AI',
  description: 'Airy sorts large AI-written changes into groups, answers questions about the lines you select, and shows where every project stands. For macOS 15 or later.',
  ogAlt: 'Airy, a light Git client for Mac',
  language: 'Language',
  pageNav: 'On this page',
  nav: ['Groups', 'Ask', 'Projects', 'Keep'],
  download: 'Download for Mac',
  requirements: ['macOS 15 or later', 'Under 20 MB installed'],
  hero: {
    title: ['AI writes fast.', 'You can keep up'],
    lead: 'Airy is a light Git client for Mac. It sorts a big pile of changes into groups, answers questions about the lines you select, and shows where every project stands.',
    alt: 'The main Airy window: six project icons on the left, changed files in four groups in the middle, and the diff of EntryStore.swift on the right',
    askAlt: 'The Ask About Diff window, with AI explaining the five selected lines',
    tabsLabel: 'Look around Airy',
    tabs: [
      ['Changes', 'Twelve files, sorted into four groups'],
      ['Ask', 'Select a few lines and ask about them'],
      ['History', 'One lane and one color for each branch'],
      ['Pull Requests', 'Description, checks and discussion on one page'],
    ],
  },
  sort: {
    kick: 'Read in groups',
    title: ['Twelve files,', 'four small piles'],
    body: 'AI reads the changes first, groups them by purpose and suggests what to read first. Each group comes with a note on what to look out for.',
    groups: [
      ['Save locally, then queue uploads', 'The core change. Check that a failed write never loses an entry.', '3 files'],
      ['Resume when back online', 'Uploads and deletions now share one entry point.', '2 files'],
      ['Show what is still waiting', 'The bar at the bottom and the Wi-Fi switch.', '4 files'],
      ['Tests and docs', 'Offline saves, and queue order after a restart.', '3 files'],
    ],
    compare: 'Compare before and after',
    before: 'Before',
    after: 'After',
    alt: 'The same twelve files: one long list by path before, four groups after',
  },
  ask: {
    kick: 'Ask on the spot',
    title: ['Select a line.', 'Ask about it'],
    body: 'When a few lines make no sense, select them. The answer is about exactly those lines, with nothing to copy and no context to explain.',
    steps: [
      ['Select the lines', 'Drag across the diff like normal text. Added and removed lines both work.'],
      ['Ask', 'Right-click and choose Ask About Selection. You see the text before it is sent, and you can edit it.'],
      ['Follow up', 'Keep going in the same window. Past conversations stay in History.'],
    ],
    codeAlt: 'Five lines of the save method selected in the diff',
    talkAlt: 'The answer: entries are saved locally before uploading, with a note that the server should remove duplicates. A follow-up explains how',
    again: 'Play again',
  },
  round: {
    title: ['AI changed it again.', 'Read only what’s new'],
    body: 'Airy remembers the version you last read. When a file changes again it gets a small blue dot. Click the clock at the bottom of the diff to fold away what you have already seen.',
    all: ['31 lines', 'Lost your place? Read it all again'],
    fresh: ['3 lines', 'New in this round, plus 1 removed'],
    allAlt: 'The full diff of the new file SyncQueue.swift, with all thirty-one lines added',
    freshAlt: 'With Changes Since Last Read on, only three added lines and one removed line are left',
  },
  many: {
    kick: 'All your projects',
    title: ['Several projects.', 'See what moved'],
    body: 'The number of changed files sits next to each name. Click to switch, with no windows to juggle.',
    panelAlt: 'The project switcher: Momento 12, CodeEdge 128, Daybie 2, Fanito 7, Tartkit 5, Diskit clean',
    liveAlt: 'The Airy window for the current project',
    switchTo: 'Switch to %',
    notes: [
      '12 files, already sorted into four groups',
      '128 files, all from renaming one thing',
      'Halfway through a merge, 2 conflicts to settle',
      '7 files, 3 of them staged',
      '5 files staged, with a commit message drafted',
      'No changes, so it can wait',
    ],
  },
  keep: {
    kick: 'Keep changes',
    title: ['Done reading?', 'Keep what you want'],
    body: 'You don’t have to take everything AI gives you. Pick the lines to keep, write the message and settle conflicts, all in one place.',
    stage: ['Keep just a few lines', 'Select the two lines you want and click Stage Selection. The rest can wait.'],
    stageAlt: 'Two comment lines selected, with Discard Selection and Stage Selection above the diff',
    stageTry: 'Try Stage Selection',
    // 「暂存选区」按钮在截图里的位置，两种语言的按钮宽度不同
    stageSpot: 'left:40.2%;width:16.9%',
    note: ['Commit messages, drafted', 'AI writes a subject and a body from your changes. Edit them, then commit.'],
    noteAlt: 'The commit panel with the subject and body filled in',
    pull: ['Pull requests on one page', 'Read it top to bottom, then approve or merge. Works with GitHub and GitLab.'],
    pullAlt: 'The pull request “Add photos to entries”: description, three passed checks and four comments',
    conflict: ['Settle conflicts with a click', 'Pick one card to use it, or pick both to combine them.'],
    conflictAlt: 'Two version cards, with arrows pointing down to the result',
    sides: ['Version from “main”', 'Version from “feat/warm-card”'],
    rebase: ['Tidy up before you push', 'Fold the typo fix into the commit before it, drop the debug one, and put the rest in order.'],
    rebaseAlt: 'Interactive Rebase with five commits, one set to Fixup and one set to Drop',
    history: ['History you can follow', 'Each branch keeps its own lane and color. Commits you dropped can still be found in Reflog.'],
    historyAlt: 'The commit history of Momento, with each branch in its own lane',
  },
  look: {
    title: ['Fourteen themes.', 'The window follows'],
    body: 'Each icon is a theme, and its four colors come from that theme’s code highlighting. Click one to change the whole window. VS Code theme files can be imported too.',
    light: 'Light',
    dark: 'Dark',
    alt: 'The main Airy window in the selected theme',
  },
  fast: {
    title: ['Ten thousand files,', 'listed in a blink'],
    body: 'Each square below is a file, and squares in the same color share a folder. Airy reads this list of changes in 47 milliseconds.',
    again: 'Play it again at real speed',
    canvas: 'Ten thousand and one small squares, one for each changed file',
    last: 'File 10,001',
    numbers: [
      ['47 ms', 'to read a list of 10,001 changed files'],
      ['34 ms', 'to parse a diff with 100,000 lines added and 100,000 removed'],
      ['168 ms', 'from saving a file to Airy noticing'],
    ],
    note: 'Measured on an M3 Max, median of three runs. We run it again with this repository whenever the file list or the diff changes.',
  },
  start: {
    title: 'Start in three steps',
    steps: [
      ['Drag it to Applications', 'Open the DMG you downloaded and drag Airy to the folder on the right.'],
      ['Open a folder of code', 'Pick a repository on your Mac, or clone one from GitHub or GitLab.'],
      ['Pick a provider to ask AI', 'Claude Code and Codex CLI work right away if you have them. You can also use your own API.'],
    ],
    keysTitle: 'Handy shortcuts',
    keys: ['Quick Open', 'Changes', 'History', 'Pull Requests', 'Commit staged changes', 'Switch branch', 'Find in diff', 'Filter files or history'],
    keysNote: 'You can change any of them in Settings.',
  },
  faqTitle: 'FAQ',
  answers: [
    ['Can I use it as a normal Git client, without AI?', 'Yes. Viewing changes, staging, committing, merging, rebasing, resolving conflicts and pull requests all work without AI.'],
    ['Do the AI features cost extra?', 'Airy runs the Claude Code or Codex CLI on your Mac, with your own account. You can also enter a Chat Completions endpoint and key.'],
    ['What gets sent when I ask a question?', 'The top half of the window shows the exact text, and you can edit it before you click Send. It goes to the one you picked under Provider.'],
    ['Can I use it alongside my current Git client?', 'Yes. Airy works directly with the repositories on your Mac. It keeps no second copy and doesn’t change how they are set up, so both apps see the same thing.'],
    ['Do I need to install Git first?', 'Yes. Airy uses the Git that comes with Xcode or the Command Line Tools. Either one is enough.'],
    ['Where do pull requests work?', 'With GitHub and GitLab, including servers you host yourself. You can view the diff, comment, approve and merge in Airy.'],
    ['Which languages does it speak?', 'English, Chinese and Japanese. Switch in Settings and it changes right away.'],
  ],
  end: {
    title: 'Put Airy in your Dock',
    body: 'Next time AI hands in its work, start here.',
    note: 'macOS 15 or later · Apple silicon and Intel',
  },
  footer: { others: 'More apps', features: 'Features', themes: 'Themes', faq: 'FAQ', download: 'Download', backToTop: 'Back to top' },
  notFound: { title: 'Page not found · Airy', heading: 'Page not found', body: 'There is no Airy page at this address.', home: 'Back to Airy' },
};

type Content = typeof en;

const zh: Content = {
  title: 'Airy · Mac 轻量 Git 客户端，看清 AI 改了什么',
  description: '把 AI 写的一大堆改动按用途分好组，看不懂的几行选中就能问，手上几个项目的进展也摆在一处。macOS 15 及以上可用。',
  ogAlt: 'Airy，Mac 上的轻量 Git 客户端',
  language: '语言',
  pageNav: '页面导航',
  nav: ['分组阅读', '选中就问', '多个项目', '收下改动'],
  download: '下载 Mac 版',
  requirements: ['macOS 15 及以上', '装好不到 20 MB'],
  hero: {
    title: ['AI 写得飞快，', '你也看得过来'],
    lead: 'Airy 是 Mac 上的轻量 Git 客户端。它把一大堆改动分好组，看不懂的几行选中就能问，手上几个项目的进展也摆在一处。',
    alt: 'Airy 主窗口：左侧是六个项目的图标，中间是分好四组的改动文件，右侧是 EntryStore.swift 的 Diff',
    askAlt: '询问差异窗口，AI 正在解释选中的五行代码',
    tabsLabel: '看看 Airy 的几个页面',
    tabs: [
      ['改动', '十二个文件，按用途分好四组'],
      ['提问', '选中几行，就着它们问'],
      ['历史', '每条分支固定一列、一个颜色'],
      ['拉取请求', '说明、检查、讨论在一页里'],
    ],
  },
  sort: {
    kick: '分组阅读',
    title: ['十二个文件，', '先分成四堆'],
    body: '让 AI 先读一遍，按用途分好组，再排出先看哪组、后看哪组。每组还附一句提醒，告诉你该留意什么。',
    groups: [
      ['先存本机，再排队上传', '核心改动，确认写入失败时不会丢日记。', '3 个文件'],
      ['恢复网络后自动续传', '上传和删除合并成一个入口。', '2 个文件'],
      ['界面提示还有几篇没传', '底部提示条和 Wi-Fi 开关。', '4 个文件'],
      ['测试和说明', '离线保存，重启后队列顺序不变。', '3 个文件'],
    ],
    compare: '对比分组前后',
    before: '分组前',
    after: '分组后',
    alt: '同样十二个文件：分组前按路径排成一列，分组后变成四组',
  },
  ask: {
    kick: '选中就问',
    title: ['哪几行看不懂，', '就选中哪几行'],
    body: '回答就着这几行来说，不用复制粘贴，也不用再解释一遍上下文。',
    steps: [
      ['划住这几行', '在 Diff 里像选文字一样拖过去，新增和删除的行都能选。'],
      ['问一句', '右键点「询问选区」。发送前能看到原文，也能改。'],
      ['接着追问', '同一个窗口里往下聊，聊过的都留在「历史」里。'],
    ],
    codeAlt: '在 Diff 里选中 save 方法的五行代码',
    talkAlt: 'AI 的回答：先存本机再上传，并提醒重复上传需要服务器去重；追问后给出办法',
    again: '再放一遍',
  },
  round: {
    title: ['AI 又改了一轮，', '只看新改的那三行'],
    body: '你看过的版本，Airy 都记着。文件再被改动时会亮起小蓝点，点一下 Diff 底部的时钟图标，看过的部分就收起来。',
    all: ['31 行', '不记得看到哪，只好从头读'],
    fresh: ['3 行', '这一轮新增的，另外删了 1 行'],
    allAlt: '新文件 SyncQueue.swift 的完整 Diff，三十一行全是新增',
    freshAlt: '打开「自上次阅读以来的变化」后，只剩新增三行、删除一行',
  },
  many: {
    kick: '多个项目',
    title: ['几个项目一起写，', '一眼看出谁动了'],
    body: '改了几个文件，就写在名字旁边。点一下切过去，不用来回开窗口。',
    panelAlt: '项目切换面板：Momento 12、CodeEdge 128、Daybie 2、Fanito 7、Tartkit 5，Diskit 无改动',
    liveAlt: '当前项目的 Airy 主窗口',
    switchTo: '切到 %',
    notes: [
      '12 个文件，AI 已经分好四组',
      '128 个文件，改一个名字带动了一大片',
      '合并到一半，还有 2 个冲突等你定',
      '7 个文件，3 个已经暂存',
      '5 个文件全部暂存，提交说明也起草好了',
      '没有改动，可以先忙别的',
    ],
  },
  keep: {
    kick: '收下改动',
    title: ['看完了，', '挑想要的收下'],
    body: 'AI 给的不一定全都要。留哪几行、怎么写说明、冲突听谁的，都在这里定下来。',
    stage: ['只收其中几行', '选中想留的两行，点「暂存选区」。剩下的先放着，以后再说。'],
    stageAlt: '选中两行注释后，Diff 上方出现「丢弃选区」和「暂存选区」',
    stageTry: '点一下「暂存选区」试试',
    stageSpot: 'left:33.5%;width:9%',
    note: ['提交说明有人起草', 'AI 照着改动写好标题和正文，你改两笔再提交。'],
    noteAlt: '提交面板：标题和正文已经填好',
    pull: ['拉取请求在一页里', '说明、检查和讨论，从上往下读完就能批准或合并。GitHub 和 GitLab 都支持。'],
    pullAlt: '拉取请求「日记里可以放照片」：说明、三项检查全部通过、四条讨论',
    conflict: ['冲突听谁的，点一下', '选一张就用那一份。两张都选，就打开合并工具拼在一起。'],
    conflictAlt: '两个版本的卡片，箭头指向下方的解决结果',
    sides: ['「main」的版本', '「feat/warm-card」的版本'],
    rebase: ['推送前，先把历史理一理', '错别字那条并进上一条，调试用的那条丢掉，顺序也能调。'],
    rebaseAlt: '交互式变基：五条提交，一条修补，一条丢弃',
    history: ['历史看得清楚', '每条分支固定一列、一个颜色。丢掉的提交，在操作记录里还能找回来。'],
    historyAlt: 'Momento 的提交历史，几条分支各占一列',
  },
  look: {
    title: ['十四套配色，', '窗口跟着一起换'],
    body: '每个小图标就是一套主题，四块颜色取自它的代码高亮。点点看，整个窗口都会变。VS Code 的主题文件也能导进来。',
    light: '浅色',
    dark: '深色',
    alt: 'Airy 主窗口，使用当前选中的配色',
  },
  fast: {
    title: ['一万个文件，', '眨眼就列好'],
    body: '下面每一格是一个文件，同色的一段在同一个文件夹里。Airy 读完这份改动列表用 47 毫秒。',
    again: '按真实速度再放一次',
    canvas: '一万零一个小格子，代表一万零一个改动文件',
    last: '第 10,001 个',
    numbers: [
      ['47 毫秒', '读完 10,001 个文件的改动列表'],
      ['34 毫秒', '解析一份新增、删除各十万行的 Diff'],
      ['168 毫秒', '从文件存盘到收到变化'],
    ],
    note: 'M3 Max 实测，三轮取中位数。每次改到列表和 Diff，都会拿这个仓库重跑一遍。',
  },
  start: {
    title: '三步就能开始',
    steps: [
      ['拖进「应用程序」', '打开下载的 DMG，把 Airy 拖到右边的文件夹里。'],
      ['打开放代码的文件夹', '选本机已有的仓库，或者从 GitHub、GitLab 克隆一个。'],
      ['想问 AI，再选提供方', '装过 Claude Code 或 Codex CLI 就能直接用，也可以填自己的接口。'],
    ],
    keysTitle: '常用快捷键',
    keys: ['快速打开', '看改动', '看历史', '拉取请求', '提交已暂存的改动', '切换分支', '在差异中查找', '筛选文件或历史'],
    keysNote: '都能在设置里换成你顺手的键。',
  },
  faqTitle: '常见问题',
  answers: [
    ['不用 AI，能当普通的 Git 客户端吗？', '能。看改动、暂存、提交、合并、变基、处理冲突和拉取请求，这些都不需要 AI。'],
    ['AI 功能要另外付钱吗？', 'Airy 直接调用你电脑上的 Claude Code 或 Codex CLI，走的是你自己的账号。你也可以填一个 Chat Completions 接口和密钥。'],
    ['提问的时候，会发出去什么？', '窗口上半部分列的就是要发送的原文，点「发送」前可以改。收到的一方，就是你在「提供方」里选的那一个。'],
    ['能和现在用的 Git 客户端一起用吗？', '能。Airy 直接读写你本机的仓库，不另存一份，也不改仓库的结构，两边看到的是同一份。'],
    ['需要先装 Git 吗？', '需要。Airy 用的是 Xcode 或命令行工具自带的 Git，装过其中一个就行。'],
    ['拉取请求支持哪些平台？', 'GitHub 和 GitLab，自己架设的站点也可以。看差异、评论、批准和合并都在 Airy 里完成。'],
    ['有哪些语言？', '界面有中文、英文和日文，在设置里切换，立刻生效。'],
  ],
  end: {
    title: '把 Airy 放进程序坞',
    body: '下次 AI 交活的时候，从这里开始看。',
    note: 'macOS 15 及以上 · 支持 Apple 芯片和 Intel 芯片',
  },
  footer: { others: '其他 App', features: '功能', themes: '配色', faq: '常见问题', download: '下载', backToTop: '回到顶部' },
  notFound: { title: '页面不存在 · Airy', heading: '找不到这一页', body: '这个地址下没有 Airy 的页面。', home: '回到 Airy 首页' },
};

export const t: Record<Lang, Content> = { en, zh };
