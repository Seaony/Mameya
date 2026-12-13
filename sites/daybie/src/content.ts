// 官网的三语文案。隐私政策和用户协议逐条取自 Daybie 仓库的 iOS/App/Support/PolicyView.swift，App 里改了这里要跟着改。
import { contact } from '../../../src/data/apps';

export const langs = ['en', 'zh', 'ja'] as const;
export type Lang = (typeof langs)[number];
export type Page = 'home' | 'privacy' | 'terms';

export const locales: Record<Lang, { path: string; htmlLang: string; hreflang: string; label: string }> = {
  en: { path: '/', htmlLang: 'en', hreflang: 'en', label: 'English' },
  zh: { path: '/zh/', htmlLang: 'zh-CN', hreflang: 'zh-Hans', label: '简体中文' },
  ja: { path: '/ja/', htmlLang: 'ja', hreflang: 'ja', label: '日本語' },
};

export const pages: Page[] = ['home', 'privacy', 'terms'];
export const href = (lang: Lang, page: Page) => locales[lang].path + (page === 'home' ? '' : `${page}/`);
export const email = contact.email;

type Entry = [title: string, body: string];

export const t = {
  en: {
    name: 'Daybie',
    title: 'Daybie — A journal for the days ahead',
    description: 'A journal-style countdown app for iPhone. Keep the days you look forward to, and write letters to your future self.',
    tagline: 'A journal for the days ahead',
    intro: 'Count down to a trip, flip through your calendar, or write a letter to open on your next birthday. Your journal lives on your iPhone. No account needed.',
    support: 'App support',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    updated: 'Last updated December 12, 2026',
    contact: ['Contact', `Questions about this policy? Email ${email}.`] as Entry,
    language: 'Language',
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
    backToTop: 'Back to top',
    pipAlt: 'Pip holding a locked journal and a heart-shaped key',
    notFound: { title: 'Page not found — Daybie', heading: 'Page not found', body: 'This page may have moved.', home: 'Back to home' },
    privacyEntries: [
      ['Where your data lives', 'Your days, letters, cover photos, feedback drafts and settings are stored on this device and protected by iOS. Daybie has no accounts or cloud sync service of its own. System backups may include these records, depending on your settings.'],
      ['Device permissions', "Imports use calendar events or contacts' birthdays you allow Daybie to access. You choose the photos for your covers. App Lock uses system authentication. Daybie never receives your face or fingerprint data."],
      ['Visibility and sharing', 'Notifications and widgets may show details on the Lock Screen. You can hide them in privacy settings. You choose when to share or export. Keep files containing personal information in a safe place.'],
      ['Feedback and diagnostics', 'Feedback is sent from your own mail app, so Daybie receives your email address and what you write. With Include diagnostics on, it also carries the app and system versions, device model, language and time zone, notification and display settings, how many days and letters you have, and the activity log. The log stays on this device, covers the last 7 days, and records only actions and error codes, never the contents of your days, letters or photos.'],
      ['Deleting records', 'You can permanently remove days from Recently deleted. Delete any exported or shared copies separately in the apps or locations where they were saved.'],
      ['System services', 'Daybie uses the iOS calendar, contacts, photo picker, local notifications, widgets and device authentication. The App Store handles ratings.'],
      ['Sharing and exporting', "Shared content goes to the app or file location you choose. Check the destination's privacy settings before sending."],
      ['Analytics and ads', 'Daybie uses no third-party advertising or analytics SDKs.'],
    ] as Entry[],
    termsEntries: [
      ['Records and reminders', 'Use Daybie to keep track of plans and to write to your future self. Reminders depend on system notifications and the time on your device. Keep the original tickets or confirmations for important plans.'],
      ['Your content', 'Only use photos and text you have the right to save and share. Before sharing, check the recipient and the contents, especially photos and notes.'],
      ['Backups', 'Back up important records regularly. Before deleting Daybie, changing devices or clearing local data, make sure you have a working backup.'],
    ] as Entry[],
  },
  zh: {
    name: '啾啾倒数日',
    title: '啾啾倒数日 — 一本手帐风的倒数日',
    description: 'iPhone 上一本手帐风的倒数日。记下期待的日子，给未来的自己写信。',
    tagline: '一本手帐风的倒数日',
    intro: '翻翻月历，看看离下次旅行还有几天。也可以给未来的自己写封信，留到生日那天拆开。手帐保存在你的 iPhone 上，无需注册。',
    support: '技术支持',
    privacy: '隐私政策',
    terms: '用户协议',
    updated: '更新于 2026 年 12 月 12 日',
    contact: ['联系我们', `对本政策有疑问，请发邮件到 ${email}。`] as Entry,
    language: '语言',
    toDark: '切换到深色模式',
    toLight: '切换到浅色模式',
    backToTop: '回到顶部',
    pipAlt: '抱着带锁手帐和爱心钥匙的啾啾',
    notFound: { title: '页面不存在 — 啾啾倒数日', heading: '页面不存在', body: '这个页面可能已经搬走了。', home: '回到首页' },
    privacyEntries: [
      ['数据保存在何处', '日子、信件、照片封面、反馈草稿和设置都保存在本机，受系统数据保护。啾啾没有账号或自建云端同步服务。根据设备设置，系统备份可能包含这些记录。'],
      ['设备权限', '导入时会用到你允许访问的日程或联系人生日。照片封面来自你选择的图片。应用锁通过系统验证身份，啾啾不会取得面容或指纹数据。'],
      ['显示与分享', '通知和小组件可能在锁屏时显示日子信息。可以在隐私设置里隐藏内容。分享和导出由你发起，请妥善保管含有私人内容的文件。'],
      ['反馈与诊断信息', '意见反馈由你自己的邮件 App 寄出，啾啾会收到你的邮箱地址和信的内容。打开「附上诊断信息」时，还会带上应用与系统版本、设备型号、语言与时区、通知与显示设置、日子与信件的数量，以及运行日志。运行日志保存在本机，只保留最近 7 天，只记录操作和错误代码，不含日子、信件和照片的内容。'],
      ['删除记录', '删除的日子可以在「最近删除」里彻底清除。已导出或分享的副本需要到对应应用或文件位置另行删除。'],
      ['系统服务', '啾啾使用 iOS 提供的日历、通讯录、照片选择器、本地通知、小组件和设备身份验证。评分由 App Store 处理。'],
      ['分享与导出', '你选择的应用或文件位置会收到你分享的内容。发送之前，请确认对方的隐私设置。'],
      ['统计与广告', '应用没有接入第三方广告或统计 SDK。'],
    ] as Entry[],
    termsEntries: [
      ['记录与提醒', '你可以用啾啾倒数日记下日程，给未来的自己写信。提醒依赖系统通知和设备时间。重要行程请同时保留原始凭证。'],
      ['你的内容', '请只使用有权保存和分享的照片与文字。分享之前，请确认接收人和内容，尤其是照片和备注。'],
      ['保管与备份', '请定期备份重要记录。删除应用、更换设备或清除本地数据之前，请先确认备份可用。'],
    ] as Entry[],
  },
  ja: {
    name: 'Daybie',
    title: 'Daybie — 手帳のようなカウントダウン',
    description: 'iPhoneのための手帳のようなカウントダウンアプリ。楽しみな日を記録して、未来の自分に手紙を書こう。',
    tagline: '手帳のようなカウントダウン',
    intro: 'カレンダーをめくって、次の旅行まであと何日か数えたり、誕生日に開く手紙を未来の自分に書いたり。手帳はiPhoneに保存され、アカウント登録は不要です。',
    support: 'サポート',
    privacy: 'プライバシーポリシー',
    terms: '利用規約',
    updated: '2026年12月12日更新',
    contact: ['お問い合わせ', `このポリシーについてのご質問は ${email} までメールでお送りください。`] as Entry,
    language: '言語',
    toDark: 'ダークモードに切り替え',
    toLight: 'ライトモードに切り替え',
    backToTop: 'ページの先頭へ',
    pipAlt: '鍵付きの手帳とハートの鍵を持ったピピ',
    notFound: { title: 'ページが見つかりません — Daybie', heading: 'ページが見つかりません', body: 'このページは移動した可能性があります。', home: 'ホームに戻る' },
    privacyEntries: [
      ['データの保存先', '予定、手紙、表紙の写真、フィードバックの下書き、設定はこの端末に保存され、iOSのデータ保護が適用されます。Daybieにはアカウントや独自のクラウド同期サービスはありません。端末の設定によっては、システムのバックアップにこれらの記録が含まれます。'],
      ['端末のアクセス権限', '読み込み時にはアクセスを許可した予定や連絡先の誕生日を使います。表紙には選択した写真を使います。アプリロックはシステム認証を利用し、Daybieが顔や指紋のデータを取得することはありません。'],
      ['表示と共有', 'ロック画面の通知やウィジェットに予定が表示される場合があります。プライバシー設定で内容を隠せます。共有や書き出しはご自身の操作で行われます。個人情報を含むファイルは安全に保管してください。'],
      ['お便りと診断情報', 'お便りはご自身のメールアプリから送信され、Daybieはメールアドレスとお便りの内容を受け取ります。「診断情報を添える」をオンにすると、アプリとシステムのバージョン、機種、言語とタイムゾーン、通知と表示の設定、記録した日と手紙の件数、動作ログも含まれます。動作ログはこの端末に保存され、直近7日間の操作とエラーコードだけを記録します。記録した日や手紙、写真の内容は含まれません。'],
      ['記録の削除', '削除した予定は「最近削除した項目」から完全に削除できます。書き出しや共有で作成したコピーは、保存先のアプリやフォルダから別途削除してください。'],
      ['システムサービス', 'DaybieはiOSのカレンダー、連絡先、写真選択、ローカル通知、ウィジェット、端末認証を利用します。評価はApp Storeが処理します。'],
      ['共有と書き出し', '共有した内容は選択したアプリや保存先に渡ります。送信前に共有先のプライバシー設定をご確認ください。'],
      ['解析と広告', '第三者の広告SDKや解析SDKは使用していません。'],
    ] as Entry[],
    termsEntries: [
      ['記録とリマインダー', 'Daybieでは予定を記録し、未来の自分に手紙を書けます。リマインダーはシステム通知と端末の時刻に依存します。大切な予定のチケットや予約確認書は、原本も保管してください。'],
      ['コンテンツの取り扱い', '保存や共有の権利がある写真と文章だけを使ってください。共有前に宛先と内容、特に写真とメモをご確認ください。'],
      ['保管とバックアップ', '大切な記録は定期的にバックアップしてください。アプリの削除、機種変更、端末内のデータ消去の前に、バックアップが使えることをご確認ください。'],
    ] as Entry[],
  },
} satisfies Record<Lang, unknown>;
