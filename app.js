const appLinks = [
  { rel: 'apple-touch-icon', href: 'apple-touch-icon.jpg', sizes: '180x180' },
  { rel: 'icon', href: 'apple-touch-icon.jpg', type: 'image/jpeg' },
  { rel: 'manifest', href: 'manifest.webmanifest' }
];

appLinks.forEach((attrs) => {
  if (document.head.querySelector(`link[rel="${attrs.rel}"]`)) return;
  const link = document.createElement('link');
  Object.entries(attrs).forEach(([key, value]) => link.setAttribute(key, value));
  document.head.appendChild(link);
});

[
  ['apple-mobile-web-app-capable', 'yes'],
  ['apple-mobile-web-app-title', '永遠のセツナ'],
  ['mobile-web-app-capable', 'yes']
].forEach(([name, content]) => {
  if (document.head.querySelector(`meta[name="${name}"]`)) return;
  const meta = document.createElement('meta');
  meta.name = name;
  meta.content = content;
  document.head.appendChild(meta);
});

// ライブ情報はここだけ更新すれば、ホームと予定ページの両方に反映されます。
// status: 'published' = 詳細を公開 / 'unreleased' = 日付と本数だけ公開し、詳細は隠す。
// 未解禁予定は先に unreleased で登録し、公式解禁後に詳細を追記して published へ変更する。
// homeUntil は「ホームの次回ライブ候補から外す時刻」。特典会終了時刻を基本に設定。
const liveEvents = [
  { id: '2026-12-12-unreleased-1', status: 'unreleased', date: '2026-12-12', day: 'SAT', title: '未解禁', place: '', homeUntil: '2026-12-12T23:59:59+09:00' },
  { id: '2026-12-13-unreleased-1', status: 'unreleased', date: '2026-12-13', day: 'SUN', title: '未解禁', place: '', homeUntil: '2026-12-13T23:59:59+09:00' },
  { id: '2026-12-16-unreleased-1', status: 'unreleased', date: '2026-12-16', day: 'WED', title: '未解禁', place: '', homeUntil: '2026-12-16T23:59:59+09:00' },
  { id: '2026-12-18-unreleased-1', status: 'unreleased', date: '2026-12-18', day: 'FRI', title: '未解禁', place: '', homeUntil: '2026-12-18T23:59:59+09:00' },
  { id: '2026-12-19-unreleased-1', status: 'unreleased', date: '2026-12-19', day: 'SAT', title: '未解禁', place: '', homeUntil: '2026-12-19T23:59:59+09:00' },
  { id: '2026-12-19-unreleased-2', status: 'unreleased', date: '2026-12-19', day: 'SAT', title: '未解禁', place: '', homeUntil: '2026-12-19T23:59:59+09:00' },
  { id: '2026-12-20-unreleased-1', status: 'unreleased', date: '2026-12-20', day: 'SUN', title: '未解禁', place: '', homeUntil: '2026-12-20T23:59:59+09:00' },
  { id: '2026-12-22-unreleased-1', status: 'unreleased', date: '2026-12-22', day: 'TUE', title: '未解禁', place: '', homeUntil: '2026-12-22T23:59:59+09:00' },
  { id: '2026-12-25-unreleased-1', status: 'unreleased', date: '2026-12-25', day: 'FRI', title: '未解禁', place: '', homeUntil: '2026-12-25T23:59:59+09:00' },
  { id: '2026-12-27-unreleased-1', status: 'unreleased', date: '2026-12-27', day: 'SUN', title: '未解禁', place: '', homeUntil: '2026-12-27T23:59:59+09:00' },
  { id: '2026-12-12-idolsuki-christmas', status: 'published', date: '2026-12-12', day: 'SAT', title: 'アイドル好きで何がわるい Christmas', place: 'アメリカ村DROP', homeUntil: '2026-12-12T17:25:00+09:00', openStart: 'OPEN 15:20 / START 15:40', performance: '🎤 16:10–16:25 / 📸 16:35–17:25（並行C）', note: '優先 ¥2,500 / 一般 ¥1,500（ドリンク代別） / 販売 12/6 20:00〜12/12 15:40 / 特典会 VOXJAPAN 第1スタジオ / 整理番号順・エリア分けあり / 撮影可否は出演者へ確認・三脚等禁止 / 電話番号認証必須', ticket: 'https://ticketdive.com/event/IdolSukiDeNaniGaWarui1212', badge: 'LIVE' },
  { id: '2026-12-12-zanki-half', status: 'published', date: '2026-12-12', day: 'SAT', title: '残機、半分。', place: 'TMD hall', homeUntil: '2026-12-12T23:59:59+09:00', openStart: 'OPEN 10:00 / START 10:20', performance: '', note: '優先 ¥2,000 / 一般 ¥1,500（+1D） / 販売 12/6 21:00〜12/12 10:20 / エリア分けあり・整理番号順入場 / 撮影可否は出演者へ確認・三脚等禁止 / 電話番号認証必須', ticket: 'https://ticketdive.com/event/ZankiHalf1212', badge: 'LIVE' },
  { id: '2026-12-13-zanki-half', status: 'published', date: '2026-12-13', day: 'SUN', title: '残機、半分。', place: '心斎橋VARON', homeUntil: '2026-12-13T11:50:00+09:00', openStart: 'OPEN 08:05 / START 08:20', performance: '🎤 10:25–10:40 / 📸 11:00–11:50', note: '優先 ¥2,500 / 一般 ¥2,000（+1D） / チケット販売開始 12/4 19:00', ticket: 'https://ticketdive.com/event/ZankiHalf1213', badge: 'LIVE' },
  { id: '2026-12-05-idol-content-expo', status: 'published', date: '2026-12-05', day: 'SAT', title: 'IDOL CONTENT EXPO 初の大阪遠征公演〜後編〜', place: 'TSUTAYA EBISUBASHI', homeUntil: '2026-12-05T17:35:00+09:00', openStart: 'OPEN 10:15 / START 10:35', performance: '🎤 16:15–16:35 / 📸 16:40–17:35（A物販）', note: '前方 ¥3,000 / 一般 ¥2,500 / 当日各+¥500 / ドリンク代なし・再入場無料（入場制限あり） / 4階集合 / 撮影・録音・録画禁止 / 予約 11/27 23:00〜12/5 19:00', ticket: 'https://cloud-pass.jp/get/f491257f1bca0fcb7012af1e026488b61c7f5da70daba3211eeca0f7ce17e585', badge: 'LIVE' },
  { id: '2026-12-03-idolsuki-christmas', status: 'published', date: '2026-12-03', day: 'THU', title: 'アイドル好きで何がわるい Christmas', place: 'FANJ twice', homeUntil: '2026-12-03T18:30:00+09:00', openStart: 'OPEN 17:00 / START 17:20', performance: '🎤 17:20–17:35 / 📸 17:40–18:30（並行A）', note: '優先 ¥2,000（+1D） / 一般 ¥0（+2D）', ticket: 'https://ticketdive.com/event/IdolSukiNanigaWarui1203', badge: 'LIVE' },
  { id: '2026-12-03-next-fanfare', status: 'published', date: '2026-12-03', day: 'THU', title: 'NEXT FANFARE!!', place: 'Live Bar BK', homeUntil: '2026-12-03T21:50:00+09:00', openStart: 'OPEN 19:00 / START 19:20', performance: '🎤 19:40–20:00 / 📸 20:50–21:50', note: '予約 ¥1,300 / 当日 ¥2,300（+1D） / 予約開始 12/2 12:30', ticket: 'https://tiget.net/events/543829', badge: 'LIVE' },
  { id: '2026-12-06-spark-winter', status: 'published', date: '2026-12-06', day: 'SUN', title: 'SPARK 2026 -秋葉原冬祭- DAY2', place: 'SOUNDNOTE AKIHABARA', homeUntil: '2026-12-06T21:20:00+09:00', openStart: 'OPEN 09:00 / START 09:30', performance: '🎤 19:40–19:55 / 📸 20:20–21:20（ミーティングスペースAP秋葉原・27番）', note: '初の東京遠征 / VIP ¥15,000 / 一般 ¥4,000（各+1D） / 全会場前方エリアあり / 開場・開演時間は変更の可能性あり', ticket: 'https://ticketdive.com/event/SPARK2026_winter', badge: '重要LIVE' },
  { id: '2026-11-07-otobal-fes-minatomachi', status: 'published', date: '2026-11-07', day: 'SAT', title: 'オトバルFes! @湊町リバープレイス', place: '湊町リバープレイス', homeUntil: '2026-11-07T20:50:00+09:00', openStart: '', performance: '🎤 19:05–19:20 / 📸 19:50–20:50', note: '観覧無料 / カメラ撮影パス ¥1,000 / スマホ撮影無料 / 声出し・コール・大きなクラップ禁止', ticket: '', badge: 'LIVE' },
  { id: '2026-11-08-parallel-world', status: 'published', date: '2026-11-08', day: 'SUN', title: 'Parallel World 11.08', place: 'Bigtwin Diner SHOVEL', homeUntil: '2026-11-08T13:40:00+09:00', openStart: 'OPEN 11:00 / START 11:20', performance: '🎤 12:20–12:40 / 📸 12:40–13:40', note: '前方 ¥1,500 / 一般 ¥500 / 当日各 +¥500 / 別途1D ¥600 / チケット発売 11/06 21:30〜・販売期限 11/08 11:19', ticket: 'https://ticketdive.com/event/wUvT6Yq83EZUzM52436O', badge: 'LIVE' },
  { id: '2026-11-08-idol-tribe-spaworld', status: 'published', date: '2026-11-08', day: 'SUN', title: 'IDOL TRIBE', place: 'スパワールド', homeUntil: '2026-11-08T17:25:00+09:00', openStart: '', performance: '🎤 16:00–16:20 / 📸 16:25–17:25', note: '観覧無料 / 前方エリア（ブロック別）¥1,000 / 撮影PASS ¥1,000 / 応援ブレスレット ¥1,000 / 撮影PASSは14:00〜販売開始・撮影にはPASSが必要', ticket: '', badge: 'LIVE' },
  { id: '2026-11-14-osu-fes', status: 'published', date: '2026-11-14', day: 'SAT', title: '押忍フェス', place: '湊町リバープレイス', homeUntil: '2026-11-14T23:59:59+09:00', openStart: 'START 10:45', performance: '🎤 13:35–13:50 / 📸 14:00–15:00', note: '観覧無料 / 優先エリア観覧 ¥1,000 / 撮影チケット ¥1,000 / 推すチケット ¥1,000（推しからのサイン入り色紙プレゼント） / スマホ撮影無料', ticket: 'https://timetreeapp.com/public_calendars/setsuna/events/3094305737238317253', badge: 'LIVE' },
  { id: '2026-12-09-ella-birthday', status: 'published', date: '2026-12-09', day: 'WED', title: 'ELLA生誕祭2026', place: '心斎橋SUNHALL', homeUntil: '2026-12-09T23:59:59+09:00', openStart: 'OPEN 17:50 / START 18:20', performance: '', note: '優先 ¥2,000 / 一般 ¥500（各+1D） / エターナルスタンプ：優先お目当て3ポイント・一般お目当て2ポイント / チケット発売 11/11 20:00〜 / 出演・特典会時間未発表', ticket: 'https://tiget.net/events/537649', image: 'ellaseitan.png', badge: '重要LIVE' },
  { id: '2026-11-15-show-in-osaka', status: 'published', date: '2026-11-15', day: 'SUN', title: 'SHOW IN OSAKA', place: 'Live Bar BK', homeUntil: '2026-11-15T23:59:59+09:00', openStart: 'OPEN 09:30 / START 09:50', performance: '🎤 10:05–10:20 / 📸 10:55–11:55', note: '予約 ¥1,500 / 当日 ¥2,500（各+1D）', ticket: 'https://ticketdive.com/event/SIO1115_1', badge: 'LIVE' },
  { id: '2026-11-15-feel', status: 'published', date: '2026-11-15', day: 'SUN', title: 'FEEL', place: 'Live Bar BK', homeUntil: '2026-11-15T23:59:59+09:00', openStart: 'OPEN 15:20 / START 15:40', performance: '🎤 15:40–16:00 / 📸 17:05–18:05', note: '予約 ¥1,500 / 当日 ¥2,500（各+1D） / チケット販売 11/13 22:00〜11/15 15:40', ticket: 'https://t-dv.com/FEEL1115_1', badge: 'LIVE' },
  { id: '2026-11-17-show-in-osaka', status: 'published', date: '2026-11-17', day: 'TUE', title: 'SHOW IN OSAKA', place: 'Live Bar BK', homeUntil: '2026-11-17T23:59:59+09:00', openStart: '', performance: '🎤 19:20–19:40 / 📸 21:00–22:00', note: '予約 ¥1,500 / 当日 ¥2,500（各+1D） / チケット販売 11/12 22:00〜11/17 19:20', ticket: 'https://t-dv.com/LBBK1117', badge: 'LIVE' },
  { id: '2026-11-18-sclive', status: 'published', date: '2026-11-18', day: 'WED', title: 'SCLIVE', place: 'FANJ twice', homeUntil: '2026-11-18T18:25:00+09:00', openStart: 'OPEN 17:00 / START 17:15', performance: '🎤 17:15–17:30 / 📸 17:35–18:25', note: '優先 ¥2,500 / 一般 ¥1,000（+1D）', ticket: 'https://ticketdive.com/event/SCLIVE261118', badge: 'LIVE' },
  { id: '2026-11-21-idol-keshiki', status: 'published', date: '2026-11-21', day: 'SAT', title: 'アイドル景色', place: 'ナンバーゲート', homeUntil: '2026-11-21T23:59:59+09:00', openStart: 'OPEN 12:40 / START 13:00', performance: '🎤 15:25–15:45 / 📸 15:50–16:50（5F第3スタジオ）', note: '一般 ¥2,000 / 入場時1D必須 / 一般販売 11/07 21:00〜', ticket: 'https://ticketdive.com/event/AD1121', badge: 'LIVE' },
  { id: '2026-11-21-idol-tribe-spaworld', status: 'published', date: '2026-11-21', day: 'SAT', title: 'IDOL TRIBE', place: 'スパワールド', homeUntil: '2026-11-21T14:15:00+09:00', openStart: 'START 12:30', performance: '🎤 12:50–13:10 / 📸 13:15–14:15', note: '観覧無料 / 前方エリア・撮影PASS・応援ブレスレット各 ¥1,000 / ブロックごとに前方エリア・撮影PASSが異なる / 撮影PASS購入者は各特典会前のサイン色紙プレゼント抽選会に参加可能', ticket: '', badge: 'LIVE' },
  { id: '2026-11-22-idol-suki-de-nani-ga-warui', status: 'published', date: '2026-11-22', day: 'SUN', title: 'アイドル好きで何がわるい', place: 'TMDホール', homeUntil: '2026-11-22T23:59:59+09:00', openStart: 'OPEN 16:30 / START 16:45', performance: '🎤 21:10–21:25 / 📸 21:40–22:30', note: '優先 ¥1,500 / 一般 ¥1,000', ticket: 'https://ticketdive.com/event/IdolSukiDeNaniGaWarui1122', badge: 'LIVE' },
  { id: '2026-11-26-sclive', status: 'published', date: '2026-11-26', day: 'THU', title: 'SCLIVE', place: 'Yogibo HOLY MOUNTAIN', homeUntil: '2026-11-26T20:20:00+09:00', openStart: 'OPEN 17:10 / START 17:30', performance: '🎤 18:30–18:45 / 📸 19:30–20:20', note: '優先 ¥2,500 / 一般 ¥1,000（+1D） / 予約期間 11/14 21:00〜11/26 17:30', ticket: 'https://t-dv.com/SCLIVE1126', badge: 'LIVE' },
  { id: '2026-11-28-hattori-de-live', status: 'published', date: '2026-11-28', day: 'SAT', title: 'Hattori de Live', place: '服部緑地野外音楽堂', homeUntil: '2026-11-28T16:15:00+09:00', openStart: 'OPEN 11:30 / START 12:00', performance: '🎤 14:45–15:05 / 📸 15:15–16:15', note: '前方 ¥4,000 / 一般 ¥2,000（入場時別途1D必須）', ticket: 'https://t-dv.com/hattori1128', badge: 'LIVE' },
  { id: '2026-11-29-mirai-kakumei-1', status: 'published', date: '2026-11-29', day: 'SUN', title: '未来革命 ①', place: '心斎橋VARON', homeUntil: '2026-11-29T10:45:00+09:00', openStart: 'OPEN 08:30 / START 08:45', performance: '🎤 09:15–09:30 / 📸 09:45–10:45', note: '優先 ¥2,500 / 一般 ¥2,000（+1D）', ticket: 'https://ticketdive.com/event/MiraiKakumei1129', badge: 'LIVE' },
  { id: '2026-11-29-mirai-kakumei-2', status: 'published', date: '2026-11-29', day: 'SUN', title: '未来革命 ②', place: '心斎橋VARON', homeUntil: '2026-11-29T16:50:00+09:00', openStart: 'OPEN 08:30 / START 08:45', performance: '🎤 15:20–15:35 / 📸 15:50–16:50', note: '優先 ¥2,500 / 一般 ¥2,000（+1D）', ticket: 'https://ticketdive.com/event/MiraiKakumei1129', badge: 'LIVE' },
  {
    id: '2026-11-03-akashi-niku-festa', status: 'published',
    date: '2026-11-03', day: 'TUE', homeUntil: '2026-11-03T13:05:00+09:00',
    title: '第17回 明石肉フェスタ', place: '明石公園 西芝生広場（兵庫県）',
    openStart: '', performance: '🎤 11:40–12:00 / 📸 12:05–13:05',
    note: '入場無料（イベントはチケット制）',
    ticket: 'https://timetreeapp.com/public_calendars/setsuna/events/3071829018325747750', badge: 'LIVE'
  },
  {
    id: '2026-09-09-show-in-osaka', status: 'published',
    date: '2026-09-09', day: 'WED', homeUntil: '2026-09-09T21:00:00+09:00',
    title: 'SHOW IN OSAKA', place: 'Live Bar BK',
    openStart: 'OPEN 18:20 / START 18:40', performance: '🎤 19:00–19:20 / 📸 20:00–21:00',
    note: '予約 ¥1,500 / 当日 ¥2,500（+1D）', ticket: 'https://ticketdive.com/event/SIO0909', badge: 'LIVE'
  },
  {
    id: '2026-09-12-mibu-birthday', status: 'published',
    date: '2026-09-12', day: 'SAT', homeUntil: '2026-09-12T23:59:59+09:00',
    title: 'ミブ生誕祭 ～壬生乱舞2026～', place: 'SOUNDNOTE OSAKA',
    openStart: 'OPEN 18:00 / START 18:30', performance: '', note: '',
    ticket: 'https://tiget.net/events/495969', badge: '重要LIVE'
  },
  {
    id: '2026-09-13-show-in-osaka', status: 'published',
    date: '2026-09-13', day: 'SUN', homeUntil: '2026-09-13T15:30:00+09:00',
    title: 'SHOW IN OSAKA', place: 'Live Bar BK',
    openStart: 'OPEN 12:30 / START 12:45', performance: '🎤 13:05–13:25 / 📸 14:30–15:30',
    note: '予約 ¥1,500 / 当日 ¥2,500（+1D）', ticket: 'https://ticketdive.com/event/SIO0913', badge: 'LIVE'
  },

  // ===== 未解禁予定：日付と本数だけ表示。内部の場所・仮タイトルは画面に出さない =====
  { id: '2026-09-13-unreleased-osaka-1', status: 'unreleased', date: '2026-09-13', day: 'SUN', title: '大阪【未解禁】', place: '', homeUntil: '2026-09-13T23:59:59+09:00' },
  { id: '2026-09-13-unreleased-osaka-2', status: 'unreleased', date: '2026-09-13', day: 'SUN', title: '大阪【未解禁】', place: '', homeUntil: '2026-09-13T23:59:59+09:00' },
  {
    id: '2026-09-17-show-in-osaka', status: 'published',
    date: '2026-09-17', day: 'THU', homeUntil: '2026-09-17T21:30:00+09:00',
    title: 'SHOW IN OSAKA', place: 'Live Bar BK',
    openStart: 'OPEN 18:30 / START 18:50', performance: '🎤 20:10–20:30 / 📸 20:30–21:30',
    note: '予約 ¥1,500 / 当日 ¥2,500（+1D）', ticket: 'https://ticketdive.com/event/SIO0917', badge: 'LIVE'
  },
  {
    id: '2026-09-19-idol-tribe', status: 'published',
    date: '2026-09-19', day: 'SAT', homeUntil: '2026-09-19T21:00:00+09:00',
    title: 'IDOL TRIBE', place: 'ドン・キホーテ梅田本店',
    openStart: 'START 16:30', performance: '🎤 18:50–19:10 / 📸 20:00–21:00',
    note: '観覧無料 / 撮影PASS ¥1,000 / 応援ブレスレット ¥1,000 / ※ミブはお休み', ticket: '', badge: 'LIVE'
  },
  {
    id: '2026-09-19-osu-festival', status: 'published',
    date: '2026-09-19', day: 'SAT', homeUntil: '2026-09-19T16:30:00+09:00',
    title: 'OSU FESTIVAL', place: '湊町リバープレイス プラザ1',
    openStart: 'START 11:10', performance: '🎤 15:00–15:20 / 📸 15:30–16:30',
    note: '観覧無料 / 撮影PASS ¥1,000 / 優先エリア ¥1,000 / 応援チケット ¥1,000 / ※ミブはお休み', ticket: '', badge: 'LIVE'
  },
  {
    id: '2026-09-20-idol-cascade', status: 'published',
    date: '2026-09-20', day: 'SUN', homeUntil: '2026-09-20T18:25:00+09:00',
    title: 'IDOL CASCADE ～読書の秋 SP～', place: 'スパワールド 正面玄関横',
    openStart: '開場 10:00 / 開演 10:20', performance: '🎤 17:00–17:20 / 📸 17:25–18:25',
    note: '観覧無料 / 撮影PASS ¥1,000 / 優先エリア ¥1,000', ticket: '', badge: 'LIVE'
  },
  {
    id: '2026-09-22-fukuoka-idol-party', status: 'published',
    date: '2026-09-22', day: 'TUE', homeUntil: '2026-09-22T20:30:00+09:00',
    title: 'FUKUOKA IDOL PARTY', place: 'スカラエスパシオ',
    openStart: 'OPEN 13:30 / START 13:50', performance: '🎤 15:20–15:40 / 📸 15:50–16:40（並行B） / 🎤 18:45–19:10 / 📸 19:40–20:30（終演後物販）',
    note: '前方 ¥4,000 / 通常 ¥2,000 / 当日 +¥1,000 / 各+1D / 初福岡遠征・1枚のチケットで2回出演', ticket: 'https://ticketdive.com/event/FK0922', badge: 'LIVE'
  },
  {
    id: '2026-09-23-spark-2026', status: 'published',
    date: '2026-09-23', day: 'WED', homeUntil: '2026-09-23T23:59:59+09:00',
    title: 'SPARK 2026 in YAMANAKAKO', place: '山中湖交流プラザきらら（山梨県）',
    openStart: 'OPEN 9:00 / START 10:00', performance: '🎪 YANAGI / 🎤 12:50–13:05 / 📸 特典会時間未定',
    note: 'SPARKチケット ¥30,000 / 一般チケット ¥7,500 / お目当て特典：3セツナポイント付与・チェキ1枚無料',
    ticket: 'https://ticketdive.com/event/spark2026yamanakako', badge: '重要LIVE'
  },
  {
    id: '2026-09-26-show-in-osaka-1', status: 'published',
    date: '2026-09-26', day: 'SAT', homeUntil: '2026-09-26T12:40:00+09:00',
    title: 'SHOW IN OSAKA', place: 'Live Bar BK',
    openStart: '', performance: '🎤 11:20–11:40 / 📸 11:40–12:40',
    note: '予約 ¥1,500 / 当日 ¥2,500（+1D）',
    ticket: 'https://ticketdive.com/event/SIO0926_1', badge: 'LIVE'
  },
  {
    id: '2026-09-26-idol-tribe', status: 'published',
    date: '2026-09-26', day: 'SAT', homeUntil: '2026-09-26T15:15:00+09:00',
    title: 'IDOL TRIBE', place: 'うえほんまちハイハイタウン',
    openStart: 'START 13:30', performance: '🎤 13:50–14:10 / 📸 14:15–15:15（並行物販B）',
    note: '観覧無料 / 撮影PASS ¥1,000 / 前方エリア ¥1,000 / 応援ブレスレット ¥1,000',
    ticket: '', badge: 'LIVE'
  },
  {
    id: '2026-09-26-show-in-osaka', status: 'published',
    date: '2026-09-26', day: 'SAT', homeUntil: '2026-09-26T18:40:00+09:00',
    title: 'SHOW IN OSAKA', place: 'Live Bar BK',
    openStart: 'OPEN 16:00 / START 16:20', performance: '🎤 17:20–17:40 / 📸 17:40–18:40',
    note: '予約 ¥1,500 / 当日 ¥2,500（+1D）',
    ticket: 'https://ticketdive.com/event/SIO0926_3', badge: 'LIVE'
  },
  {
    id: '2026-09-27-redsunday', status: 'published',
    date: '2026-09-27', day: 'SUN', homeUntil: '2026-09-27T11:05:00+09:00',
    title: 'REDSUNDAY', place: '北堀江club vijon',
    openStart: '', performance: '🎤 9:50–10:05 / 📸 10:15–11:05',
    note: '予約 ¥2,000（+1D）',
    ticket: 'https://ticketdive.com/event/REDSUNDAY_260927', badge: 'LIVE'
  },
  {
    id: '2026-09-28-sclive', status: 'published',
    date: '2026-09-28', day: 'MON', homeUntil: '2026-09-28T19:05:00+09:00',
    title: 'SCLIVE', place: '梅田 BANGBOO',
    openStart: 'OPEN 16:30 / START 16:45', performance: '🎤 17:30–17:45 / 📸 18:05–19:05',
    note: '優先 ¥2,500 / 一般 ¥1,000 / 女性 ¥500（+1D）',
    ticket: 'https://ticketdive.com/event/JrdyLk1fwCVeK9', badge: 'LIVE'
  },

  {
    id: '2026-10-03-utan-birthday', status: 'published',
    date: '2026-10-03', day: 'SAT', homeUntil: '2026-10-03T23:59:59+09:00',
    title: 'うーたん生誕祭「きらめき魔法少女うーたん降臨っ♡」', place: 'Pollux Theater',
    openStart: 'OPEN 18:10 / START 18:30', performance: '', note: '',
    ticket: 'https://tiget.net/events/503695', badge: '重要LIVE'
  },
  {
    id: '2026-10-04-osu-festival', status: 'published',
    date: '2026-10-04', day: 'SUN', homeUntil: '2026-10-04T23:59:59+09:00',
    title: '押忍フェス', place: '湊町リバープレイス プラザ1',
    openStart: 'START 11:30', performance: '🎤 11:30–11:55 / 📸 12:05–13:05',
    note: '観覧無料 / 撮影チケット ¥1,000（要返却・スマホ撮影無料） / 優先エリア観覧チケット ¥1,000 / 推すチケット ¥1,000（推しからのサイン入り色紙プレゼント）',
    ticket: '', badge: 'LIVE'
  },
  {
    id: '2026-10-04-idol-cascade', status: 'published',
    date: '2026-10-04', day: 'SUN', homeUntil: '2026-10-04T18:25:00+09:00',
    title: 'IDOL CASCADE ～食欲の秋 SP～', place: 'スパワールド',
    openStart: '', performance: '🎤 17:00–17:20 / 📸 17:25–18:25',
    note: '観覧無料 / 撮影パス ¥1,000 / 優先エリア ¥1,000（開場時から発売）', ticket: '', badge: 'LIVE'
  },
  {
    id: '2026-10-04-idol-tribe', status: 'published',
    date: '2026-10-04', day: 'SUN', homeUntil: '2026-10-04T15:35:00+09:00',
    title: 'IDOL TRIBE', place: 'うえほんまちハイハイタウン',
    openStart: 'START 13:30', performance: '🎤 14:10–14:30 / 📸 14:35–15:35',
    note: '観覧無料 / 撮影PASS ¥1,000 / 前方エリア ¥1,000 / 応援ブレスレット ¥1,000',
    ticket: '', badge: 'LIVE'
  },
  {
    id: '2026-10-09-rrr', status: 'published',
    date: '2026-10-09', day: 'FRI', homeUntil: '2026-10-09T20:50:00+09:00',
    title: 'RRR', place: 'FANJ twice',
    openStart: 'OPEN 18:40 / START 19:00', performance: '🎤 19:20–19:40 / 📸 19:50–20:50',
    note: '優先 ¥2,000 / 一般 ¥1,000（+1D）',
    ticket: 'https://ticketdive.com/event/RRR261009', badge: 'LIVE'
  },
  {
    id: '2026-10-10-show-in-osaka-afternoon', status: 'published',
    date: '2026-10-10', day: 'SAT', homeUntil: '2026-10-10T15:40:00+09:00',
    title: 'SHOW IN OSAKA', place: 'Live Bar BK',
    openStart: 'OPEN 13:00 / START 13:20', performance: '🎤 14:00–14:20 / 📸 14:40–15:40',
    note: '予約 ¥1,500 / 当日 ¥2,500（+1D）',
    ticket: 'https://ticketdive.com/event/SIO1010_2', badge: 'LIVE'
  },
  {
    id: '2026-10-10-show-in-osaka', status: 'published',
    date: '2026-10-10', day: 'SAT', homeUntil: '2026-10-10T18:45:00+09:00',
    title: 'SHOW IN OSAKA', place: 'Live Bar BK',
    openStart: 'OPEN 16:00 / START 16:20', performance: '🎤 16:20–16:40 / 📸 17:45–18:45',
    note: '予約 ¥1,500 / 当日 ¥2,500（+1D）',
    ticket: 'https://ticketdive.com/event/SIO1010_3', badge: 'LIVE'
  },
  {
    id: '2026-10-11-otohare-fes-80', status: 'published',
    date: '2026-10-11', day: 'SUN', homeUntil: '2026-10-11T13:50:00+09:00',
    title: 'オトハレFes! #80', place: '湊町リバープレイス',
    openStart: 'OPEN 11:50 / START 12:05', performance: '🎤 12:35–12:50 / 📸 12:50–13:50（並行C）',
    note: '観覧無料 / 優先エリア ¥1,000（2〜8段目） / カメラ撮影パス ¥1,000（3段目以降・三脚も3段目以降） / スマートフォン撮影無料 / 応援グッズ（オンラインブロマイド）¥1,000 / クラップ禁止',
    ticket: 'https://tiget.net/events/529529', badge: 'LIVE'
  },
  {
    id: '2026-10-11-super-lovely-sp', status: 'published',
    date: '2026-10-11', day: 'SUN', homeUntil: '2026-10-11T18:25:00+09:00',
    title: '超！Lovely SP', place: 'G8 ナンバーゲート',
    openStart: '', performance: '🎤 16:45–17:00 / 📸 17:25–18:25',
    note: '前方エリア ¥3,000 / 一般 ¥1,000 / 当日 +¥1,000（+1DRINK ¥600）', ticket: 'https://ticketdive.com/event/SLSP_1011', badge: 'LIVE'
  },

  {
    id: '2026-10-12-idol-tribe-spaworld', status: 'published',
    date: '2026-10-12', day: 'MON', homeUntil: '2026-10-12T15:55:00+09:00',
    title: 'IDOL TRIBE', place: 'スパワールド',
    openStart: 'START 13:30', performance: '🎤 14:30–14:50 / 📸 14:55–15:55（並行物販A）',
    note: '観覧無料 / 撮影PASS ¥1,000 / 前方エリア ¥1,000 / 応援ブレスレット ¥1,000 / ブロックごとに前方エリア・撮影PASSが異なります',
    ticket: '', badge: 'LIVE'
  },
  {
    id: '2026-10-13-dadada', status: 'published',
    date: '2026-10-13', day: 'TUE', homeUntil: '2026-10-13T19:20:00+09:00',
    title: 'DaDaDa', place: 'アメリカ村DROP',
    openStart: 'OPEN 18:20 / START 18:40', performance: '📸 18:20–18:50（ライブ前特典会） / 🎤 19:00–19:20',
    note: '優先 ¥2,000 / 一般 ¥1,000（+1D） / 🎁 お目当て特典：囲み写メ',
    ticket: 'https://ticketdive.com/event/DaDaDa1013', badge: 'LIVE'
  },
  {
    id: '2026-10-14-parallel-world', status: 'published',
    date: '2026-10-14', day: 'WED', homeUntil: '2026-10-14T22:15:00+09:00',
    title: '絆（キズナ）presents Parallel World', place: 'Banana Hall',
    openStart: 'OPEN 18:40 / START 19:00', performance: '🎤 19:25–19:50 / 📸 21:15–22:15',
    note: '前方 ¥3,000 / 一般 ¥0（+1D ¥600） / 🎁 お目当て特典：20秒写メ撮り放題',
    ticket: 'https://livepocket.jp/e/sxz3x', badge: 'LIVE'
  },
  {
    id: '2026-10-16-ebisubashi-idol-live-vol5', status: 'published',
    date: '2026-10-16', day: 'FRI', homeUntil: '2026-10-16T20:10:00+09:00',
    title: 'EBISUBASHI IDOL LIVE VOL.5', place: 'TSUTAYA EBISUBASHI イベントスペース',
    openStart: 'OPEN 18:00 / START 18:30', performance: '🎤 18:30–18:50 / 📸 19:10–20:10（5F エスカレーター横）',
    note: '優先エリア ¥2,500（当日 ¥3,000） / 一般エリア ¥1,000（当日 ¥1,500） / 撮影チケット前方 ¥4,000（当日 ¥4,500） / 撮影チケット後方 ¥2,000（当日 ¥2,500） / 税込 / 永遠のセツナお目当てで1セツナポイントプレゼント',
    ticket: 'https://cloud-pass.jp/get/bfda3c072e5a7f4c5d00580b34edb1ca41019c0df0413560796fcf187f8e8f86', badge: '重要LIVE'
  },
  {
    id: '2026-10-17-osu-festival', status: 'published',
    date: '2026-10-17', day: 'SAT', homeUntil: '2026-10-17T13:20:00+09:00',
    title: '押忍フェス', place: '湊町リバープレイス',
    openStart: 'START 10:30', performance: '🎤 11:55–12:10 / 📸 12:20–13:20',
    note: '観覧無料 / 撮影チケット ¥1,000 / 優先エリア観覧チケット ¥1,000 / 推すチケット ¥1,000',
    ticket: '', badge: 'LIVE'
  },
  {
    id: '2026-10-17-idol-tribe-uehonmachi', status: 'published',
    date: '2026-10-17', day: 'SAT', homeUntil: '2026-10-17T17:05:00+09:00',
    title: 'IDOL TRIBE', place: 'うえほんまちハイハイタウン',
    openStart: 'START 14:20', performance: '🎤 15:40–16:00 / 📸 16:05–17:05',
    note: '観覧無料 / 撮影PASS ¥1,000 / 前方PASS ¥1,000 / ※PASSはブロック毎に異なります',
    ticket: '', badge: 'LIVE'
  },
  {
    id: '2026-10-17-dinner-and-live', status: 'published',
    date: '2026-10-17', day: 'SAT', homeUntil: '2026-10-17T22:30:00+09:00',
    title: 'DINNER and LIVE!!', place: 'Live Bar BK',
    openStart: '', performance: '🎤 21:05–21:25 / 📸 21:30–22:30',
    note: '予約 ¥3,000 / 当日 ¥4,000（カレー1皿・1D込み）',
    ticket: 'https://ticketdive.com/event/DINNER1017', badge: 'LIVE'
  },
  {
    id: '2026-10-18-shippu-street-festa', status: 'published',
    date: '2026-10-18', day: 'SUN', homeUntil: '2026-10-18T18:30:00+09:00',
    title: '疾風 特別編 野外フリーライブ feat. STREET FESTA', place: 'SPAWORLD HOTEL&RESORT 入館前ピロティスペース',
    openStart: '開催 12:00–18:30（OPEN / START 未発表）', performance: '🎤 14:25–14:45（2部） / 📸 14:50–15:50',
    note: '観覧無料 / 撮影パス 各部 ¥1,000 / 優先エリア 各部 ¥1,000 / 撮影パスなしのスマホ・カメラ撮影は禁止',
    ticket: '', badge: 'LIVE'
  },
  {
    id: '2026-10-18-furumax-vol1', status: 'published',
    date: '2026-10-18', day: 'SUN', homeUntil: '2026-10-18T12:45:00+09:00',
    title: 'ふるまっくす vol.1', place: '北堀江club vijon',
    openStart: '', performance: '🎤 11:20–11:40 / 📸 11:45–12:45',
    note: '優先 ¥2,000 / 一般 ¥1,000（各+1D）',
    ticket: 'https://tiget.net/events/531454', badge: 'LIVE'
  },
  {
    id: '2026-10-21-idol-suki-de-nani-ga-warui', status: 'published',
    date: '2026-10-21', day: 'WED', homeUntil: '2026-10-21T19:45:00+09:00',
    title: 'アイドル好きで何がわるい', place: 'FANJ twice',
    openStart: 'OPEN 17:45 / START 18:00', performance: '🎤 18:20–18:40 / 📸 18:45–19:45',
    note: '優先 ¥2,000 / 一般 ¥1,000（+1D）', ticket: 'https://t-dv.com/IdolSuki10121', badge: 'LIVE'
  },
  {
    id: '2026-10-21-dadada', status: 'published',
    date: '2026-10-21', day: 'WED', homeUntil: '2026-10-21T21:50:00+09:00',
    title: 'DaDaDa', place: 'OSAKA MUSE',
    openStart: 'OPEN 17:45 / START 18:00', performance: '🎤 20:00–20:20 / 📸 20:50–21:50',
    note: '優先 ¥2,000 / 一般 ¥1,000',
    ticket: 'https://ticketdive.com/event/DaDaDa1021', badge: 'LIVE'
  },
  {
    id: '2026-11-30-vivid-sound-circuit-1', status: 'published',
    date: '2026-11-30', day: 'MON', homeUntil: '2026-11-30T14:45:00+09:00',
    title: 'VIVID SOUND CIRCUIT ①', place: 'アメリカ村BEYOND',
    openStart: 'OPEN 12:00 / START 13:00', performance: '🎤 13:15–13:35 / 📸 13:45–14:45（特典会H）',
    note: '優先 ¥3,000 / 一般 ¥0 / 別途1D ¥700 / 先行抽選 10/6 22:00〜10/20 22:00 / 一般販売 10/21 20:00〜11/30 20:30',
    ticket: 'https://ticketdive.com/event/VIVIDSOUNDCIRCUIT1130', badge: '重要LIVE'
  },
  {
    id: '2026-11-30-vivid-sound-circuit-2', status: 'published',
    date: '2026-11-30', day: 'MON', homeUntil: '2026-11-30T19:25:00+09:00',
    title: 'VIVID SOUND CIRCUIT ②', place: 'AtlantiQs',
    openStart: 'OPEN 12:00 / START 13:00', performance: '🎤 17:55–18:15 / 📸 18:25–19:25（特典会12）',
    note: '優先 ¥3,000 / 一般 ¥0 / 別途1D ¥700 / 先行抽選 10/6 22:00〜10/20 22:00 / 一般販売 10/21 20:00〜11/30 20:30',
    ticket: 'https://ticketdive.com/event/VIVIDSOUNDCIRCUIT1130', badge: '重要LIVE'
  },
  {
    id: '2026-10-22-idol-tribe', status: 'published',
    date: '2026-10-22', day: 'THU', homeUntil: '2026-10-22T20:25:00+09:00',
    title: 'IDOL TRIBE', place: '心斎橋VARON',
    openStart: 'OPEN 17:00 / START 17:20', performance: '🎤 19:00–19:20 / 📸 19:25–20:25（並行物販C）',
    note: '一般 前売 ¥1,000 / 前方 前売 ¥2,000 / 当日各+¥500 / 別途2D / 公式Xフォロー＆告知RPで各チケット¥500キャッシュバック / 特別衣装day・特別衣装日限定20秒写メ取り放題 ¥2,000',
    ticket: 'https://tiget.net/events/529761', badge: 'LIVE'
  },
  {
    id: '2026-10-24-yoru-no-shinsekai', status: 'published',
    date: '2026-10-24', day: 'SAT', homeUntil: '2026-10-24T21:20:00+09:00',
    title: '夜の新世界でライブやりまんねん！', place: 'TMDホール',
    openStart: 'OPEN 16:00 / START 16:30',
    performance: '🎤 19:35–19:55 / 📸 20:20–21:20（終演後C）',
    note: '前方 ¥1,500 / 一般 ¥500 / 当日各+¥500 / 各1D別途 / 🎁 来場者全員におつまみプレゼント',
    ticket: 'https://ticketdive.com/event/tmd1024_2', badge: 'LIVE'
  },
  {
    id: '2026-10-24-idol-tribe-donki', status: 'published',
    date: '2026-10-24', day: 'SAT', homeUntil: '2026-10-24T17:55:00+09:00',
    title: 'IDOL TRIBE', place: 'ドン・キホーテ梅田本店',
    openStart: 'START 13:00',
    performance: '🎤 16:20–16:35 / 📸 16:55–17:55',
    note: '観覧無料 / 撮影PASS ¥1,000',
    ticket: '', badge: 'LIVE'
  },
  {
    id: '2026-10-25-idol-tribe-spaworld', status: 'published',
    date: '2026-10-25', day: 'SUN', homeUntil: '2026-10-25T16:25:00+09:00',
    title: 'IDOL TRIBE', place: 'スパワールド',
    openStart: '',
    performance: '🎤 15:00–15:20（Aブロック） / 📸 15:25–16:25（並行物販A）',
    note: '観覧無料 / 撮影PASS ¥1,000 / 前方エリア ¥1,000（ブロックごとに必要） / 応援ブレスレット ¥1,000',
    ticket: '', badge: 'LIVE'
  },
  {
    id: '2026-10-25-osaka-honey-wave', status: 'published',
    date: '2026-10-25', day: 'SUN', homeUntil: '2026-10-25T19:40:00+09:00',
    title: 'OSAKA HONEY WAVE', place: 'PANHEAD GROOVE',
    openStart: 'OPEN 10:00 / START 10:20',
    performance: '① 🎤 11:05–11:20 / 📸 11:30–12:30　② 🎤 18:10–18:30 / 📸 18:40–19:40',
    note: '同一イベントで2回出演 / 優先 ¥2,500 / 一般 ¥2,000（別途1D）',
    ticket: 'https://ticketdive.com/event/OSAKAHONEYWAVE1025', badge: 'LIVE'
  },
  {
    id: '2026-10-26-being-an-idol-fan', status: 'published',
    date: '2026-10-26', day: 'MON', homeUntil: '2026-10-26T19:40:00+09:00',
    title: 'Being an idol fan?', place: 'アメリカ村BEYOND',
    openStart: 'OPEN 18:00 / START 18:15',
    performance: '🎤 18:15–18:35 / 📸 18:40–19:40',
    note: '優先 ¥2,000 / 一般 ¥1,000（別途1D） / 撮影は各出演者へ確認 / 三脚・足場・自撮り棒を用いた撮影は禁止',
    ticket: 'https://ticketdive.com/event/BeingAnIdolFan261026', badge: 'LIVE'
  },
  {
    id: '2026-10-31-idol-tribe-uehonmachi', status: 'published',
    date: '2026-10-31', day: 'SAT', homeUntil: '2026-10-31T14:45:00+09:00',
    title: 'IDOL TRIBE', place: 'うえほんまちハイハイタウン',
    openStart: '', performance: '🎤 13:20–13:40 / 📸 13:45–14:45（並行物販A）',
    note: '観覧無料 / 撮影PASS ¥1,000 / 前方エリア ¥1,000 / 応援ブレスレット ¥1,000 / ブロックごとに前方エリア・撮影PASSが必要',
    ticket: '', badge: 'LIVE'
  },
  {
    id: '2026-10-31-halloween-osaka-idol', status: 'published',
    date: '2026-10-31', day: 'SAT', homeUntil: '2026-10-31T17:15:00+09:00',
    title: 'HALLOWEEN OSAKA IDOL', place: 'ナンバーゲート',
    openStart: 'OPEN 08:20 / START 08:40',
    performance: '🎤 08:40–09:00 / 📸 09:15–10:15 / 🎤 15:40–16:00 / 📸 16:15–17:15',
    note: '優先 ¥2,500 / 一般 ¥1,500（別途1D） / ハロウィン仮装day・特別衣装 / 1枚のチケットで2回出演を観覧可能 / 20秒写メ撮り放題 ¥2,000',
    ticket: 'https://ticketdive.com/event/HALLOWEENOSAKAIDOL1031', badge: 'LIVE'
  },
  {
    id: '2026-11-01-aidolce-cooking-battle', status: 'published',
    date: '2026-11-01', day: 'SUN', homeUntil: '2026-11-01T15:30:00+09:00',
    title: 'aiDolce料理対決 vol.99 ～永遠のセツナ＆MellBell～', place: 'aiDolce（神戸三宮）',
    openStart: 'お料理 12:30–14:00 / 試食 14:00–14:30',
    performance: '🍳 お料理 12:30–14:00 / 🍽️ 試食 14:00–14:30 / 📸 特典会 14:30–15:30（私服＆エプロン姿）',
    note: '前売 ¥4,500 / 当日 ¥5,000 / ワンプレートのお食事・ワンドリンク代込み',
    ticket: 'https://ticketdive.com/event/1101cook', badge: 'イベント'
  },

  {
    id: '2026-12-31-colorful-festa-countdown', status: 'published',
    date: '2026-12-31', day: 'THU', homeUntil: '2027-01-01T23:59:59+09:00',
    title: 'COLORFUL FESTA COUNTDOWN 26→27', place: '梅田BANGBOO',
    openStart: 'OPEN 21:30 / START 22:00', performance: '',
    note: '楽曲シャッフル企画・超重大発表あり / 前方エリア抽選申込 10/29 20:00〜11/1 23:59・当選発表 11/2 20:00',
    ticket: 'https://tiget.net/events/534310', badge: '重要LIVE',
    image: 'cokoreulfesta.jpeg'
  },
];

