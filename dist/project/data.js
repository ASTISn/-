import { getLanguage, text } from './language.js';
import { siteURL, projectIds } from '../assets/site.js';
import { githubProfile, recommendedProject } from '../assets/recommendations.js';
export const groups = [
 {id:'code',label:'Code',labelZh:'产品与技术'},
 {id:'design',label:'Design',labelZh:'设计与空间'},
 {id:'practice',label:'Creative Practice',labelZh:'研究与创作实践'},
];
let catalog;
function validateCatalog({rows,display}) {
 const keys=['id','group','cover','width','height','monochrome'].sort().join(',');
 if(!Array.isArray(rows)||rows.length!==projectIds.length)throw Error('Invalid cover catalog');
 for(const language of ['en','zh']) {
  if(!Array.isArray(display[language])||display[language].length!==projectIds.length)throw Error('Invalid display copy');
  display[language].forEach((item,index)=>{
   if(item.id!==projectIds[index]||!['cover','contain'].includes(item.carouselFit)||
    !['title','category','year'].every(key=>typeof item[key]==='string'&&item[key].length<200))throw Error('Invalid project display metadata');
  });
 }
 return {display,rows:rows.map((row,index)=>{
  if(!row||typeof row!=='object'||Object.keys(row).sort().join(',')!==keys)throw Error('Unexpected catalog fields');
  if(row.id!==projectIds[index]||!groups.some(group=>group.id===row.group)||
    !row.cover.startsWith(siteURL('media/'))||!/\/(?:project-\d{2}(?:-[a-z0-9-]+)?\.webp|tuneshape-(?:placeholder|[a-z0-9-]+)\.(?:svg|webp))$/.test(row.cover)||typeof row.monochrome!=='boolean'||
    ![row.width,row.height].every(value=>Number.isInteger(value)&&value>0&&value<=4096))throw Error('Invalid cover record');
  return {...row};
 })};
}
function validateTuneShape(tuneshape,rows) {
 const row=rows.find(item=>item.id==='tuneshape');
 if(!tuneshape||!['pending','ready'].includes(tuneshape.status)||!row||row.cover!==tuneshape.cover||
  row.width!==tuneshape.width||row.height!==tuneshape.height)throw Error('Invalid TuneShape preview');
 const repo=/^https:\/\/github\.com\/orocoa\/[A-Za-z0-9_.-]+$/.test(tuneshape.repository||'');
 const website=tuneshape.website==='https://kai-nex.com/tuneshape/';
 if(tuneshape.repository!==null&&!repo||tuneshape.website!=null&&!website||tuneshape.status==='ready'&&!repo&&!website)throw Error('Invalid TuneShape public links');
 for(const language of ['en','zh']) {
  if(typeof tuneshape.summary?.[language]!=='string'||!Array.isArray(tuneshape.description?.[language])||
   !tuneshape.description[language].every(paragraph=>typeof paragraph==='string'))throw Error('Invalid TuneShape copy');
 }
 return tuneshape;
}
async function json(path) {
 const response=await fetch(siteURL(path),{cache:'no-cache'});
 if(!response.ok)throw Error('Project catalog unavailable');
 return response.json();
}
export async function loadProjects() {
 const {rows,display,tuneshape}=await (catalog??=Promise.all([json('content/projects.json'),json('content/display.json'),json('content/tuneshape.json')])
  .then(([rows,display,tuneshape])=>({...validateCatalog({rows,display}),tuneshape:validateTuneShape(tuneshape,rows)})).catch(error=>{catalog=undefined;throw error;}));
 return rows.map((item,index)=>{
  const metadata=display[getLanguage()][index];
  const recommendation=recommendedProject(item.id);
  const matching=['ariadne','reprise','aix-origin','mac-setup'].includes(item.id);
  const introduction=text('Explore '+recommendation.name+' on GitHub.','到 GitHub 了解 '+recommendation.name+'。');
  const project = {...item,...metadata,name:metadata.title,overviewCover:item.cover,overviewMonochrome:item.monochrome,
   gallery:[item.cover],summary:text('On GitHub: ','GitHub 推荐：')+recommendation.name,
   description:[introduction,text(recommendation.detailEn,recommendation.detailZh),
    text('Start with the README, try the project, and give it a Star if it helps you.',
     '可以从 README 开始，试着用一用；如果对你有帮助，欢迎给它一个 Star。')],
   facts:[[text('GitHub project','GitHub 项目'),recommendation.name],
    [text('Focus','方向'),text(recommendation.focusEn,recommendation.focusZh)],
    [text('Workflow','使用路径'),text(recommendation.workflowEn,recommendation.workflowZh)],
    [text('Start here','从这里开始'),'README']],
   media:{[item.cover]:{width:item.width,height:item.height,note:metadata.title}},
   resources:[{href:recommendation.url,label:text('Open ','前往 ')+recommendation.name},
    {href:recommendation.url+'#readme',label:text('Read the README','阅读 README')},
    {kind:'report-notice',label:text('More GitHub projects','更多 GitHub 项目')}],
  };
  if (item.id === 'aievent-web' || item.id === 'design-01') {
   const borrowed = item.id === 'aievent-web';
   const videoUrl = 'https://pan.baidu.com/s/1euqKG73Zn617awRjJFo8lw?pwd=ytx1';
   const title = borrowed ? text('Borrowed Shadows','借影') : text('Ten Seconds to the Truth','十秒真相');
   const summary = borrowed
    ? text('An AI animated short inspired by Chinese folklore and oriental dark fantasy.','一部以中国民俗文化与东方志怪美学为创作基础的 AI 动画短片。')
    : text('An AI live-action short drama built around everyday digital communication and human interaction.','一部以现实生活与数字信息为叙事背景的真人 AI 短剧。');
   const description = borrowed ? [
    text('Combining puppet-like 3D aesthetics, traditional paper-art motifs and cinematic lighting, the project builds an atmospheric narrative world rooted in cultural storytelling.','作品融合三维木偶质感、传统纸艺视觉语言与电影化光影，通过纸人、油灯、古村落及人物形象等视觉元素，构建具有悬疑氛围的叙事世界。'),
    text('The visual development explores rough paper, cloth, bamboo and wood textures, restrained expressions, layered silhouettes and a dark folk-inspired atmosphere.','视觉开发围绕纸张、粗布、竹木等材质展开，结合克制的人物表演、层次化剪影与民俗志怪氛围，探索东方文化的影像表达。'),
    text('My role covered the complete production process, from the initial concept and script to visual development, AI generation and post-production.','本人全流程参与项目制作，涵盖前期创意、剧本策划、视觉开发、AI 生成及后期制作。')
   ] : [
    text('Through character dialogue, computer operations and mobile chat details, the film combines familiar everyday settings with dramatic storytelling.','作品通过人物对话、电脑操作、手机聊天记录等影像细节推动剧情发展，将日常化场景与戏剧性叙事结合。'),
    text('The project explores AI-generated live-action filmmaking through character design, cinematic framing, shot continuity and screen-based visual storytelling.','项目从人物设定、电影化构图、镜头连续性与屏幕信息叙事等方面，探索真人 AI 影像的影视化呈现方式。'),
    text('My role covered the complete production process, from story concept and scriptwriting to AI video generation, editing and sound post-production.','本人全流程参与项目制作，涵盖故事创意、剧本编写、人物与场景规划、分镜设计、AI 视频生成及后期制作。')
   ];
   const responsibilities = borrowed
    ? text('Concept & script · Character and scene design · Visual development · Storyboarding · AI image/video generation · Editing and sound','创意构思与剧本策划 · 角色及场景设计 · 视觉风格开发 · 分镜设计 · AI 图像与视频生成 · 剪辑及声音后期')
    : text('Story concept & scriptwriting · Character and scene planning · Storyboarding · AI live-action generation · Continuity control · Editing and sound','故事创意与剧本编写 · 人物及场景规划 · 分镜脚本 · AI 真人影像生成 · 镜头连续性控制 · 剪辑及声音后期');
   return {...project,name:title,title,summary,description,
    facts:[[text('Format','类型'),borrowed?text('AI animated short','AI 动画短片'):text('AI live-action short drama','真人 AI 短剧')],
     [text('Runtime','时长'),borrowed?'03:04':'04:19'],
     [text('Role','参与方式'),text('Full production process','全流程参与')],
     [text('Responsibilities','工作内容'),responsibilities]],
    resources:[{href:videoUrl,label:text('Open film link · Baidu Netdisk','打开影片链接 · 百度网盘')},
     {kind:'report-notice',label:text('Video access code: ytx1','提取码：ytx1')}],
   };
  }
  if (item.id === 'tuneshape') {
   const language=getLanguage();
   const repo=tuneshape.status==='ready'&&/^https:\/\/github\.com\/orocoa\/[A-Za-z0-9_.-]+$/.test(tuneshape.repository||'')?tuneshape.repository:null;
   const website=tuneshape.status==='ready'&&tuneshape.website==='https://kai-nex.com/tuneshape/'?tuneshape.website:null;
   const ready=tuneshape.status==='ready';
   return {...project,summary:tuneshape.summary[language],description:tuneshape.description[language],
    facts:ready?[[text('Focus','方向'),text('UI motion playground','UI 动效实验台')],
     [text('Workflow','使用路径'),text('Explore → tune → export','浏览 → 调节 → 导出')],
     [text('Access','体验'),website?text('Live demo','在线演示'):'GitHub'],
     [text('Source','源码'),repo?'GitHub':text('Explore other GitHub projects','查看其他 GitHub 项目')]]:
     [[text('Status','状态'),text('Awaiting project sync','等待项目同步')],
      [text('Repository','仓库'),text('Not linked yet','待补齐')],
      [text('Content','内容'),text('Preview placeholder','预留占位')],
      [text('Start here','从这里开始'),'README']],
    resources:[...(website?[{href:website,label:text('Try TuneShape','体验 TuneShape')}]:[]),
     {href:repo||githubProfile,label:repo?text('TuneShape on GitHub','TuneShape GitHub 仓库'):text('Explore my GitHub','查看我的 GitHub')},
     {href:repo?repo+'#readme':recommendedProject('reprise').url+'#readme',label:repo?text('Read the README','阅读 README'):text('Read a project README','阅读推荐项目 README')},
     {kind:'report-notice',label:text('More GitHub projects','更多 GitHub 项目')}],
   };
  }
  if (matching) return project;
  return {...project,
   summary:text('Interactive website demo','交互网站演示'),
   description:[
    text('This is sample content for a website demo. The title and description are placeholders, not a record of a real project.',
     '这是网站演示中的示例内容。名称和介绍均为占位文案，不代表真实项目或个人经历。'),
    text('The retained artwork is an illustrative cover. Try the image viewer, project navigation and language switch to explore the original interactions.',
     '保留的图片仅作为演示封面。可以体验图片放大、项目切换和语言切换，查看原有的页面交互。'),
    text('For a real project, explore '+recommendation.name+' on GitHub. Read the README, try it, and give it a Star if it helps you.',
     '想了解真实项目，可以到 GitHub 查看 '+recommendation.name+'，从 README 开始；如果对你有帮助，欢迎给它一个 Star。'),
   ],
   facts:[[text('Content','内容'),text('Demo placeholder','演示占位')],
    [text('Cover','封面'),text('Retained artwork','保留的展示图片')],
    [text('Try','体验'),text('Navigate · zoom · switch language','切换 · 放大 · 双语')],
    [text('GitHub recommendation','GitHub 推荐'),recommendation.name]],
  };
 });
}
