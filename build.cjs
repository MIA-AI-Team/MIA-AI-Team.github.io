// Generate the bilingual GitHub Pages site in dist/.
const fs = require('node:fs');
process.chdir(__dirname);
fs.mkdirSync('dist/data', { recursive: true });
const write = (path, content) => fs.writeFileSync('dist/' + path, content);
global.window = {};
require('./data/content.js');
require('./data/articles.js');
const {projects, achievements, articles, org, pillars, gallery, spotlightPhotos} = window.MIA_DATA;
const layout = fs.readFileSync('layout.template.html','utf8');
const base = (process.env.SITE_URL || 'https://mia-ai-team.github.io').replace(/\/$/, '');
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const join = (items, fn) => items.map(fn).join('');
const link = (href, text, cls='btn sm') => `<a class="${cls}" href="${esc(href)}">${text}</a>`;
const publicURL = url => base + '/' + (url === 'index.html' ? '' : url);
// The supplied 2800×1800 PNG has transparent margins. Frame the mark without resampling.
const logo = fs.readFileSync('images/mia-red.png').toString('base64');
write('mia-red.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="732 696 1336 408"><image width="2800" height="1800" href="data:image/png;base64,'+logo+'"/></svg>');
const pages = [];
const paper = 'Calibrated Similarity and Graph Clustering for Open-Set Animal Re-Identification';
const authors = 'Mohamed Elbassat, Seifeldin Elkerdany, Mohamed Elbialy, Gamal Abouelhamd, Jana Ghoneim, Assem Elkady, Mohamed Elboraay, Nelly Semenova';
const citation = `@inproceedings{elbassat2026calibrated,
  title = {${paper}},
  author = {${authors.replaceAll(', ', ' and ')}},
  booktitle = {CLEF 2026 Working Notes},
  series = {CEUR Workshop Proceedings},
  volume = {4283},
  pages = {4588--4603},
  year = {2026},
  url = {${projects[0].paperUrl}}
}`;
write('animalclef26.bib',citation);
const apexTitle = 'ApexID: Hierarchical Learning for Multi-Species Animal Re-Identification';
const apexAuthors = 'Seifeldin Elkerdany, Mohamed ElBassat, Gamal Abouelhamd, Assem Elkady, Jana Ghoneim, Matin Mahmood, Abigail Allen Martin, Gerard de Melo, Antonio Rueda-Toicen';
const apexCitation = `@misc{elkerdany2026apexid,
  title = {{${apexTitle}}},
  author = {${apexAuthors.replaceAll(', ',' and ')}},
  year = {2026},
  eprint = {2611.29723},
  archivePrefix = {arXiv},
  url = {https://arxiv.org/abs/2611.29723}
}`;
write('apexid.bib',apexCitation);
const leaderboard = 'https://www.kaggle.com/competitions/animal-clef-2026/leaderboard';
const arProjects = {
  animalclef26:['التعرّف على الحيوان نفسه في صور مختلفة.','صور لحيوانات معروفة وأخرى تظهر لأول مرة.','يقارن النظام الصور كاملة ثم يطابق العلامات المميزة ويجمع درجات التشابه.','يجمع الصور التي تنتمي إلى الحيوان نفسه حتى لو لم يظهر في الصور المرجعية.','المركز الأول عالميًا'],
  uetrack:['تتبّع الأهداف الصغيرة والسريعة من الجو.','فيديو من طائرة مسيّرة وصورتان مرجعيتان للهدف.','يتحقق النظام من شكل الهدف وحركته وموقعه قبل قبول موقع جديد.','يحدّث مسار الهدف ويستبعد المطابقات غير المؤكدة للحد من الانحراف.','المركز الثالث'],
  edgeattnet:['تحديد الخيوط الشمسية في صور الشمس.','صورة شمسية بدقة ٢٠٤٨ × ٢٠٤٨ تُقسّم إلى أجزاء أصغر.','يستخرج DINOv3 السمات ويحدد EdgeAttNet الحواف ثم يرشح CatBoost النتائج.','قناع منفصل لكل خيط شمسي لدراسة التراكيب المتجاورة.','PQ 0.4751'],
  uniassist:['دعم الدراسة الجامعية بالعربية والإنجليزية.','أسئلة الطلاب وأكوادهم ومعايير التقييم التي يحددها المدرسون.','تجمع المنصة بين الإرشاد في المعامل ومساعدة المدرّس على التقييم.','يحصل الطالب على توجيه خاص ويراجع المدرّس الأدلة قبل نشر الدرجات.','العربية والإنجليزية'],
  'sarf-ai':['دعم توزيع مركبات الاستجابة لتجمعات المياه في الإسكندرية.','توقعات الأمطار وبيانات الصرف وبلاغات السكان.','تحلل الأنظمة الصور والرسائل وتقيّم المخاطر وتقترح توزيع المركبات.','يراجع المسؤولون خطة التوزيع ويتخذون قرار الموافقة أو الرفض.','تجربة في الإسكندرية']
};
for (const ar of [false,true]) {
  const t = (en,arabic) => ar ? arabic : en;
  const file = (id,arabic=ar) => id + (arabic ? '-ar' : '') + '.html';
  const nav = {
    projects:t('Projects','المشاريع'), achievements:t('Achievements','الإنجازات'),
    research:t('Research','الأبحاث'), articles:t('Blog','المقالات'),
    team:t('Team','الفريق'), join:t('Join us','انضم إلينا')
  };
  const search = [];
  const searchFile = t('data/search.js','data/search-ar.js');
  const tagline = t('We’re a student-led AI team at M.I.A Robotics. We turn research into working systems, put our ideas to the test in competitions, and share what we learn through bootcamps and summer training.','نحن فريق ذكاء اصطناعي يقوده طلاب في M.I.A Robotics. نحوّل الأبحاث إلى أنظمة عملية، ونختبر أفكارنا في المسابقات، ونشارك ما نتعلّمه من خلال المعسكرات التدريبية والتدريب الصيفي.');
  const projectInfo = p => t([p.summary,...p.walkthrough,p.badge],p.arabic || arProjects[p.id]);
  const names = a => t(a.title,a.id==='knowledge-distillation'?'تقطير المعرفة وتدريب النماذج الصغيرة':'من الكلمات إلى المتجهات');
  const summary = a => t(a.excerpt,a.id==='knowledge-distillation'?'كيف يتعلّم نموذج صغير من مخرجات نموذج أكبر؟':'كيف تعبّر الأرقام عن المعنى والسياق في اللغة؟');
  const section = (id,title,body,more='',band=false) => `<section class="section ${band?'band':''}" id="${id}"><div class="container">
    <div class="section-header"><h2 class="section-title">${title}</h2>${more}</div>${body}</div></section>`;
  const intro = (title,description,kicker='MIA AI Team') => `<div class="container intro"><div class="eyebrow">${kicker}</div><h1>${esc(title)}</h1><p>${esc(description)}</p></div>`;
  function page(id,title,description,body,active=id,extra='',article=false,keywords='') {
    if (nav[id]) body = body.replace(more(id),'');
    const url = file(id);
    const navHtml = join(Object.keys(nav),key=>`<a href="${file(key)}" class="nav-link" ${key===active?'aria-current="true"':''}>${nav[key]}</a>`);
    const titleText = esc(title) + ' | MIA AI Team';
    const descriptionText = esc(description);
    const theme = t('Switch theme','تبديل المظهر');
    const meta = `<title>${titleText}</title>
  <meta name="description" content="${descriptionText}">
  <meta property="og:title" content="${titleText}">
  <meta property="og:description" content="${descriptionText}">
  <meta property="og:type" content="${article?'article':'website'}">
  <meta property="og:locale" content="${t('en_US','ar_EG')}">
  <meta property="og:url" content="${publicURL(url)}">
  <meta property="og:image" content="${base}/images/mia-ai-group-alexandria.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="canonical" href="${publicURL(url)}">
  <link rel="alternate" hreflang="ar" href="${publicURL(file(id,true))}">
  <link rel="alternate" hreflang="en" href="${publicURL(file(id,false))}">`;
    const vars = {lang:t('en','ar'),dir:t('ltr','rtl'),other:t('ar','en'),nav:navHtml,meta,body,
      language:t('العربية','English'),switch:file(id,!ar),home:file('index'),about:tagline,theme,
      up:t('Back to top','العودة لأعلى'),skip:t('Skip to content','انتقل للمحتوى'),menu:t('Menu','القائمة'),
      search:t('Search the site','ابحث في الموقع'),close:t('Close','إغلاق'),searchFile,
      repos:join(projects,p=>link(file(p.id),p.shortName,'')),
      social:join(Object.entries(org.links).slice(0,5),([name,href])=>link(href,({github:'GitHub',huggingface:'Hugging Face',instagram:'Instagram',facebook:'Facebook',linkedin:'LinkedIn'})[name]+' ↗',''))+link('mailto:'+org.email,org.email,''),
      math:article?'<link rel="stylesheet" href="vendor/katex/katex.min.css">':'',
      scripts:(article?'<script src="vendor/katex/katex.min.js"></script><script src="vendor/katex/auto-render.min.js"></script><script src="js/reader.js"></script>':'')+extra};
    write(url,layout.replace(/{{(\w+)}}/g,(_,key)=>vars[key]));
    pages.push(url);
    search.push({url,title,keywords:description+' '+keywords});
  }
  const stats = p => `<span data-repo="${p.repo}"></span>`;
  const filters = `<div class="filter-bar" role="group" aria-label="${nav.projects}">${join(['all','competitions','vision','applied'],(key,i)=>`<button class="filter-pill" type="button" data-filter="${key}" aria-pressed="${!i}">${t(['All','Competitions','Computer vision','Applied AI'],['الكل','المسابقات','الرؤية الحاسوبية','الذكاء التطبيقي'])[i]}</button>`)}</div>`;
  const cards = `<div class="grid-3" id="projects-grid">${join(projects,p=>{
    const [description,...parts] = projectInfo(p);
    return `<article class="project-card" data-category="${p.category}"><div>
      <div class="project-card-head"><span class="badge ${p.badgeStyle}">${parts[3]}</span>${stats(p)}</div>
      <h3>${link(file(p.id),p.shortName,'')}</h3><p class="project-tagline">${description}</p>
      <div class="steps" role="group" aria-label="${p.shortName}">${join(t(['Input','Method','Result'],['المدخلات','الطريقة','النتيجة']),(name,i)=>`<button data-step="${i}" aria-pressed="${!i}">${name}</button>`)}</div>
      <div aria-live="polite">${join(parts.slice(0,3),(s,i)=>`<p class="step-copy" ${i?'hidden':''}>${s}</p>`)}</div></div>
      <div class="card-actions">${link(file(p.id),p.photos?t('View project','عرض المشروع'):t('Explore demo','جرّب العرض'),'btn primary sm')}${link(p.githubUrl,'GitHub ↗') }
      ${p.paperUrl?link(p.paperUrl,t('Paper','البحث')+' ↗'):''}</div></article>`;
  })}</div>`;
  const awards = `<div class="grid-2">${join(achievements,a=>{
    const p=projects.find(p=>p.id===a.projectId);
    return `<article class="achievement-card"><div><span class="badge ${a.badgeStyle}">${projectInfo(p)[4]}</span><h3>${a.event}</h3><p>${t(a.summary,projectInfo(p)[0])}</p></div><div class="card-actions">${link(file(p.id),t('Case study','دراسة المشروع'))}${p.paperUrl?link(leaderboard,t('Leaderboard','الترتيب')+' ↗'):''}${link(a.instagramUrl,'Instagram ↗')}</div></article>`;
  })}</div>`;
  const publication = `<article class="publication"><span class="eyebrow">CLEF 2026 · CEUR-WS 4283 · 4588–4603</span>
    <h3 lang="en" dir="ltr">${paper}</h3><p dir="ltr">${authors}</p>
    <div class="actions">${link(projects[0].paperUrl,t('Read PDF','قراءة البحث'),'btn primary sm')}
    ${link('https://ceur-ws.org/Vol-4283/',t('Proceedings','وقائع المؤتمر')+' ↗')}
    <button class="btn sm" data-copy="citation">${t('Copy BibTeX','نسخ BibTeX')}</button>
    <a class="btn sm" href="animalclef26.bib" download>↓ .bib</a></div>
    <details><summary>BibTeX</summary><pre id="citation" dir="ltr">${citation}</pre></details></article>`;
  const apex = `<article class="publication"><span class="eyebrow">arXiv · 2611.29723 · ${t('Preprint','مسودة بحثية')}</span>
    <h3 lang="en" dir="ltr">${apexTitle}</h3><p dir="ltr">${apexAuthors}</p>
    <div class="actions">${link('https://arxiv.org/abs/2611.29723','arXiv ↗','btn primary sm')}
    ${link('https://arxiv.org/pdf/2611.29723','PDF ↗')}
    <button class="btn sm" data-copy="apex">${t('Copy BibTeX','نسخ BibTeX')}</button>
    <a class="btn sm" href="apexid.bib" download>↓ .bib</a></div>
    <details><summary>BibTeX</summary><pre id="apex" dir="ltr">${apexCitation}</pre></details></article>`;
  const blogs = `<div class="grid-2">${join(articles,a=>`<article class="article-card"><div><div class="eyebrow">${a.category} · ${a.readTime}</div><h3>${link(file(a.id),esc(names(a)),'')}</h3><p>${esc(summary(a))}</p></div>
    <div class="card-actions">${link(file(a.id),t('Read article','قراءة المقال'))}<small>${esc(a.author)}</small></div></article>`)}</div>`;
  const photos = (items,spot=false)=>`<div class="${spot?'spotlight-grid':'grid-4'}">${join(items,(item,i)=>{
    const name = t(item.title,(spot?['تمثيل جامعة الإسكندرية','فريق الذكاء الاصطناعي']:['معسكر تعلم الآلة ٢٠٢٥','التطبيق العملي','ختام مرحلة التدريب','أول لقاء حضوري'])[i]);
    const cls=spot?'spotlight':'gallery';
    return `<article class="${cls}-card"><div class="${cls}-media"><img loading="lazy" src="${item.localSrc}" alt="${name}" style="object-position:${item.objectPosition||'center'}"></div><div class="${cls}-caption"><h3>${name}</h3>${ar?'':'<p>'+item.caption+'</p>'}</div></article>`;
  })}</div>`;
  const more = key=>link(file(key),nav[key]+' '+t('→','←'));
  const hero = `<section class="hero"><div class="container"><div class="hero-grid"><div class="hero-copy">
    <div class="eyebrow">${t('M.I.A Robotics · Alexandria, Egypt','روبوتات M.I.A · الإسكندرية، مصر')}</div>
    <h1 class="hero-title">${t('Open-source AI<br>from <span class="accent">Alexandria.</span>','ذكاء اصطناعي مفتوح المصدر<br>من <span class="accent">الإسكندرية.</span>')}</h1>
    <p class="hero-lead">${tagline}</p><div class="hero-actions">${link('#projects',t('Explore projects','استكشف المشاريع')+' ↓','btn primary')}${link(org.links.github,'GitHub ↗','btn')}</div></div>
    <figure class="cloud"><canvas id="cloud" aria-label="${t('Trefoil knot in red points','عقدة ثلاثية من النقاط الحمراء')}"></canvas><figcaption><span>${t('Fig. 01 / Point cloud','شكل ١ / سحابة نقطية')}</span><button id="motion">${t('Pause','إيقاف')}</button></figcaption></figure></div>
    <div class="metrics-strip">${join([...achievements.map(a=>a.projectId),'projects','team'],(id,i)=>link(file(id),`<span class="metric-value">${t([achievements[0].rank.split(' ')[0]+' worldwide',achievements[1].rank,projects.length+' projects','Est. '+org.founded],['الأول عالميًا','المركز الثالث',projects.length+' مشاريع','منذ '+org.founded])[i]}</span><span class="metric-label">${[achievements[0].event,achievements[1].event,t('Open-source AI systems','أنظمة مفتوحة المصدر'),t('M.I.A Robotics AI team','فريق الذكاء الاصطناعي')][i]}</span>`,'metric-card'))}</div>
  </div></section>`;
  const work=section('projects',t('Featured projects','مشاريع مختارة'),cards,filters);
  const milestones=section('achievements',t('Competition results','نتائج المسابقات'),awards,more('achievements'),true);
  const research=section('research',t('Publications','الأوراق العلمية'),publication+apex,more('research'));
  const posts=section('articles',t('Technical articles','مقالات تقنية'),blogs,more('articles'),true);
  const community=section('community',t('Team life in Alexandria','الفريق في الإسكندرية'),photos(spotlightPhotos,true),more('team'));
  page('index',t('Open-source AI from Alexandria','ذكاء اصطناعي من الإسكندرية'),tagline,hero+work+milestones+research+posts+community,'index','<script src="js/cloud.js"></script>');
  page('projects',nav.projects,tagline,intro(nav.projects,tagline)+work);
  const timeline = [['2024',t('The AI team launches at Alexandria University.','انطلاق الفريق بجامعة الإسكندرية.')],['2025',t('Machine learning bootcamp and practical labs.','معسكر تعلم الآلة والتطبيقات العملية.')],...achievements.map(a=>[a.date,a.event+' · '+projectInfo(projects.find(p=>p.id===a.projectId))[4]])];
  page('achievements',nav.achievements,achievements.map(a=>a.event).join(' · '),intro(nav.achievements,t('From our first training session to international competitions.','من أول تدريب إلى المسابقات الدولية.'))+section('history',t('Timeline','المحطات الرئيسية'),'<ol class="timeline">'+join(timeline,([year,event])=>`<li><b>${year}</b>${event}</li>`)+'</ol>')+milestones);
  page('research',nav.research,paper,intro(nav.research,t('Papers, code and models from the team.','أوراق علمية وأكواد ونماذج الفريق.'))+research+section('areas',t('Research areas','مجالات البحث'),'<div class="grid-4">'+join(pillars,(p,i)=>`<article class="pillar-card"><div class="pillar-num">${p.num}</div><h3>${t(p.title,['التعرّف على الحيوانات','التتبّع الجوي','الرؤية الحاسوبية العلمية','الأنظمة متعددة الوكلاء'][i])}</h3><p>${t(p.description,projectInfo(projects[i])[0])}</p></article>`)+'</div>',link(org.links.huggingface,'Hugging Face ↗'),true),'research','',false,authors+' '+apexTitle+' '+apexAuthors);
  page('articles',nav.articles,t('Technical articles by MIA AI members.','مقالات تقنية لأعضاء الفريق.'),intro(nav.articles,t('Learn from worked examples, equations and quizzes.','تعلّم بالأمثلة والمعادلات والاختبارات.'))+posts);
  const story = t('The AI team started in 2024 at the Faculty of Engineering, Alexandria University, as part of M.I.A Robotics.','تأسس فريق الذكاء الاصطناعي عام ٢٠٢٤ بكلية الهندسة بجامعة الإسكندرية ضمن M.I.A Robotics.');
  page('team',nav.team,story,intro(nav.team,story)+community+section('training',t('Bootcamps and sessions','المعسكرات واللقاءات'),photos(gallery),more('join'),true));
  const contact=t('Ask about the next intake, training or a research collaboration.','تواصل لمعرفة موعد التقديم أو التدريب أو التعاون البحثي.');
  const paths = [
    [t('Join the team','الانضمام للفريق'),t('Tell us what you study, what you want to build and share a project if you have one.','عرّفنا بدراستك وما تود بناءه وأرفق مشروعًا إن وجد.')],
    [t('Attend a bootcamp','حضور معسكر'),t('Tell us your experience level and the topic you want to learn.','أخبرنا بمستواك والموضوع الذي تود تعلمه.')],
    [t('Research and sponsorship','البحث والرعاية'),t('Describe the problem, the resources you can offer and your proposed timeline.','وضّح المشكلة والموارد المتاحة والجدول الزمني المقترح.')]
  ];
  page('join',nav.join,contact,intro(nav.join,contact)+section('contact',t('Get in touch','تواصل معنا'),'<div class="grid-3">'+join(paths,([name,desc])=>`<article class="article-card"><h3>${name}</h3><p>${desc}</p>${link('mailto:'+org.email+'?subject='+encodeURIComponent(name),t('Write an email','اكتب رسالة')+' ↗','btn primary')}</article>`)+'</div><p class="address">'+link('mailto:'+org.email,org.email,'')+'</p>')+section('bootcamp',t('Past sessions','لقاءات سابقة'),photos(gallery),more('team'),true));
  function presentation(p) {
    const photos = join(p.photos, ([key,en,arabic])=>{
      const src = 'images/fawry-'+key+'.jpg';
      const caption = esc(t(en,arabic));
      return `<figure><a href="${src}"><img src="${src}" alt="${caption}" loading="lazy"></a><figcaption>${caption}</figcaption></figure>`;
    });
    return section('presentation',t('Presenting at Fawry','عرض المشروع في فوري'),
      '<div class="event-gallery">'+photos+'</div>',link(p.githubUrl,'GitHub ↗'),true);
  }
  function pipeline(p) {
    return `<section class="pipeline" aria-labelledby="pipeline-title">
      <div class="pipeline-heading">
        <h3 id="pipeline-title">${t('System pipeline','مراحل عمل النظام')}</h3>
        <button class="btn sm" type="button" hidden data-expand="${t('Expand all','عرض الكل')}" data-collapse="${t('Collapse all','طيّ الكل')}"></button>
      </div>
      <ol>${join(p.pipeline,(step,i)=>{
        const [name,description]=step[t('en','ar')];
        return `<li><details>
          <summary><span class="stage-index" aria-hidden="true">${String(i+1).padStart(2,'0')}</span>
          <span><strong>${esc(name)}</strong><span class="stage-text">${esc(description)}</span></span></summary>
          <div class="stage-detail" lang="en" dir="ltr">${esc(step.technical)}</div>
        </details></li>`;
      })}</ol>
    </section>`;
  }
  for (const p of projects) {
    const [desc,...steps]=projectInfo(p);
    const details=`<div class="grid-3">${join(steps.slice(0,3),(s,i)=>`<article class="pillar-card"><div class="pillar-num">0${i+1}</div><h3>${t(['Input','Method','Result'],['المدخلات','الطريقة','النتيجة'])[i]}</h3><p>${s}</p></article>`)}</div>
    ${ar?'<p class="address">التفاصيل الهندسية التالية بالإنجليزية.</p>':''}<div class="technical" lang="en" dir="ltr"><h3>Problem</h3><p>${esc(p.problem)}</p></div>
    ${pipeline(p)}
    <div class="technical" lang="en" dir="ltr">
    <h3>Engineering notes</h3><ul>${join(p.highlights,h=>`<li>${esc(h)}</li>`)}</ul><div class="tag-row">${join(p.tech,x=>`<span class="tag">${esc(x)}</span>`)}</div></div>
    <h3>${t('Contributors','المساهمون')}</h3><p dir="ltr">${esc(p.contributors.join(' · '))}</p>
    <div class="actions">${more('team')} ${link(p.githubUrl,'GitHub ↗')} ${stats(p)} ${join(p.extraLinks||[],l=>link(l.url,esc(l.label)+' ↗'))}
    ${p.instagramUrl?link(p.instagramUrl,'Instagram ↗'):''}${p.paperUrl?link(leaderboard,t('Leaderboard','الترتيب')+' ↗'):''}</div>`;
    const demo=`<p class="disclosure">${t('Interactive illustration using synthetic data. No model is running.','عرض توضيحي ببيانات اصطناعية دون تشغيل نموذج فعلي.')}</p><div class="demo" data-demo="${p.id}"></div>`;
    page(p.id,p.shortName,desc,intro(p.shortName,desc,steps[3]+' · '+(p.paperUrl?'CVPR &amp; CLEF 2026':p.id==='edgeattnet'?'MAGFiLO 1.0':esc(p.metricValue)))+(p.photos?presentation(p):section('demo',t('Try the demo','جرّب العرض'),demo,link(p.githubUrl,'GitHub ↗'),true))+section('study',t('How it works','كيف يعمل النظام'),details,more('projects'))+(p.paperUrl?research:''),'projects',p.photos?'':'<script src="js/demos.js"></script>',false,p.name+' '+p.tech.join(' ')+' '+p.contributors.join(' '));
  }
  for (const a of articles) {
    const full=window.MIA_ARTICLES[a.id];
    const code=a.id==='knowledge-distillation'
      ? `import torch.nn.functional as F

def distillation_loss(student, teacher, temperature=3.0):
    target = F.softmax(teacher.detach() / temperature, dim=-1)
    log_probs = F.log_softmax(student / temperature, dim=-1)
    return F.kl_div(log_probs, target, reduction="batchmean") * temperature**2`
      : `from math import hypot

def cosine(a, b):
    if len(a) != len(b) or not hypot(*a) or not hypot(*b):
        raise ValueError("Use nonzero vectors of equal length")
    return sum(x*y for x, y in zip(a, b)) / (hypot(*a) * hypot(*b))

print(cosine([1, 0], [1, 1]))  # 0.7071…`;
    const brief = a.id==='knowledge-distillation'?'يتعلم النموذج الطالب من توزيع الاحتمالات الذي ينتجه النموذج المعلّم. عند رفع درجة الحرارة تصبح الفروق بين الفئات الأقل احتمالًا أوضح للطالب. يمكن أيضًا مقارنة السمات الداخلية والعلاقات بين الأمثلة بدلًا من الاقتصار على المخرجات.':'يمكن تمثيل الكلمة بمتجه يصف سياقات استخدامها. يقيس تشابه جيب التمام تقارب الاتجاه بين متجهين. تعطي نماذج مثل Word2Vec تمثيلًا ثابتًا لكل كلمة، بينما تغيّر نماذج مثل BERT التمثيل بحسب الجملة.';
    const body=`<progress id="progress" aria-label="${t('Reading progress','تقدّم القراءة')}" max="1" value="0"></progress>
      ${intro(names(a),summary(a),esc(a.author)+' · '+a.date+' · '+a.readTime)}
      <article class="reader">${ar?`<p>${brief}</p><p>النص الأصلي والاختبار باللغة الإنجليزية.</p>`:''}
      <div lang="en" dir="ltr"><small>${full.license}</small>
      <nav class="article-toc"><h2>Contents</h2>${join(full.toc,v=>link('#'+v.id,esc(v.label),'article-toc-link'))}</nav>
      <div class="article-prose">${full.bodyHtml}</div>
      <div class="technical"><h2>Python example</h2><pre id="example">${esc(code)}</pre><button class="btn sm" data-copy="example">Copy code</button></div>
      <div class="quiz-section"><h2>Check your understanding</h2>${join(full.quizzes,q=>`<div class="quiz-card" data-answer="${q.answer}"><div class="quiz-q">${esc(q.question)}</div><div class="quiz-options">${join(q.options,opt=>`<button class="quiz-option">${esc(opt)}</button>`)}</div><p class="quiz-feedback" aria-live="polite"></p></div>`)}</div></div>
      ${more('articles')}</article>`;
    page(a.id,names(a),summary(a),body,'articles','',true,a.tags.join(' ')+' '+a.author);
  }
  write(searchFile,'window.siteSearch = '+JSON.stringify(search,null,2)+';\n');
}
write('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+join(pages,url=>`  <url><loc>${publicURL(url)}</loc></url>\n`)+'</urlset>');
console.log('Generated',pages.length,'pages');

// Preserve links from the previous blog.
const redirects = {
  'posts/embeddings': 'word-embeddings.html',
  'posts/knowledge-distillation': 'knowledge-distillation.html',
  'posts': 'articles.html',
  'archives': 'articles.html',
  'categories': 'articles.html',
  'tags': 'articles.html',
  'about': 'team.html'
};
for (const [path,target] of Object.entries(redirects)) {
  const href = '../'.repeat(path.split('/').length) + target;
  fs.mkdirSync('dist/'+path,{recursive:true});
  write(path+'/index.html',`<!doctype html><html lang="en"><meta charset="utf-8">
<title>MIA AI Team</title><link rel="canonical" href="${publicURL(target)}">
<meta http-equiv="refresh" content="0;url=${href}"><a href="${href}">Continue to MIA AI Team</a></html>`);
}
write('404.html',`<!doctype html><html lang="en"><meta charset="utf-8"><title>Page not found | MIA AI Team</title>
<meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="${base}/styles/theme.css">
<main style="max-width:42rem;margin:15vh auto;padding:24px"><h1>Page not found</h1><p>We moved some pages.</p>
<a style="color:var(--brand)" href="${base}/">MIA AI Team →</a></main></html>`);
write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n');
// Retire the old Chirpy worker on browsers that still have it registered.
write('sw.min.js',`self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.registration.unregister()));`);
for (const folder of ['images','js','styles','vendor/katex']) {
  fs.cpSync(folder,'dist/'+folder,{recursive:true});
}
