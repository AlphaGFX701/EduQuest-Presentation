let pause=matchMedia('(prefers-reduced-motion:reduce)').matches,laser=false,startX,startY
const aside=$('aside'),beam=$('#beam')
function motion(){
 document.body.classList.toggle('paused',pause)
 $('[data-do=motion]').textContent=pause?'Motion off':'Motion on'
 document.querySelectorAll('.hero video').forEach(v=>pause?v.pause():v.play().catch(()=>{}))
}
function notes(){
 aside.innerHTML=btn('Close ×','notes')+'<small>'+slides[pos][0]+' – '+(pos>=14?'10:00':slides[pos+1][0])+'</small><h3>'+slides[pos][2]+'</h3><div class="cue">'+cues[pos]+'</div><p>'+slides[pos][7]+'</p>'+link('Script and timer','notes.html#n'+pos)
 if(pos>=talkLength)aside.innerHTML=btn('ปิด ×','notes')+'<h3>'+slides[pos][2]+'</h3><p>'+esc(slides[pos][7])+'</p><p>'+esc(cues[pos])+'</p>'
 aside.scrollTop=0
}
function decorate(s){
 if(!pos){
 let v=document.createElement('video')
 v.src='media/fly0.mp4';v.poster='media/'+(pos?'verdant.png':'cover.jpg')
 v.muted=v.loop=v.playsInline=true;v.setAttribute('aria-hidden','true')
 if(pos)s.querySelector('.pic').append(v);else s.prepend(v)
 }
 if(!pos)s.insertAdjacentHTML('beforeend','<div class="stars">'+Array.from({length:28},(_,i)=>'<i style="left:'+((i*73)%99)+'%;top:'+((i*31)%95)+'%;animation-delay:-'+i*.31+'s"></i>').join('')+'</div>')
 if(pos===7)s.querySelector('strong').className='power'
 if(pos===1){
 const v=s.querySelector('video'),b=s.querySelector('[data-do=play]')
 v.onplay=()=>b.textContent='Pause trailer'
 v.onpause=()=>b.textContent=v.ended?'Replay trailer':'Play trailer · 1:08'
}
 if(pos===8)s.querySelector('figcaption').innerHTML='<b>50%</b> Damage &nbsp; / &nbsp; Healing &nbsp; / &nbsp; Block'
 if(!aside.hidden)notes()
 motion()
}
function extra(k){
 if(k==='notes'){aside.hidden=!aside.hidden;if(!aside.hidden)notes();return}
 if(k==='laser'){laser=!laser;beam.hidden=!laser;$('[data-do=laser]').setAttribute('aria-pressed',laser);return}
 if(k==='motion'){pause=!pause;motion();return}
 let r=rows.find(r=>r[0]===13),j=k==='demo'?-1:+k.slice(-1),ok=r[3+j]===r[7]
 show('Practice · Stage 1 · Excel row 13','<h3>'+r[2]+'</h3><div class="row">'+r.slice(3,6).map((x,i)=>btn((i===j?'● ':'')+esc(x),'pick'+i)).join(' ')+'</div><div aria-live="polite">'+(j<0?'<p>Pick a header to see the result.</p>':'<p class="'+(ok?'good':'bad')+'">'+(ok?'Right · 100% power':'Wrong · 50% power this turn')+'</p><p>Excel answer · <strong>'+esc(r[7])+'</strong> declares printf. The other headers are for math and time.</p>'+fig(ok?'quiz-printf-commands':'wrong-now',ok?'Recorded test · stdio.h · Pilgrim Gate':'Recorded example · math.h · 7 HP lost in this fight'))+'</div>')
 if(j>=0)$('[data-do=pick'+j+']').focus()
}
document.onpointermove=e=>{beam.style.left=e.clientX+'px';beam.style.top=e.clientY+'px'}
document.onkeydown=e=>{
 if(dlg.open||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.key==='Escape'){aside.hidden=true;if(laser)extra('laser');return}
 if(pos===1&&e.key===' '&&!e.target.closest('button,a')){e.preventDefault();if(!e.repeat)go('play');return}
 if(e.key===' '&&e.target.closest('button,a')&&e.target.matches(':focus-visible'))return
 let k={ArrowLeft:'prev',ArrowRight:'next',' ':'next',PageDown:'next',PageUp:'prev',n:'notes',f:'full',l:'laser',m:'motion',q:'bank'}[e.key.length===1?e.key.toLowerCase():e.key]
 if(k){e.preventDefault();if(!e.repeat)go(k)}
}
$('#slide').ontouchstart=e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY}
$('#slide').ontouchend=e=>{let t=e.changedTouches[0],x=t.clientX-startX;if(Math.abs(x)>65&&Math.abs(x)>Math.abs(t.clientY-startY)*1.5)go(x<0?'next':'prev')}
window.decorate=decorate;
render(Number(location.hash.slice(1))-1||0)
window.onbeforeprint=()=>{
 const old=pos,holder=$('#handout');holder.innerHTML=''
 slides.forEach((_,i)=>{render(i);let node=$('#slide').cloneNode(true);node.removeAttribute('id');node.querySelectorAll('video,.stars').forEach(v=>v.remove());const refs={2:['W3Schools · C Syntax [5]',w3],11:['Read the study [3]',paper],13:['W3Schools · C Syntax [5]',w3]};
 if(refs[i])node.insertAdjacentHTML('beforeend','<a style="position:absolute;right:36px;bottom:14px;color:#91ffe8;font:16px Arial;z-index:30" href="'+refs[i][1]+'">'+refs[i][0]+'</a>');
 node.insertAdjacentHTML('beforeend','<small class="folio">EduQuest &nbsp; / &nbsp; '+slides[i][1]+' &nbsp; / &nbsp; '+(i+1)+' of '+slides.length+'</small>');holder.append(node)})
 render(old)
}
window.onafterprint=()=>$('#handout').innerHTML=''