const eventSortTime = (event) => {
  // 同日公演はイベント開演時刻ではなく、セツナの出演開始時刻を優先する。
  const liveTime = event.performance?.match(/🎤\s*(\d{1,2}:\d{2})/)?.[1];
  if (liveTime) return liveTime.padStart(5, '0');
  const start = event.openStart?.match(/START\s*(\d{1,2}:\d{2})/i)?.[1];
  return start ? start.padStart(5, '0') : '99:99';
};
liveEvents.sort((a, b) => a.date.localeCompare(b.date) || eventSortTime(a).localeCompare(eventSortTime(b)) || a.id.localeCompare(b.id));

const publishedLiveEvents = () => liveEvents.filter((event) => event.status === 'published');
const upcomingPublishedLiveEvents = (now = new Date()) => publishedLiveEvents().filter((event) => now < new Date(event.homeUntil));
const upcomingLiveEvents = (now = new Date()) => liveEvents.filter((event) => now < new Date(event.homeUntil));

const shortDate = (date) => {
  const [, month, day] = date.split('-');
  return `${month}.${day}`;
};
const headingDate = (date) => {
  const [, month, day] = date.split('-');
  return `${Number(month)}/${Number(day)}`;
};
const eventLines = (event) => `
  <div class="live-date"><strong>${shortDate(event.date)}</strong><span>${event.day}</span></div>
  <span class="badge">${event.badge || 'LIVE'}</span>
  <h3>${event.title}</h3>
  ${event.image ? `<img src="${event.image}" alt="${event.title} 告知画像" loading="lazy" style="display:block;width:100%;height:auto;border-radius:12px;margin:12px 0;object-fit:contain">` : ''}
  ${event.place ? `<p class="live-place">📍 ${event.place}</p>` : ''}
  ${event.openStart ? `<p class="muted live-time">${event.openStart}</p>` : ''}
  ${event.performance ? `<p class="muted live-time">${event.performance}</p>` : ''}
  ${event.note ? `<p class="live-note">${event.note}</p>` : ''}
  ${event.ticket ? `<a class="primary live-ticket" href="${event.ticket}" target="_blank" rel="noopener noreferrer">チケットを購入する →</a>` : ''}
`;
const unreleasedLines = (date, day, count) => `
  <div class="live-date"><strong>${shortDate(date)}</strong><span>${day}</span></div>
  <span class="badge">LIVE</span>
  <h3>ライブ予定 ${count}本あり</h3>
  <p class="muted live-time">詳細発表をお待ちください</p>
`;
const unreleasedCaution = '※未解禁のライブ予定は変更・中止になる場合があります。最新情報は公式発表をご確認ください。';
const addUnreleasedCaution = (container) => {
  if (!container || container.querySelector('.unreleased-live-caution')) return;
  const note = document.createElement('p');
  note.className = 'muted unreleased-live-caution';
  note.textContent = unreleasedCaution;
  note.style.cssText = 'margin:10px 4px 0;font-size:9px;line-height:1.7;color:#8f8799;';
  container.appendChild(note);
};

