// Bilingual script for 《十秒真相》Ten Seconds of Truth: four acts, nineteen
// scenes. Chinese is the writer's text; English is a working translation.
// Scene time codes are given by act, as in the original document.
export const zhenxiangScript = {
  id: 'zhenxiang',
  title: { en: 'Ten Seconds of Truth', zh: '十秒真相' },
  meta: {
    en: 'Four acts · nineteen scenes · contemporary campus drama',
    zh: '四幕 · 十九场 · 当代校园现实题材',
  },
  theme: {
    en: 'Ten seconds can show you a moment. It does not always show you the truth.',
    zh: '十秒，可以让你看到一个瞬间，却不一定让你看到真相。',
  },
  synopsis: {
    en: 'A ten-second clip goes viral: a student walks past an old man lying in the road and does not stop. Lin Xiao, who runs the campus WeChat account, recognises him — Chen Mo, from the same department — and posts a headline before she has checked a single fact. The next morning he is recognised in the corridor, doxxed, and buried in abuse. Following her own doubt, Lin Xiao searches for the earliest source and finds the original upload, 2 minutes 37 seconds long: at 00:10 Chen Mo stops, turns back, kneels, calls an ambulance and stays until the paramedics arrive. She corrects the article and apologises. Under the corrected post, one comment waits for her: how can you be sure that what you are looking at this time is the truth?',
    zh: '一条十秒视频冲上热门：一个男生路过倒地的老人，没有停留。运营校园公众号的林晓认出他是同部门的陈默，在没有任何核实的情况下把标题发了出去。第二天，他在走廊里被认出、被人肉、被陌生人的辱骂淹没。顺着自己的怀疑，林晓去找最早的来源，最终在公众号后台的匿名投稿里找到那条完整视频——2 分 37 秒：00:10，陈默停下、回头、跑回老人身边、蹲下、拨打急救电话，一直等到医护人员到场。她改了稿子，道了歉。在更正后的文章下，一条陌生评论等着她：你怎么保证，这一次看到的就是真相？',
  },
  characters: [
    {
      name: { en: 'Lin Xiao', zh: '林晓' },
      role: {
        en: 'Student journalist running the campus account. She writes the headline, then has to live with what it does.',
        zh: '校园公众号的运营者。标题是她写的，后果也要她来面对。',
      },
    },
    {
      name: { en: 'Chen Mo', zh: '陈默' },
      role: {
        en: 'The student in the ten-second clip. He did go back; nobody posted that part.',
        zh: '十秒视频里的那个男生。他回去过，只是那一段没有被发出来。',
      },
    },
    {
      name: { en: 'Zhou Ran', zh: '周然' },
      role: {
        en: 'Lin Xiao’s colleague, the one who asks the question she ignores: do you even know what happened?',
        zh: '林晓的同事。她问过那句被忽略的话：你到底知不知道发生了什么？',
      },
    },
    {
      name: { en: 'The crowd', zh: '围观者' },
      role: {
        en: 'Commenters, classmates, an anonymous uploader, an eyewitness who does not want to be involved.',
        zh: '评论区、走廊、论坛里的每一个人，以及那个说“不想参与”的目击者。',
      },
    },
  ],
  acts: [
    { key: 'act1', label: { en: 'Act 1 · Convicted in Ten Seconds', zh: '第一幕 · 十秒定罪' }, time: '0:00—0:50' },
    { key: 'act2', label: { en: 'Act 2 · After the Ten Seconds', zh: '第二幕 · 十秒之后' }, time: '0:50—2:40' },
    { key: 'act3', label: { en: 'Act 3 · 02:37', zh: '第三幕 · 02:37' }, time: '2:15—2:55' },
    { key: 'act4', label: { en: 'Act 4 · Who Answers for the Ten Seconds', zh: '第四幕 · 谁来为十秒负责' }, time: '2:55—3:30' },
  ],
  scenes: [
    {
      act: 'act1',
      no: { en: 'Scene 1', zh: '场景 01' },
      name: { en: 'Dormitory · Night', zh: '宿舍 · 夜' },
      image: {
        en: 'A phone lights up. A trending clip is pushed: “Cold-hearted: a student walks past an old man on the ground and leaves.” A young man in a black jacket passes the fallen man. He does not stop. Ten seconds. The clip ends.',
        zh: '手机屏幕亮起。短视频平台推送一条热门视频：“人性凉薄，大学生路遇老人倒地，冷漠离开。”一个穿黑色外套的男生从倒地老人身边经过，没有停留。十秒。视频结束。',
      },
      action: {
        en: 'Comments multiply. Lin Xiao is at her computer, gathering material for the campus account. Messages start arriving in its inbox. She opens the clip, enlarges it, and the jacket becomes clear: she knows him.',
        zh: '评论飞速增加。林晓坐在电脑前整理校园公众号素材，后台开始弹留言。她点开视频、放大，男生的衣服逐渐清晰——她认出了他。',
      },
      lines: [
        { who: { en: 'Comments', zh: '评论' }, say: { en: 'What is wrong with students these days?', zh: '现在的大学生怎么了？' } },
        { who: { en: 'Comments', zh: '评论' }, say: { en: 'People like this should be exposed.', zh: '这种人就应该曝光。' } },
        { who: { en: 'Comments', zh: '评论' }, say: { en: 'The school has to answer for this.', zh: '必须让学校给个说法。' } },
        { who: { en: 'Lin Xiao', zh: '林晓' }, say: { en: 'It’s him…', zh: '是他……' } },
        { who: { en: 'Zhou Ran', zh: '周然' }, say: { en: 'Chen Mo? From our department? How could he do that?', zh: '你们部门的陈默？他怎么会这样？' } },
      ],
    },
    {
      act: 'act1',
      no: { en: 'Scene 2', zh: '场景 02' },
      name: { en: 'Dormitory · Night', zh: '宿舍 · 夜' },
      image: {
        en: 'The account dashboard keeps refreshing. New messages: are all your students like this, why no response, are you protecting him?',
        zh: '公众号后台不断弹出新消息：“你们学校学生都这样吗？”“还不回应？”“是不是想包庇？”',
      },
      action: {
        en: 'Lin Xiao opens the editor and types a hedged headline. She looks at the rising numbers, deletes the hedges (“allegedly”, “circulating online”) and makes it a question instead. Zhou Ran asks whether she is sure. She presses publish.',
        zh: '林晓打开编辑框，先写了一个带“疑似”“网传”的标题。她看了一眼不断上涨的数据，删掉那几个词，改成一个问句。周然问她确定吗，她最终点了发布。',
      },
      lines: [
        { who: { en: 'Zhou Ran', zh: '周然' }, say: { en: 'You know what actually happened?', zh: '可你连事情到底怎么回事都不知道。' } },
        { who: { en: 'Comments', zh: '评论' }, say: { en: 'If the school won’t respond, let everyone see who this student is.', zh: '如果连你们学校自己都不回应，那就让大家看看这个学生是谁。' } },
      ],
    },
    {
      act: 'act1',
      no: { en: 'Scene 3', zh: '场景 03' },
      name: { en: 'Dormitory · Night', zh: '宿舍 · 夜' },
      image: {
        en: 'Published. Reads climb: 1,000 … 5,000 … 10,000. Lin Xiao’s face moves from hesitation to excitement.',
        zh: '文章发布。阅读量开始暴涨：1000……5000……10000……林晓的表情从犹豫逐渐变得兴奋。',
      },
      action: {
        en: 'Then a comment: someone has already identified the student. The next one names the university and the name. She realises this is no longer a short video — and that she is already part of it.',
        zh: '突然一条评论出现：“已经有人扒出男生身份了。”下一条：“XX大学，陈默。”她第一次意识到，这件事已经不是一条普通的短视频，而她，已经参与其中。',
      },
      lines: [
        { who: { en: 'Comments', zh: '评论' }, say: { en: 'Someone found him already.', zh: '已经有人扒出男生身份了。' } },
        { who: { en: 'Comments', zh: '评论' }, say: { en: 'XX University. Chen Mo.', zh: 'XX大学，陈默。' } },
      ],
    },
    {
      act: 'act2',
      no: { en: 'Scene 4', zh: '场景 04' },
      name: { en: 'Teaching building · Day', zh: '教学楼 · 白天' },
      image: {
        en: 'Chen Mo walks into the building. People recognise him; someone lifts a phone and takes a picture. He turns, then keeps walking.',
        zh: '陈默走进教学楼。周围有人认出他，一个女生低声说“就是视频里那个男生”，旁边的人拿出手机对着他拍了一张。他回头看了一眼。',
      },
      action: {
        en: 'His phone will not stop. An anonymous post has his name, department, year and campus photos. His own feed fills with strangers: how dare you post, you are disgusting, why didn’t you help. Then a text: which dorm do you live in? He shuts the phone off.',
        zh: '手机不断震动。一个匿名账号发布了“人肉”帖子，下面有他的姓名、学院、年级、校园照片。他自己的社交账号被几十条评论淹没，甚至有人翻出几个月前的照片在评论区留言。一条短信弹出来：“你住哪个宿舍？”他立刻关掉手机。',
      },
      lines: [
        { who: { en: 'Comment', zh: '评论' }, say: { en: 'You’re the one in the video, right? How do you still dare to post?', zh: '你就是视频里的人吧？怎么还有脸发动态？' } },
        { who: { en: 'Comment', zh: '评论' }, say: { en: 'Someone was on the ground and you just walked past. Disgusting.', zh: '人都倒在地上了你都不救？冷漠成这样，真恶心。' } },
        { who: { en: 'Message', zh: '短信' }, say: { en: 'Which dorm do you live in?', zh: '你住哪个宿舍？' } },
        { who: { en: 'Message', zh: '短信' }, say: { en: 'Just wait for the school to deal with you.', zh: '等着学校处理你吧。' } },
      ],
      cut: {
        en: 'Across the building, Lin Xiao watches it happen and says nothing.',
        zh: '教学楼另一侧，林晓站在不远处看着这一幕，想开口，最终没有说话。',
      },
    },
    {
      act: 'act2',
      no: { en: 'Scene 5', zh: '场景 05' },
      name: { en: 'Classroom · Day', zh: '教室 · 白天' },
      image: {
        en: 'Chen Mo walks up to her desk.',
        zh: '陈默走到林晓桌前。',
      },
      action: {
        en: 'He asks whether the account posted it too. She starts to say it was only a repost. He cuts her off: did you watch it to the end? Then: so ten seconds was enough for you to know what kind of person I am?',
        zh: '他问公众号是不是也发了，她说是“只是转发——”，他打断她：“你看完了吗？”她愣住：“就十秒。”他看着她：“所以你用了十秒，就知道我是个什么样的人？”',
      },
      lines: [
        { who: { en: 'Chen Mo', zh: '陈默' }, say: { en: 'Did you watch it to the end?', zh: '你看完了吗？' } },
        { who: { en: 'Chen Mo', zh: '陈默' }, say: { en: 'So ten seconds was enough for you to know what kind of person I am?', zh: '所以你用了十秒，就知道我是个什么样的人？' } },
        { who: { en: 'Chen Mo', zh: '陈默' }, say: { en: 'When we did interviews together, you weren’t like this.', zh: '我们以前一起做采访的时候，你不是这样的。' } },
      ],
      cut: {
        en: 'He leaves. On her screen, her own sentence is still standing: “If the clip is accurate, this behaviour is unacceptable.” She reads it again, and starts to doubt it.',
        zh: '他转身离开。屏幕上她自己写下的那句“如果视频内容属实，这种行为确实不能接受”依旧醒目，她第一次真正产生怀疑。',
      },
    },
    {
      act: 'act2',
      no: { en: 'Scene 6', zh: '场景 06' },
      name: { en: 'Campus road · Afternoon', zh: '校园道路 · 下午' },
      image: {
        en: 'Two students walk past her, talking: he is getting destroyed online, cold-blooded, who would work with him after this.',
        zh: '林晓独自走在校园里，迎面两个学生聊天：“听说那个陈默被人骂惨了。”“网上都在说他冷血。”“这种人以后谁敢跟他一起做事？”',
      },
      action: { en: 'Her steps slow down.', zh: '林晓脚步慢下来。' },
      lines: [],
    },
    {
      act: 'act2',
      no: { en: 'Scene 7', zh: '场景 07' },
      name: { en: 'Campus corner · Afternoon', zh: '校园角落 · 下午' },
      image: {
        en: 'She sits on a bench and searches for the earliest source. Dozens of copies of the same ten seconds, all posted at different times.',
        zh: '林晓坐在长椅上，开始搜索事件最早来源。大量相同的十秒视频出现，全部一样，全部只有十秒，但发布时间不同。',
      },
      action: {
        en: 'She finds the first account. The page says the account has been deactivated.',
        zh: '她继续往前翻，终于找到最早发布的账号。页面显示：账号已注销。',
      },
      lines: [],
    },
    {
      act: 'act2',
      no: { en: 'Scene 8', zh: '场景 08' },
      name: { en: 'Campus forum · Night', zh: '校园论坛 · 夜' },
      image: {
        en: 'A post: “Someone filmed the whole thing at the spot yesterday.” The body is one line: my friend was there. Comments ask why it was never posted, and the answer is: who knows what trouble that brings.',
        zh: '一个帖子：“昨天老人摔倒现场，有人拍到全过程。”正文只有一句：“我朋友当时拍了。”评论问为什么不发，回答是“谁知道发出去会不会惹上事”。',
      },
      action: {
        en: 'She messages the poster, offers not to publish any names. Read. No reply. Then: sorry, I don’t want to be involved. She suddenly understands: it is not that nobody knows the truth, it is that nobody wants to carry the risk of saying it.',
        zh: '她私信发帖人，承诺不公开信息。已读，没有回复。几分钟后对方说：“不好意思，不想参与这件事。”她突然明白：不是没有人知道真相，而是没人愿意承担说出真相的风险。',
      },
      lines: [
        { who: { en: 'Poster', zh: '发帖人' }, say: { en: 'Sorry, I don’t want to be involved in this.', zh: '不好意思，不想参与这件事。' } },
      ],
    },
    {
      act: 'act2',
      no: { en: 'Scene 9', zh: '场景 09' },
      name: { en: 'Outside the security office · Day', zh: '学校监控室外 · 白天' },
      image: {
        en: 'The guard checks the location: the east gate of the teaching building. That angle is exactly a blind spot. There are no other cameras nearby.',
        zh: '工作人员查询后摇头：“那个位置刚好是监控死角。”附近也没有其他摄像头。',
      },
      action: {
        en: 'In her notebook: earliest account — deactivated; eyewitness — refused; camera — blind spot. She draws a line under the word “evidence”. The inbox keeps asking when the school will respond.',
        zh: '她在笔记本上写下：最早账号：已注销；现场目击者：拒绝；监控：死角。然后在“证据”两个字下面画了一条线。后台留言仍在追问学校什么时候回应。',
      },
      lines: [
        { who: { en: 'Lin Xiao (draft)', zh: '林晓（草稿）' }, say: { en: 'The account is looking into the video circulating online.', zh: '关于网传事件，公众号正在核实中。' } },
      ],
      cut: {
        en: 'She deletes the sentence. She cannot correct one unverified claim with another. And doing nothing leaves Chen Mo to be misread. Proving someone did not do wrong turns out to be harder than proving he did.',
        zh: '她把这句话全部删掉——她不能用另一条未经证实的信息，去纠正上一条未经证实的信息。但什么都不做，陈默还会继续被误解。她第一次感到，想证明一个人没有做错，比证明他做错了困难得多。',
      },
    },
    {
      act: 'act2',
      no: { en: 'Scene 10', zh: '场景 10' },
      name: { en: 'Campus road · Afternoon', zh: '校园道路 · 下午' },
      image: {
        en: 'She stands where Chen Mo stood and plays the clip. She walks the route with it: seven seconds, eight, nine, ten. The clip ends. She is still standing on the road.',
        zh: '林晓来到事发地点，站在陈默当时的位置，打开那段十秒视频，按照视频里的路线走：七秒、八秒、九秒、十秒。视频结束，她还站在路上。',
      },
      action: {
        en: 'She replays it, pauses, enlarges. Just before he leaves the frame, Chen Mo seems to turn his head.',
        zh: '她抬头，前方还有一条路。她重新播放、暂停、放大、反复看，突然发现陈默在离开画面前，似乎回了一下头。',
      },
      lines: [],
    },
    {
      act: 'act2',
      no: { en: 'Scene 11', zh: '场景 11' },
      name: { en: 'Campus road · Afternoon', zh: '校园道路 · 下午' },
      image: {
        en: 'She repeats his movement: walk past, several steps, stop, turn back.',
        zh: '她按照陈默当时的动作走了一遍：经过、走出几步、停下、回头。',
      },
      action: {
        en: 'The clip ended. The event did not.',
        zh: '她突然意识到：视频结束了，但事情没有结束。',
      },
      lines: [],
    },
    {
      act: 'act2',
      no: { en: 'Scene 12', zh: '场景 12' },
      name: { en: 'Dormitory · Late night', zh: '宿舍 · 深夜' },
      image: {
        en: 'The same ten seconds on screen. Hours of searching, the same ten seconds every time. New comments: stop defending him, is she his friend, is the account whitewashing him now?',
        zh: '屏幕上依旧是那十秒视频，她已经连续搜索几个小时，结果全部只有十秒。公众号评论弹出：“别洗了，视频已经这么清楚了。”“她不会是陈默朋友吧？”“校园公众号也开始替他洗白了？”',
      },
      action: {
        en: 'She opens his chat, types “did you go back or not”, deletes it, types it again, deletes it again, and never sends.',
        zh: '她打开陈默的聊天框，输入“你当时到底有没有回去？”，删除，重新输入，又删除，最终还是没有发送。',
      },
      lines: [],
    },
    {
      act: 'act3',
      no: { en: 'Scene 13', zh: '场景 13' },
      name: { en: 'Dormitory · Late night', zh: '宿舍 · 深夜' },
      image: {
        en: 'The account once took anonymous submissions. She searches “old man”, nothing. “Fall”, nothing. Back through the archive, page after page.',
        zh: '她打开校园公众号后台的匿名投稿记录，搜索“老人”“摔倒”，都没有。她一页一页往前翻。',
      },
      action: {
        en: 'A submission with almost no reads: “A full record of yesterday’s incident”, posted at 23:47. Attachment: the original video.',
        zh: '一个几乎没有阅读量的投稿出现在列表里：《关于昨天老人摔倒事件的完整记录》，投稿时间昨天 23:47。附件：原始视频。',
      },
      lines: [],
    },
    {
      act: 'act3',
      no: { en: 'Scene 14', zh: '场景 14' },
      name: { en: 'The original video · Phone screen', zh: '原始视频 · 手机画面' },
      image: {
        en: '00:01 — Chen Mo passes the old man and keeps walking. 00:08 — he stops. Turns. 00:10 — he runs back, kneels, checks the man, takes out his phone.',
        zh: '00:01 陈默经过老人，继续向前。00:08 他突然停下、回头。00:10 他转身跑回老人身边，蹲下，检查情况，拿出手机。',
      },
      action: {
        en: 'He asks if anyone has called an ambulance. No one answers. He calls himself and stays until the paramedics arrive. The counter keeps running: 01:26, 02:03, 02:37.',
        zh: '他问有没有人联系医院，没有人回应，于是自己拨了急救电话，一直留在现场，直到医护人员赶到。时间码不断跳动：01:26、02:03、02:37。',
      },
      lines: [
        { who: { en: 'Chen Mo', zh: '陈默' }, say: { en: 'Has anyone called an ambulance?', zh: '有人联系医院了吗？' } },
      ],
    },
    {
      act: 'act3',
      no: { en: 'Scene 15', zh: '场景 15' },
      name: { en: 'Dormitory · Late night', zh: '宿舍 · 深夜' },
      image: {
        en: 'Two windows side by side: 00:10 on the left, 02:37 on the right.',
        zh: '电脑屏幕上同时打开两个视频：左边 00:10，右边 02:37。',
      },
      action: {
        en: 'She opens her own article: over a hundred thousand reads, thousands of shares. Her sentence is still there. She reads the comments one by one and closes them. What changed Chen Mo’s life was not only the ten seconds. It was the people who passed it on.',
        zh: '她打开自己发布的文章：阅读量十几万，转发数千。她看到自己写下的那句话，打开评论，那些“冷血”“必须曝光”一条条划过，她慢慢关闭评论。她终于意识到：真正改变陈默生活的，不只是那十秒视频，还有她们这些传播者。',
      },
      lines: [],
    },
    {
      act: 'act4',
      no: { en: 'Scene 16', zh: '场景 16' },
      name: { en: 'Dormitory · Late night', zh: '宿舍 · 深夜' },
      image: {
        en: 'She messages him: I found the full video. I can post it to clear your name.',
        zh: '林晓给陈默发消息：“我找到完整视频了。”“我可以发出来帮你澄清。”',
      },
      action: {
        en: 'He answers: no need. She asks why. Would it help? How many people would watch the whole thing now? Then: yesterday you posted without confirming either, didn’t you.',
        zh: '陈默回复：“不用了。”她问为什么。他说：“有用吗？现在再发，又有多少人真的会看完整的？”接着又一条：“你们昨天不是也没确认，就发了吗？”',
      },
      lines: [
        { who: { en: 'Chen Mo', zh: '陈默' }, say: { en: 'No need.', zh: '不用了。' } },
        { who: { en: 'Chen Mo', zh: '陈默' }, say: { en: 'Would it help? How many people would actually watch the whole thing now?', zh: '有用吗？现在再发，又有多少人真的会看完整的？' } },
        { who: { en: 'Chen Mo', zh: '陈默' }, say: { en: 'You didn’t confirm before you posted either, did you.', zh: '你们昨天不是也没确认，就发了吗？' } },
      ],
    },
    {
      act: 'act4',
      no: { en: 'Scene 17', zh: '场景 17' },
      name: { en: 'Dormitory · Late night', zh: '宿舍 · 深夜' },
      image: {
        en: 'She does not delete the article. She opens it for editing and rewrites it as a statement: the clip circulated first covered only the first ten seconds and cannot represent the facts.',
        zh: '林晓没有直接删除原文章，而是打开编辑页面，重写成一篇情况说明：此前转载的视频仅截取了事件前 10 秒画面，无法完整反映事实。',
      },
      action: {
        en: 'Second paragraph: the student did return, called the paramedics and stayed until they arrived. She starts to type “please treat online information rationally”, looks at it, deletes all of it, and writes instead: before the facts were confirmed, we also took part in misunderstanding him. We apologise. Publish.',
        zh: '第二段写清：视频中的学生经过老人后返回，协助联系急救人员，直至医护人员到场。她原本准备写“请大家理性看待网络信息”，看了几秒全部删除，改成：“在事实尚未确认之前，我们也参与了对他人的误解。对此，我们向该同学致歉。”然后点击发布。',
      },
      lines: [
        { who: { en: 'The statement', zh: '情况说明' }, say: { en: 'Before the facts were confirmed, we also took part in misunderstanding him. We apologise to him.', zh: '在事实尚未确认之前，我们也参与了对他人的误解。对此，我们向该同学致歉。' } },
      ],
    },
    {
      act: 'act4',
      no: { en: 'Scene 18', zh: '场景 18' },
      name: { en: 'Phone screen · Night', zh: '手机画面 · 夜' },
      image: {
        en: 'Comments refresh: so there was more after that; we almost got him wrong; can ten seconds really stand for everything; maybe confirm first next time.',
        zh: '评论开始刷新：“原来后面还有这么长一段。”“差点误会人家。”“十秒真的能代表全部吗？”“以后还是先确认吧。”',
      },
      action: {
        en: 'Lin Xiao does not smile. She just watches quietly.',
        zh: '林晓看着屏幕，没有笑，只是安静地看着。',
      },
      lines: [],
    },
    {
      act: 'act4',
      no: { en: 'Scene 19', zh: '场景 19' },
      name: { en: 'Dormitory · Late night', zh: '宿舍 · 深夜' },
      image: {
        en: 'The room goes quiet. She shuts the computer; the phone is still lit. She reaches to turn it off.',
        zh: '房间恢复安静。林晓关闭电脑，桌上的手机仍然亮着，她伸手准备关掉。',
      },
      action: {
        en: 'One last comment from a stranger appears. Her hand stops. She looks at it, does not answer. The screen goes dark. Two seconds of black.',
        zh: '一条陌生评论出现，她的手停住，看着屏幕，没有回复。手机熄屏，黑屏，停顿两秒。',
      },
      lines: [
        { who: { en: 'Stranger', zh: '陌生评论' }, say: { en: 'How can you be sure that what you are looking at this time is the truth?', zh: '你怎么保证，这一次看到的就是真相？' } },
      ],
      card: {
        en: 'Ten seconds can show you a moment. It does not always show you the truth. Before you pass the truth on, check whether what you are looking at is the whole of it.',
        zh: '十秒，可以让你看到一个瞬间，却不一定让你看到真相。传播真相之前，先确认你看到的是不是完整的真相。',
      },
    },
  ],
  style: {
    en: 'Shot in a live-action key: real faces, real light, a cold flat campus palette, and phone screens photographed as closely as faces. The film never leaves the point of view of someone looking at a screen until scene 14, when the whole frame becomes the screen itself and the counter runs to 02:37. Dialogue is short and ordinary on purpose; the pressure comes from what is being read, not from what is being said.',
    zh: '全片走真人实拍质感：真人的脸、真实的光、偏冷的校园色调，手机屏幕被当成脸来拍。前十三场始终停在“有人在看屏幕”的视角里；第十四场整幅画面就是那块屏幕，时间码一路走到 02:37。对白刻意写得日常、短促，压力不来自台词，而来自正在被阅读的东西。',
  },
  timing: [
    { scene: { en: 'Act 1 · Convicted in Ten Seconds', zh: '第一幕 · 十秒定罪' }, time: '0:00—0:50', beat: { en: '50s', zh: '50 秒' } },
    { scene: { en: 'Act 2 · After the Ten Seconds', zh: '第二幕 · 十秒之后' }, time: '0:50—2:40', beat: { en: '110s', zh: '110 秒' } },
    { scene: { en: 'Act 3 · 02:37', zh: '第三幕 · 02:37' }, time: '2:15—2:55', beat: { en: '40s', zh: '40 秒' } },
    { scene: { en: 'Act 4 · Who Answers', zh: '第四幕 · 谁来为十秒负责' }, time: '2:55—3:30', beat: { en: '35s', zh: '35 秒' } },
  ],
};

export default zhenxiangScript;
