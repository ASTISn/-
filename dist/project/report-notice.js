import { getLanguage, text, onLanguageChange } from './language.js';
import { works } from '../assets/works.js';
// Shown when a project page resource asks for the film itself. Public release
// links are not filled in yet, so the dialog explains how to watch instead of
// pointing at a dead URL.
export function createDocumentPreview({onOpen=()=>{},onClose=()=>{}}={}) {
 const dialog=document.createElement('dialog');
 dialog.className='report-notice';
 dialog.setAttribute('aria-labelledby','report-notice-title');
 dialog.innerHTML='<button class="report-notice-close vi-icon-control" type="button"><span class="vi-icon" data-icon="close" aria-hidden="true"></span></button><div class="report-notice-content"><p class="report-notice-label"></p><h2 id="report-notice-title"></h2><p class="report-notice-description"></p><ul class="github-projects"></ul><p class="report-notice-footnote"></p><a class="github-profile"></a></div>';
 const list=dialog.querySelector('ul');
 const links=works.map(work=>{
  const item=document.createElement('li'),link=document.createElement('a'),name=document.createElement('strong'),description=document.createElement('span');
  link.href='/project/about/?project='+work.id;
  link.append(name,description);item.append(link);list.append(item);
  return {work,name,description};
 });
 dialog.querySelector('.github-profile').href='/project/';
 document.body.append(dialog);
 const close=dialog.querySelector('button');let trigger;
 function translate() {
  const zh=getLanguage()==='zh';
  close.setAttribute('aria-label',text('Close this note','关闭说明'));
  dialog.querySelector('.report-notice-label').textContent=text('WATCH','观影');
  dialog.querySelector('h2').textContent=text('Eight films, one page each.','八部片子，各自一页。');
  dialog.querySelector('.report-notice-description').textContent=text('Full cuts are shared on Douyin and Xiaohongshu; each film’s link is added here once it goes public. For a screening copy or the full script, write to me by email.','完整正片发布在抖音与小红书，每部片子的播放地址会随着上线补进这里。需要放映用片源或完整剧本，可以邮件联系我。');
  links.forEach(({work,name,description})=>{
   name.textContent=(zh?work.title.zh:work.title.en)+' ↗';
   const excerpt=zh?work.summary.zh:work.summary.en;
   description.textContent=work.duration+' · '+excerpt;
  });
  dialog.querySelector('.report-notice-footnote').textContent=text('Covers and stills on each project page can be enlarged.','每个项目页的封面与剧照都可以放大查看。');
  dialog.querySelector('.github-profile').textContent=text('All eight films ↗','全部八部作品 ↗');
 }
 translate();onLanguageChange(translate);
 document.addEventListener('click',event=>{
  const button=event.target.closest('[data-report-notice]');
  if(!button)return;
  trigger=button;onOpen();translate();document.documentElement.classList.add('report-notice-open');dialog.showModal();
 });
 close.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',event=>{
  if(event.target!==dialog)return;
  const rect=dialog.getBoundingClientRect();
  if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();
 });
 dialog.addEventListener('cancel',event=>event.stopPropagation());
 dialog.addEventListener('keydown',event=>{if(event.key==='Escape')event.stopPropagation();});
 dialog.addEventListener('close',()=>{document.documentElement.classList.remove('report-notice-open');onClose();if(trigger?.isConnected)trigger.focus({preventScroll:true});});
 return {refreshLanguage:translate,get isOpen(){return dialog.open;}};
}
