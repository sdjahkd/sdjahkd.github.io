/* Data-driven, buildless views. Hash routes work on static hosting and file previews. */
const {profile:P,categories:C,designProjects:D,videoProjects:V,siteConfig:S,navigation:N}=window.PORTFOLIO;
const all=[...D,...V], main=document.querySelector('main'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(path,text,cls='')=>`<a class="${cls}" href="#${path}">${text}</a>`;
const image=(src,alt,cls='')=>`<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
const cat=id=>C.find(c=>c.id===id);
function resume(){return P.resume?`<a class="pill outline" href="${esc(P.resume)}" download>简历 PDF 下载</a>`:'<span class="unavailable">简历 PDF · 待上传</span>'}
function heading(en,title,text=''){return `<div class="section-head"><div><span class="eyebrow">${en}</span><h2>${title}</h2></div>${text?`<p>${text}</p>`:''}</div>`}
function cover(p){return `<div class="cover">${p.cover?image(p.cover,p.title):`<div class="placeholder"><span class="symbol">${cat(p.category).type==='video'?'Motion':'Visual'}</span><small>作品素材待替换</small></div>`}${p.placeholder?'<span class="badge">待补充作品</span>':''}${cat(p.category).type==='video'?`<span class="play" aria-label="${p.video?'视频作品':'视频待上传'}">${p.video?'▷':'◷'}</span>`:''}</div>`}
function card(p){return link(`/project/${p.slug}`,`${cover(p)}<h3>${esc(p.title)}</h3><p>${esc(p.description)}</p><div class="meta"><span>${esc(cat(p.category).title)}</span><span>${esc(p.subcategory)}</span>${p.year?`<span>${esc(p.year)}</span>`:''}${p.duration?`<span>${esc(p.duration)}</span>`:''}</div><span class="card-link">查看${p.placeholder?'展示结构':'作品详情'}</span>`,'project')}
function portrait(){return `<div class="portrait">${P.photo?image(P.photo,P.name+'职业形象照'):'<div><span class="initials">L.</span><p>个人职业形象照<br><small>待上传真实照片</small></p></div>'}</div>`}
function contact(){return `<section class="section contact" id="contact"><div class="wrap contact-layout"><div><span class="eyebrow">LET’S CREATE SOMETHING</span><h2>让下一个想法，<br>在这里生长。</h2><p>${esc(P.name)} · ${esc(P.role)}<br>求职方向：${esc(P.role)}</p><div class="actions">${resume()}</div></div><div class="contact-list"><div class="contact-row"><strong>邮箱</strong>${P.email?`<a href="mailto:${esc(P.email)}">${esc(P.email)}</a>`:'<span>待补充</span>'}</div><div class="contact-row"><strong>电话</strong>${P.phone?`<a href="tel:${esc(P.phone)}">${esc(P.phone)}</a>`:'<span>待补充</span>'}</div><div class="contact-row"><strong>微信</strong><span>${P.wechat?'扫码联系':'二维码待上传'}</span></div><div class="qr">${P.wechat?image(P.wechat,'微信联系二维码'):'微信二维码<br>待上传'}</div></div></div></section>`}
function contactPage(){return contact().replace('<div class="wrap contact-layout">','<div class="contact-page-heading wrap"><nav class="crumbs" aria-label="面包屑">'+link('/','首页')+'<span>/</span><span aria-current="page">联系方式</span></nav></div><div class="wrap contact-layout">').replace('<h2>让下一个想法，<br>在这里生长。</h2>','<h1>让下一个想法，<br>在这里生长。</h1>').replace('LET’S CREATE SOMETHING','CONTACT / LET’S CREATE SOMETHING')}
function header(path){document.querySelector('header').innerHTML=link('/','❧ '+esc(S.brand)+`<span>${esc(P.name)}</span>`,'brand')+`<nav class="nav" id="nav" aria-label="主导航">${N.map(n=>n.url?`<a href="${esc(n.url)}" target="_blank" rel="noopener">${esc(n.title)}</a>`:n.path==='/portfolio'?link('/portfolio','作品',path.startsWith('/portfolio')||path.startsWith('/project')?'active':''):link(n.path,esc(n.title),path===n.path?'active':'')).join('')}</nav>`;document.querySelector('footer').innerHTML=`<div><strong>${esc(P.name)}</strong>${esc(P.roleEn)}</div><div>${P.email?`<a href="mailto:${esc(P.email)}">${esc(P.email)}</a><br>`:''}© ${new Date().getFullYear()} ${esc(P.name)} · Meadowfolio</div>`;scrollHeader()}
function pageTop(en,title,desc='',trail=[]){return `<div class="page-top"><div class="wrap"><nav class="crumbs" aria-label="面包屑">${link('/','首页')}${trail.map(t=>`<span>/</span>${t.path?link(t.path,esc(t.title)):`<span aria-current="page">${esc(t.title)}</span>`}`).join('')}</nav><span class="eyebrow">${en}</span><h1 class="page-title">${esc(title)}</h1>${desc?`<p>${esc(desc)}</p>`:''}</div></div>`}
function categoryCard(c){const art=c.id==='music'?'<div class="record-art" aria-hidden="true"><div class="record-disc"><span>Meadow<br><i>Sessions</i></span></div><div class="sound-rings"></div><span class="record-note">SOUND INTO STORIES</span></div>':`${image(c.cover,c.title+'分类封面','category-cover-image')}${c.coverSecondary?image(c.coverSecondary,c.title+'精选画面','category-cover-secondary'):''}`;return link('/portfolio/'+c.id,`<div class="category-art" style="--cover-position:${esc(c.coverPosition||'center')}">${art}<span class="cover-caption">${esc(c.coverLabel)}</span><span class="cover-kind">${c.themeCover?'主题封面':c.type==='video'?'MOTION PICTURES':'VISUAL COLLECTION'}</span></div><div class="category-info"><span class="eyebrow">${c.en}</span><h3>${c.title}</h3><p>${c.description}</p><div class="sub">${c.subcategories.join(' / ')}</div><span class="category-enter">浏览分类</span></div>`,'category category-with-cover observe category-'+c.id+(c.type==='video'?' motion-category':''))}
function home(){return `<section class="original-home" id="home"><div class="scene" aria-hidden="true"><video data-bg="${S.assets.film}" autoplay muted loop playsinline preload="none" poster="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/3ca5d10d-ea2f-4907-876f-33bde169469e.jpg"></video></div><div class="copy"><div class="eyebrow">刘凯凯 / AIGC CONTENT CREATOR</div><h1>让灵感生长<br><em>Make room for wonder.</em></h1><p class="intro">视觉设计 × AI短剧 × 动态影像<br><span class="hero-bio">从创意、分镜到生成与后期，让想象成为看得见的作品。</span></p><div class="actions"><a class="pill" href="#/portfolio">观看代表作品</a><a class="pill glass" href="#/about">了解我的经历</a></div></div><section class="works" id="works"><div class="section-head"><div><small>SELECTED EXPLORATIONS</small><h2>灵感的三个切片</h2></div><p>视觉灵感手记</p></div><div class="cards">${S.slices.map((slice,index)=>{
  const [slug,label]=[['childhood-friend','我的发小不好惹 · 第 1 集'],['white-whale','白鲸'],['divine-hunt','神狩']][index];
  return `<article class="card">
    <button type="button" class="slice-video" data-slice-video="${slug}" aria-label="播放${esc(label)}">
      <span class="art">${image(slice.cover,'')}</span>
    </button>
    <h3>${esc(slice.title)}</h3>
    ${slice.description?`<p>${esc(slice.description)}</p>`:''}
  </article>`;
}).join('')}</div></section></section>`}
function about(){return pageTop('ABOUT ME','个人介绍','视觉设计为根，影像叙事为枝。',[{title:'个人介绍'}])+`<div class="wrap"><nav class="subnav">${[['photo','工作经历'],['bio','认识我'],['evaluation','创作能力'],['education','教育背景']].map(([id,t])=>link('/about#'+id,t)).join('')}</nav></div><section class="section" id="photo"><div class="wrap split"><figure class="about-portrait">${portrait()}<figcaption><strong>${esc(P.name)}</strong><span>${esc(P.role)}</span></figcaption></figure><div id="experience" class="portrait-experience">${heading('WORK & CREATIVE EXPERIENCE','工作与创作经历','从视觉设计到AI内容创作，一条持续生长的路径。')}<div class="timeline">${P.timeline.filter(t=>t.type!=='教育经历').map(t=>`<article class="event observe"><time>${t.date}</time><div><small>${t.type}</small><h3>${t.title}</h3><p>${t.text}</p></div></article>`).join('')}</div></div></div></section><section class="section" id="bio"><div class="wrap"><div><span class="eyebrow">${P.roleEn}</span><h2 class="page-title">${P.name}</h2><h3>${P.role}</h3><p>${P.intro}</p></div></div></section><section class="section blue" id="evaluation"><div class="wrap">${heading('PROFILE & CAPABILITIES','个人评价',P.evaluation)}<h3>核心能力</h3><div class="tags">${P.skills.map(s=>`<span>${s}</span>`).join('')}</div>${P.professionalSkills?`<div class="professional-skills">${P.professionalSkills.map(s=>`<article><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></article>`).join('')}</div>`:''}<h3 style="margin-top:40px">AI工具及设计软件</h3><div class="tags">${P.tools.map(s=>`<span>${s}</span>`).join('')}</div></div></section><section class="section" aria-label="教育背景"><div class="wrap"><div id="education" class="qualification"><span class="eyebrow">EDUCATION & BACKGROUND</span><h3>专业资历 / 教育背景</h3><p>济宁学院 · 视觉传达设计 · 本科<br>2026年6月毕业</p></div></div></section>`}
function brandPortfolio() {
  const c = cat('brand');
  const brands = D.filter(p => p.category === c.id && !p.placeholder && !p.preview);
  return pageTop(c.en, c.title, '选择品牌，查看完整的视觉设计与应用。', [
    {path:'/portfolio', title:'作品'}, {title:c.title}
  ]) + `<section class="section"><div class="wrap">
    ${link('/portfolio', '返回全部作品', 'back')}
    <div class="grid brand-entries">${brands.map(p => `<article class="project">
      <a class="brand-entry" href="#/project/${esc(p.slug)}">
        ${cover(p)}
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.description)}</p>
        <span class="pill outline">查看全案 <span aria-hidden="true">→</span></span>
      </a>
    </article>`).join('')}</div>
  </div></section>`;
}
function portfolio(id,filter='全部'){if(id==='concept'&&filter==='IP形象设计')id='ip';if(id==='ads'&&filter==='短片')id='shorts';if(id==='brand')return brandPortfolio();const c=cat(id);if(c&&filter!=='全部'&&!c.subcategories.includes(filter))filter='全部';if(!c){const published=all.filter(p=>!p.placeholder&&!p.preview);return pageTop('SELECTED WORK / CREATIVE STUDIO','作品','设计构建表达，影像赋予故事生命。',[{title:'作品'}])+['video','design'].map(t=>`<section class="section gallery-chapter"><div class="wrap">${heading(t==='video'?'MOTION / SCREENING ROOM':'STILL / VISUAL GALLERY',t==='video'?'动态影像':'静态设计',t==='video'?'创意、镜头、节奏与情绪。':'品牌、产品与想象中的世界。')}<div class="category-grid">${C.filter(c=>c.type===t).map(categoryCard).join('')}</div></div></section>`).join('')+(published.length?`<section class="section"><div class="wrap">${heading('PROJECT INDEX','项目索引')}<div class="grid">${published.map(card).join('')}</div></div></section>`:'<div class="wrap collection-note"><p>目前可浏览创作方向；真实项目与制作过程将陆续加入。</p></div>')}const projects=all.filter(p=>p.category===id&&!p.placeholder&&!p.preview&&(filter==='全部'||p.subcategory===filter));return pageTop(c.en,c.title,c.description,[{path:'/portfolio',title:'作品'},{title:c.title}])+`<section class="section"><div class="wrap"><a class="back" href="#/portfolio">返回全部作品</a><div class="tabs" role="group" aria-label="作品细分类">${['全部',...c.subcategories].map(t=>`<button class="tab ${t===filter?'active':''}" data-filter="${esc(t)}" data-category="${id}" aria-pressed="${t===filter}">${t}</button>`).join('')}</div>${projects.length?`<div class="grid">${projects.map(card).join('')}</div>`:`<div class="empty collection-empty"><span class="eyebrow">IN THE MAKING</span><h3>好故事，值得认真整理。</h3><p>${filter==='全部'?c.title:esc(filter)}的真实项目正在归档。<br>你可以先了解我的经历与创作能力。</p>${link('/about','了解创作经历','pill outline')}</div>`}</div></section>`}
const designSections=[['background','项目背景'],['goals','设计目标'],['concept','创意理念'],['process','设计过程'],['outcome','设计成果']];
const videoSections=[['role','我的职责'],['planning','创意策划'],['script','剧本'],['storyboard','分镜'],['characters','人物资产'],['scenes','场景资产'],['props','道具资产'],['generation','AI视频生成'],['challenges','关键问题与解决方法'],['postproduction','后期制作'],['final','最终成片']];
function detailContent(value,title){if(!value)return '';const items=Array.isArray(value)?value:[value];return `<section class="detail-block"><h2>${title}</h2>${items.map(v=>typeof v==='string'?`<p>${esc(v)}</p>`:`${v.text?`<p>${esc(v.text)}</p>`:''}${v.image?`<button class="gallery-image" data-zoom="${esc(v.image)}" data-alt="${esc(title)}">${image(v.image,title)}</button>`:''}`).join('')}</section>`}
function processShowcase(p){const d=p.process;if(!d)return '';return `<section class="production"><div class="production-heading"><span class="eyebrow">BEHIND THE FILM</span><h2>从剧本到画面</h2><p>以下展示所提供的剧本与制作资产。时间段根据文档整理，仅作阅读参考。</p></div><div class="story-stages">${d.stages.map(s=>`<article><time>${esc(s.time)}</time><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></article>`).join('')}</div><details class="script-reader"><summary>阅读完整剧情与分镜脚本</summary><div class="script-body">${d.script.map(t=>`<p>${esc(t)}</p>`).join('')}</div></details><a class="pill outline" href="${esc(d.document)}" download>下载原始剧本文档</a>${d.groups.map(g=>`<section class="asset-chapter"><h2>${esc(g.title)}</h2><div class="asset-grid">${g.images.map((i,n)=>`<button data-zoom="${esc(i.src)}" data-alt="${esc(g.title+' / '+i.alt)}">${image(i.src,g.title+' / '+i.alt)}<span>${esc(i.alt)}</span></button>`).join('')}</div></section>`).join('')}</section>`}
function projectGallery(p) {
  if (!p.gallery.length) return '';
  const renderImage = (item, index) => {
    const src = typeof item === 'string' ? item : item.src;
    const alt = typeof item === 'string' ? p.title + ' 图片 ' + (index + 1) : item.alt || p.title;
    return `<button data-zoom="${esc(src)}" data-alt="${esc(alt)}">${image(src,alt)}</button>`;
  };
  if (!p.gallery.some(item => item.group)) {
    return `<section class="detail-block"><h2>图片画廊</h2><div class="gallery">${p.gallery.map(renderImage).join('')}</div></section>`;
  }
  const groups = new Map();
  for (const item of p.gallery) {
    const title = item.group || '其他图片';
    if (!groups.has(title)) groups.set(title, []);
    groups.get(title).push(item);
  }
  return Array.from(groups, ([title, items]) => `<section class="detail-block brand-gallery">
    <h2>${esc(title)}</h2>
    <div class="gallery">${items.map(renderImage).join('')}</div>
  </section>`).join('');
}
function hasRepeatedDetailCover(project, isVideo) {
  const {cover, gallery, detail, process, video} = project;
  if (!cover) return false;
  return (isVideo && Boolean(video))
    || gallery.some(item => (typeof item === 'string' ? item : item.src) === cover)
    || Object.values(detail).flat().some(item => item?.image === cover)
    || Boolean(process?.groups.some(group => group.images.some(item => item.src === cover)));
}
function videoSources(mp4, webm) {
  const fallback = `<source src="${esc(mp4)}" type="video/mp4">`;
  return webm ? `<source src="${esc(webm)}" type="video/webm">` + fallback : fallback;
}
function videoFirstFrame(item) {
  return item.firstFrame ? `poster="${esc(item.firstFrame)}"` : '';
}
function renderEpisodePlayers(episodes) {
  return episodes.map(episode => `<section class="detail-block">
    <h2>${esc(episode.title)}</h2>
    <video class="player" controls playsinline preload="none" ${videoFirstFrame(episode)}>
      ${videoSources(episode.video, episode.webm)}
    </video>
  </section>`).join('');
}
function project(slug){const p=all.find(p=>p.slug===slug);if(!p)return notfound();const c=cat(p.category),isVideo=c.type==='video';return pageTop(c.en,p.title,'',[{path:'/portfolio',title:'作品'},{path:'/portfolio/'+c.id,title:c.title},{title:p.title}])+`<section class="section"><div class="wrap">${p.hideDetailCover||c.id==='brand'||hasRepeatedDetailCover(p,isVideo)?'':`<div class="detail-cover">${cover(p)}</div>`}<div class="detail-copy">${isVideo?'':projectGallery(p)}${c.id==='brand'?'':`<div class="tags">${[c.title,p.subcategory,...p.tags,p.year,p.duration].filter(Boolean).map(t=>`<span>${esc(t)}</span>`).join('')}</div>`}${p.placeholder?'<div class="empty" style="margin-top:35px"><h3>作品内容待补充</h3><p>这里是可持续更新的项目展示模板。尚未上传真实素材，不代表已完成的商业项目。</p></div>':''}${p.episodes?.length===2?renderEpisodePlayers(p.episodes):isVideo?(p.video?`<section class="detail-block"><h2>视频作品</h2><video class="player" controls playsinline preload="metadata" ${videoFirstFrame(p.episodes?.[0] || p)}>${videoSources(p.episodes?.[0]?.video || p.video,p.episodes?.[0]?.webm)}</video></section>`:c.id==='interactive'&&p.watchLinks?.length?'':`<div class="empty" style="margin-top:25px">${c.id==='interactive'?'观看链接待补充':'视频待上传'}</div>`):''}${p.description?`<p class="project-description">${esc(p.description)}</p>`:''}${p.introduction?`<section class="film-introduction"><span class="eyebrow">ABOUT THE FILM</span><h2>影片介绍</h2><h3>${esc(p.introduction.theme)}</h3><p>${esc(p.introduction.synopsis)}</p><h3>视觉表达</h3><p>${esc(p.introduction.visual)}</p></section>`:''}${(isVideo?videoSections:designSections).map(([key,title])=>detailContent(p.detail[key],title)).join('')}${processShowcase(p)}${isVideo?projectGallery(p):''}</div>${c.id!=='brand'&&all.some(q=>q.slug!==slug&&cat(q.category).type===c.type&&!q.placeholder&&!q.preview)?`<section class="section">${heading(isVideo?'MORE MOTION':'MORE DESIGN',isVideo?'相关视频':'相关作品')}<div class="grid">${all.filter(q=>q.slug!==slug&&cat(q.category).type===c.type&&!q.placeholder&&!q.preview).slice(0,3).map(card).join('')}</div></section>`:''}</div></section>`}
function notfound(){return pageTop('NOT FOUND','这个页面还没有生长出来','可以返回首页，继续浏览作品。',[{title:'页面未找到'}])+`<section class="section wrap">${link('/','返回首页','pill green')}</section>`}
const modal=document.querySelector('#viewer'),viewer=document.querySelector('#viewer-content');function show(content){viewer.innerHTML=content;modal.showModal()}document.querySelector('.close').onclick=()=>modal.close();modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});modal.addEventListener('close',()=>viewer.replaceChildren());
let observer;function bind(){setupPageInteractions();const item=all.find(p=>p.slug===location.hash.split('/')[2]);document.body.classList.toggle('static-detail',!!item&&cat(item.category).type==='design');if(item){main.querySelector('.back')?.setAttribute('href',lastCollection);if(item.preview){const note=document.createElement('div');note.className='preview-notice';note.textContent='布局预览 · 参考素材 · 非个人项目';main.prepend(note)}const player=main.querySelector('.player');const playerSection=player?.closest('.detail-block');if(item.episodes?.length&&item.episodes.length!==2&&playerSection){const selector=document.createElement('div');selector.className='episode-selector';selector.innerHTML='<h2>选集播放</h2><div class="episode-buttons">'+item.episodes.map((e,i)=>`<button class="tab ${i===0?'active':''}" data-episode="${i}" aria-pressed="${i===0}">${esc(e.title)} · ${esc(e.duration)}</button>`).join('')+'</div><p role="status">正在查看：'+esc(item.episodes[0].title)+'</p>';playerSection.before(selector);selector.querySelectorAll('[data-episode]').forEach(b=>b.onclick=async()=>{
  const episode=item.episodes[Number(b.dataset.episode)];
  const status=selector.querySelector('[role="status"]');
  if(b.getAttribute('aria-pressed')!=='true'){
    player.pause();
    player.innerHTML=videoSources(episode.video,episode.webm);
    if(episode.firstFrame) player.poster=episode.firstFrame;
    else player.removeAttribute("poster");
    player.load();
    selector.querySelectorAll('button').forEach(button=>{
      button.classList.toggle('active',button===b);
      button.setAttribute('aria-pressed',String(button===b));
    });
  }
  status.textContent='当前选集：'+episode.title;
  player.scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'});
  try {
    await player.play();
  } catch(error) {
    if(error.name==='AbortError') return;
    status.textContent=episode.title+'暂未开始播放，请点击播放器上的播放键重试。';
  }
})}}document.body.classList.toggle('screening',!!item&&cat(item.category).type==='video');main.querySelectorAll('[data-feature]').forEach(b=>b.onclick=()=>{main.querySelectorAll('[data-feature]').forEach(x=>x.classList.toggle('active',x===b));document.querySelector('#featured').innerHTML=(b.dataset.feature==='design'?D:V).filter(p=>p.featured).slice(0,3).map(card).join('')});main.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{const y=window.scrollY;history.pushState(null,'',`#/portfolio/${b.dataset.category}?filter=${encodeURIComponent(b.dataset.filter)}`);current=location.hash.slice(1);render(false);window.scrollTo(0,y);main.querySelector(`[data-filter="${CSS.escape(b.dataset.filter)}"]`)?.focus({preventScroll:true})});main.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>openGallery(b));main.querySelectorAll('[data-slice-video]').forEach(button=>{
  button.onclick=()=>{
    const project=V.find(item=>item.slug===button.dataset.sliceVideo);
    const clip=project?.episodes?.[0]||project;
    if(!clip?.video) return;
    show(`<video controls autoplay playsinline ${videoFirstFrame(clip)} aria-label="${esc(button.getAttribute('aria-label'))}">${videoSources(clip.video,clip.webm)}</video>`);
  };
});main.querySelectorAll('[data-film]').forEach(b=>b.onclick=()=>show(`<video controls playsinline preload="metadata" src="${S.assets.film}"></video><p>首页氛围参考短片 · 非个人项目成片</p>`));observer?.disconnect();observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});main.querySelectorAll('.observe').forEach(el=>observer.observe(el));const bg=main.querySelector('[data-bg]');if(bg&&!reduced.matches){bg.muted=true;bg.src=bg.dataset.bg;bg.play().catch(()=>{})}}
const positions=new Map();let current='';let lastCollection='#/portfolio';function render(scroll=true){const raw=location.hash.slice(1)||'/',[route,anchor]=raw.split('#'),[path,query]=route.split('?'),parts=path.split('/').filter(Boolean),params=new URLSearchParams(query||'');if(scroll&&current)positions.set(current,window.scrollY);current=raw;if(path.startsWith('/portfolio'))lastCollection='#'+raw;document.body.classList.toggle('inner',path!=='/');document.body.style.setProperty('--meadow-image',`url('${S.assets.hero}')`);document.body.dataset.view=parts[0]||'home';document.body.style.setProperty('--garden-image',`url('${S.assets.atmosphere[0]}')`);document.body.style.setProperty('--coast-image',`url('${S.assets.atmosphere[1]}')`);document.body.style.setProperty('--kite-image',`url('${S.assets.atmosphere[2]}')`);header(path);let html,title;if(path==='/'){html=home();title=S.title}else if(path==='/about'){html=about();title='个人介绍'}else if(path==='/contact'){html=contactPage();title='联系方式'}else if(parts[0]==='portfolio'&&(!parts[1]||cat(parts[1]))){html=portfolio(parts[1],params.get('filter')||'全部');title=cat(parts[1])?.title||'作品'}else if(parts[0]==='project'){html=project(parts[1]);title=all.find(p=>p.slug===parts[1])?.title||'页面未找到'}else{html=notfound();title='页面未找到'}main.innerHTML=html;document.title=title===S.title?title:`${title} · ${P.name}`;bind();if(scroll){requestAnimationFrame(()=>{if(anchor)document.getElementById(anchor)?.scrollIntoView();else window.scrollTo({top:positions.get(raw)||0,behavior:'instant'});main.focus({preventScroll:true})})}}
function scrollHeader(){document.querySelector('header').classList.toggle('scrolled',scrollY>45)}window.addEventListener('scroll',scrollHeader,{passive:true});window.addEventListener('hashchange',()=>render());reduced.addEventListener('change',()=>render(false));document.addEventListener('click',e=>{if(e.target.closest('.nav a')){closeNavigation()}});

