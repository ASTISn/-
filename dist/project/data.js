import { getLanguage, text } from './language.js';
import { siteURL, projectIds } from '../assets/site.js';
import { workById } from '../assets/works.js';
export const groups = [
 {id:'code',label:'Series',labelZh:'系列短片'},
 {id:'design',label:'Experimental',labelZh:'实验影像'},
 {id:'practice',label:'Independent',labelZh:'独立创作'},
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
    !row.cover.startsWith(siteURL('media/'))||!/\/project-\d{2}\.webp$/.test(row.cover)||typeof row.monochrome!=='boolean'||
    ![row.width,row.height].every(value=>Number.isInteger(value)&&value>0&&value<=4096))throw Error('Invalid cover record');
  return {...row};
 })};
}
async function json(path) {
 const response=await fetch(siteURL(path),{cache:'no-cache'});
 if(!response.ok)throw Error('Project catalog unavailable');
 return response.json();
}
// A finished film ships its own video, stills and script; the other entries
// carry generated artwork only. Both travel through the same catalog, so the
// layout, routing and language switch stay identical across every project.
function filmRecord(work) {
 if(!work?.film?.file)return null;
 return {src:siteURL('media/'+work.film.file),poster:siteURL('media/'+work.film.poster),duration:work.duration};
}
export async function loadProjects() {
 const {rows,display}=await (catalog??=Promise.all([json('content/projects.json'),json('content/display.json')])
  .then(([rows,display])=>validateCatalog({rows,display})).catch(error=>{catalog=undefined;throw error;}));
 const language=getLanguage();
 return rows.map((row,index)=>{
  const metadata=display[language][index];
  const work=workById(row.id);
  const poster=row.cover.replace(/\.webp$/,'-poster.webp');
  const logline=work?text(work.summary.en,work.summary.zh):metadata.title;
  const paragraphs=work?work.description[language]:[logline];
  const stills=(work?.stills||[]).map(still=>({
   src:siteURL('media/'+still.file),
   label:text(still.label.en,still.label.zh),
   width:still.width||1600,
   height:still.height||900,
  }));
  const film=filmRecord(work);
  const media={
   [row.cover]:{width:row.width,height:row.height,note:metadata.title},
   [poster]:{width:1000,height:1500,note:text('Poster','海报')},
  };
  stills.forEach(still=>{media[still.src]={width:still.width,height:still.height,note:still.label};});
  const resources=film?[{kind:'film-player',label:text('Watch the film','观看正片')}]
   :work&&work.watch?[{href:work.watch,label:text('Watch the film','观看正片')}]
   :[{kind:'report-notice',label:text('Watch the film','观看正片')}];
  if(work?.scriptFile)resources.push({href:siteURL('media/'+work.scriptFile),label:text('Download the script (.docx)','下载完整剧本（.docx）')});
  return {...row,...metadata,name:metadata.title,title:metadata.title,
   overviewCover:row.cover,overviewMonochrome:row.monochrome,
   gallery:[row.cover,...stills.map(still=>still.src),poster],
   summary:logline,
   description:paragraphs,
   facts:(work?work.facts:[]).map(fact=>[text(fact.label.en,fact.label.zh),text(fact.value.en,fact.value.zh)]),
   media,
   resources,
   duration:work?work.duration:null,
   film,
   script:work?.script||null,
  };
 });
}
