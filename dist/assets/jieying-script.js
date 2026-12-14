// Bilingual shooting script for 《借影》Borrowed Shadow (180s, six scenes).
// Every scene keeps its original time code so the page reads like a script,
// not a synopsis. Chinese is the source text; English is the working translation.
export const jieyingScript = {
  id: 'jieying',
  title: { en: 'Borrowed Shadow', zh: '借影' },
  meta: {
    en: '180 seconds · six scenes · oriental folk-tale animation',
    zh: '180 秒 · 六场 · 东方志怪动画短片',
  },
  theme: {
    en: 'Forgetting a crime does not mean the crime never happened.',
    zh: '忘记罪恶，并不代表罪恶从未发生。',
  },
  synopsis: {
    en: 'In a year of drought a remote village begins to lose its shadows, one household after another. People without shadows stop feeling pain, hunger and age — and slowly stop feeling anything at all, turning as flat as paper figures. Asheng, a young papermaker, notices his own shadow slipping and follows the traces to the shrine and the dry well. There he learns the village once traded its shadows for forgetting, to erase a shared guilt from a fire years ago. The fire took his mother; everyone who heard her call chose silence. He smashes the black lamp where the shadows are kept, forcing the village to remember — and, for a few seconds, bringing his mother’s shadow back.',
    zh: '大旱之年，一座偏僻村庄里的人接连失去了影子。没有影子的人不再感到疼痛、饥饿与衰老，却也逐渐失去情绪，变得像没有生气的纸人。年轻纸匠阿生察觉自己的影子也出现异样，循着线索来到祠堂与古井，最终发现村民曾以影子换取遗忘，只为抹去多年前一场火灾中的集体罪责。那场火夺走了阿生母亲的生命，而所有听见呼救的人都选择了沉默。阿生打碎封存影子的黑油灯，让村民重新面对记忆，也让母亲的影子短暂归来。',
  },
  characters: [
    {
      name: { en: 'Asheng', zh: '阿生' },
      role: {
        en: 'Young papermaker. Quiet, sharp-eyed; his mother died in the fire years ago, and he is the one who follows the village’s anomaly back to its source.',
        zh: '年轻纸匠，沉默敏锐，因母亲多年前死于火灾而追查村中异象。',
      },
    },
    {
      name: { en: 'The Blind Old Woman', zh: '老妪' },
      role: {
        en: 'Keeper of the shrine and of the secret of the shadow trade. A bystander at the fire — and the first to give up her shadow.',
        zh: '祠堂里的盲眼老妇，知晓影子交易的秘密；她曾是火灾现场的旁观者，也是第一个交出影子的人。',
      },
    },
    {
      name: { en: 'Asheng’s Mother (the shadow)', zh: '阿生母亲（影子）' },
      role: {
        en: 'Appears only at the climax, to tell her son to stop looking for excuses for the people who watched.',
        zh: '只在高潮中短暂显现，提醒阿生不要替旁观者寻找借口。',
      },
    },
    {
      name: { en: 'The Villagers', zh: '村民' },
      role: {
        en: 'All took part in the trade, using forgetting to escape what they did that night.',
        zh: '集体参与影子交易，以遗忘逃避当年的罪责。',
      },
    },
  ],
  scenes: [
    {
      no: { en: 'Scene 1', zh: '第一场' },
      name: { en: 'The Village Without Shadows', zh: '无影村' },
      time: '0:00–0:25',
      beat: { en: '25s', zh: '25 秒' },
      image: {
        en: 'Dusk. A drought-stricken village under grey-white fog. Cracked earth, dead branches, half-shut wooden doors pass in sequence. Villagers walk under the eaves with nothing at their feet — not one of them casts a shadow.',
        zh: '黄昏，久旱的村庄笼罩在灰白雾气中。龟裂的土地、干枯的树枝、半掩的木门依次掠过。村民从屋檐下走过，脚边空空荡荡，没有一个人带着影子。',
      },
      action: {
        en: 'A child squats and reaches for the ground under his feet. His mother pulls him up and dusts the mud off his hands. Asheng watches from a distance, then looks down at his own shadow: it lags half a beat behind him, lifting its hand only after he does.',
        zh: '一个孩子蹲在地上，伸手摸自己的脚下。母亲迅速把他拉起来，替他拍掉手上的泥。阿生站在远处观察，低头看向自己的影子。影子比他的动作慢了半拍，迟疑着才抬起手。',
      },
      lines: [
        { who: { en: 'Child', zh: '孩子' }, say: { en: 'Mother, where has my shadow gone?', zh: '娘，我的影子去哪儿了？' } },
        { who: { en: 'Mother', zh: '母亲' }, say: { en: 'Don’t ask. No shadow is a good thing.', zh: '别问。没有影子，反倒是好事。' } },
        { who: { en: 'Asheng', zh: '阿生' }, say: { en: '(low) Even a shadow… can be lost?', zh: '（低声）连影子……也能丢吗？' } },
      ],
      cut: {
        en: 'Wind moves through the empty lane; paper lanterns sway against the wall. Asheng lifts his head — a faint wooden-fish knock comes from the shrine.',
        zh: '风吹过空荡的街巷，墙上的纸灯笼轻轻摇晃。阿生抬头，祠堂方向传来一声微弱的木鱼声。',
      },
    },
    {
      no: { en: 'Scene 2', zh: '第二场' },
      name: { en: 'The Shrine’s Secret', zh: '祠堂之谜' },
      time: '0:25–0:50',
      beat: { en: '25s', zh: '25 秒' },
      image: {
        en: 'Night falls. Dust on the offering table, a few candles guttering. A blind old woman sits before the altar, a row of black paper figures standing beside her. Asheng pushes the door open; the draft presses the flame almost flat against the wick.',
        zh: '夜色降临。祠堂里供桌积灰，几盏残烛忽明忽暗。盲眼老妪坐在神龛前，身旁立着一排黑色纸人。阿生推门进入，烛火被风压得几乎贴向灯芯。',
      },
      action: {
        en: 'Asheng walks up to her and stares at the bare ground under her feet. She does not look up, as if she already knew he would come.',
        zh: '阿生走到老妪面前，盯着她脚下空白的地面。老妪没有抬头，像是早已知道他会来。',
      },
      lines: [
        { who: { en: 'Asheng', zh: '阿生' }, say: { en: 'Did you take the villagers’ shadows?', zh: '村里人的影子，是不是被你拿走了？' } },
        { who: { en: 'Old Woman', zh: '老妪' }, say: { en: 'A shadow is one’s own. No one can take it away.', zh: '影子是自己的，谁也拿不走。' } },
        { who: { en: 'Asheng', zh: '阿生' }, say: { en: 'Then why does no one have one?', zh: '那他们为什么都没有影子？' } },
        { who: { en: 'Old Woman', zh: '老妪' }, say: { en: 'Because they no longer want it.', zh: '因为他们不想要了。' } },
        { who: { en: 'Old Woman', zh: '老妪' }, say: { en: 'A shadow remembers everything its owner has done. Give it up, and you forget the thing you least want to remember.', zh: '影子记得主人做过的一切。交出影子，就能忘掉最不愿记起的事。' } },
        { who: { en: 'Old Woman', zh: '老妪' }, say: { en: 'Only people who have done wrong are afraid of their own shadow.', zh: '做过亏心事的人，才怕自己的影子。' } },
      ],
      cut: {
        en: 'A cat screams outside. Asheng turns. Wind floods the shrine and the candles die at once. When he turns back the old woman is gone; beside the table a black paper figure slowly lifts its head, and a thin crack opens across its face.',
        zh: '屋外忽然传来一声凄厉猫叫。阿生猛地回头。风声灌入祠堂，烛火骤然熄灭。等他转回身，老妪已不见踪影。供桌旁的黑纸人缓缓抬起头，脸上浮出一道细长的裂口。',
      },
    },
    {
      no: { en: 'Scene 3', zh: '第三场' },
      name: { en: 'What the Well Kept', zh: '井底的秘密' },
      time: '0:50–1:15',
      beat: { en: '25s', zh: '25 秒' },
      image: {
        en: 'Following scraps of black paper, Asheng reaches the dry village well. The walls are damp and black, plastered with cut-paper figures; a name is written on every chest.',
        zh: '阿生循着纸人留下的黑色纸屑来到村中枯井。井壁潮湿发黑，密密麻麻贴满剪纸人形，每张纸人胸前都写着一个名字。',
      },
      action: {
        en: 'He lifts a burning spill to the wall and finds, among the names, “Asheng’s Mother”. He tears that figure down; a line of dark red writing shows on its back. A faint echo rises from the bottom of the well.',
        zh: '阿生举起火折子照向井壁，在一排名字中看见“阿生之母”。他伸手撕下一张纸人，纸背露出一行暗红色小字。井底传来细微的回声。',
      },
      lines: [
        { who: { en: 'Asheng', zh: '阿生' }, say: { en: 'Mother… why is it you?', zh: '娘……怎么会是你？' } },
        { who: { en: 'Writing on the paper', zh: '纸背字迹' }, say: { en: 'Trade the shadow for forgetting; guilt dissolves, the living rest.', zh: '以影换忘，罪消人安。' } },
        { who: { en: 'Voice from the well', zh: '井底声音' }, say: { en: 'Asheng…', zh: '阿生……' } },
        { who: { en: 'Asheng', zh: '阿生' }, say: { en: '(urgent) Mother, is that you?', zh: '（急切）娘，是你吗？' } },
      ],
      cut: {
        en: 'Black fog surges up the shaft and twisted shadows climb the bricks. Asheng steps back, the spill goes out, cut to black.',
        zh: '井底骤然涌起黑雾，几道扭曲的影子沿井壁向上攀爬。阿生后退，火折子熄灭，画面切入黑场。',
      },
    },
    {
      no: { en: 'Scene 4', zh: '第四场' },
      name: { en: 'The Truth Turns', zh: '真相反转' },
      time: '1:15–1:45',
      beat: { en: '30s', zh: '30 秒' },
      image: {
        en: 'Outside the shrine, still dark. The old woman stands in the doorway with no shadow behind her. Asheng runs up with the paper figure bearing his mother’s name and throws it at her feet.',
        zh: '祠堂外，天色仍暗。老妪站在门前，身后没有影子。阿生攥着写有母亲名字的纸人冲来，将纸片摔在她面前。',
      },
      action: {
        en: 'She is silent for a long time, then reaches down to touch the paper. Asheng steps closer; the anger he has held for years breaks out of him.',
        zh: '老妪沉默许久，伸手摸向纸片。阿生逼近一步，压抑多年的愤怒终于爆发。',
      },
      lines: [
        { who: { en: 'Asheng', zh: '阿生' }, say: { en: 'That fire. What really happened?', zh: '那场火，到底是怎么回事？' } },
        { who: { en: 'Old Woman', zh: '老妪' }, say: { en: 'No demon started it. A villager knocked over the lamp oil.', zh: '那场火，不是妖怪放的。是村里人打翻了灯油。' } },
        { who: { en: 'Old Woman', zh: '老妪' }, say: { en: 'When it caught, your mother was still inside.', zh: '火烧起来时，你娘还在里面。' } },
        { who: { en: 'Asheng', zh: '阿生' }, say: { en: 'Then why did nobody save her?', zh: '那为什么没人救她？' } },
        { who: { en: 'Old Woman', zh: '老妪' }, say: { en: 'Because we all heard her calling, and not one of us dared go in.', zh: '因为我们都听见了她的呼救，却没有一个人敢进去。' } },
        { who: { en: 'Asheng', zh: '阿生' }, say: { en: '(shaking) You were outside that door too?', zh: '（声音发颤）你也在门外？' } },
        { who: { en: 'Old Woman', zh: '老妪' }, say: { en: 'I was. They traded their shadows for forgetting. So did I.', zh: '我在。他们用影子换取遗忘，我也一样。' } },
        { who: { en: 'Asheng', zh: '阿生' }, say: { en: 'You gave up your own shadow?', zh: '你交出了自己的影子？' } },
        { who: { en: 'Old Woman', zh: '老妪' }, say: { en: 'I was the first to hand it over.', zh: '我是第一个交出影子的。' } },
      ],
      action2: {
        en: 'Asheng looks down: the ground under her is empty. She lowers her head slowly — no tears, only exhaustion she can no longer hide.',
        zh: '阿生看向老妪脚下。地面空无一物。老妪缓缓低下头，脸上没有泪，只有无法掩饰的疲惫。',
      },
      cut: {
        en: 'A rooster crows far off. Deep inside the shrine a black oil lamp lights itself, and countless shadows churn inside its wick.',
        zh: '远处传来鸡鸣。祠堂深处，一盏黑色油灯忽然亮起，灯芯里有无数影子翻涌。',
      },
    },
    {
      no: { en: 'Scene 5', zh: '第五场' },
      name: { en: 'The Shadows Return', zh: '影归众人' },
      time: '1:45–2:35',
      beat: { en: '50s', zh: '50 秒' },
      image: {
        en: 'The shrine square before dawn. The black lamp stands at the centre of the offering table, its body pulsing like something alive, countless twisted faces pressed inside. Villagers gather one by one, their faces still blank.',
        zh: '黎明前的祠堂广场。黑色油灯置于供桌中央，灯身像活物般鼓动，里面挤压着无数张扭曲的人脸。村民陆续聚集，却仍是一张张没有表情的脸。',
      },
      action: {
        en: 'Asheng rushes forward and seizes the lamp. The old woman lunges to stop him, her thin hand clamped on his sleeve.',
        zh: '阿生冲上前，一把抓住油灯。老妪扑来阻拦，枯瘦的手紧紧抓住他的衣袖。',
      },
      lines: [
        { who: { en: 'Old Woman', zh: '老妪' }, say: { en: 'Don’t open it! They’ve forgotten. Why make them hurt again?', zh: '别打开它！他们已经忘了！为什么还要让他们再痛一次？' } },
        { who: { en: 'Asheng', zh: '阿生' }, say: { en: 'If you forget it, does it stop having happened?', zh: '忘了，就能当作没发生过吗？' } },
      ],
      action2: {
        en: 'He lifts the lamp high and smashes it on the ground. The body breaks and black fog erupts. Countless shadows tear free, sweep across the eaves, the treetops and the shrine beams — then drop hard back to their owners’ feet.',
        zh: '阿生将油灯高高举起，狠狠砸向地面。灯身碎裂，黑雾冲天而起。无数影子从灯中挣脱，掠过屋檐、树梢与祠堂梁柱，随后猛地落回各自主人脚下。',
      },
      flashback: {
        en: 'Memory returns in fragments: a hand knocking over the oil; someone hearing the cry and turning away; doors and windows shut tight; fire swallowing the porch while Asheng’s mother beats on the wooden door. The villagers finally see what they were that night.',
        zh: '记忆如碎片般闪回：有人失手打翻灯油；有人听见呼救，却转身逃离；有人紧闭门窗；火光吞没门廊，阿生母亲在火中拍打木门。村民终于看见自己当年的模样。',
      },
      lines2: [
        { who: { en: 'Villager A', zh: '村民甲' }, say: { en: '(breaking) It was me… I knocked the lamp over!', zh: '（崩溃）是我……是我把灯打翻的！' } },
        { who: { en: 'Villager B', zh: '村民乙' }, say: { en: '(kneeling) I heard her… I heard her!', zh: '（跪倒）我听见了……我明明听见了！' } },
        { who: { en: 'Old Woman', zh: '老妪' }, say: { en: '(crying out) I’m sorry… I’m sorry…', zh: '（哭喊）对不起……对不起……' } },
      ],
      action3: {
        en: 'The shadow under Asheng’s feet settles again — but it does not move with him. It slowly raises its head, and its outline becomes his mother. Asheng freezes, eyes wet.',
        zh: '阿生脚下的影子重新归位，却没有随他移动。影子缓缓抬起头，轮廓逐渐变成母亲的模样。阿生僵在原地，眼中含泪。',
      },
      lines3: [
        { who: { en: 'Mother’s Shadow', zh: '母亲的影子' }, say: { en: 'Asheng. Stop looking for excuses for them.', zh: '阿生，别再替他们寻找借口了。' } },
      ],
      action4: {
        en: 'The shadow reaches out as if to touch his face, and turns to black smoke before it lands, scattering into the morning wind. Asheng does not chase it. He stands where he is.',
        zh: '母亲的影子伸手，像要抚摸阿生的脸，却在触碰前化作一缕黑烟，消散在晨风里。阿生没有追，只是站在原地。',
      },
    },
    {
      no: { en: 'Scene 6', zh: '第六场' },
      name: { en: 'The Shadow Remains', zh: '影子还在' },
      time: '2:35–3:00',
      beat: { en: '25s', zh: '25 秒' },
      image: {
        en: 'Daylight breaks through the cloud and falls on the stone road. The villagers have their shadows back: some kneel with their faces in their hands, some sit staring at the ground. Asheng shoulders his papermaker’s tools and walks out of the village alone.',
        zh: '天光穿过云层，落在村庄的石板路上。村民重新拥有了影子，有人跪在地上掩面哭泣，有人呆坐着不敢抬头。阿生背起纸匠工具，独自走出村口。',
      },
      action: {
        en: 'The old woman sits in front of the shrine holding a sheet of black paper. Sunlight reaches it; the paper curls, burns, and becomes ash. She has no shadow, and she does not move.',
        zh: '老妪坐在祠堂门前，手里捏着一张黑纸。阳光照到纸上，黑纸一点点卷曲、燃尽，最后化作灰烬。她没有影子，仍旧坐在原处。',
      },
      lines: [
        { who: { en: 'Old Woman', zh: '老妪' }, say: { en: '(softly) So forgetting was the heaviest punishment of all.', zh: '（轻声）原来，忘了才是最重的惩罚。' } },
      ],
      action2: {
        en: 'The camera rises slowly and fog closes over the village again. On the ground, shadows stretch out quietly, one after another.',
        zh: '镜头缓缓升高，村庄被晨雾重新覆盖。地面上，一道道影子静静延伸。',
      },
      card: {
        en: 'People fear ghosts a little; ghosts fear people more. But some ghosts were people first.',
        zh: '人怕鬼三分，鬼怕人七分。可有些鬼，原本就是人。',
      },
    },
  ],
  style: {
    en: 'The whole film uses an oriental folk-tale animation language: two-dimensional hand-drawn linework with ink wash and cut-paper layering, keeping the fibre of rice paper, the grain of old walls and the detail of ritual objects. The first half withholds — negative space, fog, low-saturation grey-brown and pools of candlelight. After the reveal, firelight, black fog and moving shadows carry the shock; the ending lets morning light enter slowly and closes on stillness. Performances stay restrained; only the shadows are allowed to stretch and distort, so that “shadow memory” reads as a rule of the world.',
    zh: '整体采用东方志怪动画视觉语言：二维手绘线条结合水墨晕染与剪纸层次，保留宣纸纤维、旧墙肌理和民俗器物细节。前半段以留白、雾气、低饱和灰褐色与局部烛光营造压抑和悬疑；真相揭示后，通过火光、黑雾与影子的流动强化情绪冲击；结尾让晨光缓慢进入画面，以静止和留白收束。人物动作克制，影子可适度夸张变形，突出“影子记忆”的超现实规则。',
  },
  timing: [
    { scene: { en: '1 · The Village Without Shadows', zh: '1 · 无影村' }, time: '0:00–0:25', beat: { en: '25s', zh: '25 秒' } },
    { scene: { en: '2 · The Shrine’s Secret', zh: '2 · 祠堂之谜' }, time: '0:25–0:50', beat: { en: '25s', zh: '25 秒' } },
    { scene: { en: '3 · What the Well Kept', zh: '3 · 井底的秘密' }, time: '0:50–1:15', beat: { en: '25s', zh: '25 秒' } },
    { scene: { en: '4 · The Truth Turns', zh: '4 · 真相反转' }, time: '1:15–1:45', beat: { en: '30s', zh: '30 秒' } },
    { scene: { en: '5 · The Shadows Return', zh: '5 · 影归众人' }, time: '1:45–2:35', beat: { en: '50s', zh: '50 秒' } },
    { scene: { en: '6 · The Shadow Remains', zh: '6 · 影子还在' }, time: '2:35–3:00', beat: { en: '25s', zh: '25 秒' } },
  ],
};

export const scripts = { jieying: jieyingScript };
