// English text for the local portfolio. Japanese wording and markup come from the page.
(() => {
  const switcher = document.querySelector('.language-switch');
  if (!switcher) return;
  const buttons = [...switcher.querySelectorAll('button[data-language]')];
  const storageKey = 'naruhiro-mega-language';
  const english = {
    '本文へ移動': 'Skip to content',
    'プロフィール': 'Profile',
    '論文': 'Publications', '受賞': 'Awards', '経歴': 'Experience',
    '使用技術': 'Skills', 'アプリ': 'Apps', '連絡先': 'Contact',
    '使用技術へ戻る': 'Back to skills',
    '実験コントロール': 'Experiment Control',
    'UnityとdSPACEを使う実験で、計測値と制御指令をやり取りするためのWindowsアプリを開発しています。UDPとTCPに対応し、送受信する信号と装置側の変数の対応を画面から設定できます。': 'I am developing a Windows app that exchanges measurements and control commands between Unity and dSPACE during experiments. It supports UDP and TCP and lets users configure the signals sent in each direction and map them to device variables.',
    'サンプル設定での通信画面': 'Communication view with a sample profile',
    '画面を拡大': 'View full-size screenshot',
    '開発した機能': 'Implemented features',
    '送受信する信号を指定': 'Configure signals in both directions',
    '送る項目と受け取る項目を選び、順序やdSPACE側の変数を割り当てます。変位や実験条件など、実験に必要な信号ごとに設定できます。': 'Choose what each side sends and receives, set the order, and map fields to dSPACE variables. Profiles can include measurements such as displacement and values such as experimental condition IDs.',
    '実験ごとの設定を保存': 'Save profiles for individual experiments',
    '設定を名前付きで保存し、両PCで使う共通のJSON、dSPACE接続用のPythonとMAPort XML、Unity用のC#を生成します。': 'Save named profiles and generate a shared JSON configuration, Python and MAPort XML files for the dSPACE connection, and C# bindings for Unity.',
    '通信を開始・停止': 'Start and stop communication',
    'Unity側の待ち受けを確認してからPythonを起動します。開始後は画面で通信状態とログを確認でき、同じ画面から停止できます。': 'The app starts the Python process after Unity is ready to receive data. The same screen shows connection status and logs and lets users stop communication.',
    'Pythonのコード・解析例': 'Python code and analysis examples',
    '中央大学大学院 理工学研究科': 'Graduate School of Science and Engineering, Chuo University',
    '精密工学専攻 博士課程前期課程': 'Master’s program in Precision Engineering',
    'バイオメカトロニクス研究室': 'Biomechatronics Laboratory',
    'バイオメカトロニクス研究室（中村研究室）': 'Biomechatronics Laboratory (Nakamura Lab)',
    '主な論文・学会発表（筆頭著者）': 'Selected first-author papers and presentations',
    '図・写真：本欄の研究（著者提供）': 'Figures and photographs from this study, courtesy of the authors',
    '図・写真：本欄の論文（著者提供）': 'Figures and photographs from this paper, courtesy of the authors',
    '図：本欄の論文（著者提供）': 'Figure from this paper, courtesy of the authors',
    '利用条件': 'Terms of use',
    '第27回計測自動制御学会システムインテグレーション部門講演会': '27th SICE System Integration Division Annual Conference',
    '第26回計測自動制御学会システムインテグレーション部門講演会': '26th SICE System Integration Division Annual Conference',
    'ロボティクス・メカトロニクス講演会2026': '2026 JSME Conference on Robotics and Mechatronics',
    '2026年12月開催予定': 'Scheduled for December 2026',
    '2026年10月 · WeA7.2': 'October 2026 · WeA7.2',
    '2026年7月': 'July 2026', '2026年6月 · 2P1-X02': 'June 2026 · 2P1-X02',
    '2025年12月 · 1E1-23': 'December 2025 · 1E1-23',
    '2026年1月・pp. 109–115': 'January 2026 · pp. 109–115',
    '2025年12月・1E5-08': 'December 2025 · 1E5-08',
    '2025年12月・3E5-05': 'December 2025 · 3E5-05',
    '学会ページ': 'Conference website', '公式プログラム': 'Official program',
    '公式プログラム（PDF）': 'Official program (PDF)', '受賞情報': 'Awards',
    '論文（IEEE Xplore）': 'Paper on IEEE Xplore', '論文（DOI）': 'Paper (DOI)',
    '受賞記事（中央大学）': 'Chuo University award announcement',
    '共著論文': 'Co-authored papers',
    '受賞・奨学金・研究助成': 'Awards, scholarships and grants',
    'IEEE SMC 2026への参加に対する渡航助成': 'Travel support to attend IEEE SMC 2026',
    '武藤栄次賞 優秀学生賞': 'Eiji Mutoh Excellent Student Award',
    '公益社団法人 日本設計工学会': 'Japan Society for Design Engineering',
    '各学科・コースの卒業生・修了生から、最優秀な学生1名を表彰': 'Awarded to one outstanding graduate from each department or program',
    '中央大学 理工学部 精密機械工学科 同窓会賞': 'Alumni Award, Department of Precision Mechanics, Chuo University',
    '中央大学 理工学部 精密機械工学科同窓会': 'Department of Precision Mechanics Alumni Association, Chuo University',
    '学科の名声向上に大きく貢献した学生を表彰': 'Recognizes students whose work enhances the department’s reputation',
    'SI2025 優秀講演賞': 'SI2025 Excellent Presentation Award',
    '公益社団法人 計測自動制御学会 システムインテグレーション部門': 'System Integration Division, Society of Instrument and Control Engineers',
    '振動触覚刺激が力覚知覚に及ぼす影響の検証（1E1-23）': 'For the presentation on how vibrotactile stimulation affects force perception (1E1-23)',
    '中央大学 学部長給付奨学生': 'Dean’s Scholarship, Chuo University',
    '中央大学': 'Chuo University',
    '学力・人物ともに特に優れ、大学全体を活性化する人材として期待される学生への給付奨学金': 'A merit scholarship recognizing academic achievement, character and potential to contribute to university life',
    '大学公式記事': 'University announcement', '受賞者一覧': 'Award recipients',
    '同窓会の表彰活動': 'Alumni awards', '賞状を見る（PDF）': 'Award certificate (PDF)',
    '詳細（PDF）': 'Scholarship details (PDF)', '授与書を見る（PDF）': 'Scholarship certificate (PDF)',
    '2026.04 — 現在': 'April 2026 – present', '2022.04 — 2026.03': 'April 2022 – March 2026',
    '中央大学大学院': 'Graduate School, Chuo University',
    '理工学研究科 精密工学専攻 博士課程前期課程': 'Master’s program in Precision Engineering, Graduate School of Science and Engineering',
    'バイオメカトロニクス研究室 · 2028年3月修了見込み': 'Biomechatronics Laboratory · Expected graduation in March 2028',
    '理工学部 精密機械工学科 卒業': 'Graduated from the Department of Precision Mechanics, Faculty of Science and Engineering',
    '800点': '800', '2024年6月': 'June 2024',
    'リンクからコード・製作資料を閲覧できます。': 'Links open code samples and build notes.',
    'VIVE Tracker / 筋電センサ': 'VIVE Tracker / EMG sensors',
    'Autodesk Fusion / 3Dプリンタ': 'Autodesk Fusion / 3D printers',
    '論文グラフの体裁調整をもっとラクに': 'A tool for formatting graphs for publication',
    '論文用グラフの体裁調整': 'Format graphs for papers', 'アプリを開く': 'Open app',
    '研究・制作物に関するお問い合わせは，メールでご連絡ください。': 'For questions about my research or projects, please email me.',
    'メールで問い合わせる': 'Send an email', 'コピー': 'Copy', '更新': 'Updated'
  };

  // These first-author titles follow the English titles printed in the manuscripts.
  const titles = {
    'si2026-title': 'Effects of Displacement-Dependent Vibrotactile Stimuli on Stiffness Perception under Different Virtual Spring Stiffnesses',
    'robomech2026-title': 'A Haptic System for Rendering Contact Transitions in Polishing via Frequency-Shaped Vibrotactile and Force Feedback',
    'si2025-title': 'Investigation of the Effect of Vibrotactile Stimulation on Force Perception — Experimental Study on Interaction with Real Objects',
    'si2026-ooi-coauthor-title': 'Development of an exoskeleton teaching system for rendering forces and tactile sensations during decorative polishing',
    'si2025-hayami-coauthor-title': 'A virtual polishing support system using an upper-limb force feedback device',
    'si2025-tamada-coauthor-title': 'A preliminary study of vibrotactile signal modification based on the characteristics of polishing movements'
  };
  const names = {
    '妻鹿 成紘': 'Naruhiro Mega', '早見 夏樹': 'Natsuki Hayami', '澤橋 龍之介': 'Ryunosuke Sawahashi',
    '西濵 里英': 'Rie Nishihama', '中村 太郎': 'Taro Nakamura', '玉田 遍': 'Amane Tamada',
    '奥井 学': 'Manabu Okui', '葭田 貴子': 'Takako Yoshida', '辻 俊明': 'Toshiaki Tsuji',
    '坂入 省吾': 'Shogo Sakairi'
  };
  const summaries = {
    'si2026-title': 'We added vibrations that grew stronger as participants pressed into a virtual spring and tested how spring stiffness affected changes in perceived hardness and springiness.',
    'smc2026-title': 'Vibrations linked to pressing depth and reaction force could make an object feel springier during an arm movement while its physical force response stayed the same.',
    'aim2026-title': 'To support teleoperated polishing, we amplified vibration components associated with contact. This made contact easier to feel even during active movements with force feedback.',
    'robomech2026-title': 'We investigated whether combining frequency-shaped vibrations with force feedback could help users feel changes in contact with a polishing surface during teleoperation.',
    'si2025-title': 'When participants pressed on the same object with their whole arm, changing the frequency of vibration at the hand changed how hard or soft the object felt.'
  };
  const skills = {
    'VR実験環境構築': 'Building VR experiments',
    'UnityとdSPACEの実験通信アプリ（UDP / TCP）': 'Experiment communication app for Unity and dSPACE (UDP / TCP)',
    'データ処理（NumPy / pandas）・動画のフレーム抽出（OpenCV）・TCP通信': 'Data processing with NumPy and pandas, video frame extraction with OpenCV, and TCP communication',
    'LMMによる統計解析': 'Statistical analysis with linear mixed models',
    '振動提示デモ機・体重計製作': 'Building a vibration feedback demonstrator and a weighing scale',
    '装置制御・計測': 'Device control and measurement',
    '位置姿勢・筋活動計測': 'Measuring position, orientation and muscle activity',
    '力覚・触覚提示': 'Force and tactile feedback',
    '部品設計・製作': 'Part design and fabrication'
  };
  const descriptions = {
    '妻鹿成紘の顔写真': 'Portrait of Naruhiro Mega',
    '実験コントロールの通信画面。UDPの設定、送受信する信号と通信ログの表示例': 'Experiment Control communication view with sample UDP settings, incoming and outgoing signals, and the communication log',
    'ROBOMECH 2026でポスターを指しながら説明する妻鹿': 'Naruhiro Mega explaining his poster at ROBOMECH 2026',
    'IEEE/ASME AIM 2026で客席に向けて発表する妻鹿': 'Naruhiro Mega speaking to the audience at IEEE/ASME AIM 2026',
    'IEEE SMC 2026で登壇する妻鹿': 'Naruhiro Mega presenting at IEEE SMC 2026',
    'SI2025の発表ポスターの横に立つ妻鹿': 'Naruhiro Mega beside his poster at SI2025',
    '仮想ばね押し込み時の振動提示と硬さ・反発感の概念図': 'Diagram of vibration, perceived hardness and springiness while pressing a virtual spring',
    'LMAを用いた力覚提示装置と、VCA・ロードセル・加速度センサを備えたハンドル': 'Force feedback device with a linear motor actuator and a handle fitted with a voice coil actuator, load cell and accelerometer',
    'スポンジ押し込み時の振動包絡と反力の概念図': 'Vibration envelopes and reaction force as a sponge is compressed',
    'HMDとトラッカーを装着し、振動提示装置のハンドルを押し引きする実験環境': 'Participant wearing a headset and trackers while pushing and pulling a vibrating handle',
    '仮想ハンドル・仮想の手・動作インジケータを備えたVR実験環境': 'Virtual handle, hand and movement indicator in the VR experiment',
    '仮想研磨中の非接触・接触状態と力覚・振動提示の実験写真': 'Virtual polishing experiment showing contact and non-contact states with force and vibration feedback',
    '装着型力覚・振動提示装置と仮想研磨面への非接触・接触状態を示す図': 'Wearable force and vibration feedback device, with and without contact with a virtual polishing surface',
    '力覚・振動触覚・視覚の提示装置と筋活動計測を組み合わせた実験環境': 'Experiment combining force, vibrotactile and visual feedback with muscle activity recording',
    'PlotToPaperで出力した論文向けグラフの例': 'Example of a graph prepared for publication with PlotToPaper'
  };
  const labels = {
    '表示言語': 'Display language', 'メインナビゲーション': 'Main navigation', '学会での活動風景': 'At conferences',
    'メールアドレスをコピー': 'Copy email address', 'Unity / C#のコードを見る': 'View the Unity and C# code',
    'Pythonのコードを見る': 'View the Python code', 'Pythonで開発した実験コントロールを見る': 'View Experiment Control, built in Python', 'Rのコードを見る': 'View the R code',
    'Arduino / C++のコード・製作資料を見る': 'View the Arduino and C++ code and build notes',
    'Autodesk Fusion / 3Dプリンタの設計データを見る': 'View CAD and 3D printing files',
    '賞状を見る（PDF、新しいタブで開く）': 'Award certificate (PDF, opens in a new tab)',
    '授与書を見る（PDF、新しいタブで開く）': 'Scholarship certificate (PDF, opens in a new tab)'
  };

  const updates = [];
  const replaced = new Set();
  function translateGroup(element, translation) {
    if (!element || !translation) return;
    const original = [...element.childNodes];
    const translated = document.createTextNode(translation);
    replaced.add(element);
    updates.push(useEnglish => element.replaceChildren(...(useEnglish ? [translated] : original)));
  }
  function translateAttribute(element, name, translation) {
    if (!element || !translation) return;
    const original = element.getAttribute(name);
    updates.push(useEnglish => {
      if (useEnglish) element.setAttribute(name, translation);
      else if (original !== null) element.setAttribute(name, original);
      else element.removeAttribute(name);
    });
  }
  translateGroup(document.querySelector('.compact-note'),
    'I’m interested in haptics, VR and teleoperation. My research combines force and vibration feedback to study how different vibration patterns change the way we perceive hardness, rebound and contact.');
  translateGroup(document.querySelector('.site-nav a[href="#publications"]'), 'Papers');
  document.querySelectorAll('.section-heading h2,.coauthored-header h2').forEach(heading =>
    translateGroup(heading, heading.querySelector('[lang="en"]')?.textContent));
  document.querySelectorAll('.group-heading').forEach(heading =>
    translateGroup(heading, heading.closest('.qualifications-group') ? 'Languages and qualifications' : 'Education'));
  for (const [id, title] of Object.entries(titles)) {
    const heading = document.getElementById(id);
    translateGroup(heading, title);
    translateAttribute(heading, 'lang', 'en');
  }
  document.querySelectorAll('.publication-summary').forEach(summary =>
    translateGroup(summary, summaries[summary.closest('article').getAttribute('aria-labelledby')]));
  document.querySelectorAll('.skill-detail').forEach(detail =>
    translateGroup(detail, skills[detail.textContent.trim()]));

  function simpleText(key) {
    if (Object.hasOwn(english, key)) return english[key];
    if (key.endsWith(' ↗')) {
      const label = english[key.slice(0, -2)];
      if (label) return label + ' ↗';
    }
  }
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const parent = node.parentElement;
    const original = node.nodeValue;
    const key = original.trim();
    if (!key || replaced.has(parent) || parent.closest('.compact-note,.publication-summary,.skill-detail,.section-heading h2,.group-heading,script,style,.language-switch,[data-conference-carousel]')) continue;
    let translation = simpleText(key);
    if (parent.closest('.authors[lang="ja"]')) {
      translation = key.split('，').map(name => names[name.trim()] ?? name.trim()).join(', ');
    }
    if (translation) {
      const translated = original.replace(key, translation);
      updates.push(useEnglish => { node.nodeValue = useEnglish ? translated : original; });
    }
  }
  document.querySelectorAll('.authors[lang="ja"]').forEach(authors => translateAttribute(authors, 'lang', 'en'));
  // The native name accompanies its Romanized form and keeps its Japanese pronunciation.
  document.querySelectorAll('.site-title-ja,.compact-identity span:first-child').forEach(name => name.lang = 'ja');

  document.querySelectorAll('img[alt]').forEach(image => {
    if (image.closest('[data-conference-carousel]')) return;
    const description = descriptions[image.alt];
    translateAttribute(image, 'alt', description);
    if (description && image.matches('.publication-plate img')) {
      translateAttribute(image, 'aria-label', description + ' (open enlarged figure)');
    }
  });
  document.querySelectorAll('[aria-label]').forEach(element => {
    if (element.closest('[data-conference-carousel]')) return;
    const original = element.getAttribute('aria-label');
    let translation = labels[original];
    if (!translation && original.includes('：')) {
      const [prefix, action] = original.split('：');
      const subject = prefix.replace(/の図・写真$/, ' figures');
      const actionText = labels[action] || english[action];
      if (actionText) translation = (english[subject] || subject) + ' — ' + actionText;
    }
    translateAttribute(element, 'aria-label', translation);
  });

  const description = document.querySelector('meta[name="description"]')?.dataset.englishDescription
    || 'Naruhiro Mega’s research in haptics, virtual reality and teleoperation at Chuo University. Publications, awards, code, hardware designs and apps.';
  for (const selector of ['meta[name="description"]','meta[property="og:description"]']) {
    translateAttribute(document.querySelector(selector), 'content', description);
  }
  for (const selector of ['meta[property="og:title"]','meta[property="og:site_name"]']) {
    translateAttribute(document.querySelector(selector), 'content', 'Naruhiro Mega');
  }
  translateAttribute(document.querySelector('meta[property="og:locale"]'), 'content', 'en_US');

  // A short English rendering can move the reader several screens on a long page.
  // Anchor to the same visible entry before and after updating its text.
  const entries = [...document.querySelectorAll('main h1, main h2, main h3, main h4, .publication-visual, .publication-summary, .experience-row, .qualification-row, .skill-card, .contact-box')];
  function readingPosition() {
    if (window.scrollY < 2) return;
    const line = (document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0) + 22;
    let anchor;
    let nearest = Infinity;
    for (const item of entries) {
      const distance = Math.abs(item.getBoundingClientRect().top - line);
      if (distance < nearest) {
        anchor = item;
        nearest = distance;
      }
    }
    if (anchor) return { anchor, top: anchor.getBoundingClientRect().top };
  }

  const originalTitle = document.title;
  const englishTitle = document.querySelector('title')?.dataset.englishTitle || 'Naruhiro Mega';
  let activeLanguage;
  function setLanguage(language, preservePosition) {
    if (activeLanguage === language) return;
    const position = preservePosition ? readingPosition() : null;
    const useEnglish = language === 'en';
    for (const update of updates) update(useEnglish);
    document.documentElement.lang = language;
    document.title = useEnglish ? englishTitle : originalTitle;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
    activeLanguage = language;
    if (position) {
      const distance = position.anchor.getBoundingClientRect().top - position.top;
      window.scrollBy({ top: distance, behavior: 'instant' });
    }
    document.dispatchEvent(new CustomEvent('portfolio:languagechange', { detail: { language } }));
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    const language = button.dataset.language;
    if (language !== 'en' && language !== 'ja') return;
    setLanguage(language, true);
    try { localStorage.setItem(storageKey, language); } catch { /* Private local previews may disable storage. */ }
  }));
  let initial = 'ja';
  try { if (localStorage.getItem(storageKey) === 'en') initial = 'en'; } catch { /* Use Japanese by default. */ }
  setLanguage(initial, false);
  switcher.hidden = false;
})();