function upcomingTwoLiveDates(now = new Date()) {
  const upcoming = upcomingLiveEvents(now);
  const dates = [...new Set(upcoming.map((event) => event.date))].slice(0, 2);
  return { upcoming, dates };
}

const homePage = document.getElementById('home');
if (homePage) {
  const mibuBirthdayPromo = [...homePage.querySelectorAll('.important-live-card')].find((card) => card.querySelector('img[alt="ミブ生誕祭"]'));
  if (mibuBirthdayPromo) mibuBirthdayPromo.remove();

  const nextHeading = [...homePage.querySelectorAll('.eyebrow')].find((heading) => heading.textContent.trim().startsWith('NEXT LIVE'));
  if (nextHeading) {
    let node = nextHeading.nextElementSibling;
    while (node && node.matches('article.card.next-live, .auto-live-day, .unreleased-live-caution')) {
      const next = node.nextElementSibling;
      node.remove();
      node = next;
    }

    const { upcoming, dates } = upcomingTwoLiveDates();
    nextHeading.textContent = dates.length ? `NEXT LIVE · ${dates.map(headingDate).join(' ＆ ')}` : 'NEXT LIVE';
    let hasUnreleasedOnHome = false;

    dates.forEach((date, dateIndex) => {
      const dayWrap = document.createElement('div');
      dayWrap.className = 'auto-live-day';
      if (dateIndex > 0) dayWrap.style.marginTop = '18px';
      const eventsForDay = upcoming.filter((event) => event.date === date);
      const publishedForDay = eventsForDay.filter((event) => event.status === 'published');
      const unreleasedForDay = eventsForDay.filter((event) => event.status === 'unreleased');

      publishedForDay.forEach((event) => {
        const card = document.createElement('article');
        card.className = 'card next-live';
        if (dayWrap.children.length) card.style.marginTop = '14px';
        card.innerHTML = eventLines(event);
        dayWrap.appendChild(card);
      });

      if (unreleasedForDay.length) {
        hasUnreleasedOnHome = true;
        const card = document.createElement('article');
        card.className = 'card next-live unreleased-live';
        if (dayWrap.children.length) card.style.marginTop = '14px';
        card.innerHTML = unreleasedLines(date, unreleasedForDay[0].day, unreleasedForDay.length);
        dayWrap.appendChild(card);
      }
      nextHeading.parentNode.insertBefore(dayWrap, node);
    });

    if (hasUnreleasedOnHome) {
      const note = document.createElement('p');
      note.className = 'muted unreleased-live-caution';
      note.textContent = unreleasedCaution;
      note.style.cssText = 'margin:10px 4px 0;font-size:9px;line-height:1.7;color:#8f8799;';
      nextHeading.parentNode.insertBefore(note, node);
    }
  }

  const importantList = homePage.querySelector('#important-live-list');
  if (importantList) {
    importantList.innerHTML = '';
    const importantEvents = upcomingLiveEvents()
      .filter((event) => event.status === 'published' && event.badge === '重要LIVE');

    importantEvents.forEach((event, index) => {
      const card = document.createElement('article');
      card.className = 'important-live-card';
      if (index > 0) card.style.marginTop = '14px';
      card.dataset.eventId = event.id;
      card.innerHTML = `
        <div class="important-live-top" style="padding-top:19px">
          <div class="live-date"><strong>${shortDate(event.date)}</strong><span>${event.day}</span></div>
          <span class="badge">重要LIVE</span>
        </div>
        <h3 style="margin-top:14px">${event.title}</h3>
        ${event.image ? `<img src="${event.image}" alt="${event.title} 告知画像" loading="lazy" style="display:block;width:100%;height:auto;border-radius:12px;margin:12px 0;object-fit:contain">` : ''}
        ${event.place ? `<p class="live-place">📍 ${event.place}</p>` : ''}
        ${event.openStart ? `<p class="muted live-time">${event.openStart}</p>` : ''}
        ${event.performance ? `<p class="muted live-time">${event.performance}</p>` : ''}
        ${event.note ? `<p class="live-note">${event.note}</p>` : ''}
        ${event.ticket ? `<a class="important-button" href="${event.ticket}" target="_blank" rel="noopener noreferrer">チケットを購入する →</a>` : ''}
      `;
      importantList.appendChild(card);
    });

    const importantSection = importantList.closest('.important-block');
    if (importantSection) importantSection.style.display = importantEvents.length ? '' : 'none';
  }

  if (!homePage.querySelector('.about-fan-app')) {
    const about = document.createElement('section');
    about.className = 'section-block about-fan-app';
    about.innerHTML = `
      <div class="section-heading"><h2>ABOUT THIS APP</h2><span>このアプリについて</span></div>
      <article class="card compact">
        <p style="margin:0;font-size:12px;font-weight:800;line-height:1.8">永遠のセツナをもっと楽しむために、ファンのジンベイが個人で制作・運営している非公式ファンアプリです。</p>
        <p class="muted" style="margin:8px 0 0;font-size:11px;line-height:1.8">公式アプリではありません。ライブ予定などは変更される場合があるため、最新情報は公式告知もあわせてご確認ください。</p>
      </article>
    `;
    homePage.appendChild(about);
  }
}