function closeNavigation(){document.querySelector('.nav')?.classList.remove('open');document.querySelector('.nav details')?.removeAttribute('open');const b=document.querySelector('.menu-toggle');b?.setAttribute('aria-expanded','false');b?.setAttribute('aria-label','展开导航')}
let sectionObserver;
function updateProjectBack(top, view) {
  let controls = document.querySelector('.floating-controls');
  if (!controls) {
    controls = document.createElement('div');
    controls.className = 'floating-controls';
    top.before(controls);
    controls.append(top);
  }
  controls.querySelector('.project-back')?.remove();
  const slug = location.hash.split('?')[0].split('/')[2];
  const item = view === 'project' && all.find(p => p.slug === slug);
  if (!item) return;
  const back = document.createElement('a');
  back.className = 'project-back';
  back.href = '#/portfolio/' + item.category;
  back.textContent = '←';
  back.setAttribute('aria-label', '返回上一级');
  controls.prepend(back);
}
function setupPageInteractions(){sectionObserver?.disconnect();const view=document.body.dataset.view;if((view==='portfolio'&&location.hash.split('?')[0]!=='#/portfolio')||view==='project'){const selected=(location.hash.split('?')[0].split('/')[2]||'');const projectItem=all.find(p=>p.slug===selected);const category=projectItem?.category||selected;const switcher=document.createElement('nav');switcher.className='category-switcher';switcher.setAttribute('aria-label','切换作品分类');switcher.innerHTML=link('/portfolio','全部作品',category?'':'active')+C.map(c=>link('/portfolio/'+c.id,esc(c.title),c.id===category?'active':'')).join('');main.querySelector('.page-top')?.after(switcher);switcher.querySelectorAll('.active').forEach(a=>a.setAttribute('aria-current','page'))}const list=main.querySelector('.contact-list');if(list){const feedback=document.createElement('div');feedback.className='contact-feedback';feedback.setAttribute('role','status');list.append(feedback);[P.email,P.phone].forEach((value,i)=>{if(!value)return;const row=list.querySelectorAll('.contact-row')[i];const b=document.createElement('button');b.className='copy-contact';b.textContent='复制';b.setAttribute('aria-label',i?'复制电话':'复制邮箱');b.onclick=async()=>{try{await navigator.clipboard.writeText(value);feedback.textContent=i?'电话号码已复制':'邮箱地址已复制'}catch{feedback.textContent='无法自动复制，请选中联系信息手动复制。'}};row.append(b)});const qr=list.querySelector('.qr img');if(qr){const b=document.createElement('button');b.setAttribute('aria-label','放大微信二维码');qr.replaceWith(b);b.append(qr);b.onclick=()=>show(image(P.wechat,'微信二维码'))}}const nav=main.querySelector('.subnav');if(nav){nav.setAttribute('aria-label','个人介绍章节');sectionObserver=new IntersectionObserver(entries=>{const entry=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top)[0];if(!entry)return;nav.querySelectorAll('a').forEach(a=>{const on=a.hash.endsWith('#'+entry.target.id);a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})},{rootMargin:'-100px 0px -55% 0px',threshold:0});['photo','evaluation','bio','education'].forEach(id=>{const el=document.getElementById(id);if(el)sectionObserver.observe(el)})}let top=document.querySelector('#back-top');if(!top){top=document.createElement('button');top.id='back-top';top.textContent='回到顶部';top.setAttribute('aria-label','回到页面顶部');top.onclick=()=>window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});document.body.append(top)}top.hidden=scrollY<600;updateProjectBack(top,view);main.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('active'))));document.querySelectorAll('.nav a').forEach(a=>{if(a.classList.contains('active'))a.setAttribute('aria-current','page')})}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a?.classList.contains('skip')){e.preventDefault();main.focus();return}if(a&&a.hash.includes('#',1)){const [route,id]=a.hash.slice(1).split('#');const currentRoute=(location.hash.slice(1)||'/').split('#')[0];if(route===currentRoute){const target=document.getElementById(id);if(target){e.preventDefault();history.replaceState(null,'',a.hash);target.scrollIntoView({behavior:reduced.matches?'instant':'smooth'});return}}}if(!e.target.closest('header'))closeNavigation()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNavigation()});window.addEventListener('scroll',()=>{const b=document.querySelector('#back-top');if(b)b.hidden=scrollY<600},{passive:true});

let galleryItems=[],galleryIndex=0;function galleryDisplay(){const b=galleryItems[galleryIndex];viewer.innerHTML=`<div class="lightbox-tools"><button data-prev aria-label="上一张图片">上一张</button><span>${galleryIndex+1} / ${galleryItems.length}</span><button data-next aria-label="下一张图片">下一张</button></div>${image(b.dataset.zoom,b.dataset.alt)}<p class="lightbox-caption">${esc(b.dataset.alt)}</p>`;viewer.querySelector('[data-prev]').onclick=()=>galleryMove(-1);viewer.querySelector('[data-next]').onclick=()=>galleryMove(1)}function galleryMove(n){galleryIndex=(galleryIndex+n+galleryItems.length)%galleryItems.length;galleryDisplay()}function openGallery(b){galleryItems=[...main.querySelectorAll('[data-zoom]')];galleryIndex=galleryItems.indexOf(b);galleryDisplay();modal.showModal()}modal.addEventListener('keydown',e=>{if(!viewer.querySelector('.lightbox-tools'))return;if(e.key==='ArrowLeft'){e.preventDefault();galleryMove(-1)}if(e.key==='ArrowRight'){e.preventDefault();galleryMove(1)}});
render();

