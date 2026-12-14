// Bilingual copy for the six short films. Replace the text, posters and the
// optional `watch` URL with your own release links; everything else follows.
export const works = [
  {
    id: 'jieying',
    title: { en: 'Borrowed Shadow', zh: '借影' },
    year: '2026',
    duration: '03:03',
    summary: {
      en: 'The whole village traded its shadows for forgetting. One papermaker wants them back.',
      zh: '全村把影子换成了遗忘，只有一个人想把它们要回来。',
    },
    description: {
      en: [
        'Borrowed Shadow is the finished piece in this portfolio: a three-minute oriental folk-tale short, taken from script and storyboard through generation and edit. In a year of drought a remote village has been trading its shadows for forgetting — no pain, no hunger, no aging, and no feeling either. Asheng the papermaker finds his mother’s name on a paper figure at the bottom of the dry well, and learns what the entire village chose to forget.',
        'Everything on this page is the real material: the film plays in full below, and the six-scene shooting script — time codes, dialogue, visual notes — is printed underneath it in the same order the shots were generated and cut.',
      ],
      zh: [
        '《借影》是这个作品集里真正完成的一部：三分钟东方志怪短片，从剧本、分镜、生成到剪辑全部自己走完。大旱的村子里，人们用影子换取遗忘——不再痛、不再饿、不再老，也不再有任何情绪。纸匠阿生在枯井里的纸人上看见母亲的名字，才知道全村一起忘掉的是什么。',
        '这一页放的都是实物：正片可以完整播放，下面是六场戏的文字剧本——时间码、对白、视听风格，和我生成、剪辑时的顺序一致。',
      ],
    },
    facts: [
      { label: { en: 'Genre', zh: '类型' }, value: { en: 'Oriental folk tale · finished short', zh: '东方志怪 · 成片短片' } },
      { label: { en: 'Runtime', zh: '片长' }, value: { en: '03:03 · six scenes', zh: '03:03 · 六场' } },
      { label: { en: 'Format', zh: '规格' }, value: { en: '1920×1080 · with sound', zh: '1920×1080 · 有声' } },
      { label: { en: 'Roles', zh: '参与' }, value: { en: 'Script · storyboard · generation · edit', zh: '剧本 · 分镜 · 生成 · 剪辑' } },
    ],
    watch: '',
    film: { file: 'jieying-film.mp4', poster: 'jieying-film-poster.webp' },
    stills: [
      { file: 'jieying-still-01.webp', label: { en: 'Asheng outside the shrine', zh: '祠堂门外的阿生' } },
      { file: 'jieying-still-02.webp', label: { en: 'The old woman and her paper puppets', zh: '老妪与剪纸偶' } },
      { file: 'jieying-still-03.webp', label: { en: 'The one who kneels', zh: '跪地的人' } },
    ],
    script: 'jieying',
    scriptFile: 'jieying-script.docx',
  },
  {
    id: 'zhenxiang',
    title: { en: 'Ten Seconds of Truth', zh: '十秒真相' },
    year: '2026',
    duration: '04:19',
    summary: {
      en: 'A ten-second clip convicted a student. The full clip runs two minutes and thirty-seven.',
      zh: '一段十秒视频给一个男生定了罪，完整的那条有 2 分 37 秒。',
    },
    description: {
      en: [
        'Ten Seconds of Truth is the second finished piece here: a campus story in four acts and nineteen scenes, from the question “how do I word the headline” to the last line on a dark phone screen. Lin Xiao runs the campus account; Chen Mo is the student in the clip; the ten seconds are all anyone watches.',
        'The film is shot in a live-action key — faces, corridors, offices, a security room — and keeps returning to the screen someone is reading. The full cut runs 4:19; the nineteen-scene script is printed below, act by act, with the dialogue as written.',
      ],
      zh: [
        '《十秒真相》是这里的第二部成片：四幕十九场的校园现实题材，从“标题怎么写”一路推到黑屏上最后那句“你怎么保证，这一次看到的就是真相”。林晓运营校园公众号，陈默是视频里的那个男生，十秒是所有人愿意看完的长度。',
        '全片走真人实拍质感——脸、走廊、办公室、监控室，镜头反复回到那块正在被人阅读的屏幕。正片全长 4 分 19 秒；下面是十九场的文字剧本，按四幕分段，对白照原稿录入。',
      ],
    },
    facts: [
      { label: { en: 'Genre', zh: '类型' }, value: { en: 'Social realism · campus drama', zh: '现实题材 · 校园社会议题' } },
      { label: { en: 'Runtime', zh: '片长' }, value: { en: '04:19 · 4 acts, 19 scenes', zh: '04:19 · 四幕十九场' } },
      { label: { en: 'Format', zh: '规格' }, value: { en: '1450×1080 · with sound', zh: '1450×1080 · 有声' } },
      { label: { en: 'Roles', zh: '参与' }, value: { en: 'Script · generation · edit · sound', zh: '剧本 · 生成 · 剪辑 · 声音' } },
    ],
    watch: '',
    film: { file: 'zhenxiang-film.mp4', poster: 'zhenxiang-film-poster.webp' },
    stills: [
      { file: 'zhenxiang-still-01.webp', label: { en: 'Recognised in the corridor', zh: '在走廊里被认出' } },
      { file: 'zhenxiang-still-02.webp', label: { en: 'The campus account desk', zh: '公众号编辑部' } },
      { file: 'zhenxiang-still-03.webp', label: { en: 'The security room: a blind spot', zh: '监控室：那个死角' } },
    ],
    script: 'zhenxiang',
    scriptFile: 'zhenxiang-script.docx',
  },
  {
    id: 'zhulong',
    title: { en: 'Zhulong', zh: '烛龙' },
    year: '2026',
    duration: '03:20',
    summary: {
      en: 'A bronze dragon above the cloud sea swallows the last daylight.',
      zh: '云海之上，一条青铜色的龙吞下了最后一缕日光。',
    },
    description: {
      en: [
        'Above the snow line, a shepherd waits on a cliff for a sunrise that will not come. Below the clouds someone lights a bronze altar, and the dragon that has slept for a thousand years opens its eyes and carries the last daylight into the mountain.',
        'The film is cut like one long take: a face, a push into the cloud sea, then the dragon’s pupil pulling the camera back to the human world. One character sheet keeps the shepherd’s face stable across every shot.',
      ],
      zh: [
        '雪线以上，牧羊人在崖边等一场不会来的日出。云海之下有人点燃青铜祭坛，沉睡千年的烛龙睁开眼，衔住最后一线日光，把它拖进山腹。',
        '全片按“一镜到底”的思路剪辑：从人脸推向云海，再由龙的瞳孔把镜头拉回人间。生成时用同一张角色三视图锁定人物样貌，避免跨镜头漂移。',
      ],
    },
    facts: [
      { label: { en: 'Genre', zh: '类型' }, value: { en: 'Eastern mythology · single episode', zh: '东方神话 · 单集短片' } },
      { label: { en: 'Runtime', zh: '片长' }, value: { en: '03:20', zh: '03:20' } },
      { label: { en: 'Roles', zh: '参与' }, value: { en: 'Script · storyboard · generation · edit', zh: '剧本 · 分镜 · 生成 · 剪辑' } },
      { label: { en: 'Pipeline', zh: '流程' }, value: { en: 'Script → board → generate → composite', zh: '剧本 → 分镜 → 生成 → 合成' } },
    ],
    watch: '',
  },
  {
    id: 'piying',
    title: { en: 'Shadow Play', zh: '皮影·夜行' },
    year: '2026',
    duration: '02:40',
    summary: {
      en: 'One lamp, one sheet of ox hide, and an assassin who refuses to leave the stage.',
      zh: '一盏灯，一张牛皮，一个不肯谢幕的刺客。',
    },
    description: {
      en: [
        'A shadow puppet walks out of her screen at midnight and into the palace she was carved to haunt. Every blade in the film is a beam of light: when the lamp moves, the fight moves with it.',
        'The visual language borrows from Shaanxi shadow puppetry — pierced hide, mineral pigment, and a hard warm lamp against deep brown. Each shot was generated from the same carved silhouette so the joints never lose their folk-art edge.',
      ],
      zh: [
        '子夜，影偶从幕布上走下来，走进她生来就该去的宫城。片子里每一把刀都是光：灯一移动，打斗就跟着移动。',
        '视觉语言取自陕西皮影——镂空的牛皮、矿物颜料、深褐底子上的一盏硬暖光。每个镜头都从同一张雕好的侧影生成，关节始终保留民间的刀味。',
      ],
    },
    facts: [
      { label: { en: 'Genre', zh: '类型' }, value: { en: 'Folk art · light and shadow', zh: '非遗皮影 · 光影短片' } },
      { label: { en: 'Runtime', zh: '片长' }, value: { en: '02:40', zh: '02:40' } },
      { label: { en: 'Roles', zh: '参与' }, value: { en: 'Concept · storyboard · generation · sound', zh: '概念 · 分镜 · 生成 · 声音' } },
      { label: { en: 'Reference', zh: '参考' }, value: { en: 'Shaanxi shadow puppetry', zh: '陕西皮影戏' } },
    ],
    watch: '',
  },
  {
    id: 'nisu',
    title: { en: 'Clay Figures', zh: '泥塑录' },
    year: '2026',
    duration: '03:05',
    summary: {
      en: 'An old craftsman gives every clay face its own expression. One of them refuses to dry.',
      zh: '老匠人给每个泥人都捏了一张脸，只有一个脸不肯干。',
    },
    description: {
      en: [
        'In a workshop filled with unfinished faces, an old craftsman works by the last window light. At night the shelves begin to breathe, and the face he has been avoiding for thirty years finally looks back at him.',
        'The whole film is built to feel handmade: fingerprints on the clay, dust in the light, a slight stop-motion stagger in the movement. Skin texture was kept deliberately uneven so the “AI” never looks cleaner than the hands.',
      ],
      zh: [
        '堆满半成品面孔的作坊里，老匠人靠着最后一格窗光干活。入夜之后，架子上的人脸开始呼吸，他躲了三十年的那张脸终于回头看他。',
        '整部片子刻意做成手作质感：泥上的指纹、光里的浮尘、动作里一点定格动画的顿感。皮肤纹理保持不均匀，让“AI”永远不比那双手更干净。',
      ],
    },
    facts: [
      { label: { en: 'Genre', zh: '类型' }, value: { en: 'Stop-motion texture · craft', zh: '定格质感 · 手作短片' } },
      { label: { en: 'Runtime', zh: '片长' }, value: { en: '03:05', zh: '03:05' } },
      { label: { en: 'Roles', zh: '参与' }, value: { en: 'Script · character design · generation · edit', zh: '剧本 · 角色设定 · 生成 · 剪辑' } },
      { label: { en: 'Look', zh: '影像' }, value: { en: 'Miniature set, warm brown palette', zh: '微缩场景 · 暖褐色调' } },
    ],
    watch: '',
  },
  {
    id: 'changan',
    title: { en: "Snow Over Chang'an", zh: '长安雪夜' },
    year: '2025',
    duration: '04:10',
    summary: {
      en: 'On a snowy night in the Tang capital, a female official walks the whole ward wall with one lantern.',
      zh: '天宝年间的雪夜里，女官提着一盏灯，走完了整条坊墙。',
    },
    description: {
      en: [
        'A ledger is missing, a gate is left unlocked, and the woman carrying the lantern is the only one who notices. The camera never leaves her side; the case is solved by what the light touches and what it refuses to.',
        'Cold blue night against one red robe was the rule for every frame. Snow, fog and the narrow depth of field between ward walls do most of the storytelling.',
      ],
      zh: [
        '一本账册不见了，一道坊门没有落锁，只有提灯的人注意到了。镜头始终跟着她，案子是靠灯光照到什么、又刻意避开什么来破的。',
        '冷蓝夜色与一件红袍，是全片每个镜头的规矩。雪、雾，以及坊墙之间那条很浅的景深，承担了大部分叙事。',
      ],
    },
    facts: [
      { label: { en: 'Genre', zh: '类型' }, value: { en: 'Tang dynasty · mystery', zh: '唐风悬疑 · 短片' } },
      { label: { en: 'Runtime', zh: '片长' }, value: { en: '04:10', zh: '04:10' } },
      { label: { en: 'Roles', zh: '参与' }, value: { en: 'Script · costume reference · generation · edit', zh: '剧本 · 服化参考 · 生成 · 剪辑' } },
      { label: { en: 'Look', zh: '影像' }, value: { en: 'Cold night, one red accent', zh: '冷调夜色 · 一点朱红' } },
    ],
    watch: '',
  },
  {
    id: 'zhiyuan',
    title: { en: 'The Kite', zh: '纸鸢' },
    year: '2025',
    duration: '02:55',
    summary: {
      en: 'The string breaks, and the kite goes to the places the child has not been yet.',
      zh: '线断了，风筝就替孩子去了他还没去过的地方。',
    },
    description: {
      en: [
        'A boy on a Jiangnan rooftop lets go of a paper kite, and follows it in his imagination across the roofs, the river and the fog. Nothing much happens; everything changes.',
        'Ink wash backgrounds were composited with photographed rooftops so the paper grain stays visible at full size. The film is quiet on purpose — one line of narration, no music until the last twenty seconds.',
      ],
      zh: [
        '江南屋顶上的男孩松开了一只纸鸢，然后在想象里跟着它越过屋脊、河流与雾。什么也没发生，什么都变了。',
        '水墨背景与实拍屋顶合成，让宣纸的颗粒在满幅时依然看得见。这部片子刻意安静：只有一句旁白，最后二十秒才进音乐。',
      ],
    },
    facts: [
      { label: { en: 'Genre', zh: '类型' }, value: { en: 'Ink wash · family', zh: '水墨 · 亲情短片' } },
      { label: { en: 'Runtime', zh: '片长' }, value: { en: '02:55', zh: '02:55' } },
      { label: { en: 'Roles', zh: '参与' }, value: { en: 'Story · ink art · generation · sound', zh: '故事 · 水墨绘制 · 生成 · 声音' } },
      { label: { en: 'Look', zh: '影像' }, value: { en: 'Rice paper, ink gradient, one cinnabar red', zh: '宣纸 · 墨色渐变 · 一点朱砂' } },
    ],
    watch: '',
  },
  {
    id: 'guixu',
    title: { en: 'Guixu', zh: '归墟' },
    year: '2025',
    duration: '03:30',
    summary: {
      en: 'In the whirlpool at the bottom of the sea floats every book that was read once and then forgotten.',
      zh: '海底的漩涡里，漂着所有被读过、又被忘掉的书。',
    },
    description: {
      en: [
        'A figure in white sinks into the great vortex called Guixu, where the sea returns everything it has taken. Fish made of light circle the pages; the deeper the camera goes, the quieter it becomes.',
        'Built almost entirely from vertical falls and radial camera moves, so the whirlpool reads as architecture rather than water. Cold cyan and a faint bioluminescent green were the only two colours allowed.',
      ],
      zh: [
        '白衣人沉入名为“归墟”的大漩涡，那是海归还一切的地方。发光的鱼群绕着残页打转；镜头越往下，声音越少。',
        '几乎全部由垂直下坠与径向运镜构成，让漩涡读起来像建筑而不是水。全片只允许两种颜色：冷青与一点生物荧光绿。',
      ],
    },
    facts: [
      { label: { en: 'Genre', zh: '类型' }, value: { en: 'Deep-sea myth · short', zh: '深海神话 · 短片' } },
      { label: { en: 'Runtime', zh: '片长' }, value: { en: '03:30', zh: '03:30' } },
      { label: { en: 'Roles', zh: '参与' }, value: { en: 'Concept · camera design · generation · composite', zh: '概念 · 运镜设计 · 生成 · 合成' } },
      { label: { en: 'Look', zh: '影像' }, value: { en: 'Cold cyan, bioluminescent green', zh: '冷青 · 荧光绿' } },
    ],
    watch: '',
  },
];

export const workById = id => works.find(work => work.id === id) || null;