let livePageHasUnreleased = false;
const livePage = document.getElementById('live');
if (livePage) {
  const liveList = livePage.querySelector('.live-list');
  if (liveList) {
    liveList.innerHTML = '';
    const upcoming = upcomingLiveEvents();
    const dates = [...new Set(upcoming.map((event) => event.date))];
    dates.forEach((date) => {
      const eventsForDay = upcoming.filter((event) => event.date === date);
      const publishedForDay = eventsForDay.filter((event) => event.status === 'published');
      const unreleasedForDay = eventsForDay.filter((event) => event.status === 'unreleased');

      publishedForDay.forEach((event) => {
        const card = document.createElement('article');
        card.className = `card live-card auto-live-event ${event.badge === '重要LIVE' ? 'birthday-schedule' : ''}`;
        if (liveList.children.length) card.style.marginTop = '14px';
        card.dataset.eventId = event.id;
        card.dataset.liveDate = event.date;
        card.innerHTML = `<div class="live-card-top">${eventLines(event)}</div>`;
        const dateBox = card.querySelector('.live-date');
        const badge = card.querySelector('.badge');
        const top = card.querySelector('.live-card-top');
        [...top.children].forEach((child) => {
          if (child !== dateBox && child !== badge) card.appendChild(child);
        });
        liveList.appendChild(card);
      });

      if (unreleasedForDay.length) {
        livePageHasUnreleased = true;
        const card = document.createElement('article');
        card.className = 'card live-card auto-live-event unreleased-live';
        if (liveList.children.length) card.style.marginTop = '14px';
        card.dataset.liveDate = date;
        card.innerHTML = `<div class="live-card-top">${unreleasedLines(date, unreleasedForDay[0].day, unreleasedForDay.length)}</div>`;
        const dateBox = card.querySelector('.live-date');
        const badge = card.querySelector('.badge');
        const top = card.querySelector('.live-card-top');
        [...top.children].forEach((child) => {
          if (child !== dateBox && child !== badge) card.appendChild(child);
        });
        liveList.appendChild(card);
      }
    });
  }
}

