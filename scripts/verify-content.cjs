const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const data=require('../src/data/HomePagdData.json');
const ids=new Set();
function file(url){assert(url.startsWith('/'),'Expected local asset: '+url);const local=path.join(root,'public',url);assert(fs.existsSync(local),'Missing asset: '+url);assert(fs.statSync(local).size>0,'Empty asset: '+url);}
for (const project of data.projects.allProjects){
  assert(!ids.has(project.id),'Duplicate project ID: '+project.id);ids.add(project.id);
  for(const key of ['title','category','company','context','subTitle','visualType'])assert(typeof project[key]==='string'&&project[key].length>0,`${project.id}: missing ${key}`);
  for(const key of ['features','contributions','technologies'])assert(Array.isArray(project[key])&&project[key].length>0,`${project.id}: missing ${key}`);
  if(project.url)assert(new URL(project.url).protocol==='https:');
  if(project.thumbUrl.endsWith('.svg'))assert.equal(project.visualType,'Illustration conceptuelle');
  file(project.thumbUrl);
}
assert.equal(data.experience.allExperience.length,6);
assert.equal(data.education.length,2);
assert.equal(data.experience.allExperience.find(x=>x.company==='Alliance Externe').duration,'Février 2022 – Mars 2023');
assert.equal(data.experience.allExperience.find(x=>x.company==='eMoney Solutions').duration,'Mars 2024 – Novembre 2026');
assert.equal(data.experience.allExperience.find(x=>x.company==='M2Réalisation').duration,'Juin 2019 – Février 2022');
assert(data.service.allService.every(x=>!('ratings'in x)));
file(data.hero.imgUrl);file(data.about.imgSrc);file('/favicon.svg');file('/images/social-card.png');file('/cv/CV_HAJANIAINA_Mahatia_Francisco.pdf');
assert.equal(fs.readFileSync(path.join(root,'public/cv/CV_HAJANIAINA_Mahatia_Francisco.pdf')).subarray(0,5).toString(),'%PDF-');
for(const s of data.socialBtns)assert(new URL(s.href).protocol==='https:');
const index=fs.readFileSync(path.join(root,'public/index.html'),'utf8');assert(index.includes('lang="fr"')&&index.includes('og:title')&&index.includes('og:image'));
console.log(`OK : ${ids.size} fiches, ${data.service.allService.length} catégories de compétences, ${data.experience.allExperience.length} expériences, CV PDF et ressources présents.`);
