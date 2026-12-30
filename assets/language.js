(() => {
  const switcher = document.querySelector('.language-switch');
  if (!switcher) return;

  const storageKey = 'naruhiro-mega-language';
  const buttons = [...switcher.querySelectorAll('button[data-language]')];
  const japaneseTitle = document.title;
  const text = {
    '本文へ移動': 'Skip to content',
    '主な受賞': 'Selected Awards',
    '実装・解析': 'Code & Analysis',
    '論文': 'Papers',
    '受賞': 'Awards',
    '経歴': 'Experience',
    'アプリ': 'Apps',
    '所属研究室': 'Laboratory',
    '研究分野': 'Research areas',
    'ハプティクス': 'Haptics',
    '遠隔操作': 'Teleoperation',
    'プロフィール': 'Profile',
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
    '2026年7月': 'July 2026',
    '2026年6月 · 2P1-X02': 'June 2026 · 2P1-X02',
    '2025年12月 · 1E1-23': 'December 2025 · 1E1-23',
    '2026年1月・pp. 109–115': 'January 2026 · pp. 109–115',
    '2025年12月・1E5-08': 'December 2025 · 1E5-08',
    '2025年12月・3E5-05': 'December 2025 · 3E5-05',
    '学会ページ': 'Conference website',
    '条件提示・評価記録のコード（Unity / C#）': 'Trial control and rating collection (Unity / C#)',
    '公式プログラム': 'Official program',
    '公式プログラム（PDF）': 'Official program (PDF)',
    '受賞情報': 'Award information',
    '論文（IEEE Xplore）': 'Paper on IEEE Xplore',
    '論文（DOI）': 'Paper (DOI)',
    '受賞記事（中央大学）': 'Chuo University award announcement',
    '共著論文': 'Co-authored papers',
    '受賞・奨学金・研究助成': 'Awards, scholarships and grants',
    'IEEE SMC 2026への参加に対する渡航助成': 'Travel support to attend IEEE SMC 2026',
    'IEEE TOWERS 2026 実行委員会': 'IEEE TOWERS 2026 Organizing Committee',
    '研究の実用化で50年後の社会がどう変わるかをテーマにしたグループ討論': 'Group discussion on how applying our research could change society in 50 years',
    'イベント概要': 'Event overview',
    '日本設計工学会': 'Japan Society for Design Engineering',
    '優秀講演賞': 'Excellent Presentation Award',
    '武藤栄次賞 優秀学生賞': 'Eiji Mutoh Excellent Student Award',
    '公益社団法人 日本設計工学会': 'Japan Society for Design Engineering',
    '各学科・コースの卒業生・修了生から、最優秀な学生1名を表彰': 'Awarded to one outstanding graduate from each department or program',
    '中央大学 理工学部 精密機械工学科 同窓会賞': 'Alumni Award, Department of Precision Mechanics, Chuo University',
    '中央大学 理工学部 精密機械工学科同窓会': 'Department of Precision Mechanics Alumni Association, Chuo University',
    '学科の名声向上に大きく貢献した学生を表彰': 'Recognizes students whose work enhances the department’s reputation',
    'SI2025 優秀講演賞': 'SI2025 Excellent Presentation Award',
    '公益社団法人 計測自動制御学会 システムインテグレーション部門': 'System Integration Division, Society of Instrument and Control Engineers',
    '振動触覚刺激が力覚知覚に及ぼす影響の検証（1E1-23）': 'For a presentation on how vibrotactile stimulation affects force perception (1E1-23)',
    '中央大学 学部長給付奨学生': 'Dean’s Scholarship, Chuo University',
    '中央大学': 'Chuo University',
    '学力・人物ともに特に優れ、大学全体を活性化する人材として期待される学生への給付奨学金':
      'A merit scholarship recognizing academic achievement, character and potential to contribute to university life',
    '大学公式記事': 'University announcement',
    '受賞者一覧': 'Award recipients',
    '同窓会の表彰活動': 'Alumni awards',
    '賞状を見る（PDF）': 'Award certificate (PDF)',
    '詳細（PDF）': 'Scholarship details (PDF)',
    '授与書を見る（PDF）': 'Scholarship certificate (PDF)',
    '学歴': 'Education',
    '語学・資格': 'Languages and qualifications',
    '2026.04 — 現在': 'April 2026 – present',
    '2022.04 — 2026.03': 'April 2022 – March 2026',
    '中央大学大学院': 'Graduate School, Chuo University',
    '理工学研究科 精密工学専攻 博士課程前期課程': 'Master’s program in Precision Engineering, Graduate School of Science and Engineering',
    'バイオメカトロニクス研究室 · 2028年3月修了見込み': 'Biomechatronics Laboratory · Expected graduation in March 2028',
    '理工学部 精密機械工学科 卒業': 'Graduated from the Department of Precision Mechanics, Faculty of Science and Engineering',
    '800点': '800',
    '2024年6月': 'June 2024',
    'リンク先にコードや製作資料を掲載しています': 'Links lead to code samples and build notes.',
    'VIVE Tracker / 筋電センサ': 'VIVE Tracker / EMG sensors',
    'Autodesk Fusion / 3Dプリンタ': 'Autodesk Fusion / 3D printers',
    '論文グラフの体裁調整をもっとラクに': 'A tool for formatting graphs for publication',
    '研究・制作物に関するお問い合わせは，メールでご連絡ください。': 'For questions about my research or projects, please email me.',
    'メールで問い合わせる': 'Send an email',
    '更新': 'Updated'
  };
  const titles = {
    'si2026-title': 'Effects of Displacement-Dependent Vibrotactile Stimuli on Stiffness Perception under Different Virtual Spring Stiffnesses',
    'robomech2026-title': 'A Haptic System for Rendering Contact Transitions in Polishing via Frequency-Shaped Vibrotactile and Force Feedback',
    'si2025-title': 'Investigation of the Effect of Vibrotactile Stimulation on Force Perception — Experimental Study on Interaction with Real Objects',
    'si2026-ooi-coauthor-title': 'Development of an Exoskeleton Teaching System for Rendering Forces and Tactile Sensations during Decorative Polishing',
    'si2025-hayami-coauthor-title': 'A Virtual Polishing Support System Using an Upper-Limb Force Feedback Device',
    'si2025-tamada-coauthor-title': 'A Preliminary Study of Vibrotactile Signal Modification Based on the Characteristics of Polishing Movements'
  };
  const names = {
    '妻鹿 成紘': 'Naruhiro Mega',
    '西濵 里英': 'Rie Nishihama',
    '中村 太郎': 'Taro Nakamura',
    '早見 夏樹': 'Natsuki Hayami',
    '玉田 遍': 'Amane Tamada',
    '奥井 学': 'Manabu Okui',
    '葭田 貴子': 'Takako Yoshida',
    '澤橋 龍之介': 'Ryunosuke Sawahashi',
    '辻 俊明': 'Toshiaki Tsuji',
    '坂入 省吾': 'Shogo Sakairi'
  };
  const summaries = {
    'si2026-title': 'We added vibrations that grew stronger as participants pressed into a virtual spring and tested how spring stiffness affected perceived hardness and springiness.',
    'smc2026-title': 'Vibrations linked to pressing depth and reaction force could make an object feel springier during an arm movement while its physical force response stayed the same.',
    'aim2026-title': 'To support teleoperated polishing, we amplified vibration components associated with contact. This made contact easier to feel during active movements with force feedback.',
    'robomech2026-title': 'We investigated whether combining frequency-shaped vibrations with force feedback could convey changes in contact with a polishing surface during teleoperation.',
    'si2025-title': 'When participants pressed the same object with their whole arm, changing the frequency of vibration at the hand changed how hard or soft the object felt.'
  };
  const skills = {
    '研磨工具の位置・姿勢計測、センサとVRの連動、実験条件の提示と評価の記録': 'Tracking a polishing tool, linking sensor data to VR, and presenting test conditions and recording ratings',
    'dSPACEとUnityの双方向通信（TCP）、データ処理（NumPy / pandas）、動画のフレーム抽出（OpenCV）': 'Two-way TCP communication between dSPACE and Unity, data processing with NumPy and pandas, and video frame extraction with OpenCV',
    '力・動作データの条件間比較（LMM）と7段階評定の解析（CLMM）': 'Mixed-effects models for force and motion data (LMM) and seven-point ratings (CLMM)',
    'VRの接触に連動する振動提示とひずみゲージ式体重計の製作': 'Vibration triggered by contact in VR and a weighing scale built with strain gauges',
    '装置制御・計測': 'Device control and measurement',
    '位置姿勢・筋活動計測': 'Measuring position, orientation and muscle activity',
    '力覚・触覚提示': 'Force and tactile feedback',
    '実験用ハンドルと取付部品の設計・製作、ロードセル校正治具の3D設計': 'Designing and fabricating a handle and mounts, and modeling a load cell calibration jig'
  };
  const descriptions = {
    '妻鹿成紘の顔写真': 'Portrait of Naruhiro Mega',
    '仮想ばね押し込み時の振動提示と硬さ・反発感の概念図': 'Diagram of vibration, perceived hardness and springiness while pressing a virtual spring',
    'LMAを用いた力覚提示装置と、VCA・ロードセル・加速度センサを備えたハンドル':
      'Force feedback device with a linear motor actuator and a handle fitted with a voice coil actuator, load cell and accelerometer',
    'スポンジ押し込み時の振動包絡と反力の概念図': 'Vibration envelopes and reaction force as a sponge is compressed',
    'HMDとトラッカーを装着し、振動提示装置のハンドルを押し引きする実験環境':
      'Participant wearing a headset and trackers while pushing and pulling a vibrating handle',
    '仮想ハンドル・仮想の手・動作インジケータを備えたVR実験環境': 'Virtual handle, hand and movement indicator in the VR experiment',
    '仮想研磨中の非接触・接触状態と力覚・振動提示の実験写真': 'Virtual polishing experiment showing contact and non-contact states with force and vibration feedback',
    '装着型力覚・振動提示装置と仮想研磨面への非接触・接触状態を示す図':
      'Wearable force and vibration feedback device, with and without contact with a virtual polishing surface',
    '力覚・振動触覚・視覚の提示装置と筋活動計測を組み合わせた実験環境':
      'Experiment combining force, vibrotactile and visual feedback with muscle activity recording'
  };
  const labels = {
    '仮想ばねの押し込み実験': 'Virtual spring experiment',
    '表示言語': 'Display language',
    'メインナビゲーション': 'Main navigation',
    'Unity / C#のコードを見る': 'View the Unity and C# code',
    'Pythonのコードを見る': 'View the Python code',
    'Rのコードを見る': 'View the R code',
    'Arduino / C++のコード・製作資料を見る': 'View the Arduino and C++ code and build notes',
    'Autodesk Fusion / 3Dプリンタの設計データを見る': 'View CAD and 3D printing files',
    '賞状を見る（PDF、新しいタブで開く）': 'Award certificate (PDF, opens in a new tab)',
    '授与書を見る（PDF、新しいタブで開く）': 'Scholarship certificate (PDF, opens in a new tab)'
  };

  const updates = [];
  const translatedGroups = new Set();

  function translateAttribute(element, attribute, translation) {
    if (!translation) return;
    const original = element.getAttribute(attribute);
    updates.push(english => {
      if (english) element.setAttribute(attribute, translation);
      else if (original === null) element.removeAttribute(attribute);
      else element.setAttribute(attribute, original);
    });
  }

  function translateGroup(element, english) {
    if (!english) return;
    const original = [...element.childNodes];
    const translated = typeof english === 'string' ? [document.createTextNode(english)] : english;
    translatedGroups.add(element);
    updates.push(useEnglish => element.replaceChildren(...(useEnglish ? translated : original)));
  }

  function translateAuthors(authors) {
    const translated = [];
    for (const part of authors.childNodes) {
      if (part.nodeName === 'STRONG') {
        const strong = document.createElement('strong');
        strong.textContent = 'Naruhiro Mega';
        translated.push(strong);
        continue;
      }
      part.textContent.split('，').forEach((item, index) => {
        if (index) translated.push(document.createTextNode(', '));
        const name = item.trim();
        if (!name) return;
        if (names[name]) {
          translated.push(document.createTextNode(names[name]));
        } else {
          const originalName = document.createElement('span');
          originalName.lang = 'ja';
          originalName.textContent = name;
          translated.push(originalName);
        }
      });
    }
    translateGroup(authors, translated);
    translateAttribute(authors, 'lang', 'en');
  }

  const alternateName = document.querySelector('.profile-name-secondary');
  translateGroup(document.getElementById('profile-name'), 'Naruhiro Mega');
  translateGroup(alternateName, '妻鹿 成紘');
  translateAttribute(alternateName, 'lang', 'ja');
  translateGroup(document.querySelector('.affiliation'), [
    document.createTextNode('Chuo University'),
    document.createElement('br'),
    document.createTextNode('Master’s program in Precision Engineering')
  ]);
  translateGroup(document.querySelector('.profile-intro'),
    'Naruhiro Mega studies how force and vibration can recreate the sensation of touch');
  translateGroup(document.querySelector('.profile-theme dt'), 'Research focus:');
  translateGroup(document.querySelector('.profile-theme dd'), 'How vibrotactile stimulation affects force perception');
  translateGroup(document.querySelector('.profile-keywords dt'), 'Keywords:');
  translateGroup(document.querySelector('.profile-lab-link'), 'Biomechatronics Laboratory');
  document.querySelectorAll('.section-heading h2').forEach(heading => {
    translateGroup(heading, heading.querySelector('[lang="en"]')?.textContent);
  });

  for (const [id, title] of Object.entries(titles)) {
    const heading = document.getElementById(id);
    translateGroup(heading, title);
    translateAttribute(heading, 'lang', 'en');
  }
  document.querySelectorAll('.authors[lang="ja"]').forEach(translateAuthors);
  document.querySelectorAll('.publication-summary').forEach(summary => {
    translateGroup(summary, summaries[summary.closest('article').getAttribute('aria-labelledby')]);
  });
  document.querySelectorAll('.skill-detail').forEach(detail => {
    translateGroup(detail, skills[detail.textContent.trim()]);
  });

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const original = node.nodeValue;
    const key = original.trim();
    if (!Object.hasOwn(text, key)) continue;
    let parent = node.parentElement;
    while (parent && !translatedGroups.has(parent)) parent = parent.parentElement;
    if (parent) continue;
    const translated = original.replace(key, text[key]);
    updates.push(english => { node.nodeValue = english ? translated : original; });
  }

  document.querySelectorAll('img[alt]').forEach(image => {
    translateAttribute(image, 'alt', descriptions[image.alt]);
  });
  document.querySelectorAll('[aria-label]').forEach(element => {
    const original = element.getAttribute('aria-label');
    if (labels[original]) {
      translateAttribute(element, 'aria-label', labels[original]);
      return;
    }
    const [subject, action] = original.split('：');
    const translatedAction = labels[action] || text[action];
    if (translatedAction) {
      const translatedSubject = text[subject] || subject.replace(/の図・写真$/, ' figures');
      translateAttribute(element, 'aria-label', translatedSubject + ' — ' + translatedAction);
    }
  });

  const header = switcher.closest('.site-header');
  const readingMarkers = [...document.querySelectorAll(
    'main > section, main h2, .publication, .coauthored-item, .award-row, .experience-row, .skill-entry'
  )];

  function readingPosition() {
    if (window.scrollY < 2) return null;
    const readingLine = header.getBoundingClientRect().bottom + 24;
    let position = null;
    let nearest = Infinity;
    for (const marker of readingMarkers) {
      const top = marker.getBoundingClientRect().top;
      const distance = Math.abs(top - readingLine);
      if (distance < nearest) {
        position = {marker, top};
        nearest = distance;
      }
    }
    return position;
  }

  let language = 'ja';
  function setLanguage(next, preservePosition = false) {
    if (language === next) return;
    const position = preservePosition ? readingPosition() : null;
    language = next;
    const english = next === 'en';
    for (const update of updates) update(english);
    document.documentElement.lang = next;
    document.title = english ? 'Naruhiro Mega' : japaneseTitle;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.language === next));
    }
    if (position) {
      const shift = position.marker.getBoundingClientRect().top - position.top;
      window.scrollBy({top: shift, behavior: 'instant'});
    }
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      setLanguage(button.dataset.language, true);
      try { localStorage.setItem(storageKey, language); } catch { /* In-page switching works without storage. */ }
    });
  }
  try {
    if (localStorage.getItem(storageKey) === 'en') setLanguage('en');
  } catch { /* Japanese is the default. */ }

  switcher.hidden = false;
})();