const bottomNav = document.querySelector('.bottom-nav');
if (bottomNav && !bottomNav.querySelector('.song-nav-item')) {
  const songLink = document.createElement('a');
  songLink.className = 'nav-item song-nav-item';
  songLink.href = 'songs.html';
  songLink.setAttribute('aria-label', '楽曲');
  songLink.innerHTML = '🎵<small>楽曲</small>';
  const videoNav = bottomNav.querySelector('[data-page="video"]');
  if (videoNav) bottomNav.insertBefore(songLink, videoNav);
  else bottomNav.appendChild(songLink);
  bottomNav.style.gridTemplateColumns = 'repeat(6, minmax(0, 1fr))';
  songLink.style.textDecoration = 'none';
}

const videoPage = document.getElementById('video');
if (videoPage) {
  const pickup = [...videoPage.querySelectorAll('.section-block')].find((section) => section.querySelector('.section-heading h2')?.textContent.trim() === 'PICK UP VIDEO');
  if (pickup) {
    const label = pickup.querySelector('.section-heading span');
    if (label) label.textContent = '走りながら聴く曲';
    const iframe = pickup.querySelector('iframe');
    if (iframe) iframe.title = 'PICK UP VIDEO 走りながら聴く曲';
    const card = pickup.querySelector('.card');
    if (card) {
      const title = card.querySelector('p[style*="font-weight:800"]');
      if (title) title.textContent = '走りながら聴く曲';
      const desc = card.querySelector('.muted');
      if (desc) desc.textContent = 'ミニワンマンで初披露されたオリジナル曲。';
    }
  }
}

