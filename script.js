function showToast(m){var t=document.getElementById('toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2400)}
function notifyMe(){var e=document.getElementById('notifyEmail').value.trim();if(!e||!e.includes('@')){alert('Please enter a valid email');return}document.getElementById('notifyDone').style.display='block';showToast('Done. Thank you!')}
var tips=["Money loves speed. The faster you start, the faster it comes.","You don't need a lot of money to start. You need to start to get a lot of money.","Rich is not what you earn. Rich is what you keep.","Discipline beats motivation. Motivation fades, discipline pays.","Broke is temporary. Poor is a mindset.","One year of focus can change 10 years of your life."];var ti=0;function nextTip(){ti=(ti+1)%tips.length;document.getElementById('tipText').textContent=tips[ti]}document.getElementById('tipDay').textContent=['SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'][new Date().getDay()];
const fallback="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=85";
const icons={Money:"◈",Finance:"◈",Business:"▥",Technology:"⌘",Ideas:"✦",Life:"◌",Lifestyle:"◌",Science:"◎",Culture:"◎",World:"◎",Opinion:"✦"};
let seed= [["Why People Keep Losing Money Trying to Get Rich","Money","The pressure to get rich quickly can make people ignore risk, patience and the basics.","https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900","Wanting a better financial life is understandable. The problem begins when the desire to get rich quickly becomes more important than understanding how money is actually made.||One common mistake is following results without studying the process. Someone sees success online and assumes the same method will work for them.||Another mistake is confusing activity with progress. Constantly switching ideas or chasing every opportunity can leave you busy but no closer to a stable result.||A stronger approach starts with understanding a real problem, learning a useful skill, managing expenses and testing ideas on a small scale.||Money decisions deserve patience. Before putting money into an opportunity, understand how it works, what could go wrong, and what it costs."],["Why Most Small Businesses Never Become Profitable","Business","Sales are only one part of a healthy business. Understand the costs behind the numbers.","https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900","A business can have customers, make sales and look busy without actually making a profit. Revenue is money coming in. Profit is what remains after costs.||Some businesses set prices without calculating full costs. They count materials but forget transport, rent, electricity, packaging, fees or their own time.||Poor cash-flow management is another problem. A business might record sales but still not have enough cash when suppliers or bills need to be paid.||Owners need to track sales, direct costs, regular expenses and cash in and out. Reviewing these numbers reveals which products are profitable.||Profitability is not achieved by selling more at any cost. It comes from offering value, pricing sensibly, controlling costs and understanding numbers."],["How Artificial Intelligence Is Changing Everyday Life","Technology","From work to learning, intelligent tools are changing how people solve problems.","https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900","Artificial intelligence is becoming part of everyday tools. It can help people search, organise ideas, translate, analyse data and complete repetitive tasks.||These systems are not perfect. They can misunderstand a question or produce a confident answer that is wrong. Important information should be checked.||One of the most valuable ways to use AI is as an assistant, not an unquestioned authority. Use it to brainstorm, draft, or understand a concept, then apply your own judgement.||AI is also changing skills people need. Clear communication, problem-solving and evaluating information remain important.||The best results come when technology supports human thinking instead of replacing curiosity and responsibility."],["The Quiet Power of Consistency","Life","Small actions repeated over time can become more powerful than occasional bursts.","https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=900","Big changes get attention, but many meaningful results are built through small actions repeated over time. Consistency turns intention into routine and routine into progress.||Motivation helps but changes daily. A simple system makes it easier to continue even when excitement fades.||Consistency does not mean doing everything perfectly. Missing one day does not erase progress. Return to the habit.||Choose a goal that matters, make the next action small enough to repeat, and track whether you are showing up."],["A Skill Is Not Income Until It Solves a Problem","Money","Learn why value, trust and solving real needs matter when turning ability into income.","https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900","Having a skill is a valuable start, but a skill by itself does not guarantee income. People pay because they need a problem solved.||First identify who might need what you can do. Look for a real group who values that service.||Next, make value clear. Show examples, explain what you deliver, and communicate honestly about price and timing. Trust is part of the service.||Start with a manageable project, learn from feedback and improve. A strong reputation grows when people receive what was promised."],["Revenue Is Not the Same as Profit","Business","A business can make sales and still lose money. The difference matters.","https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900","Revenue is total money from selling products or services before expenses. Profit is what is left after costs.||Imagine a business sells goods for 5000 in a month. If goods cost 2800 and other expenses total 1500, profit is 700.||This explains why high sales do not automatically mean a business is healthy. If costs rise faster than sales, profit falls.||Owners should keep clear records and review both revenue and expenses. Knowing the difference helps set prices and plan spending."],["The Money Nobody Thinks About","Finance","There is money hiding where nobody looks.","https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=900","Money is not always where people expect. Some best opportunities are in boring, overlooked work others ignore — cleaning, repairs, delivery, tutoring, organizing.||Look at what people complain about. Long queues, messy spaces, slow service. Each complaint is a clue. If you fix one reliably, people will pay.||Start by offering the solution to ten people, not ten thousand. Small tests teach more than big plans.||Hidden money rewards patience and observation."],["Why People Can't Turn Skills Into Money","Finance","You already have a skill. Use it. Sell it small.","https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900","Having a skill and making money from it are different. Many talented people stay broke because they never package skill as a clear offer.||First, name the result you deliver. Not 'I can design' but 'I design clean flyers for small shops in 2 days.'||Second, show proof. One sample, one happy customer story is stronger than promises.||Third, make buying easy. State price, timeline, and how to contact you. Clarity creates trust."],["The Financial Decisions That Shape Your Entire Life","Ideas","One decision can change your whole life - choose wisely.","https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900","Your decisions today build your tomorrow. What you spend on, who you listen to, what you save, what you learn — one decision can change everything.||A King does not decide with emotion. He pauses, writes options, and asks: What happens in 1 year if I choose this?||The most expensive decisions are often small and repeated: daily spending, ignoring learning, staying in the wrong circle.||Your future is built from decisions you defend every day."],["Turning Nothing Into Your First Source Of Income","Finance","You have nothing? Sell yourself. Get your first money.","https://images.unsplash.com/photo-1521791136064-7986c2920216?w=900","Your time, your hands, your voice, your energy — that is capital. Help someone move, clean, sell, carry, post, deliver.||The first money is not about amount. It is proof someone values what you do.||Use first money wisely. Save a part, reinvest a part in a better skill, keep a record of who paid you and why.||One client becomes two when you deliver well and ask kindly for a referral."],["The Hidden Value Of Skills Nobody Wants To Sell","Ideas","Don't overreact. Control your emotions. Rude never sells.","https://images.unsplash.com/photo-1543269865-cbf427effbad?w=900","Your calm is money. Your talk is money. Many people have skills but cannot sell because they cannot control themselves.||In negotiation, the calm person hears more, speaks less, and spots real need.||Practice pausing before replying. Breathe, repeat customer's words, offer a solution. Calm is not weakness. It is control.||The King who stays calm in chaos wins the deal and protects reputation."],["Profiting From Problems Everyone Else Ignores","Business","Solving is where the money is. Even 50% pays.","https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900","Every problem is a business hiding. A dirty street, a slow queue, a broken system — someone will pay for a solution.||Start with your own problem. What wastes your time every week? Solve it once, then offer it to others.||You do not need a perfect solution. A solution 50% better and available today beats a perfect one that never launches.||Charge fairly, deliver reliably, improve from feedback."],["How Governments Make Money","Finance","Everything you buy is taxed - understand the game.","https://images.unsplash.com/photo-1523292562811-8fa7962a78c8?w=900","Governments make money from tax, fees, and resources. When you buy bread, airtime, fuel, or clothes — a part goes to tax.||Tax pays for roads, schools, hospitals, and public services.||For a business owner, tax is a cost to track, not a surprise. Keep records and separate business money from personal money.||Understanding the game means you make decisions with full costs in mind."],["Think Like This","Ideas","Think like a King - think different, win different.","https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900","Your mind is your first business. If your mind is poor, your pocket will follow.||Rich thinking is not positive thinking. It is clear thinking: What is true? What is the cost? What is next step?||Train your mind daily. Read one useful idea, write one lesson, question one belief.||When thinking changes, choices change. When choices change, life changes."],["The Money-Making Strategy","Business","Money is in people - solve, serve, earn.","https://images.unsplash.com/photo-1556761175-b413da4baf72?w=900","Money is in people. Solve, serve, earn. Money follows value.||Give value first. Help people save time, make money, feel better — they will pay happily.||Ask three questions: Who is it for? What problem does it solve? How will they know it worked?||If you cannot answer those, you do not have a strategy yet."],[{"q":"What does profit mean in a business?","a":["All the money customers pay","Money remaining after costs are deducted","Money borrowed from a bank","The number of products sold"],"correct":1,"why":"Profit is what remains after costs."},{"q":"Which action is most useful before starting a business?","a":["Copying a popular business","Borrowing as much as possible","Finding a real customer problem to solve","Renting the biggest shop"],"correct":2,"why":"Understanding a real need helps you build something people value."},{"q":"What is a budget mainly used for?","a":["Planning how money will be used","Guaranteeing returns","Removing every expense","Increasing income automatically"],"correct":0,"why":"A budget helps you plan income and spending."},{"q":"What should you do before trusting a surprising online claim?","a":["Share it quickly","Check it against reliable sources","Assume it is true","Ignore all other info"],"correct":1,"why":"Checking reliable sources helps you catch mistakes."},{"q":"Why can a business with high sales still struggle?","a":["Sales always equal profit","It may have costs that are too high","Customers never pay","Revenue cannot be measured"],"correct":1,"why":"High costs can absorb revenue, leaving little profit."}];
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
