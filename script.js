function showToast(m){var t=document.getElementById('toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2400)}
function notifyMe(){var e=document.getElementById('notifyEmail').value.trim();if(!e||!e.includes('@')){alert('Please enter a valid email');return}document.getElementById('notifyDone').style.display='block';showToast('Done. Thank you!')}
var tips=["Money loves speed. The faster you start, the faster it comes.","You don't need a lot of money to start. You need to start to get a lot of money.","Rich is not what you earn. Rich is what you keep.","Discipline beats motivation. Motivation fades, discipline pays.","Broke is temporary. Poor is a mindset.","One year of focus can change 10 years of your life."];var ti=0;function nextTip(){ti=(ti+1)%tips.length;document.getElementById('tipText').textContent=tips[ti]}document.getElementById('tipDay').textContent=['SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'][new Date().getDay()];
const fallback="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=85";
const icons={Money:"◈",Finance:"◈",Business:"▥",Technology:"⌘",Ideas:"✦",Life:"◌",Lifestyle:"◌",Science:"◎",Culture:"◎",World:"◎",Opinion:"✦"};
let seed= [["Never Pay To Make Money","Finance","Don't pay to make money - learn the free way.","https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=900","If someone asks you to pay money before you can start making money, stop. Pause. Walk away.||That one rule will save you more money than almost any other lesson in finance. Real work pays you. Scams charge you first.||Every day, thousands of people lose money because they wanted to make money fast. They see a post that says, “Pay 500 to unlock the secret.” Or, “Pay 1,000 to join our team and earn 50,000 per week.” Or, “Pay to activate your account.” It sounds exciting. It sounds like a shortcut. But it is not a shortcut. It is a trap.||The truth is simple. If an opportunity is real, you do not need to pay to enter it. An employer does not ask you to pay before giving you a job. A real customer does not ask you to pay before buying from you. A real business does not ask you to pay to learn its secret.||Think about it like this. If the person already has a way to make so much money, why does he need your 500? Why is he begging strangers online for small payments? If his method really worked, he would be busy making money, not selling the method. He is not selling a method. He is selling hope. And you are the product.||Scammers understand human psychology very well. They know you are tired of being broke. They know you want to help your family. They know you want respect. So they show you screenshots of big bank balances, fancy cars, and piles of cash. They show you testimonials from people who say, “I paid and now I am rich.” Most of those screenshots are fake. Most of those testimonials are paid actors or friends. The car is rented. The money is borrowed for a photo. The lifestyle is a performance.||The most dangerous part is not the first payment. It is what comes after. Once you pay once, they will ask you to pay again. They will say, “You need to upgrade to VIP to withdraw.” Then, “You need to pay tax before withdrawal.” Then, “You need to bring three friends.” Each time, you think, “I have already paid so much, I cannot stop now.” That is how they keep you trapped. Psychologists call this the sunk-cost trap. You keep paying because you do not want to admit the first payment was a mistake. But the bravest thing you can do is stop. Losing 500 is better than losing 5,000.||So, how do you actually make money without paying? You start with what you already have. You have time. You have hands. You have a voice. You have energy. You have a phone. That is capital.||You do not need money to start learning. YouTube has free tutorials for almost every skill. Google has free guides. Your local library has free books. People around you have free advice if you ask humbly. You can learn how to design a flyer, how to fix a phone, how to bake, how to write, how to sell, how to edit a video, how to clean professionally, how to do basic accounting — all for free or almost free. The only price is your time and your attention.||Start small. Offer one service to ten people. Do not try to serve the whole world. If you can clean, offer to clean one shop. If you can write, offer to write one post for a small business. If you can sell, help one shop sell its products online. If you can carry, help someone move. Do the work well. Take a photo of your work, with permission. Ask the happy customer to tell one friend. That is how a real business starts. Not with a payment to a stranger, but with a service to a real person.||Many young Kings make the same mistake. They think money is the starting point. It is not. Skill is the starting point. Trust is the starting point. Consistency is the starting point. Money follows those three.||Let us be honest. There will be days when you feel tempted. You will see your friends posting about a new platform that pays daily. You will feel left behind. You will feel pressure to join quickly before it closes. That pressure is manufactured. Scammers create urgency on purpose. “Only 5 slots left.” “Offer ends tonight.” “If you miss this, you will stay poor forever.” That is not business language. That is manipulation language.||A real opportunity does not disappear overnight. If it is real today, it will still be real after you research it for three days. Use that time. Search the name of the platform plus the word “scam” or “review.” Ask someone who has been in business for years. Ask, “How does this company actually make money if everyone is earning?” If nobody can explain clearly where the money comes from, the money comes from new people like you. That is not a business. That is a pyramid.||Also, protect your information. Never send your ID, bank details, PIN, or password to someone who promises you money. MONERA will never ask you for those things. No real company will ask you for your bank PIN. If anyone asks, block them immediately. Your identity is more valuable than any quick profit.||Here is a simple test you can use for the rest of your life. Before you pay for any “money-making opportunity,” ask yourself five questions. One, what exactly am I buying? Two, who is the real customer who pays for this product, apart from new joiners? Three, can I find this information for free somewhere else? Four, what happens if I do nothing for three days — will I still be okay? Five, would I advise my younger brother or sister to pay for this? If you cannot answer clearly, do not pay.||There is also a free way to grow that most people ignore: learning before earning. Spend thirty minutes learning before you spend thirty minutes earning. Learn how pricing works. Learn how to talk to a customer. Learn how to handle “No.” Learn how to keep simple records. A person who learns first earns longer. A person who chases money without skill loses it fast and blames the world.||And when you do start earning your first money, treat it like a king treats his first victory. Do not spend it all to show off. Save a part. Reinvest a part in a better skill or a better tool. Keep a record of who paid you, why they paid, and what you did well. That record becomes your proof. Proof is more powerful than promises. One happy customer who says, “He did good work,” is worth more than one thousand followers.||Remember this, King. You were not born to pay to work. You were born to work, to learn, to serve, and to be paid for value. Do not let desperation make you pay for a dream that someone else is selling.||If someone says, “Pay to make money,” your answer should be calm and clear: “No, thank you. I will learn the free way, I will serve real people, and I will earn the real way.”||That decision alone will separate you from the crowd. While others are losing money chasing shortcuts, you will be building skill, building trust, and building a real income that no scammer can take away from you. That is how Kings win — not by paying to play, but by learning to play better."],[{"q":"What does profit mean in a business?","a":["All the money customers pay","Money remaining after costs are deducted","Money borrowed from a bank","The number of products sold"],"correct":1,"why":"Profit is what remains after costs."},{"q":"Which action is most useful before starting a business?","a":["Copying a popular business","Borrowing as much as possible","Finding a real customer problem to solve","Renting the biggest shop"],"correct":2,"why":"Understanding a real need helps you build something people value."},{"q":"What is a budget mainly used for?","a":["Planning how money will be used","Guaranteeing returns","Removing every expense","Increasing income automatically"],"correct":0,"why":"A budget helps you plan income and spending."},{"q":"What should you do before trusting a surprising online claim?","a":["Share it quickly","Check it against reliable sources","Assume it is true","Ignore all other info"],"correct":1,"why":"Checking reliable sources helps you catch mistakes."},{"q":"Why can a business with high sales still struggle?","a":["Sales always equal profit","It may have costs that are too high","Customers never pay","Revenue cannot be measured"],"correct":1,"why":"High costs can absorb revenue, leaving little profit."}];
let articles=seed.map((s,i)=>({title:s[0],category:s[1],description:s[2],image:s[3],content:s[4],body:s[4].split("||"),time:(6+(i%3))+" min read",icon:icons[s[1]]||"✦",author:"MONÉRA Editorial Team",date:"Dec 2026"}));
try{let custom=JSON.parse(localStorage.getItem("moneraArticles")||"[]");custom.forEach(c=>articles.unshift({title:c.title,category:c.category,description:c.excerpt,image:c.image||fallback,content:c.body,body:c.body.split("||"),time:c.minutes+" min read",icon:icons[c.category]||"✦",author:"MONÉRA Editorial Team",date:"Dec 2026"}))}catch(e){}
const grid=document.getElementById("articleGrid"),reader=document.getElementById("reader"),homePage=document.getElementById("homePage"),searchInput=document.getElementById("searchInput");
let currentArticles=[...articles],saved=new Set(JSON.parse(localStorage.getItem("moneraSaved")||"[]")),visible=1000,activeFilter="All";
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function showStatic(id){homePage.style.display="none";reader.classList.remove("show");document.querySelectorAll('.static-page').forEach(p=>p.classList.remove('show'));document.getElementById(id).classList.add('show');window.scrollTo({top:0,behavior:"smooth"})}
function showHome(){homePage.style.display="block";reader.classList.remove("show");document.querySelectorAll('.static-page').forEach(p=>p.classList.remove('show'));window.scrollTo({top:0,behavior:"smooth"})}
function showAll(){showHome();applyFilter();document.getElementById('articles').scrollIntoView({behavior:'smooth'})}
function showBookmarks(){var list=articles.filter((a,i)=>saved.has(i));homePage.style.display="block";reader.classList.remove("show");document.querySelectorAll('.static-page').forEach(p=>p.classList.remove('show'));document.getElementById('articleHeading').textContent="Your saved stories";render(list);window.scrollTo({top:0})}
function goChapter(id){var el=document.getElementById(id);if(el)el.scrollIntoView({behavior:"smooth"})}
function randomArticle(){openArticle(Math.floor(Math.random()*articles.length))}
function render(list){currentArticles=list;grid.innerHTML="";if(!list.length){grid.innerHTML='<p style="color:var(--muted)">No articles found.</p>';return}list.slice(0,visible).forEach(a=>{let idx=articles.indexOf(a);let card=document.createElement("article");card.className="article-card";card.innerHTML=`<div class="thumb"><img src="${esc(a.image)}" onerror="this.src='${fallback}'"><span style="position:relative;z-index:1">${a.icon}</span><span class="tag">${esc(a.category).toUpperCase()}</span><button class="bookmark ${saved.has(idx)?"saved":""}" onclick="toggleSave(event,${idx})">${saved.has(idx)?"♥":"♡"}</button></div><div class="article-content"><h3>${esc(a.title)}</h3><p>${esc(a.description)}</p><div class="card-foot"><span>${esc(a.time)} · ${esc(a.author)}</span><span class="read-link">Read article →</span></div></div>`;card.addEventListener("click",()=>openArticle(idx));grid.appendChild(card)});document.getElementById("resultCount").textContent="· "+list.length+" stories"}
function toggleSave(e,idx){e.stopPropagation();if(saved.has(idx))saved.delete(idx);else saved.add(idx);localStorage.setItem("moneraSaved",JSON.stringify([...saved]));render(currentArticles);showToast(saved.has(idx)?"Saved to bookmarks":"Removed from bookmarks")}
function saveAll(){localStorage.setItem("moneraSaved",JSON.stringify([...saved]))}
function applyFilter(){let q=searchInput.value.toLowerCase();let list=articles.filter(a=>(activeFilter==="All"||a.category===activeFilter)&&(a.title.toLowerCase().includes(q)||a.category.toLowerCase().includes(q)||a.description.toLowerCase().includes(q)));document.getElementById("articleHeading").textContent=activeFilter==="All"?"Explore the journal":activeFilter+" stories";render(list)}
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelector(".filter.active").classList.remove("active");btn.classList.add("active");activeFilter=btn.dataset.filter;applyFilter()}));
function searchArticles(){applyFilter()}
function openArticle(index){const a=articles[index];const next=articles[(index+1)%articles.length];homePage.style.display="none";document.querySelectorAll('.static-page').forEach(p=>p.classList.remove('show'));reader.classList.add("show");const rc=document.getElementById("readerContent");let paras=a.body&&a.body.length>1?a.body:[a.content];let ch1=paras[0]||a.content,ch2=paras[1]||("Every important idea has consequences. "+a.description),ch3=paras[2]||("The interesting part is often hidden beneath what we see. "+a.description),ch4=paras[3]||"Challenge your first impression. Ask different questions. Consider other perspectives.",ch5=paras[4]||paras[paras.length-1]||a.content;rc.innerHTML=`<section class="article-hero"><img src="${esc(a.image)}" onerror="this.src='${fallback}'"><div class="article-hero-content"><div class="eyebrow">✦ ${esc(a.category).toUpperCase()} · MONÉRA ORIGINAL</div><h1>${esc(a.title)}</h1><p class="article-subtitle">${esc(a.description)}</p><div class="article-details"><span>◷ ${esc(a.time)}</span><span>By ${esc(a.author)}</span><span>${esc(a.date)}</span></div></div></section><div class="reading-layout"><main class="article-main"><div class="article-intro">${esc(a.description)}</div><section class="chapter" id="chapter1"><div class="chapter-number">01 — THE TRUTH</div><h2>The central idea</h2><p>${esc(ch1)}</p></section><section class="chapter" id="chapter2"><div class="chapter-number">02 — WHY IT MATTERS</div><h2>Why this deserves your attention</h2><p>${esc(ch2)}</p><div class="chapter-quote"><p>${esc(a.description)}</p></div></section><section class="chapter" id="chapter3"><div class="chapter-number">03 — LOOK CLOSER</div><h2>What most people overlook</h2><p>${esc(ch3)}</p></section><div class="insight-box"><small>✦ THE MONÉRA INSIGHT</small><h3>Think beyond the obvious.</h3><p>The value of an idea is not only in reading it. It is in understanding it, questioning it and discovering what it means in the real world.</p></div><section class="chapter" id="chapter4"><div class="chapter-number">04 — A DIFFERENT PERSPECTIVE</div><h2>Look at it differently</h2><p>${esc(ch4)}</p></section><section class="chapter" id="chapter5"><div class="chapter-number">05 — THE TAKEAWAY</div><h2>What should you remember?</h2><p>${esc(ch5)}</p><div class="chapter-quote"><p>Understanding changes the way you see possibilities.</p></div></section></main><aside class="reading-sidebar"><h3>IN THIS STORY</h3><button class="toc-link" onclick="goChapter('chapter1')">01. The truth</button><button class="toc-link" onclick="goChapter('chapter2')">02. Why it matters</button><button class="toc-link" onclick="goChapter('chapter3')">03. Look closer</button><button class="toc-link" onclick="goChapter('chapter4')">04. Different perspective</button><button class="toc-link" onclick="goChapter('chapter5')">05. The takeaway</button></aside></div>`;document.getElementById("nextArticle").innerHTML=`<div class="next-story" onclick="openArticle(${articles.indexOf(next)})"><img src="${esc(next.image)}" onerror="this.src='${fallback}'"><div><div class="eyebrow">${esc(next.category)}</div><h3>${esc(next.title)}</h3><p>Continue discovering ↗</p></div></div>`;const sb=document.getElementById("readerSave");sb.textContent=saved.has(index)?"♥ Saved":"♡ Save";sb.classList.toggle("saved",saved.has(index));sb.onclick=()=>{if(saved.has(index))saved.delete(index);else saved.add(index);saveAll();sb.textContent=saved.has(index)?"♥ Saved":"♡ Save";sb.classList.toggle("saved",saved.has(index));render(currentArticles)};window.scrollTo({top:0});}
function closeEditor(){document.getElementById('editorModal').classList.remove('show')}
function openEditor(){document.getElementById('editorModal').classList.add('show')}
document.getElementById('editorModal').addEventListener('click',function(e){if(e.target===this)closeEditor()});
var articleForm=document.getElementById('articleForm');
if(articleForm){articleForm.addEventListener('submit',function(e){e.preventDefault();var t=document.getElementById('postTitle').value.trim();var ex=document.getElementById('postExcerpt').value.trim();var body=document.getElementById('postBody').value.trim();if(!t||!ex||!body)return;var cat=document.getElementById('postCategory').value;var img=document.getElementById('postImage').value.trim()||fallback;var arr=[t,cat,ex,img,body];seed.unshift(arr);articles.unshift({title:t,category:cat,description:ex,image:img,content:body,body:body.split("||"),time:"6 min read",icon:icons[cat]||"✦",author:"MONÉRA Editorial Team",date:"Dec 2026"});closeEditor();applyFilter();showToast("Published ✅")})}
const SUPABASE_URL="https://jwstegdlxfwbuohpqlyk.supabase.co";
const SUPABASE_KEY="sb_publishable_K2nnpZcRCdmtyXcKH6-Ogw_W5RkLQ5G";
let supabaseClient=null;
try{ if(typeof supabase!=="undefined"){ supabaseClient=supabase.createClient(SUPABASE_URL,SUPABASE_KEY); } }catch(e){ supabaseClient=null; }
let moneraUser=null;
try{ moneraUser=JSON.parse(localStorage.getItem('monera_user')||'null'); }catch(e){ moneraUser=null; }
let isSaving=false;
let isSyncingPending=false;
function getPending(){ try{ return JSON.parse(localStorage.getItem('monera_pending')||'[]'); }catch(e){ return []; } }
function setPending(arr){ try{ localStorage.setItem('monera_pending',JSON.stringify(arr)); }catch(e){} }
function queuePending(item){ var p=getPending(); p.push(item); setPending(p); }
async function syncPending(){
  if(!supabaseClient || isSyncingPending) return;
  var pending=getPending();
  if(!pending.length) return;
  isSyncingPending=true;
  var remaining=[];
  for(var i=0;i<pending.length;i++){
    var item=pending[i];
    try{
      if(item.type==='register'){
        var res=await supabaseClient.from('leaderboard').select('*').eq('email',item.email).maybeSingle();
        if(!res.data){ var ins=await supabaseClient.from('leaderboard').insert([{name:item.name,email:item.email,total_score:0,games_played:0,best_score:0}]); if(ins.error) throw ins.error; }
        else { await supabaseClient.from('leaderboard').update({name:item.name}).eq('email',item.email); }
      } else if(item.type==='score'){
        var curRes=await supabaseClient.from('leaderboard').select('*').eq('email',item.email).maybeSingle();
        if(!curRes.data){
          var ins2=await supabaseClient.from('leaderboard').insert([{name:item.name,email:item.email,total_score:item.delta,games_played:item.isPause?0:1,best_score:item.score}]);
          if(ins2.error) throw ins2.error;
        } else {
          var cur=curRes.data;
          var upd=await supabaseClient.from('leaderboard').update({total_score:(cur.total_score||0)+item.delta,games_played:item.isPause?(cur.games_played||0):(cur.games_played||0)+1,best_score:Math.max(cur.best_score||0,item.score),last_played:new Date().toISOString(),name:item.name}).eq('email',item.email);
          if(upd.error) throw upd.error;
        }
      }
    }catch(e){ remaining.push(item); }
  }
  setPending(remaining);
  isSyncingPending=false;
  if(!remaining.length) loadSupabaseBoard();
}
function moneraRegister(){
  const name=document.getElementById('regName').value.trim();
  let email=document.getElementById('regEmail').value.trim().toLowerCase();
  if(!name||!email){alert('Enter Name + Email / ID');return;}
  if(!email.includes('@')){ email = email.replace(/[^a-z0-9]+/g,'.') + '@monera.local'; }
  moneraUser={name,email};localStorage.setItem('monera_user',JSON.stringify(moneraUser));
  moneraShowUser();showToast('Welcome '+name+' 👑');
  queuePending({type:'register',name:name,email:email});
  syncPending();
}
function moneraShowUser(){
  if(!moneraUser)return;
  document.getElementById('moneraRegister').style.display='none';
  document.getElementById('moneraWelcome').style.display='block';
  document.getElementById('welcomeText').textContent='Welcome back, '+moneraUser.name+' 👑';
}
function moneraLogout(){localStorage.removeItem('monera_user');location.reload();}
async function loadSupabaseBoard(){
  const el=document.getElementById('leaderboardList');if(!el)return;
  if(!supabaseClient) return;
  try{
    const {data,error} = await supabaseClient.from('leaderboard').select('*').order('total_score',{ascending:false}).limit(50);
    if(error) throw error;
    if(!data||!data.length){el.innerHTML='<p style="color:var(--muted);font-size:13px">No scores yet. Be the first King / Queen on the board.</p>';return;}
    el.innerHTML=data.map((p,i)=>{
      const medal=i===0?'🥇':i===1?'🥈':i===2?'🥉':(i+1)+'.';
      const isMe=moneraUser&&p.email===moneraUser.email;
      return `<div style="display:flex;justify-content:space-between;padding:12px;border-bottom:1px solid rgba(255,255,255,.07);font-size:13px;${isMe?'background:rgba(127,212,255,.08);border-radius:8px':''}"><span>${medal} ${esc(p.name)} ${isMe?'(YOU)':''}</span><span><b>${p.total_score}</b> pts • ${p.games_played} games</span></div>`;
    }).join('');
    if(moneraUser){const me=data.find(p=>p.email===moneraUser.email);if(me)document.getElementById('myStats').textContent=`Total: ${me.total_score} pts • Games: ${me.games_played} • Best: ${me.best_score}`;}
  }catch(e){ console.log("Board load failed, will retry on next sync",e); }
}
async function moneraSaveDelta(score,isPause){
  if(!moneraUser){alert('Please register first with Name + Email');return false;}
  if(isSaving) return false;
  isSaving=true;
  try{
    var delta = score - savedScore;
    if(delta<0) delta=0;
    if(delta===0 && isPause){ showToast('Already saved 👑 — continue at Q'+(qi+1)); isSaving=false; return true; }
    savedScore = score; saveQuiz();
    queuePending({type:'score',name:moneraUser.name,email:moneraUser.email,delta:delta,score:score,isPause:isPause});
    isSaving=false;
    syncPending();
    showToast('Saved 👑 — syncing to leaderboard...');
    return true;
  }catch(e){ isSaving=false; showToast('Saved locally 👑 — will sync when online'); return true; }
}
async function moneraSaveScore(score){ return moneraSaveDelta(score,false); }
var questions=[
{q:"What does profit mean in a business?",a:["All the money customers pay","Money remaining after costs are deducted","Money borrowed from a bank","The number of products sold"],correct:1,why:"Profit is what remains after costs."},
{q:"What is revenue?",a:["Money left after costs","Total money from sales before costs","Money saved in bank","Money paid to workers"],correct:1,why:"Revenue is total sales before costs."},
{q:"A shop sells for 5,000. Cost 2,800. Rent + fees 1,500. Real profit?",a:["5,000","2,200","700","2,000"],correct:2,why:"Profit = 5,000 - 2,800 - 1,500 = 700."},
{q:"What is a budget mainly used for?",a:["Planning how money will be used","Guaranteeing returns","Removing every expense","Increasing income automatically"],correct:0,why:"A budget helps you plan income and spending."},
{q:"Why can a business with high sales still struggle?",a:["Sales always equal profit","It may have costs that are too high","Customers never pay","Revenue cannot be measured"],correct:1,why:"High costs can absorb revenue."},
{q:"What should you do before trusting a surprising online claim?",a:["Share it quickly","Check it against reliable sources","Assume it is true","Ignore all other info"],correct:1,why:"Checking reliable sources helps catch mistakes."},
{q:"What is a target market?",a:["Everyone in the world","A specific group a business aims to serve","Only the owner","People who never buy"],correct:1,why:"A target market is the group most likely to need the offer."},
{q:"What is cash flow?",a:["Money moving in and out","The business name","Number of employees only","The logo"],correct:0,why:"Cash flow tracks money in and out."},
{q:"What is an emergency fund for?",a:["Unexpected expenses","Luxury shopping","Daily entertainment","Showing off"],correct:0,why:"An emergency fund covers unexpected costs."},
{q:"What is a business model?",a:["How a business creates and earns value","A staff uniform","A social media profile","A shop colour"],correct:0,why:"A business model explains how it operates and earns."},
{q:"What is compound growth?",a:["Growth calculated only once","Growth on original + accumulated growth","A type of licence","Growth that never changes"],correct:1,why:"Compound growth means returns generate further returns."},
{q:"Why compare loan costs?",a:["To understand full repayment","To make borrowing exciting","To avoid reading agreement","To impress bank"],correct:0,why:"Interest and fees affect total repayment."},
{q:"A man says: Pay me 500 to unlock secret way to make 50,000 in 1 week. What is this?",a:["Great opportunity","Normal business","A scam - real work pays YOU","Government program"],correct:2,why:"Real work pays you. Scams charge you first."},
{q:"Two businesses sell 100,000/month. X spends 95,000. Y spends 60,000. Which is stronger?",a:["X, sells same","Y, keeps 40,000 profit","Both same","X, spends more"],correct:1,why:"Y keeps 40,000. X keeps only 5,000."},
{q:"What is #1 reason most traders lose money?",a:["Bad internet","They trade emotion, not plan","Not enough money","Market hates them"],correct:1,why:"Most traders lose because they trade emotion, not plan."},
{q:"Inflation is 8%. Salary stays same. After 1 year, money can buy?",a:["Same","More","Less - prices rose, salary didn't","Nothing"],correct:2,why:"If prices rise 8% and salary doesn't, money buys less."},
{q:"Customer says NO. A King does what?",a:["Gets angry","Begs","Asks why, learns, improves, moves on","Gives product free"],correct:2,why:"NO is information. Learn, improve, move on."},
{q:"Difference between Revenue and Profit?",a:["They are same","Revenue = money in, Profit = money left after costs","Profit = money in, Revenue = money left","No difference"],correct:1,why:"Revenue is total in. Profit is what remains after costs."},
{q:"You have a skill, but no one buys it. Real problem?",a:["Skill useless","You haven't shown clear result people want + made it easy to buy","People jealous","Need more followers"],correct:1,why:"People buy a clear result, not just a skill."},
{q:"You have 10,000. Save grows 5%/year. Or learn skill, earn 2,000 extra/month. After 1 year, smarter?",a:["Saving, safer","Skill, multiplies","Both equal","Neither, keep under bed"],correct:1,why:"Saving gives 500. Skill gives 24,000 in a year."},
{q:"What is consistency?",a:["Doing big things once","Small actions repeated over time","Waiting for motivation","Copying others"],correct:1,why:"Small actions repeated create progress."},
{q:"What should you do when you have debt you cannot manage?",a:["Borrow more expensive loans","List balances, contact lenders early, seek guidance","Ignore it","Hide from lenders"],correct:1,why:"List, contact early, seek trustworthy guidance."},
{q:"What is the best use of AI?",a:["Let it think for you","Use as assistant, then check with own judgement","Believe every answer","Never use it"],correct:1,why:"Use AI as assistant, apply own judgement."},
{q:"What is a good price?",a:["Lowest possible","Covers costs + fair profit + value to customer","Highest possible","Copy competitor"],correct:1,why:"Good price covers costs and reflects value."},
{q:"What does saving alone do?",a:["Makes you rich fast","Protects money, but multiplying grows it","Guarantees wealth","Removes risk"],correct:1,why:"Saving protects. Multiplying grows."},
{q:"What is the difference between busy and progress?",a:["Same","Busy is activity, progress is moving toward goal","Busy is bad","Progress is fast"],correct:1,why:"Busy is activity. Progress is moving toward goal."},
{q:"Why keep plans private?",a:["To be secretive","Privacy protects dreams from negativity","Plans are shameful","Friends hate you"],correct:1,why:"Privacy protects dreams. Share results, not plans."},
{q:"What is the best way to start a business from nothing?",a:["Wait for loan","Solve one problem for one person, then ten","Buy logo first","Rent shop"],correct:1,why:"Solve one problem, then scale."},
{q:"What is a clear offer?",a:["Vague promise","Clear result + price + timeline + how to buy","Long list of skills","No price"],correct:1,why:"Clear result, price, timeline makes buying easy."},
{q:"What is the value of a small start?",a:["Nothing","Small start beats perfect plan never started","Waste of time","Only for poor"],correct:1,why:"Rough start today beats perfect plan next year."},
{q:"What is profit margin?",a:["Total sales","Profit divided by revenue","Number of customers","Money in bank"],correct:1,why:"Margin shows how much profit you keep from each sale."},
{q:"A business earns 20,000 and spends 14,000. What is profit?",a:["20,000","14,000","6,000","34,000"],correct:2,why:"20,000 - 14,000 = 6,000 profit."},
{q:"Why should you separate business money from personal money?",a:["To hide money","To track real profit and tax clearly","To spend more","No reason"],correct:1,why:"Mixing money hides true profit and creates tax problems."},
{q:"What is the best first step before spending on ads?",a:["Spend big","Test offer with a few real people first","Buy followers","Copy competitor ad"],correct:1,why:"Test with real people before spending big."},
{q:"What does 'value' mean to a customer?",a:["Low price only","Benefit they get for price and effort","Fancy logo","Long description"],correct:1,why:"Value is benefit vs price + effort."},
{q:"If you save 500 every month for 12 months, how much saved?",a:["500","5,000","6,000","12,000"],correct:2,why:"500 x 12 = 6,000."},
{q:"What is the danger of borrowing to invest when you don't understand it?",a:["No danger","You can lose borrowed money + owe interest","Guaranteed profit","Bank pays you"],correct:1,why:"Borrowed losses still must be repaid with interest."},
{q:"What is a good habit for a King every week?",a:["Ignore money","Review money in, money out, and one lesson learned","Spend everything","Wait for luck"],correct:1,why:"Weekly review keeps you in control."},
{q:"What should you do after a customer complains?",a:["Ignore them","Listen, apologise, fix, learn","Argue","Block them"],correct:1,why:"Complaints are free lessons to improve."},
{q:"What is the main job of a business owner?",a:["Look busy","Solve a problem profitably and consistently","Have a shop","Post online"],correct:1,why:"Business is solving profitably, consistently."}
];
var qi=0,qs=0,answered=false,quizTimer=null,quizTimeLeft=15,quizStarted=false,savedScore=0,autoNextTimer=null;
try{var sp=JSON.parse(localStorage.getItem("moneraQuiz")||"{}");if(typeof sp.qi==="number")qi=sp.qi;if(typeof sp.qs==="number")qs=sp.qs;if(typeof sp.savedScore==="number")savedScore=sp.savedScore;}catch(e){}
function saveQuiz(){localStorage.setItem("moneraQuiz",JSON.stringify({qi:qi,qs:qs,savedScore:savedScore}))}
function startQuizNow(){
quizStarted=true;
document.getElementById('quizStartBox').style.display='none';
document.getElementById('quizPlayBox').style.display='block';
if(qi>0||qs>0){ document.getElementById('feedback').textContent="Welcome back 👑 — Continuing at Q"+(qi+1)+" • Score: "+qs; }
renderQuizOnly();
}
function renderQuizOnly(){
if(!quizStarted) return;
if(qi>=questions.length)qi=0;var q=questions[qi];
document.getElementById('questionCount').textContent="QUESTION "+(qi+1)+" OF "+questions.length;
document.getElementById('scoreText').textContent="SCORE: "+qs;
document.getElementById('questionText').textContent=q.q;
document.getElementById('answerList').innerHTML=q.a.map((x,i)=>'<button class="answer" onclick="answerQuiz('+i+')">'+esc(x)+'</button>').join("");
document.getElementById('feedback').textContent="Choose the answer you think is correct.";
var nx=document.getElementById('nextQuestion'); if(nx){ nx.disabled=true; nx.style.display='none'; }
answered=false;
startQuizTimer();
}
function startQuizTimer(){
clearInterval(quizTimer);quizTimeLeft=15;updateQuizBar();
quizTimer=setInterval(()=>{
quizTimeLeft--;updateQuizBar();
if(quizTimeLeft<=0){
clearInterval(quizTimer);
if(!answered){
answered=true;var q=questions[qi];
document.getElementById('feedback').textContent="⏱ Time up! Auto-next. Correct: "+q.a[q.correct];
document.querySelectorAll('#answerList .answer').forEach((b,i)=>{if(i===q.correct)b.classList.add("correct");b.disabled=true;});
setTimeout(()=>{ if(!quizStarted) return; qi++;if(qi>=questions.length)qi=0;saveQuiz();renderQuizOnly();},900);
}
}
},1000);
}
function updateQuizBar(){var b=document.getElementById('quizBar');if(b)b.style.width=(quizTimeLeft/15*100)+'%';var t=document.getElementById('timeText');if(t)t.textContent=quizTimeLeft;}
function answerQuiz(n){
if(answered)return;answered=true;clearInterval(quizTimer);clearTimeout(autoNextTimer);
var q=questions[qi];var btns=document.querySelectorAll('#answerList .answer');
btns.forEach((b,i)=>{b.disabled=true;if(i===q.correct)b.classList.add("correct");else if(i===n)b.classList.add("wrong")});
if(n===q.correct)qs+=10;
document.getElementById('feedback').textContent=(n===q.correct?"Correct! ":"Not quite. ")+q.why+" Score: "+qs+" • Next coming...";
document.getElementById('scoreText').textContent="SCORE: "+qs;
saveQuiz();
autoNextTimer=setTimeout(function(){
if(!quizStarted) return;
qi++;if(qi>=questions.length)qi=0;saveQuiz();renderQuizOnly();
},1200);
}
var nxBtn=document.getElementById('nextQuestion'); if(nxBtn){ nxBtn.style.display='none'; }
var pauseBtn=document.getElementById('pauseQuiz');
if(pauseBtn){ pauseBtn.addEventListener('click',async function(){
if(isSaving) return;
clearInterval(quizTimer); clearTimeout(autoNextTimer); quizStarted=false;
var ok=await moneraSaveDelta(qs,true);
saveQuiz();
document.getElementById('quizStartBox').style.display='block';
document.getElementById('quizPlayBox').style.display='none';
if(ok) showToast("⏸ Paused at Q"+(qi+1)+" • "+qs+" pts saved to leaderboard 👑");
document.getElementById('leaderboardSection').scrollIntoView({behavior:'smooth'});
});}
document.addEventListener('visibilitychange',function(){ if(document.hidden && quizStarted && qs>savedScore && !isSaving){ moneraSaveDelta(qs,true); saveQuiz(); } });
var finBtn=document.getElementById('finishQuiz');
if(finBtn){ finBtn.addEventListener('click',async function(){
if(isSaving) return;
clearInterval(quizTimer); clearTimeout(autoNextTimer);
var ok=await moneraSaveDelta(qs,false);
if(ok){showToast("🏆 Saved! Total this run: "+qs+" points");qi=0;qs=0;savedScore=0;saveQuiz();quizStarted=false;document.getElementById('quizStartBox').style.display='block';document.getElementById('quizPlayBox').style.display='none';document.getElementById('leaderboardSection').scrollIntoView({behavior:'smooth'});}
});}
applyFilter();moneraShowUser();loadSupabaseBoard();syncPending();
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('questionCount').textContent="QUESTION "+(qi+1)+" OF "+questions.length;
document.getElementById('scoreText').textContent="SCORE: "+qs;
document.getElementById('questionText').textContent= qi>0 ? "Press Start Quiz to continue at Q"+(qi+1)+" 👑" : "Press Start Quiz when you are ready 👑";
document.getElementById('answerList').innerHTML="";
document.getElementById('feedback').textContent= qi>0 ? "Paused at Q"+(qi+1)+" • Score: "+qs+" • Nothing will move until you press Start." : "Nothing will move until you press Start.";
document.getElementById('timeText').textContent="15";
document.getElementById('quizBar').style.width="100%";
homePage.style.display="block";reader.classList.remove("show");
window.addEventListener('online',function(){ syncPending(); loadSupabaseBoard(); });
window.addEventListener('scroll',function(){var d=document.documentElement;var p=d.scrollHeight-innerHeight;var bar=document.getElementById('readingProgress');if(bar)bar.style.width=(p>0?scrollY/p*100:0)+"%"}); 