const navItems = document.querySelectorAll('.nav-item[data-page]');
const pages = document.querySelectorAll('.page');
function showPage(target, smooth = true) {
  const exists = [...pages].some((page) => page.id === target);
  if (!exists) return;
  pages.forEach((page) => page.classList.toggle('active', page.id === target));
  navItems.forEach((nav) => nav.classList.toggle('active', nav.dataset.page === target));
  window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
}
navItems.forEach((item) => {
  item.addEventListener('click', () => {
    const target = item.dataset.page;
    showPage(target);
    history.replaceState(null, '', `#${target}`);
  });
});
const initialHash = location.hash.replace('#', '');
if (initialHash) showPage(initialHash, false);

// 予定ページはTimeTree埋め込みではなく、アプリのLIVEデータをカレンダー表示する。
(function renderInAppLiveCalendar() {
  if (!livePage) return;
  const iframe = livePage.querySelector('iframe[title="カレンダー"]');
  const calendarCard = iframe?.closest('article.card');
  if (!calendarCard) return;

  const events = upcomingLiveEvents();
  const monthKeys = [...new Set(events.map((event) => event.date.slice(0, 7)))].sort();
  if (!monthKeys.length) return;

  const style = document.createElement('style');
  style.textContent = `
    .setsuna-calendar{padding:16px!important;overflow:hidden;background:radial-gradient(circle at 90% 0,rgba(156,115,230,.16),transparent 34%),rgba(31,27,39,.96)!important}
    .setsuna-cal-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}
    .setsuna-cal-title{display:flex;flex-direction:column;gap:3px}.setsuna-cal-title strong{font-size:13px;letter-spacing:.12em}.setsuna-cal-title span{font-size:10px;color:#aaa4b4}
    .setsuna-cal-months{display:flex;gap:6px}.setsuna-cal-month{border:1px solid #443750;background:#211d29;color:#9e95aa;border-radius:999px;padding:7px 10px;font-size:10px;font-weight:800}.setsuna-cal-month.active{background:#8061b7;border-color:#a782df;color:#fff}
    .setsuna-cal-week,.setsuna-cal-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px}.setsuna-cal-week{margin-bottom:5px}.setsuna-cal-week span{text-align:center;font-size:9px;color:#81798a;font-weight:800;padding:3px 0}.setsuna-cal-week span:nth-child(6){color:#8ca4da}.setsuna-cal-week span:last-child{color:#d18b9c}
    .setsuna-cal-day{min-height:52px;border:1px solid #312b3b;border-radius:11px;background:#19151f;color:#eee9f3;padding:7px 4px;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:6px;font-size:11px}.setsuna-cal-day.empty{visibility:hidden}.setsuna-cal-day.has-live{cursor:pointer;border-color:#674e83;background:linear-gradient(145deg,#2b2037,#201a27);box-shadow:inset 0 0 0 1px rgba(178,139,220,.08)}.setsuna-cal-day.important{border-color:#9b6bd2;background:radial-gradient(circle at 75% 20%,rgba(167,118,232,.26),transparent 45%),linear-gradient(145deg,#32213f,#211827)}.setsuna-cal-day strong{font-size:12px}.setsuna-cal-dots{display:flex;gap:3px;min-height:5px}.setsuna-cal-dot{width:5px;height:5px;border-radius:50%;background:#a986db}.setsuna-cal-day.important .setsuna-cal-dot{box-shadow:0 0 7px rgba(199,170,255,.75)}
    .setsuna-cal-legend{display:flex;align-items:center;gap:7px;margin:12px 2px 0;color:#8f8799;font-size:9px;line-height:1.5}.setsuna-cal-legend i{width:6px;height:6px;border-radius:50%;background:#a986db;box-shadow:0 0 7px rgba(199,170,255,.55)}
    .auto-live-event.calendar-focus{animation:setsunaPulse .8s ease}@keyframes setsunaPulse{0%{box-shadow:0 0 0 0 rgba(167,118,232,.65)}100%{box-shadow:0 0 0 14px rgba(167,118,232,0)}}
  `;
  document.head.appendChild(style);

  calendarCard.classList.add('setsuna-calendar');
  calendarCard.removeAttribute('style');
  calendarCard.innerHTML = `
    <div class="setsuna-cal-head">
      <div class="setsuna-cal-title"><strong>LIVE CALENDAR</strong><span>これからのライブ予定</span></div>
      <div class="setsuna-cal-months"></div>
    </div>
    <div class="setsuna-cal-week"><span>月</span><span>火</span><span>水</span><span>木</span><span>金</span><span>土</span><span>日</span></div>
    <div class="setsuna-cal-grid"></div>
    <div class="setsuna-cal-legend"><i></i><span>紫の印がライブ日。タップすると予定へ移動します。</span></div>
  `;

  if (livePageHasUnreleased && !livePage.querySelector('.schedule-unreleased-caution')) {
    const note = document.createElement('p');
    note.className = 'muted unreleased-live-caution schedule-unreleased-caution';
    note.textContent = unreleasedCaution;
    note.style.cssText = 'margin:10px 4px 18px;font-size:9px;line-height:1.7;color:#8f8799;';
    calendarCard.insertAdjacentElement('afterend', note);
  }

  const monthsWrap = calendarCard.querySelector('.setsuna-cal-months');
  const grid = calendarCard.querySelector('.setsuna-cal-grid');

  const renderMonth = (key) => {
    const [yearText, monthText] = key.split('-');
    const year = Number(yearText);
    const month = Number(monthText);
    const firstDay = (new Date(year, month - 1, 1).getDay() + 6) % 7;
    const lastDate = new Date(year, month, 0).getDate();
    const byDate = new Map();
    events.filter((event) => event.date.startsWith(`${key}-`)).forEach((event) => {
      if (!byDate.has(event.date)) byDate.set(event.date, []);
      byDate.get(event.date).push(event);
    });

    grid.innerHTML = '';
    for (let i = 0; i < firstDay; i += 1) {
      const blank = document.createElement('div');
      blank.className = 'setsuna-cal-day empty';
      grid.appendChild(blank);
    }

    for (let day = 1; day <= lastDate; day += 1) {
      const date = `${yearText}-${monthText}-${String(day).padStart(2, '0')}`;
      const dayEvents = byDate.get(date) || [];
      const button = document.createElement(dayEvents.length ? 'button' : 'div');
      button.className = `setsuna-cal-day${dayEvents.length ? ' has-live' : ''}${dayEvents.some((event) => event.badge === '重要LIVE') ? ' important' : ''}`;
      button.innerHTML = `<strong>${day}</strong><span class="setsuna-cal-dots">${dayEvents.slice(0, 3).map(() => '<i class="setsuna-cal-dot"></i>').join('')}</span>`;
      if (dayEvents.length) {
        button.type = 'button';
        const published = dayEvents.filter((event) => event.status === 'published');
        const unreleasedCount = dayEvents.filter((event) => event.status === 'unreleased').length;
        const labels = published.map((event) => event.title);
        if (unreleasedCount) labels.push(`詳細未発表のライブ予定${unreleasedCount}本`);
        button.setAttribute('aria-label', `${month}月${day}日 ${labels.join('、')}`);
        button.addEventListener('click', () => {
          const target = livePage.querySelector(`[data-live-date="${date}"]`);
          if (!target) return;
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
          target.classList.remove('calendar-focus');
          requestAnimationFrame(() => target.classList.add('calendar-focus'));
          setTimeout(() => target.classList.remove('calendar-focus'), 900);
        });
      }
      grid.appendChild(button);
    }
  };

  monthKeys.forEach((key, index) => {
    const [, monthText] = key.split('-');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `setsuna-cal-month${index === 0 ? ' active' : ''}`;
    button.textContent = `${Number(monthText)}月`;
    button.addEventListener('click', () => {
      [...monthsWrap.children].forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
      renderMonth(key);
    });
    monthsWrap.appendChild(button);
  });

  renderMonth(monthKeys[0]);
})();