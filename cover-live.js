(function(){
var SITE='https://r5kzshbnfm-commits.github.io/syrer-in-halle-saale/';
var COVER=SITE+'media-generation-1640x924-syrer-in-halle-saale-0-2ea8f369-6d5e-4421-bf61-99783eb690a6.webp';
var blog=location.hostname.indexOf('blogspot')>-1;
var css='.cover-live{position:relative;z-index:5;text-align:center;padding:.6rem .5rem 1rem;font-family:inherit}'
+'.cover-flags{display:flex;justify-content:center;gap:.7rem;font-size:3rem;line-height:1;perspective:600px;margin:.2rem 0 .5rem}'
+'.cover-flags span{display:inline-block;transform-origin:15% 85%;filter:drop-shadow(0 10px 14px rgba(0,0,0,.55)) drop-shadow(0 0 14px rgba(233,189,85,.55));animation:flagIcon 1.5s ease-in-out infinite alternate}'
+'.cover-flags span:nth-child(2){animation-delay:.25s}.cover-flags span:nth-child(3){animation-delay:.5s}'
+'@keyframes flagIcon{from{transform:rotateY(-24deg) rotate(-5deg) skewY(-4deg) translateY(0) scale(1)}to{transform:rotateY(24deg) rotate(6deg) skewY(5deg) translateY(-10px) scale(1.14)}}'
+'.cover-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:.55rem;margin:.6rem auto;max-width:760px}'
+'.cover-actions a{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:.1rem;width:76px;height:76px;border-radius:50%;background:radial-gradient(circle at 32% 28%,#fff6c9,#e9bd55 58%,#a97618);color:#17351f!important;text-decoration:none;font-weight:900;font-size:.78rem;border:2px solid #ffe9a3;box-shadow:0 10px 28px rgba(233,189,85,.5),inset 0 2px 3px #fff;transition:.25s}'
+'.cover-actions a b{font-size:1.45rem;line-height:1}.cover-actions a:hover,.cover-actions a:active{transform:translateY(-5px) scale(1.08) rotate(-2deg);box-shadow:0 16px 38px rgba(233,189,85,.75)}'
+'.halle-loc{display:inline-flex;align-items:center;gap:.4rem;border-radius:999px;background:linear-gradient(135deg,#fff3bd,#e9bd55 55%,#b9821e);color:#17351f!important;font-weight:900;text-decoration:none;padding:.7rem 1.2rem;border:1px solid #ffe9a3;box-shadow:0 10px 30px rgba(233,189,85,.55);transition:.25s}'
+'.halle-loc:hover{transform:translateY(-3px) scale(1.04)}'
+'.weather-badge{display:inline-flex;align-items:center;gap:.45rem;margin:.55rem auto;padding:.5rem 1rem;border-radius:999px;background:rgba(3,31,23,.88);color:#fff0b3;border:1px solid rgba(233,189,85,.65);font-weight:800;box-shadow:0 0 26px rgba(233,189,85,.35);backdrop-filter:blur(8px)}'
+'.weather-fx{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:3;font-size:1.5rem}'
+'.weather-fx i{position:absolute;top:-8%;font-style:normal;animation:fall linear infinite;opacity:.92;filter:drop-shadow(0 4px 8px rgba(0,0,0,.4))}'
+'@keyframes fall{to{transform:translateY(115vh) translateX(38px) rotate(300deg)}}'
+'.blog-cover{position:relative;min-height:57vw;background:url('+COVER+') center top/cover no-repeat;border-bottom:1px solid rgba(233,189,85,.5);display:flex;align-items:flex-end;justify-content:center;overflow:hidden}'
+'.blog-cover .cover-live{background:linear-gradient(transparent,rgba(3,31,23,.94) 38%);width:100%;padding-top:2.2rem}'
+'body.season-winter .hero,body.season-winter .blog-cover{filter:saturate(.92) brightness(1.05)}body.season-spring .hero,body.season-spring .blog-cover{filter:saturate(1.18)}body.season-summer .hero,body.season-summer .blog-cover{filter:saturate(1.25) brightness(1.08)}body.season-autumn .hero,body.season-autumn .blog-cover{filter:sepia(.22) saturate(1.12)}'
+'body.weather-rain .hero,body.weather-rain .blog-cover{filter:brightness(.82) saturate(1.05)}body.weather-snow .hero,body.weather-snow .blog-cover{filter:brightness(1.16) saturate(.82)}body.weather-clear .hero,body.weather-clear .blog-cover{filter:brightness(1.1) saturate(1.22)}'
+'@media(prefers-reduced-motion:reduce){.cover-flags span,.weather-fx i{animation:none!important}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function findSection(words,id){var els=document.querySelectorAll('section,h2,h3');for(var i=0;i<els.length;i++){var t=els[i].textContent||'';for(var j=0;j<words.length;j++){if(t.indexOf(words[j])>-1){var s=els[i].closest?els[i].closest('section'):els[i];s=s||els[i];if(!s.id)s.id=id;return s.id;}}}return id;}
var items=[['📅','المواعيد',['مواعيد','العطل'],'appointments'],['🗺️','الخريطة',['خريطة'],'map'],['🛒','محلات عربية',['محلات'],'shops'],['💼','العمل',['شركات العمل','Zeitarbeit'],'jobs'],['🏛️','المعالم',['معالم'],'landmarks'],['🔎','بحث',['ابحث','بحث'],'search'],['💬','تعليقات',['تعليق'],'comments']];
var wrap=document.createElement('div');wrap.className='cover-live';
var flags=document.createElement('div');flags.className='cover-flags';flags.setAttribute('aria-label','أعلام سوريا وكردستان وألمانيا ترفرف');flags.innerHTML='<span>🇸🇾</span><span>☀️</span><span>🇩🇪</span>';wrap.appendChild(flags);
var badge=document.createElement('div');badge.className='weather-badge';badge.textContent='🌤️ طقس هاله الآن…';wrap.appendChild(badge);
var actions=document.createElement('nav');actions.className='cover-actions';actions.setAttribute('aria-label','أقسام الغلاف');
items.forEach(function(it){var a=document.createElement('a');var id=blog?it[3]:findSection(it[2],it[3]);a.href=blog?(it[3]==='search'?location.origin+'/search':it[3]==='comments'?location.pathname+'#comments':SITE+'#'+id):'#'+id;a.innerHTML='<b>'+it[0]+'</b>'+it[1];a.addEventListener('click',function(){a.style.transform='scale(.94)';setTimeout(function(){a.style.transform='';},220);});actions.appendChild(a);});
wrap.appendChild(actions);
var loc=document.createElement('a');loc.className='halle-loc';loc.href='https://www.google.com/maps/search/?api=1&query=Halle+%28Saale%29';loc.target='_blank';loc.rel='noopener';loc.textContent='📍 موقع مدينة هاله (Saale) — افتح الخريطة';wrap.appendChild(loc);
var host;
if(blog){host=document.createElement('div');host.className='blog-cover';host.appendChild(wrap);var main=document.querySelector('.main,.blog-posts,#main,main')||document.body;main.parentNode.insertBefore(host,main);}
else{host=document.querySelector('.hero')||document.body;var grid=document.querySelector('.heroGrid')||host;grid.appendChild(wrap);}
var month=new Date().getMonth();var season=month<2||month===11?'winter':month<5?'spring':month<8?'summer':'autumn';var seasonAr={winter:'شتاء ❄️',spring:'ربيع 🌸',summer:'صيف ☀️',autumn:'خريف 🍂'}[season];document.body.classList.add('season-'+season);
function fx(icon,n){var box=document.createElement('div');box.className='weather-fx';for(var i=0;i<n;i++){var s=document.createElement('i');s.textContent=icon;s.style.left=(Math.random()*96)+'%';s.style.animationDuration=(3.5+Math.random()*4)+'s';s.style.animationDelay=(-Math.random()*6)+'s';box.appendChild(s);}host.appendChild(box);}
fetch('https://api.open-meteo.com/v1/forecast?latitude=51.4825&longitude=11.9699&current=temperature_2m,weather_code,is_day&timezone=Europe%2FBerlin').then(function(r){return r.json();}).then(function(d){var c=d.current||{};var code=c.weather_code;var kind='cloud',icon='☁️',desc='غائم';if(code===0||code===1){kind='clear';icon=c.is_day?'☀️':'🌙';desc='صافٍ';}else if(code===2||code===3){icon='⛅';desc='غائم جزئيًا';}else if(code===45||code===48){icon='🌫️';desc='ضباب';}else if(code>=51&&code<=67||code>=80&&code<=82){kind='rain';icon='🌧️';desc='مطر';}else if(code>=71&&code<=77||code===85||code===86){kind='snow';icon='❄️';desc='ثلج';}else if(code>=95){kind='rain';icon='⛈️';desc='عاصفة رعدية';}document.body.classList.add('weather-'+kind);badge.textContent=icon+' طقس هاله الآن: '+Math.round(c.temperature_2m)+'°C — '+desc+' · '+seasonAr;if(kind==='snow')fx('❄️',26);else if(kind==='rain')fx('💧',30);else if(kind==='clear')fx(c.is_day?'✨':'⭐',16);else fx(season==='spring'?'🌸':season==='autumn'?'🍂':'✨',14);}).catch(function(){badge.textContent='🌤️ هاله (Saale) · '+seasonAr;fx('✨',12);});
})();
(function(){function clean(){document.querySelectorAll('.ticker,.marquee,#news,[id*=news],[class*=ticker],[class*=breaking]').forEach(function(e){e.style.display='none';});document.querySelectorAll('a,button').forEach(function(e){var t=(e.textContent||'').trim();if(t==='الأخبار'||t.indexOf('عاجل')>-1)e.style.display='none';});document.querySelectorAll('section').forEach(function(s){var h=s.querySelector('h2');if(h&&/أخبار|عاجل/.test(h.textContent))s.style.display='none';});var sub=document.querySelector('.hero p,.blog-description');if(sub)sub.textContent='منصة خدمات ودليل مدينة عملي للسوريين في هاله: مواعيد وعطل، خريطة، محلات عربية، شركات عمل وZeitarbeit وSecurity وتنظيف، معالم، بحث وتعليقات.';document.title='السوريين في هالي زالي | منصة خدمات ودليل مدينة';}clean();setTimeout(clean,800);setTimeout(clean,2000);})();
(function(){function h(){document.querySelectorAll('a,button').forEach(function(e){if(/أخبار|عاجل/.test(e.textContent||''))e.style.display='none';});}h();setTimeout(h,900);setTimeout(h,2200);})();
(function(){var css='.hero{min-height:100svh!important;padding-top:0!important;background-size:cover!important;background-position:center!important;display:flex!important;align-items:flex-end!important}'
+'.hero::before{height:100%!important;background-size:cover!important}'
+'.heroGrid{width:100%;background:linear-gradient(transparent,rgba(3,31,23,.88) 30%,rgba(3,31,23,.96));padding-top:3.5rem!important;border-radius:0}'
+'.blog-cover{min-height:100svh!important;background-size:cover!important;background-position:center!important}'
+'.cover-flags{gap:1rem!important;font-size:0!important}'
+'.real-flag{position:relative;width:104px;height:68px;border-radius:4px 10px 10px 4px;overflow:hidden;transform-origin:0 50%;box-shadow:0 14px 30px rgba(0,0,0,.55),0 0 22px rgba(233,189,85,.35);animation:cloth 1.8s ease-in-out infinite alternate}'
+'.real-flag::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(255,255,255,.34) 0 10px,rgba(0,0,0,.20) 18px 28px,rgba(255,255,255,.10) 36px 46px);background-size:92px 100%;animation:waveLight 1.15s linear infinite;mix-blend-mode:overlay}'
+'.real-flag::after{content:"";position:absolute;left:0;top:0;bottom:0;width:5px;background:linear-gradient(90deg,#6b4a12,#ffe9a3,#8a641c)}'
+'@keyframes cloth{from{transform:perspective(520px) rotateY(-17deg) skewY(-2.5deg) rotate(-1.5deg)}to{transform:perspective(520px) rotateY(15deg) skewY(3deg) rotate(1.8deg) translateY(-5px)}}'
+'@keyframes waveLight{from{background-position:0 0}to{background-position:92px 0}}'
+'.flag-syria{background:linear-gradient(#007a3d 0 33.3%,#fff 33.3% 66.6%,#111 66.6%);animation-delay:0s}'
+'.flag-syria i{position:absolute;top:39%;color:#ce1126;font-style:normal;font-size:17px;line-height:1;text-shadow:0 1px 2px rgba(0,0,0,.25)}'
+'.flag-kurd{background:linear-gradient(#ed2024 0 33.3%,#fff 33.3% 66.6%,#278e43 66.6%);animation-delay:.3s}'
+'.flag-kurd i{position:absolute;left:50%;top:50%;width:30px;height:30px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,#ffd21f 0 34%,transparent 36%),repeating-conic-gradient(from 0deg,#ffd21f 0 7deg,transparent 7deg 17deg);filter:drop-shadow(0 1px 2px rgba(0,0,0,.3))}'
+'.flag-germany{background:linear-gradient(#111 0 33.3%,#dd0000 33.3% 66.6%,#ffce00 66.6%);animation-delay:.6s}'
+'@media(max-width:640px){.real-flag{width:88px;height:58px}.cover-flags{gap:.65rem!important}}'
+'@media(prefers-reduced-motion:reduce){.real-flag,.real-flag::before{animation:none!important}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function real(){var f=document.querySelector('.cover-flags');if(!f||f.dataset.real)return;f.dataset.real='1';f.innerHTML='<span class="real-flag flag-syria" role="img" aria-label="علم سوريا يرفرف"><i style="left:18%">★</i><i style="left:43%">★</i><i style="left:68%">★</i></span><span class="real-flag flag-kurd" role="img" aria-label="علم كردستان يرفرف"><i></i></span><span class="real-flag flag-germany" role="img" aria-label="علم ألمانيا يرفرف"></span>';}
real();setTimeout(real,600);})();
(function(){function clean(){var all=document.querySelectorAll('.cover-live');all.forEach(function(e,i){if(i>0)e.remove();});var fx=document.querySelectorAll('.weather-fx');fx.forEach(function(e,i){if(i>0)e.remove();});}clean();setTimeout(clean,700);setTimeout(clean,1800);var st=document.createElement('style');st.textContent='h1::after{content:none!important}.hero{background-position:center top!important}.heroGrid{background:linear-gradient(transparent,rgba(3,31,23,.72) 42%,rgba(3,31,23,.94))!important}';document.head.appendChild(st);})();
