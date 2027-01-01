import {execSync} from 'child_process';
const blocked=['apk','aab','apks','xapk','dex','odex','vdex','exe','dll','scr','com','msi','msp','sys','cpl','ocx','bat','cmd','ps1','vbs','vbe','wsf','wsh','hta','jse','so','bin','elf','deb','rpm','appimage','iso','img','dmg','vmdk','vdi','pem','key','p12','pfx','ppk','jks','keystore'];
const allowed=new Set(['png','jpg','jpeg','webp','gif','svg','mp4','webm','mov','mp3','wav','ogg','ttf','otf','woff2','psd','ai','zip','md','gitkeep']);
const games=new Set(['minecraft','free-fire','bgmi','gta','valorant','roblox','fortnite','cod-mobile','general']);
const cats={editing:new Set(['gfx','gif','overlays','transitions','effects','sound-effects','backgrounds','text-animations','lower-thirds','intro-outro','fonts','presets','references']),
thumbnail:new Set(['background','icon','ui','character-render','text-effect','logo','banner','poster','overlay','profile','template','references','fonts'])};
let files=process.argv.slice(2);
if(!files.length){try{files=execSync('git diff --name-only origin/main...HEAD',{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim().split('\n').filter(Boolean);}catch{files=[];}}
let bad=0;
for(const f of files){
 const parts=f.toLowerCase().split('.');const ext=parts.pop()||'';
 if(parts.some(x=>blocked.includes(x))){console.error('BLOCKED extension in name:',f);bad++;continue;}
 if(blocked.includes(ext)){console.error('BLOCKED extension:',f);bad++;continue;}
 if(!f.startsWith('library/'))continue;
 const p=f.split('/');
 if(p.length<5||!cats[p[1]]||!cats[p[1]].has(p[3])){console.error('Wrong path, use library/<editing|thumbnail>/<game>/<category>/<file>:',f);bad++;continue;}
 if(!allowed.has(ext)){console.error('File type not allowed:',f);bad++;}
 if(!games.has(p[2]))console.warn('New game folder (ok if full category set added):',p[2]);
}
if(bad){console.error(bad+' problem(s). Fix paths/types and push again.');process.exit(1);}
console.log('Library validation OK:',files.length,'changed file(s)');
