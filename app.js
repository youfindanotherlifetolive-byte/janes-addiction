const photos=[
 {file:'silence',title:'静水 · Stillness',theme:'silence',alt:'灰色水面旁，一位戴帽子的人独自站在倾斜的岸边'},
 {file:'willow',title:'晚风 · Evening air',theme:'silence',alt:'蓝色暮光中低垂的柳枝与远处的湖面'},
 {file:'gathering',title:'人群之间 · In between',theme:'surveillance',alt:'明亮的天空下，人群聚集在露台，前景是玻璃瓶'},
 {file:'london',title:'城市与人 · City, people',theme:'surveillance',alt:'河岸人群上方是蓝天白云与城市建筑'},
 {file:'shanghai',title:'光的缝隙 · A sliver of light',theme:'distance',alt:'街道两侧建筑的阴影之间，东方明珠与夕阳显现'},
 {file:'distance',title:'并肩 · Side by side',theme:'distance',alt:'两个人坐在闪光的水面前，镜头从背后记录'},
 {file:'absence',title:'经过 · Passing',theme:'absence',alt:'经过重复与模糊处理的黑白脚步影像'},
 {file:'blue-hour',title:'天色将晚 · Blue hour',theme:'distance',alt:'深蓝色天空下，两个人坐在树间的坡地上'},
 {file:'waterfront',title:'水岸 · Waterfront',theme:'silence',alt:'金色夕阳下的水面、桥梁与岸边人群剪影'},
 {file:'palms',title:'在路上 · On the way',theme:'absence',alt:'橙色与蓝紫色天空中的高架桥和棕榈树剪影'},
 {"file": "shore-walk", "title": "岸边行人 · Along the shore", "theme": "distance", "alt": "雾气中的山与海滩上散步的人"},
 {"file": "haze", "title": "雾的另一边 · Beyond the haze", "theme": "distance", "alt": "朦胧水岸边的人物与远处的桥梁"},
 {"file": "pebbles", "title": "片刻停留 · A moment to stay", "theme": "surveillance", "alt": "两个人坐在临水的卵石岸边"},
 {"file": "waterside-pair", "title": "水边的距离 · By the water", "theme": "distance", "alt": "水边的两位行人"},
 {"file": "fire", "title": "火光之外 · Beyond the fire", "theme": "distance", "alt": "高大的篝火与远处的人影"},
 {"file": "motion", "title": "流动的夜 · Night in motion", "theme": "absence", "alt": "蓝色与黄色交错的模糊城市灯光"},
 {"file": "altar", "title": "静默之所 · A quiet place", "theme": "silence", "alt": "框景中的教堂祭坛"},
 {"file": "staircase", "title": "交错 · Crossing paths", "theme": "surveillance", "alt": "从高处俯瞰博物馆楼梯上的人群"},
 {"file": "lone-boat", "title": "一叶 · A single boat", "theme": "silence", "alt": "浅色水面上一艘独自漂浮的小船"},
 {"file": "pigeons", "title": "飞起之前 · Before flight", "theme": "surveillance", "alt": "孩子们与聚集在地面的鸽子"},
 {"file": "sky-structure", "title": "仰望 · Looking up", "theme": "silence", "alt": "深蓝天空下弧形轮状建筑的结构"},
 {"file": "rain-glass", "title": "隔着雨 · Through the rain", "theme": "distance", "alt": "玻璃上的水滴与窗外的叶子"},
 {"file": "guitar", "title": "弦外 · Between the strings", "theme": "surveillance", "alt": "店铺里手持吉他的人"},
 {"file": "street-crowd", "title": "街头片段 · Street fragments", "theme": "surveillance", "alt": "树枝前景后的伦敦街头与人群"},
 {"file": "ships", "title": "远航 · Far away", "theme": "silence", "alt": "开阔海平线上远处的货船"},
 {"file": "forest", "title": "林间 · Among the trees", "theme": "silence", "alt": "雾气与绿叶之间层层排列的树干"},
 {"file": "cafe", "title": "窗内窗外 · Inside and outside", "theme": "distance", "alt": "咖啡馆暖色吊灯与玻璃倒影中的人影"},
 {"file": "museum", "title": "观看的人 · The viewers", "theme": "surveillance", "alt": "红色画作前交错站立与休息的观众"},
 {"file": "river-boats", "title": "绿意深处 · Into the green", "theme": "distance", "alt": "层叠树木包围的河道与几艘游船"},
 {"file": "faces", "title": "相遇 · An encounter", "theme": "surveillance", "alt": "拥挤人群中近处的面孔与白色假发"},
 {"file": "sunlit-umbrellas", "title": "日光停驻 · Where sunlight stays", "theme": "silence", "alt": "夕阳下水岸边的白色遮阳伞与闪光水面"},
 {"file": "soho", "title": "城市留下的 · What the city leaves", "theme": "absence", "alt": "Soho Street 路牌旁的垃圾袋与玻璃倒影中的行人"}
];
const gallery=document.querySelector('#gallery');
if(gallery) for(const p of photos){const figure=document.createElement('figure');figure.dataset.theme=p.theme;const button=document.createElement('button');button.className='photo';button.dataset.image=`${p.file}.jpg`;button.dataset.title=p.title;button.setAttribute('aria-label',`放大：${p.title}`);const img=document.createElement('img');img.src=button.dataset.image;img.alt=p.alt;img.loading='lazy';button.append(img);const caption=document.createElement('figcaption');const name=document.createElement('span');const [zhName,enName]=p.title.split(" · ");name.dataset.en=enName;name.dataset.zh=zhName;name.textContent=enName;button.dataset.title=enName;button.dataset.titleEn=enName;button.dataset.titleZh=zhName;img.dataset.altEn=enName;img.dataset.altZh=p.alt;img.alt=enName;button.setAttribute("aria-label",`Open photograph: ${enName}`);const theme=document.createElement('span');theme.textContent=p.theme[0].toUpperCase()+p.theme.slice(1);theme.dataset.en=theme.textContent;theme.dataset.zh=({silence:"静默",surveillance:"观察",distance:"距离",absence:"缺席"})[p.theme];caption.append(name,theme);figure.append(button,caption);gallery.append(figure)}
const dialog=document.querySelector('dialog');const full=document.querySelector('#full-image');let active=[];let index=0;
function show(){const button=active[index];full.src=button.dataset.image;full.alt=button.querySelector('img').alt;document.querySelector('#image-title').textContent=button.dataset.title;document.querySelector('#counter').textContent=`${index+1} / ${active.length}`}
for(const button of document.querySelectorAll('.photo'))button.addEventListener('click',()=>{active=[...document.querySelectorAll('.photo')].filter(b=>!b.closest('[hidden]'));index=active.indexOf(button);show();dialog.showModal();document.body.style.overflow='hidden'});
function move(delta){index=(index+delta+active.length)%active.length;show()}
document.querySelector('#close').addEventListener('click',()=>dialog.close());document.querySelector('#previous').addEventListener('click',()=>move(-1));document.querySelector('#next').addEventListener('click',()=>move(1));dialog.addEventListener('close',()=>document.body.style.overflow='');dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)});
for(const button of document.querySelectorAll('[data-filter]'))button.addEventListener('click',()=>{for(const b of document.querySelectorAll('[data-filter]'))b.setAttribute('aria-pressed',String(b===button));for(const f of gallery.children)f.hidden=button.dataset.filter!=='all'&&f.dataset.theme!==button.dataset.filter});
