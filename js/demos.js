(() => {
  const root = document.querySelector('[data-demo]');
  const ar = document.documentElement.lang === 'ar';
  const t = (en,arabic) => ar ? arabic : en;
  const button = (name,fn) => {
    const b=document.createElement('button');
    b.className='btn sm';
    b.textContent=name;
    b.onclick=fn;
    return b;
  };
  const output = document.createElement('p');
  output.setAttribute('role','status');
  const controls = document.createElement('div');
  controls.className='actions';
  const canvas = document.createElement('canvas');
  canvas.width=960;
  canvas.height=400;
  canvas.role='img';
  const ctx=canvas.getContext('2d');
  const {sin,cos,PI}=Math;
  function slider(name,start,fn) {
    const label=document.createElement('label');
    label.textContent=name;
    const input=document.createElement('input');
    input.type='range';
    input.value=start;
    input.oninput=()=>fn(+input.value);
    label.append(input);
    controls.append(label);
    return input;
  }
  function seed(value) {
    return () => (value = (value*16807)%2147483647)/2147483647;
  }
  function wildlife() {
    const prompt=t('Which turtle has the same shell markings as the reference?','أي سلحفاة تحمل نفس علامات الصدفة المرجعية؟');
    const stage=document.createElement('div');
    stage.className='match';
    root.append(prompt,stage,output);
    let round=0;
    function draw() {
      stage.replaceChildren();
      output.textContent='';
      const ids=[2,8,17].map(x=>x+round);
      const answer=(round*2+1)%3;
      [ids[answer],...ids].forEach((id,i)=>{
        const random=seed(id*317);
        const label=i?'ABC'[i-1]:t('Reference','المرجع');
        const item=i ? button(label,()=>{
          stage.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===item));
          output.textContent = i-1===answer ? t('Match! The dark spots line up even after rotation.','إجابة صحيحة، تتطابق البقع رغم الدوران.') : t('Try again. Compare the dark spots near the center.','حاول مجددًا. قارن البقع الداكنة في المنتصف.');
        }) : document.createElement('div');
        let spots='';
        for(let j=0;j<12;j++) {
          const a=random()*PI*2,r=Math.sqrt(random());
          spots+=`<circle cx="${34*r*cos(a)}" cy="${43*r*sin(a)}" r="${2+random()*5}" fill="#292e22"/>`;
        }
        item.innerHTML=`<svg viewBox="-95 -95 190 190" aria-hidden="true"><g transform="rotate(${[15,-35,50,-12][i]})" fill="#63958a" stroke="#183f3e" stroke-width="2">
          <ellipse cy="-59" rx="14" ry="20"/><path d="M-27 -38Q-83 -64 -78 5Q-55 -26 -27 -13M27 -38Q83 -64 78 5Q55 -26 27 -13M-24 28Q-61 45 -48 60L-18 43M24 28Q61 45 48 60L18 43"/>
          <ellipse rx="44" ry="56" fill="#deb765" stroke-width="5"/><path d="M0 -54V54M-40 -20L0 -8L40 -20M-41 16L0 27L41 16" fill="none" opacity=".4"/>
          <g stroke="none">${spots}</g></g></svg>${label}`;
        stage.append(item);
      });
    }
    draw();
    root.append(button(t('New set','مجموعة جديدة'),()=>{round++;draw();}));
  }

  function tracking() {
    canvas.setAttribute('aria-label',t('Aerial street simulation with a tracked vehicle','محاكاة تتبّع سيارة من الجو'));
    root.append(canvas,controls);
    const background=document.createElement('canvas');
    background.width=960; background.height=400;
    const g=background.getContext('2d'),rand=seed(71);
    g.fillStyle='#7c9177';g.fillRect(0,0,960,400);
    for(let i=0;i<160;i++){
      const x=rand()*980,y=rand()*420;
      g.fillStyle='#445746';g.fillRect(x+7,y+10,48,30);
      g.fillStyle=['#c5c6b8','#a59780','#d5c9b6'][i%3];g.fillRect(x,y,48,30);
    }
    g.translate(480,200);g.rotate(-.17);
    g.fillStyle='#505559';g.fillRect(-550,-70,1100,140);
    g.setLineDash([26,16]);g.strokeStyle='white';g.lineWidth=3;g.beginPath();g.moveTo(-550,0);g.lineTo(550,0);g.stroke();
    function draw(v) {
      ctx.drawImage(background,0,0);
      ctx.save();ctx.translate(480,200);ctx.rotate(-.17);
      const x=v*8-400;
      for(const [pos,y,color] of [[360-6*v,-32,'#e6e9e9'],[-200-5*v,-32,'#92c0d9'],[x,32,'#f85940']]){
        ctx.fillStyle=color;ctx.fillRect(pos-28,y-13,56,26);
        ctx.fillStyle='#242933';ctx.fillRect(pos-16,y-11,29,22);
      }
      ctx.restore();
      ctx.fillStyle='#353b3c';ctx.fillRect(439,0,86,400);
      ctx.fillStyle='#b4afa0';ctx.fillRect(445,0,70,400);
      const hidden=Math.abs(x)<42;
      ctx.strokeStyle=hidden?'#ffc862':'#75ffbf';ctx.lineWidth=4;
      ctx.setLineDash(hidden?[8,4]:[]);
      ctx.strokeRect(480+x*cos(.17)+5-38,232-x*sin(.17)-24,76,48);
      ctx.setLineDash([]);
      ctx.fillStyle='#14212c';ctx.fillRect(12,12,335,45);
      ctx.font='21px monospace';ctx.fillStyle=ctx.strokeStyle;
      ctx.fillText((hidden?t('ESTIMATED','تقديري'):t('TRACKED','تتبّع'))+'  /  '+(v/10).toFixed(1)+' s',24,42);
    }
    let frame=0,time=16,then;
    const play=button('',()=>frame?pause():start());
    controls.append(play);
    const range=slider(t('Time','الوقت'),time,x=>{pause();draw(time=x);});
    function pause() {cancelAnimationFrame(frame);frame=0;play.textContent=t('Play','تشغيل');}
    function start() {
      if(time>=100) time=0;
      then=performance.now();
      play.textContent=t('Pause','إيقاف');
      function tick(now){
        time=Math.min(100,time+(now-then)/100);then=now;
        range.value=time;draw(time);
        if(time<100) frame=requestAnimationFrame(tick); else pause();
      }
      frame=requestAnimationFrame(tick);
    }
    pause();draw(time);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
    root.append(t('Scrub to 5 seconds to see the estimated position under the bridge.','حرّك شريط الوقت إلى الثانية الخامسة لرؤية الموقع التقديري تحت الجسر.'));
  }

  function solar() {
    canvas.setAttribute('aria-label',t('Simulated solar image and filament masks','صورة شمسية اصطناعية وأقنعة الخيوط'));
    root.append(canvas,controls);
    const rand=seed(93);
    const pixels=ctx.createImageData(960,400);
    for(let i=0;i<pixels.data.length;i+=4){
      const x=i/4%960,y=Math.floor(i/3840);
      const r=Math.hypot(x-460,y-410);
      const intensity=r>492?0:Math.sqrt(1-(r/492)**2)*(.58+.32*rand()+.08*sin(x*.13+sin(y*.07)*4)+.05*sin(y*.09));
      pixels.data.set([18+250*intensity,11+125*intensity,14+44*intensity,255],i);
    }
    const curves=['M115 191 Q208 104 272 176T391 148','M360 364 Q380 284 486 267T621 174','M590 76 Q662 151 705 134T844 300'];
    function draw(v){
      ctx.putImageData(pixels,0,0);
      ctx.lineCap='round';
      curves.forEach((d,i)=>{
        const path=new Path2D(d);
        ctx.strokeStyle='#471f18';ctx.lineWidth=10+i*3;ctx.stroke(path);
        ctx.save();ctx.beginPath();ctx.rect(0,0,v*9.6,400);ctx.clip();
        ctx.strokeStyle=['#6bffe6','#f3ee75','#a5c6ff'][i];ctx.stroke(path);ctx.restore();
      });
      ctx.fillStyle='white';ctx.fillRect(9.6*v-2,0,4,400);
    }
    slider(t('Mask coverage','تغطية القناع'),50,draw);
    draw(50);
    root.append(t('Move the divider to reveal the three colored masks.','حرّك الفاصل لإظهار الأقنعة الثلاثة الملونة.'));
  }
  function tutor(){
    const log=document.createElement('div');
    log.className='conversation'; log.role='log';
    const form=document.createElement('form');
    const input=document.createElement('input');
    input.maxLength=250; input.required=true;
    input.placeholder=t('Ask in English or Arabic','اسأل بالعربية أو الإنجليزية');
    input.setAttribute('aria-label',input.placeholder);
    input.dir='auto';
    function say(text,user=false){
      const line=document.createElement('p');
      line.dir='auto'; line.textContent=text;
      if(user)line.className='user';
      log.append(line);
      log.scrollTop=log.scrollHeight;
    }
    function ask(text){
      if(!text.trim())return;
      say(text,true);
      const arabic=/[\u0600-\u06ff]/.test(text);
      if(/overfit|فرط|تعميم/i.test(text))say(arabic?'يحدث فرط التخصيص حين يتعلّم النموذج تفاصيل التدريب ولا يعمم جيدًا. قارن خطأ التدريب بخطأ التحقق.':'Overfitting means learning the training data too closely. Compare training and validation error. What happens if one falls while the other rises?');
      else if(/vector|embedding|متجه|تضمين/i.test(text))say(arabic?'المتجه قائمة أرقام تمثل خصائص شيء ما. جرّب مقارنة اتجاه متجهين باستخدام تشابه جيب التمام.':'A vector is an ordered list of numbers. Try comparing the directions of two word vectors with cosine similarity.');
      else say(arabic?'هذه معاينة بإجابات معدّة مسبقًا. اسأل عن المتجهات أو فرط التخصيص.':'This preview has scripted answers. Ask about vectors or overfitting.');
      input.value='';
    }
    for(const q of ['What is overfitting?','ما هي المتجهات؟'])controls.append(button(q,()=>ask(q)));
    form.onsubmit=e=>{e.preventDefault();ask(input.value);};
    form.append(input,button(t('Send','إرسال'),null));
    root.append(t('Scripted responses only. Messages stay on this device.','إجابات معدّة مسبقًا. تبقى رسائلك على جهازك.'),controls,log,form);
  }
  function flood(){
    root.append(t('Illustrative districts only. No live forecasts or dispatch data.','مخطط توضيحي فقط دون توقعات طقس أو بيانات ميدانية.'),controls);
    const map=document.createElement('div');
    map.className='districts';
    root.append(map,output);
    const districts=t(['Smouha','Sporting','Raml'],['سموحة','سبورتنج','الرمل']);
    let selected=0;
    function update(value){
      const scores=districts.map((_,i)=>Math.round(.55*value+.45*[65,30,50][i]));
      [...map.children].forEach((el,i)=>{
        el.textContent=districts[i]+' · '+scores[i]+'/100';
        el.style.background=scores[i]>65?'#9e3228':scores[i]>40?'#88510d':'#21655e';
        el.setAttribute('aria-pressed',i===selected);
      });
      output.textContent=districts[selected]+' — '+t('Simulated risk index','مؤشر الخطر الافتراضي')+' '+scores[selected]+'/100. '+t('Rainfall contributes 55% and drainage susceptibility 45%.','يساهم المطر بنسبة ٥٥٪ وقابلية تجمع المياه بنسبة ٤٥٪.');
    }
    const range=slider(t('Rainfall index','مؤشر الأمطار'),60,update);
    districts.forEach((name,i)=>map.append(button(name,()=>{selected=i;update(+range.value);})));
    update(60);
  }
  function pose() {
    canvas.setAttribute('aria-label',t('A box viewed from a camera','صندوق كما تراه الكاميرا'));
    root.append(canvas,controls,output);
    const yaw=slider(t('Rotation','الدوران'),12,draw);
    const distance=slider(t('Distance','المسافة'),40,draw);
    function draw(){
      const a=+yaw.value*PI/50, z=4+distance.value/20;
      ctx.fillStyle='#111822';
      ctx.fillRect(0,0,960,400);
      ctx.strokeStyle='#273341';
      for(let x=0;x<960;x+=40) for(let y=0;y<400;y+=40) ctx.strokeRect(x,y,40,40);
      const points=Array.from({length:8},(_,i)=>{
        const x=(i&1?1:-1), y=(i&2 ? .62 : -.62), d=(i&4 ? .72 : -.72);
        const u=x*cos(a)+d*sin(a), v=d*cos(a)-x*sin(a);
        const depth=z+v*cos(.38)-y*sin(.38);
        return [480+410*u/depth,200+410*(y*cos(.38)+v*sin(.38))/depth,depth];
      });
      const faces=[[0,1,3,2],[4,5,7,6],[0,2,6,4],[1,3,7,5],[0,1,5,4],[2,3,7,6]];
      const colors=['#e74441','#952524','#38719b','#529cd3','#edb15f','#b87d2d'];
      faces.map((ids,i)=>({ids,color:colors[i],depth:ids.reduce((sum,j)=>sum+points[j][2],0)}))
        .sort((a,b)=>b.depth-a.depth).forEach(({ids,color})=>{
          ctx.beginPath();
          for(const j of ids)ctx.lineTo(points[j][0],points[j][1]);
          ctx.closePath();
          ctx.fillStyle=color;ctx.fill();
          ctx.lineWidth=2;ctx.strokeStyle='#fff';ctx.stroke();
        });
      output.textContent=t('Rotation','الدوران')+' '+Math.round(a*180/PI)+'° · '+t('Camera distance (relative units)','المسافة من الكاميرا بوحدات نسبية')+' '+z.toFixed(2);
    }
    draw();
  }
  ({'object-pose':pose,animalclef26:wildlife,uetrack:tracking,edgeattnet:solar,uniassist:tutor,'sarf-ai':flood})[root.dataset.demo]();
})();
