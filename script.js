function showToast(m){var t=document.getElementById('toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2400)}
function notifyMe(){var e=document.getElementById('notifyEmail').value.trim();if(!e||!e.includes('@')){alert('Please enter a valid email');return}document.getElementById('notifyDone').style.display='block';showToast('Done. Thank you!')}
var tips=["Money loves speed. The faster you start, the faster it comes.","You don't need a lot of money to start. You need to start to get a lot of money.","Rich is not what you earn. Rich is what you keep.","Discipline beats motivation. Motivation fades, discipline pays.","Broke is temporary. Poor is a mindset.","One year of focus can change 10 years of your life."];var ti=0;function nextTip(){ti=(ti+1)%tips.length;document.getElementById('tipText').textContent=tips[ti]}document.getElementById('tipDay').textContent=['SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'][new Date().getDay()];
const fallback="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=85";
const icons={Money:"◈",Finance:"◈",Business:"▥",Technology:"⌘",Ideas:"✦",Life:"◌",Lifestyle:"◌",Science:"◎",Culture:"◎",World:"◎",Opinion:"✦"};
let seed= [
["Why People Keep Losing Money Trying to Get Rich","Money","The pressure to get rich quickly can make people ignore risk, patience and the basics.","https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900","Wanting a better financial life is understandable. The problem begins when the desire to get rich quickly becomes more important than understanding how money is actually made.||One common mistake is following results without studying the process. Someone sees success online and assumes the same method will work for them.||Another mistake is confusing activity with progress. Constantly switching ideas or chasing every opportunity can leave you busy but no closer to a stable result.||A stronger approach starts with understanding a real problem, learning a useful skill, managing expenses and testing ideas on a small scale.||Money decisions deserve patience. Before putting money into an opportunity, understand how it works, what could go wrong, and what it costs."],
["Why Most Small Businesses Never Become Profitable","Business","Sales are only one part of a healthy business. Understand the costs behind the numbers.","https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900","A business can have customers, make sales and look busy without actually making a profit. Revenue is money coming in. Profit is what remains after costs.||Some businesses set prices without calculating full costs. They count materials but forget transport, rent, electricity, packaging, fees or their own time.||Poor cash-flow management is another problem. A business might record sales but still not have enough cash when suppliers or bills need to be paid.||Owners need to track sales, direct costs, regular expenses and cash in and out. Reviewing these numbers reveals which products are profitable.||Profitability is not achieved by selling more at any cost. It comes from offering value, pricing sensibly, controlling costs and understanding numbers."],
["How Artificial Intelligence Is Changing Everyday Life","Technology","From work to learning, intelligent tools are changing how people solve problems.","https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900","Artificial intelligence is becoming part of everyday tools. It can help people search, organise ideas, translate, analyse data and complete repetitive tasks.||These systems are not perfect. They can misunderstand a question or produce a confident answer that is wrong. Important information should be checked.||One of the most valuable ways to use AI is as an assistant, not an unquestioned authority. Use it to brainstorm, draft, or understand a concept, then apply your own judgement.||AI is also changing skills people need. Clear communication, problem-solving and evaluating information remain important.||The best results come when technology supports human thinking instead of replacing curiosity and responsibility."],
["The Quiet Power of Consistency","Life","Small actions repeated over time can become more powerful than occasional bursts.","https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=900","Big changes get attention, but many meaningful results are built through small actions repeated over time. Consistency turns intention into routine and routine into progress.||Motivation helps but changes daily. A simple system makes it easier to continue even when excitement fades.||Consistency does not mean doing everything perfectly. Missing one day does not erase progress. Return to the habit.||Choose a goal that matters, make the next action small enough to repeat, and track whether you are showing up."],
["A Skill Is Not Income Until It Solves a Problem","Money","Learn why value, trust and solving real needs matter when turning ability into income.","https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900","Having a skill is a valuable start, but a skill by itself does not guarantee income. People pay because they need a problem solved.||First identify who might need what you can do. Look for a real group who values that service.||Next, make value clear. Show examples, explain what you deliver, and communicate honestly about price and timing. Trust is part of the service.||Start with a manageable project, learn from feedback and improve. A strong reputation grows when people receive what was promised."],
["Revenue Is Not the Same as Profit","Business","A business can make sales and still lose money. The difference matters.","https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900","Revenue is total money from selling products or services before expenses. Profit is what is left after costs.||Imagine a business sells goods for 5000 in a month. If goods cost 2800 and other expenses total 1500, profit is 700.||This explains why high sales do not automatically mean a business is healthy. If costs rise faster than sales, profit falls.||Owners should keep clear records and review both revenue and expenses. Knowing the difference helps set prices and plan spending."],
["The Money Nobody Thinks About","Finance","There is money hiding where nobody looks.","https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=900","Money is not always where people expect. Some best opportunities are in boring, overlooked work others ignore — cleaning, repairs, delivery, tutoring, organizing.||Look at what people complain about. Long queues, messy spaces, slow service. Each complaint is a clue. If you fix one reliably, people will pay.||Start by offering the solution to ten people, not ten thousand. Small tests teach more than big plans.||Hidden money rewards patience and observation."],
["Why People Can't Turn Skills Into Money","Finance","You already have a skill. Use it. Sell it small.","https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900","Having a skill and making money from it are different. Many talented people stay broke because they never package skill as a clear offer.||First, name the result you deliver. Not 'I can design' but 'I design clean flyers for small shops in 2 days.'||Second, show proof. One sample, one happy customer story is stronger than promises.||Third, make buying easy. State price, timeline, and how to contact you. Clarity creates trust."],
["The Financial Decisions That Shape Your Entire Life","Ideas","One decision can change your whole life - choose wisely.","https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900","Your decisions today build your tomorrow. What you spend on, who you listen to, what you save, what you learn — one decision can change everything.||A King does not decide with emotion. He pauses, writes options, and asks: What happens in 1 year if I choose this?||The most expensive decisions are often small and repeated: daily spending, ignoring learning, staying in the wrong circle.||Your future is built from decisions you defend every day."],
["Turning Nothing Into Your First Source Of Income","Finance","You have nothing? Sell yourself. Get your first money.","https://images.unsplash.com/photo-1521791136064-7986c2920216?w=900","Your time, your hands, your voice, your energy — that is capital. Help someone move, clean, sell, carry, post, deliver.||The first money is not about amount. It is proof someone values what you do.||Use first money wisely. Save a part, reinvest a part in a better skill, keep a record of who paid you and why.||One client becomes two when you deliver well and ask kindly for a referral."],
["The Hidden Value Of Skills Nobody Wants To Sell","Ideas","Don't overreact. Control your emotions. Rude never sells.","https://images.unsplash.com/photo-1543269865-cbf427effbad?w=900","Your calm is money. Your talk is money. Many people have skills but cannot sell because they cannot control themselves.||In negotiation, the calm person hears more, speaks less, and spots real need.||Practice pausing before replying. Breathe, repeat customer's words, offer a solution. Calm is not weakness. It is control.||The King who stays calm in chaos wins the deal and protects reputation."],
["Profiting From Problems Everyone Else Ignores","Business","Solving is where the money is. Even 50% pays.","https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900","Every problem is a business hiding. A dirty street, a slow queue, a broken system — someone will pay for a solution.||Start with your own problem. What wastes your time every week? Solve it once, then offer it to others.||You do not need a perfect solution. A solution 50% better and available today beats a perfect one that never launches.||Charge fairly, deliver reliably, improve from feedback."],
["How Governments Make Money","Finance","Everything you buy is taxed - understand the game.","https://images.unsplash.com/photo-1523292562811-8fa7962a78c8?w=900","Governments make money from tax, fees, and resources. When you buy bread, airtime, fuel, or clothes — a part goes to tax.||Tax pays for roads, schools, hospitals, and public services.||For a business owner, tax is a cost to track, not a surprise. Keep records and separate business money from personal money.||Understanding the game means you make decisions with full costs in mind."],
["Think Like This","Ideas","Think like a King - think different, win different.","https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900","Your mind is your first business. If your mind is poor, your pocket will follow.||Rich thinking is not positive thinking. It is clear thinking: What is true? What is the cost? What is next step?||Train your mind daily. Read one useful idea, write one lesson, question one belief.||When thinking changes, choices change. When choices change, life changes."],
["The Money-Making Strategy","Business","Money is in people - solve, serve, earn.","https://images.unsplash.com/photo-1556761175-b413da4baf72?w=900","Money is in people. Solve, serve, earn. Money follows value.||Give value first. Help people save time, make money, feel better — they will pay happily.||Ask three questions: Who is it for? What problem does it solve? How will they know it worked?||If you cannot answer those, you do not have a strategy yet."],
["Never Pay To Make Money","Finance","Don't pay to make money - learn the free way.","https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=900","Don't pay to make money. If they ask you to pay first to join, to unlock, to activate — walk away.||Real work pays you. Scams charge you.||Learn the free way: free tutorials, free practice, free samples. Skill is the entry fee, not cash.||If an opportunity is real, it will still be there after you research it."],
["The Cake Is Big Enough. Take Your Piece.","Ideas","Money is for everyone - take your share.","https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=900","Money is for everyone. The cake is big enough. Stop thinking someone else's win is your loss.||Envy makes you copy. Abundance makes you create.||Your piece is not taken from others. It is created when you serve someone not served before.||Observe like a lion, plan quietly, then take your piece with focus."],
["Excuses Are For The Poor","Ideas","Stop delaying - start now, regret is worse than failure.","https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=900","Start where you are. No more excuses. No money, no phone, no support — those are reasons, not walls.||Every King started with something missing. The difference is he started anyway.||Regret is worse than failure. Failure teaches. Regret only replays what you never tried.||Take one small action today."],
["The Salary Trap","Finance","Salary is comfort - comfort is a trap, inflation eats it.","https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=900","Salary is comfort. Comfort is a trap. Inflation eats your salary every year while prices rise.||That does not mean quit your job. It means build a second income while you work.||Use salary as fuel: save a part, learn a skill, test a small side offer on weekends.||A salary pays bills. A second income builds freedom."],
["Money Has Wings","Finance","Money moves fast - control it or lose it.","https://images.unsplash.com/photo-1554672408-730436b60dde?w=900","Money moves fast. Control it or lose it. Money has wings.||If you don't track it, it flies to food, fashion, and showing off.||Tracking is simple: write what came in, what went out, review once a week.||The goal is not to stop enjoying life. It is to decide where money goes."],
["Don't Copy","Ideas","Stop copying others - build your own path.","https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=900","Stop copying others. Build your own path. Copying looks fast but kills your power.||Learn from others, but build your own style. Your story, voice, customers are your advantage.||When you copy, you compete on price. When you create, you compete on value.||Study the principle, not the person."],
["How To Make Money","Finance","Real ways to make money starting today.","https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=900","Real ways to make money starting today. Value first, money follows.||Find a need, offer a solution, ask for payment. That is the whole formula.||Start with one offer: one service, one product, one price. Test it with ten people.||If no one buys, change offer or audience, not your worth."],
["What Is Money","Finance","Money is currency. Money is trade. Money moves.","https://images.unsplash.com/photo-1580048915913-4f8f5cb481c4?w=900","Money is currency. Money is trade. Money moves. Long ago people traded goods for grain.||Money itself has no power. People give it power by trusting it and exchanging it for work and goods.||That is why trust matters in business.||Learn how money flows: from work to value to payment to saving to growth."],
["This Mindset Can Make You Successful","Ideas","Stay humble. Stay quiet. Work hard. Win privately.","https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=900","Stay humble. Stay quiet. Work hard. Win privately.||Privacy protects your dreams. Not everyone who smiles wants you to win.||Share results, not plans. Let work speak when ready.||Humility is learning, listening, and improving without needing applause."],
["Money Will Always Be Relevant","Finance","Money will never die - learn how it works.","https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=900","Money will never die. Learn how it works. Forms change — coins, notes, cards, phones — but money is forever.||What changes is how we earn, save, and send it.||Basics never change: earn more than you spend, save a part, grow a part, protect what you build.||Learn the system, don't fear it."],
["Don't Rely On AI","Technology","Use AI, don't depend on it.","https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900","Use AI, don't depend on it. AI can help you write, learn, and work faster.||But if you let it think for you, your brain becomes lazy.||Use AI to draft, explain, brainstorm. Then check, edit, decide yourself.||Your judgement is the product. AI is the tool."],
["Your Phone Is Your First Business","Business","Your phone is your first business.","https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900","Your phone is your first business. You are holding a shop, a studio, a classroom, and a bank.||Use it to learn a skill, show work, talk to customers, take payments, track money.||Delete one distraction app, add one learning app. Post one useful thing this week.||A phone used well is a business. Used carelessly it is just distraction."],
["Nobody Is Coming To Save You","Ideas","Nobody is coming - save yourself.","https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=900","Nobody is coming. Save yourself. No one will build your life for you.||Waiting is a trap. Waiting for permission, money, right time — all traps.||You save yourself by taking the next small step, even when scared.||Ask for help, yes. But do not outsource your life."],
["Learn The Game","Finance","Learn first. Learn the game. Analyse, don't ask.","https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900","Learn first. Learn the game. Analyse, don't ask.||Watch how money moves. Watch how successful people think.||Study one market, one skill, one customer type deeply before jumping.||The game rewards the student who watches, notes, and tests."],
["Think Different","Ideas","Think like a King, not like a follower.","https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?w=900","Think like a King, not like a follower. A follower thinks: I cannot. A King thinks: How can I?||Different thinking is not being strange. It is asking: Is there a better way?||Challenge one assumption this week. What if opposite is true?||Kings are not born different. They practice different questions."],
["Business Is Solving","Business","Build a business from nothing.","https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900","Build a business from nothing. Start small, think big. Business is not a shop. Business is solving.||Find one painful problem, solve it for one person, then for ten.||You do not need a shop, logo, or loan to start. You need a problem and a promise you can keep.||Solving consistently is the business."],
["Have A Plan","Business","Smart plans to use, keep and grow money.","https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900","Smart plans to use, keep and grow money. Strategy beats luck.||Know what comes in, what goes out, what stays.||Write it down: this month I will earn X, spend Y, save Z, learn W. Review weekly.||A plan is not a prison. It is a map."],
["Learn Before You Earn","Business","Real ideas to make money starting today.","https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=900","Learn before you earn. The person who learns first earns longer.||The person who chases money without skill loses it fast.||Spend 30 minutes learning before 30 minutes earning.||Learning is not delay. It is preparation that makes earning last."],
["People Buy Feeling (Sales)","Business","Talk with power, handle NO, close like a king.","https://images.unsplash.com/photo-1560250097-0b93528c311a?w=900","Talk with power, handle NO, close like a king. People buy feeling, not product.||They buy confidence, trust, and how you make them feel.||Listen first. Repeat their need. Show how your offer solves it. Then ask calmly for sale.||NO is not rejection. It is information."],
["Track Your Money","Finance","Small habits that make you rich slowly.","https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=900","Small habits that make you rich slowly. Habits build Kings.||Write what you earn. Write what you spend. Review every week.||You cannot fix what you cannot see. Tracking shows leaks.||Rich slowly is still rich."],
["Start Today","Ideas","Start with what you have, today.","https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=900","Start with what you have, today. Small start, big finish.||You don't need perfect. You need movement.||Perfect is the enemy of started. A rough start today beats perfect plan next year.||Take first step, then next. Momentum will do rest."],
["Rich People Don't Play Fair","Finance","The game is not fair - learn how they play it.","https://images.unsplash.com/photo-1521791136064-7986c2920216?w=900","The game is not fair. Learn how they play it. Rich people use systems, connections, information, and rules most people never read.||Complaining about unfairness does not change it. Learning rules does.||Study how systems work: pricing, contracts, taxes, networks.||Then build your own system fairly and smartly."],
["Secret Behind Trading","Finance","What they don't tell you about trading.","https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900","What they don't tell you about trading. Most traders lose because they trade emotion, not plan.||Learn risk, learn patience. Never risk money you cannot afford to lose.||A trading plan says: when to enter, when to exit, how much to risk. Without a plan, you are gambling.||Secret is not a signal. It is discipline and risk control."],
["Dreams Are Free","Ideas","Dreaming costs nothing - acting costs everything.","https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900","Dreaming costs nothing. Acting costs everything. Dream big, start now.||Dreams without action become regret. Action without dream becomes drifting. You need both.||Write dream in one sentence. Then write first action under it. Do that action today.||A dream acted on daily becomes a life."],
["Rich People Started Broke","Ideas","They started with nothing - just like you.","https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900","They started with nothing — just like you. Broke is just a starting point.||Every rich story started with a broke chapter. Chapter does not define book.||What they had was not money. It was decision: to learn, work, persist when hard.||Your broke chapter is not your ending."],
["Money Is Not Paper, Money Is People","Finance","Money follows people, not paper.","https://images.unsplash.com/photo-1521791136064-7986c2920216?w=900","Money follows people, not paper. Paper is just paper.||People give it value by trusting, trading, and working. Serve people well.||Focus on people, not paper. Help one person today, ten tomorrow, a hundred next year.||When you serve people honestly, money follows."],
["Why Your Friends Want You To Stay Broke","Ideas","Not everyone wants you to win.","https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900","Not everyone wants you to win. Some friends love old you because old you keeps them comfortable.||Growth can feel like distance. When you change, others may try to pull you back.||Keep plans private. Share progress with people who celebrate growth.||You can love friends and still outgrow old version of yourself."],
["The Rich Don't Save, They Multiply","Finance","Saving alone will never make you rich.","https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=900","Saving alone will never make you rich. Saving protects money. Multiplying grows it.||Rich people use money to make money: skills, tools, small businesses, careful investments.||First save a safety cushion. Then use small part to learn and test growth idea.||Saving is defense. Multiplying is offense. You need both."],
["You Are Poor Because You Are Nice","Business","Too nice to sell, too nice to charge.","https://images.unsplash.com/photo-1556761175-b413da4baf72?w=900","Too nice to sell, too nice to charge. Being kind is good. Being too nice to ask for payment is poverty.||Charge fairly. Your time, skill, effort have value.||Kindness and business can live together: be kind in how you speak, be clear in how you charge.||Say price calmly, deliver excellently. That is respect, not rudeness."],
["The Future Is Being Built Right Now","Technology","The next generation of technology is changing everything.","https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900","Technology changes how people communicate, work and solve problems.||The future is not coming. It is being built now by people learning, testing, building small tools daily.||You do not need to be expert. Learn one new tool this month. Use it to save time or serve someone better.||People who learn early adapt early."],
["The Psychology Behind Every Decision","Ideas","Your mind influences more than you realise.","https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900","Every decision is influenced by experiences, emotions and expectations.||When you are tired, hungry, or stressed, you decide differently. Notice state before big decisions.||Pause, write options, ask: Am I deciding from fear or facts?||Deliberate decisions are slower but stronger."],
["What Makes The Universe So Fascinating?","Science","There is more to existence than meets the eye.","https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=900","The universe is full of unanswered questions. From distant galaxies to origins of matter, discovery continues.||Every answer opens ten new questions. That is beauty of science.||Curiosity is engine: ask why, test, observe, keep asking.||Universe reminds us how small we are — and how big our capacity to learn is."],
["The Art Of Living With Intention","Lifestyle","A meaningful life is built through deliberate choices.","https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900","Living intentionally means paying attention to how you spend time, what you value and direction you are moving.||Intention is choosing, not drifting. Choose morning, work, rest.||At end of each day, ask: Did today move me toward life I want?||A life built choice by choice becomes a life you are proud of."]
];
if(window.MONERA_SEED)seed=window.MONERA_SEED;
let articles=seed.map((s,i)=>({title:s[0],category:s[1],description:s[2],image:s[3],content:s[4],body:s[4].split("||"),time:(6+(i%3))+" min read",icon:icons[s[1]]||"✦",author:"MONÉRA Editorial Team",date:"Dec 2026"}));
const grid=document.getElementById("articleGrid"),reader=document.getElementById("reader"),homePage=document.getElementById("homePage"),searchInput=document.getElementById("searchInput");
let currentArticles=[...articles],saved=new Set(JSON.parse(localStorage.getItem("moneraSaved")||"[]")),visible=1000,activeFilter="All";
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function showStatic(id){homePage.style.display="none";reader.classList.remove("show");document.querySelectorAll('.static-page').forEach(p=>p.classList.remove('show'));document.getElementById(id).classList.add('show');window.scrollTo({top:0,behavior:"smooth"})}
function showHome(){document.title='MONÉRA — Where Knowledge Creates Wealth';homePage.style.display="block";reader.classList.remove("show");document.querySelectorAll('.static-page').forEach(p=>p.classList.remove('show'));window.scrollTo({top:0,behavior:"smooth"})}
function showAll(){showHome();applyFilter();document.getElementById('articles').scrollIntoView({behavior:'smooth'})}
function showBookmarks(){var list=articles.filter((a,i)=>saved.has(i));homePage.style.display="block";reader.classList.remove("show");document.querySelectorAll('.static-page').forEach(p=>p.classList.remove('show'));document.getElementById('articleHeading').textContent="Your saved stories";render(list);window.scrollTo({top:0})}
function randomArticle(){openArticle(Math.floor(Math.random()*articles.length))}
function render(list){currentArticles=list;grid.innerHTML="";if(!list.length){grid.innerHTML='<p style="color:var(--muted)">No articles found.</p>';return}list.slice(0,visible).forEach(a=>{let idx=articles.indexOf(a);let card=document.createElement("article");card.className="article-card";card.innerHTML=`<div class="thumb"><img src="${esc(a.image)}" onerror="this.src='${fallback}'"><span style="position:relative;z-index:1">${a.icon}</span><span class="tag">${esc(a.category).toUpperCase()}</span><button class="bookmark ${saved.has(idx)?"saved":""}" onclick="toggleSave(event,${idx})">${saved.has(idx)?"♥":"♡"}</button></div><div class="article-content"><h3>${esc(a.title)}</h3><p>${esc(a.description)}</p><div class="card-foot"><span>${esc(a.time)} · ${esc(a.author)}</span><span class="read-link">Read article →</span></div></div>`;card.addEventListener("click",()=>openArticle(idx));grid.appendChild(card)});document.getElementById("resultCount").textContent="· "+list.length+" stories"}
function toggleSave(e,idx){e.stopPropagation();if(saved.has(idx))saved.delete(idx);else saved.add(idx);localStorage.setItem("moneraSaved",JSON.stringify([...saved]));render(currentArticles);showToast(saved.has(idx)?"Saved to bookmarks":"Removed from bookmarks")}
function saveAll(){localStorage.setItem("moneraSaved",JSON.stringify([...saved]))}
function applyFilter(){let q=searchInput.value.toLowerCase();let list=articles.filter(a=>(activeFilter==="All"||a.category===activeFilter)&&(a.title.toLowerCase().includes(q)||a.category.toLowerCase().includes(q)||a.description.toLowerCase().includes(q)));document.getElementById("articleHeading").textContent=activeFilter==="All"?"Explore the journal":activeFilter+" stories";render(list)}
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelector(".filter.active").classList.remove("active");btn.classList.add("active");activeFilter=btn.dataset.filter;applyFilter()}));
function searchArticles(){applyFilter()}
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
        continue;
      } else if(item.type==='score'){
        var correct=Math.min(100,Math.max(0,item.correct||0));
        var curRes=await supabaseClient.from('leaderboard').select('*').eq('email',item.email).maybeSingle();
        if(!curRes.data){
          var ins2=await supabaseClient.from('leaderboard').insert([{name:item.name,email:item.email,total_score:correct,games_played:1,best_score:correct}]);
          if(ins2.error) throw ins2.error;
        } else {
          var cur=curRes.data;
          var best=Math.max(cur.total_score||0,correct);
          var upd=await supabaseClient.from('leaderboard').update({total_score:best,games_played:(cur.games_played||0)+1,best_score:best,last_played:new Date().toISOString(),name:item.name}).eq('email',item.email);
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
  try{localStorage.setItem('monera_player_name',name);}catch(e){}
  moneraShowUser();showToast('Welcome '+name+' 👑');
}
function moneraShowUser(){
  if(!moneraUser)return;
  document.getElementById('moneraRegister').style.display='none';
  document.getElementById('moneraWelcome').style.display='block';
  document.getElementById('welcomeText').textContent='Welcome back, '+moneraUser.name+' 👑';
}
function moneraLogout(){localStorage.removeItem('monera_user');localStorage.removeItem('monera_device_id');localStorage.removeItem('monera_player_name');location.reload();}
// LIVE LEADERBOARD ONLY: badge + updated time
var moneraBoardUpdatedAt=0;
function ensureLiveBar(){
  var el=document.getElementById('leaderboardList');if(!el||!el.parentNode)return null;
  var bar=document.getElementById('moneraLiveBar');
  if(!bar){
    bar=document.createElement('div');bar.id='moneraLiveBar';
    bar.style.cssText='display:flex;justify-content:space-between;align-items:center;padding:10px 12px;margin:0 0 8px;border:1px solid rgba(53,213,138,.35);border-radius:10px;font-size:12px;font-weight:700';
    bar.innerHTML='<span><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#35d58a;margin-right:7px"></span>LIVE LEADERBOARD</span><span id="moneraLiveTime" style="font-weight:500;opacity:.8">Updating...</span>';
    el.parentNode.insertBefore(bar,el);
  }
  return bar;
}
function updateLiveTime(){
  var t=document.getElementById('moneraLiveTime');if(!t||!moneraBoardUpdatedAt)return;
  var s=Math.floor((Date.now()-moneraBoardUpdatedAt)/1000);
  t.textContent=s<3?'Updated just now':'Updated '+s+'s ago • auto-refresh 10s';
}
async function loadSupabaseBoard(){
  const el=document.getElementById('leaderboardList');if(!el)return;
  ensureLiveBar();
  if(!supabaseClient) return;
  try{
    const {data,error} = await supabaseClient.from('leaderboard').select('*').order('total_score',{ascending:false}).limit(50);
    if(error) throw error;
    var filtered=(data||[]).filter(p => (p.total_score||0) > 0 || (p.games_played||0) > 0);
    moneraBoardUpdatedAt=Date.now();updateLiveTime();
    if(!filtered||!filtered.length){el.innerHTML='<p style="color:var(--muted);font-size:13px">No scores yet. Be the first King / Queen on the board.</p>';return;}
    el.innerHTML=filtered.map((p,i)=>{
      const medal=i===0?'🥇':i===1?'🥈':i===2?'🥉':(i+1)+'.';
      const isMe=moneraUser&&p.email===moneraUser.email;
      var suspect = ((p.fast_flags||0)>=5 || (p.tab_flags||0)>=3) ? ' ⚠️ CHECK' : '';
return `<div style="display:flex;justify-content:space-between;padding:12px;border-bottom:1px solid rgba(255,255,255,.07);font-size:13px;${isMe?'background:rgba(127,212,255,.08);border-radius:8px':''}"><span>${medal} ${esc(p.name)} ${isMe?'(YOU)':''}${suspect}</span><span><b>${p.total_score}/100</b> correct • ${p.games_played} attempts</span></div>`;
    }).join('');
if(moneraUser){const me=filtered.find(p=>p.email===moneraUser.email);if(me){var ms=document.getElementById('myStats');if(ms)ms.textContent=`Best: ${me.total_score}/100 correct • Attempts: ${me.games_played}`;try{moneraBoardPoints=Number(me.total_score||0);localStorage.setItem("moneraBoardPoints",moneraBoardPoints);moneraDrawRewards();}catch(e){}}}  }catch(e){ console.log("Board load failed, will retry",e); }
}
async function moneraSaveDelta(score,isPause){
  if(isPause) return false;
  if(!moneraUser || !moneraUser.name){ showToast('Enter your Name + Email to save your score 👑'); return false; }
  if(isSaving) return false;
  isSaving=true;
  try{
    localStorage.removeItem('monera_pending');
    queuePending({type:'score',name:moneraUser.name,email:moneraUser.email,correct:moneraCorrect});
    isSaving=false;
    syncPending();
    showToast('Saved 👑 '+moneraCorrect+'/100 — syncing to leaderboard...');
    return true;
  }catch(e){ isSaving=false; showToast('Saved locally 👑 — will sync when online'); return true; }
}
var questions=[
{q:"What does profit mean in a business?",a:["All money customers pay you","Money left after all costs","Money borrowed from a bank","Total number of products sold"],correct:1,why:"Profit is what remains after costs."},
{q:"What is revenue?",a:["Total sales money before costs","Money left after paying costs","Money kept safely in a bank","Money paid monthly to workers"],correct:0,why:"Revenue is total sales before costs."},
{q:"A shop sells for 5,000. Cost 2,800. Rent + fees 1,500. Real profit?",a:["5,000 total","2,200 total","700 total","2,000 total"],correct:2,why:"Profit = 5,000 - 2,800 - 1,500 = 700."},
{q:"What is a budget mainly used for?",a:["Planning how money will be used","Guaranteeing profit every month","Removing every single expense","Increasing income automatically"],correct:0,why:"A budget helps you plan income and spending."},
{q:"Why can a business with high sales still struggle?",a:["Sales always equal total profit","Its costs may be far too high","Customers never pay for goods","Revenue cannot ever be measured"],correct:1,why:"High costs can absorb revenue."},
{q:"What should you do before trusting a surprising online claim?",a:["Share it quickly with everyone","Check it against reliable sources","Assume it is completely true","Ignore every other source"],correct:1,why:"Checking reliable sources helps catch mistakes."},
{q:"What is a target market?",a:["Everyone living in the world","A specific group it aims to serve","Only the owner of the business","People who never buy anything"],correct:1,why:"A target market is the group most likely to need the offer."},
{q:"What is cash flow?",a:["Money moving in and out daily","The name given to a business","Number of workers employed only","The logo used on the shopfront"],correct:0,why:"Cash flow tracks money in and out."},
{q:"What is an emergency fund for?",a:["Covering unexpected expenses","Buying luxury items for fun","Paying for daily entertainment","Showing wealth to other people"],correct:0,why:"An emergency fund covers unexpected costs."},
{q:"What is a business model?",a:["How it creates and earns value","The uniform worn by its staff","Its profile on social media","The colour painted on its shop"],correct:0,why:"A business model explains how it operates and earns."},
{q:"What is compound growth?",a:["Growth calculated only once","Growth on growth already earned","A licence needed to trade legally","Growth that never changes at all"],correct:1,why:"Compound growth means returns generate further returns."},
{q:"Why compare loan costs?",a:["To understand full repayment cost","To make borrowing more exciting","To avoid reading the agreement","To impress the bank manager"],correct:0,why:"Interest and fees affect total repayment."},
{q:"A man says: Pay me 500 to unlock secret way to make 50,000 in 1 week. What is this?",a:["A great business opportunity","A normal way to start working","A scam, real work pays you first","An official government program"],correct:2,why:"Real work pays you. Scams charge you first."},
{q:"Two businesses sell 100,000/month. X spends 95,000. Y spends 60,000. Which is stronger?",a:["X, because sales are equal","Y, because it keeps 40,000","Both, because sales are equal","X, because it spends much more"],correct:1,why:"Y keeps 40,000. X keeps only 5,000."},
{q:"What is #1 reason most traders lose money?",a:["They have bad internet access","They trade emotion, not a plan","They do not have enough money","The market is against them all"],correct:1,why:"Most traders lose because they trade emotion, not plan."},
{q:"Inflation is 8%. Salary stays same. After 1 year, money can buy?",a:["Exactly the same as before","More than it could buy before","Less, because prices have risen","Nothing at all from any shop"],correct:2,why:"If prices rise 8% and salary doesn't, money buys less."},
{q:"Customer says NO. A King does what?",a:["Gets angry at the customer","Begs them to change their mind","Asks why, learns and improves","Gives the product away free"],correct:2,why:"NO is information. Learn, improve, move on."},
{q:"Difference between Revenue and Profit?",a:["Both mean exactly the same","Revenue in, profit left after costs","Profit in, revenue left after costs","There is no difference at all"],correct:1,why:"Revenue is total in. Profit is what remains after costs."},
{q:"You have a skill, but no one buys it. Real problem?",a:["The skill is completely useless","No clear result shown to buyers","People are jealous of your skill","You simply need more followers"],correct:1,why:"People buy a clear result, not just a skill."},
{q:"You have 10,000. Save grows 5%/year. Or learn skill, earn 2,000 extra/month. After 1 year, smarter?",a:["Saving, because it is safer","Skill, because it multiplies income","Both, because returns are equal","Neither, keep cash under bed"],correct:1,why:"Saving gives 500. Skill gives 24,000 in a year."},
{q:"What is consistency?",a:["Doing big things only once","Small actions repeated over time","Waiting until motivation comes","Copying what other people do"],correct:1,why:"Small actions repeated create progress."},
{q:"What should you do when you have debt you cannot manage?",a:["Borrow more expensive loans","List debts and contact lenders","Ignore it until it disappears","Hide from lenders completely"],correct:1,why:"List, contact early, seek trustworthy guidance."},
{q:"What is the best use of AI?",a:["Let it do all your thinking","Use it, then check its answers","Believe every answer it gives","Never use it for anything"],correct:1,why:"Use AI as assistant, apply own judgement."},
{q:"What is a good price?",a:["The lowest price possible always","Costs plus profit and customer value","The highest price possible always","Exactly what competitors charge"],correct:1,why:"Good price covers costs and reflects value."},
{q:"What does saving alone do?",a:["Makes you rich very quickly","Protects money, growth multiplies it","Guarantees wealth for everyone","Removes every risk completely"],correct:1,why:"Saving protects. Multiplying grows."},
{q:"What is the difference between busy and progress?",a:["They mean exactly the same thing","Busy is activity, progress is movement","Busy is always bad for business","Progress always happens very fast"],correct:1,why:"Busy is activity. Progress is moving toward goal."},
{q:"Why keep plans private?",a:["To be secretive with everyone","Privacy protects dreams from negativity","Plans are something to be ashamed of","Friends always hate your success"],correct:1,why:"Privacy protects dreams. Share results, not plans."},
{q:"What is the best way to start a business from nothing?",a:["Wait until you get a big loan","Solve one problem, then serve ten","Buy a logo before anything else","Rent a shop in a busy area"],correct:1,why:"Solve one problem, then scale."},
{q:"What is a clear offer?",a:["A vague promise with no details","Result, price, time and how to buy","A long list of all your skills","An offer with no price shown"],correct:1,why:"Clear result, price, timeline makes buying easy."},
{q:"What is the value of a small start?",a:["It has no value at all really","A small start beats waiting perfect","It is simply a waste of time","It is only for poor people"],correct:1,why:"Rough start today beats perfect plan next year."},
{q:"What is profit margin?",a:["Total sales made in a month","Profit divided by total revenue","Number of customers who bought","Money sitting in the bank"],correct:1,why:"Margin shows how much profit you keep from each sale."},
{q:"A business earns 20,000 and spends 14,000. What is profit?",a:["20,000 total","14,000 total","6,000 total","34,000 total"],correct:2,why:"20,000 - 14,000 = 6,000 profit."},
{q:"Why should you separate business money from personal money?",a:["To hide money from other people","To track profit and tax clearly","To spend more without noticing","There is no reason to do it"],correct:1,why:"Mixing money hides true profit and creates tax problems."},
{q:"What is the best first step before spending on ads?",a:["Spend big on the first day","Test offer with real people first","Buy followers for your page","Copy a competitor advert exactly"],correct:1,why:"Test with real people before spending big."},
{q:"What does 'value' mean to a customer?",a:["Only having the lowest price","Benefit received for price and effort","Having a fancy logo and colours","A very long product description"],correct:1,why:"Value is benefit vs price + effort."},
{q:"If you save 500 every month for 12 months, how much saved?",a:["500 total","5,000 total","6,000 total","12,000 total"],correct:2,why:"500 x 12 = 6,000."},
{q:"What is the danger of borrowing to invest when you don't understand it?",a:["There is no danger at all","You can lose it and owe interest","Profit is completely guaranteed","The bank will pay you instead"],correct:1,why:"Borrowed losses still must be repaid with interest."},
{q:"What is a good habit for a King every week?",a:["Ignore money until month end","Review money in, out and lessons","Spend everything you have earned","Wait for luck to change things"],correct:1,why:"Weekly review keeps you in control."},
{q:"What should you do after a customer complains?",a:["Ignore them and move on quickly","Listen, apologise, fix and learn","Argue until they give up talking","Block them from contacting you"],correct:1,why:"Complaints are free lessons to improve."},
{q:"What is the main job of a business owner?",a:["Look busy in front of people","Solve problems profitably, consistently","Own a shop in a good location","Post online every single day"],correct:1,why:"Business is solving profitably, consistently."},
{q:"A product costs 80 to make, sells for 100. Profit margin?",a:["20% margin","25% margin","80% margin","100% margin"],correct:0,why:"20 profit / 100 price = 20%."},
{q:"Price rises from 50 to 65. Percentage increase?",a:["15% increase","30% increase","65% increase","13% increase"],correct:1,why:"15 / 50 = 30%."},
{q:"You invest 1,000 at 10% yearly, compound. After 2 years?",a:["1,200 total","1,210 total","1,100 total","1,020 total"],correct:1,why:"1,000 to 1,100 to 1,210."},
{q:"Next number: 2, 6, 12, 20, 30, ?",a:["36 next","40 next","42 next","44 next"],correct:2,why:"Differences 4,6,8,10,12."},
{q:"If 5 workers build wall in 5 days, 10 workers take?",a:["10 days total","5 days total","2.5 days total","1 day total"],correct:2,why:"Double workers, half time."},
{q:"A shop discounts 200 by 25%, then adds 10% tax. Final?",a:["165 final","160 final","170 final","150 final"],correct:0,why:"200 to 150, plus 15 tax = 165."},
{q:"Which is bigger: 0.9 or 0.99?",a:["0.9 is bigger","0.99 is bigger","Both are equal","Cannot tell at all"],correct:1,why:"0.99 is closer to 1."},
{q:"All Kings are leaders. Some leaders are rich. Therefore?",a:["All Kings are definitely rich","Some Kings may also be rich","No King can ever be rich","All rich people are Kings"],correct:1,why:"It does not prove all Kings are rich."},
{q:"What is 15% of 240?",a:["24 total","30 total","36 total","40 total"],correct:2,why:"10% is 24, 5% is 12, total 36."},
{q:"A business breaks even when?",a:["Sales reach their highest level","Revenue equals its total costs","It has no customers at all","Owner takes a monthly salary"],correct:1,why:"Break-even: revenue = costs."},
{q:"Next: 1, 1, 2, 3, 5, 8, ?",a:["11 next","12 next","13 next","15 next"],correct:2,why:"Add previous two numbers."},
{q:"If today is Wednesday, 100 days later is?",a:["Friday then","Thursday then","Saturday then","Monday then"],correct:0,why:"100 mod 7 = 2, Wednesday + 2 = Friday."},
{q:"You buy at 40, sell at 50. Markup percentage?",a:["10% markup","20% markup","25% markup","50% markup"],correct:2,why:"10 / 40 = 25%."},
{q:"Which word does not belong: Profit, Revenue, Loss, Banana?",a:["Profit word","Revenue word","Loss word","Banana word"],correct:3,why:"Others are business terms."},
{q:"A clock shows 3:15. Angle between hands?",a:["0 degrees","7.5 degrees","15 degrees","30 degrees"],correct:1,why:"Hour hand moves past 3."},
{q:"If x + x + x = 30, and x + y = 15, y = ?",a:["5 value","10 value","15 value","0 value"],correct:0,why:"x=10, so y=5."},
{q:"What comes next: A, C, F, J, O, ?",a:["S letter","T letter","U letter","V letter"],correct:2,why:"Gaps increase 2,3,4,5,6."},
{q:"A car travels 60 km in 45 minutes. Speed km/h?",a:["60 km/h","75 km/h","80 km/h","90 km/h"],correct:2,why:"60 / 0.75 = 80."},
{q:"Which is safest first step with extra money and expensive debt?",a:["Buy luxury items for yourself","Pay down the expensive debt","Lend money to your friends","Gamble hoping to win more"],correct:1,why:"Expensive debt grows fast."},
{q:"Odd one out: 2, 3, 5, 7, 9, 11",a:["3 number","7 number","9 number","11 number"],correct:2,why:"9 is not prime."},
{q:"Next: 3, 9, 27, 81, ?",a:["162 next","243 next","324 next","729 next"],correct:1,why:"Multiply by 3 each time."},
{q:"A father is 36, son is 6. In how many years father 3x son age?",a:["6 years","9 years","12 years","15 years"],correct:1,why:"In 9 years: 45 and 15."},
{q:"What is 999 x 999?",a:["998001 total","999000 total","990099 total","989001 total"],correct:0,why:"(1000-1) squared = 998001."},
{q:"Sequence: 100, 99, 97, 94, 90, ?",a:["87 next","86 next","85 next","84 next"],correct:2,why:"Subtract 1,2,3,4,5."},
{q:"If 3 cats catch 3 rats in 3 minutes, 100 cats catch 100 rats in?",a:["100 minutes","3 minutes","30 minutes","1 minute"],correct:1,why:"Each cat catches 1 in 3 minutes."},
{q:"Which number is both square and cube: 16, 36, 64, 81?",a:["16 number","36 number","64 number","81 number"],correct:2,why:"64 = 8 squared and 4 cubed."},
{q:"A rope cut into 2 pieces, one 3x other, total 48. Longer piece?",a:["12 length","24 length","36 length","40 length"],correct:2,why:"12 + 36 = 48."},
{q:"Next letters: O, T, T, F, F, S, S, ?",a:["E letter","N letter","T letter","O letter"],correct:0,why:"One Two Three Four Five Six Seven Eight."},
{q:"What is half of 2 + 2?",a:["2 total","3 total","4 total","1 total"],correct:1,why:"Half of 2 is 1, plus 2 = 3."},
{q:"Business profit margin 20%, revenue 250,000. Profit?",a:["20,000 total","25,000 total","50,000 total","200,000 total"],correct:2,why:"20% of 250,000 = 50,000."},
{q:"If A > B, B > C, C > D, which is smallest?",a:["A smallest","B smallest","C smallest","D smallest"],correct:3,why:"D is below all."},
{q:"How many months have 28 days?",a:["1 month","2 months","6 months","12 months"],correct:3,why:"Every month has at least 28 days."},
{q:"Next: 1, 4, 9, 16, 25, ?",a:["30 next","32 next","36 next","49 next"],correct:2,why:"Square numbers."},
{q:"You have 17 sheep, all but 9 run away. Left?",a:["8 sheep","9 sheep","17 sheep","0 sheep"],correct:1,why:"All but 9 means 9 remain."},
{q:"What is 7 + 7 / 7 + 7 x 7 - 7?",a:["50 total","56 total","0 total","49 total"],correct:0,why:"7+1+49-7=50."},
{q:"A bat and ball cost 110. Bat costs 100 more than ball. Ball?",a:["10 total","5 total","15 total","100 total"],correct:1,why:"Ball 5, bat 105, total 110."},
{q:"Which planet is known as Red Planet?",a:["Venus planet","Mars planet","Jupiter planet","Mercury planet"],correct:1,why:"Mars is the Red Planet."},
{q:"Water chemical symbol?",a:["CO2 symbol","O2 symbol","H2O symbol","NaCl symbol"],correct:2,why:"H2O is water."},
{q:"Next: Z, X, U, Q, L, ?",a:["F letter","G letter","E letter","H letter"],correct:0,why:"Gaps back 2,3,4,5,6."},
{q:"If you rearrange LISTEN, you get?",a:["SILENT word","ENLIST word","TINSEL word","NOTHING word"],correct:0,why:"LISTEN anagrams to SILENT."},
{q:"Next: 2, 3, 5, 9, 17, 33, ?",a:["49 next","57 next","65 next","66 next"],correct:2,why:"Double minus 1 each time."},
{q:"A man has 53 socks: 21 blue, 15 black, 17 red. In dark, socks to guarantee a pair?",a:["2 socks","3 socks","4 socks","21 socks"],correct:2,why:"4 socks, 3 colours, one pair guaranteed."},
{q:"What is 1/2 + 1/3 + 1/6?",a:["1 total","5/6 total","2/3 total","1.5 total"],correct:0,why:"3/6+2/6+1/6=1."},
{q:"Sequence: 8, 5, 4, 9, 1, 7, 6, 3, 2, 0. This is numbers sorted by?",a:["Their size from small to large","English spelling alphabetically here","Odd and even numbers alternating","Prime numbers before other numbers"],correct:1,why:"Eight, Five, Four, Nine, One..."},
{q:"If 5 machines make 5 items in 5 minutes, 100 machines make 100 items in?",a:["100 minutes","5 minutes","20 minutes","1 minute"],correct:1,why:"Each machine makes 1 in 5 minutes."},
{q:"Which is heavier: 1kg steel or 1kg feathers?",a:["Steel is heavier than feathers","Feathers are heavier than steel","Both have exactly same weight","Depends on colour of feathers"],correct:2,why:"Both 1kg."},
{q:"Next: 1, 11, 21, 1211, 111221, ?",a:["312211 next","1112221 next","122111 next","321121 next"],correct:0,why:"Look-and-say sequence."},
{q:"A snail climbs 3m day, slips 2m night, wall 10m. Days to top?",a:["10 days","8 days","7 days","5 days"],correct:1,why:"Day 8 reaches 10 before slipping."},
{q:"What number, when spelled, has letters equal to itself?",a:["Two number","Three number","Four number","Five number"],correct:2,why:"FOUR has 4 letters."},
{q:"If yesterday was tomorrow, today would be Friday. Actual today?",a:["Wednesday today","Thursday today","Friday today","Sunday today"],correct:0,why:"Logic puzzle answer: Wednesday."},
{q:"How many triangles in a square cut by both diagonals?",a:["4 triangles","6 triangles","8 triangles","10 triangles"],correct:2,why:"4 small + 4 half-square triangles."},
{q:"Next prime after 97?",a:["99 prime","101 prime","103 prime","107 prime"],correct:1,why:"101 is next prime."},
{q:"A book costs 100 plus half its price. Price?",a:["150 price","200 price","100 price","50 price"],correct:1,why:"200 = 100 + 100."},
{q:"Which word is spelled incorrectly in every dictionary?",a:["Wrong word","Incorrectly word","Dictionary word","Every word"],correct:1,why:"The word incorrectly."},
{q:"If you have 3 apples and take away 2, how many do you have?",a:["1 apple","2 apples","3 apples","0 apples"],correct:1,why:"You took 2, you have 2."},
{q:"Next: 4, 9, 16, 25, 36, 49, 64, ?",a:["72 next","81 next","100 next","121 next"],correct:1,why:"Squares: 9 squared = 81."},
{q:"A farmer has 17 cows, all but 9 die. Left alive?",a:["8 cows","9 cows","17 cows","0 cows"],correct:1,why:"All but 9 means 9 live."},
{q:"What is 0.1 + 0.2 in exact maths?",a:["0.3 total","0.21 total","0.12 total","3 total"],correct:0,why:"0.1+0.2=0.3."},
{q:"Two fathers and two sons catch 3 fish, each gets 1. How?",a:["It is completely impossible here","Grandfather, father and son together","One fish was split between them","They lied about catching fish"],correct:1,why:"Father is both son and father."},
{q:"FINAL: Next: 1, 2, 6, 24, 120, ?",a:["240 next","360 next","720 next","600 next"],correct:2,why:"Multiply by 2,3,4,5,6."}
];
var qi=0,qs=0,answered=false,quizTimer=null,quizTimeLeft=20,quizStarted=false,savedScore=0,autoNextTimer=null;
var moneraLives=3,moneraCorrect=0,moneraRunQuestions=[];
function moneraLevel(i){return i<25?"EASY":i<50?"MEDIUM":i<75?"HARD":"INSANE";}
function moneraTime(i){return i<25?10:i<50?12:i<75?15:20;}
function moneraShuffleLevels(){for(var s=0;s<100;s+=25){for(var i=s+24;i>s;i--){var j=s+Math.floor(Math.random()*(i-s+1));var t=questions[i];questions[i]=questions[j];questions[j]=t;}}}
function moneraQuizVersion(){var s=JSON.stringify(questions);var h=0;for(var i=0;i<s.length;i++){h=((h<<5)-h+s.charCodeAt(i))|0;}return "qv"+h+"_"+questions.length;}
var quizVersion=moneraQuizVersion();
try{var sp=JSON.parse(localStorage.getItem("moneraQuiz")||"{}");if(typeof sp.qi==="number")qi=sp.qi;if(typeof sp.qs==="number")qs=sp.qs;if(typeof sp.savedScore==="number")savedScore=sp.savedScore;if(typeof sp.lives==="number")moneraLives=sp.lives;if(typeof sp.correct==="number")moneraCorrect=sp.correct;if(qi>=questions.length)qi=0;}catch(e){}
function saveQuiz(){localStorage.setItem("moneraQuiz",JSON.stringify({qi:qi,qs:qs,savedScore:savedScore,lives:moneraLives,correct:moneraCorrect,qv:quizVersion}))}
saveQuiz();
function startQuizNow(){
if(!moneraUser || !moneraUser.name){alert('Enter Name + Email first 👑 Your score must save to leaderboard.');document.getElementById('moneraRegister').scrollIntoView({behavior:'smooth'});return;}
var today=new Date().toDateString();
if(qi===0 && localStorage.getItem('monera_attempt')===today && !location.search.includes('kingtest')){alert('⛔ 1 attempt per day. Come back tomorrow King/Queen 👑');return;}
if(qi===0){moneraShuffleLevels();localStorage.setItem('monera_attempt',today);moneraLives=3;moneraCorrect=0;qs=0;savedScore=0;saveQuiz();}
quizStarted=true;
document.getElementById('quizStartBox').style.display='none';
document.getElementById('quizPlayBox').style.display='block';
if(qi>0||qs>0){ document.getElementById('feedback').textContent="Welcome back 👑 — Continuing at Q"+(qi+1)+" • Score: "+qs; }
renderQuizOnly();
}
function renderQuizOnly(){
if(!quizStarted) return;
if(qi>=questions.length){moneraFinishQuiz();return;}var q=questions[qi];
document.getElementById('questionCount').textContent=moneraLevel(qi)+" • QUESTION "+(qi+1)+" OF "+questions.length;
document.getElementById('scoreText').textContent="❤️".repeat(moneraLives)+" • CORRECT: "+moneraCorrect;
document.getElementById('questionText').textContent=q.q;
document.getElementById('answerList').innerHTML=q.a.map((x,i)=>'<button class="answer" onclick="answerQuiz('+i+')">'+esc(x)+'</button>').join("");
document.getElementById('feedback').textContent="Choose the answer you think is correct.";
answered=false;
startQuizTimer();
}
function startQuizTimer(){
clearInterval(quizTimer);quizTimeLeft=moneraTime(qi);updateQuizBar();
quizTimer=setInterval(()=>{
quizTimeLeft--;updateQuizBar();
if(quizTimeLeft<=0){
clearInterval(quizTimer);
if(!answered){
answered=true;var q=questions[qi];moneraLives--;saveQuiz();
document.getElementById('feedback').textContent="⏱ Time up! Lives left: "+moneraLives;
document.getElementById('scoreText').textContent="❤️".repeat(Math.max(0,moneraLives))+" • CORRECT: "+moneraCorrect;
document.querySelectorAll('#answerList .answer').forEach((b,i)=>{if(i===q.correct)b.classList.add("correct");b.disabled=true;});
setTimeout(()=>{ if(!quizStarted) return; if(moneraLives<=0){qi=questions.length;saveQuiz();renderQuizOnly();return;} qi++;saveQuiz();renderQuizOnly();},900);}
}
},1000);
}
function updateQuizBar(){var b=document.getElementById('quizBar');if(b)b.style.width=(quizTimeLeft/moneraTime(qi)*100)+'%';var t=document.getElementById('timeText');if(t)t.textContent=quizTimeLeft;}
function answerQuiz(n){
if(answered)return;answered=true;clearInterval(quizTimer);clearTimeout(autoNextTimer);
var q=questions[qi];var btns=document.querySelectorAll('#answerList .answer');
btns.forEach((b,i)=>{b.disabled=true;if(i===q.correct)b.classList.add("correct");else if(i===n)b.classList.add("wrong")});
if(n===q.correct){qs+=10;moneraCorrect++;}else{moneraLives--;}
document.getElementById('feedback').innerHTML=(n===q.correct?"✅ <b>Correct!</b> ":"❌ <b>Wrong.</b> Correct answer: <b>"+esc(q.a[q.correct])+"</b> ")+"<br>💡 "+esc(q.why||"")+"<br>❤️ Lives left: "+moneraLives;
document.getElementById('scoreText').textContent="❤️".repeat(Math.max(0,moneraLives))+" • CORRECT: "+moneraCorrect;
saveQuiz();
autoNextTimer=setTimeout(function(){
if(!quizStarted) return;
if(moneraLives<=0){qi=questions.length;saveQuiz();renderQuizOnly();return;}
qi++;saveQuiz();renderQuizOnly();
},1200);
}
var pauseBtn=null; // NO PAUSE in $1000 challenge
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
document.addEventListener('visibilitychange',function(){ if(document.hidden && quizStarted && qs>savedScore && !isSaving){ moneraSaveDelta(qs,true); saveQuiz(); } if(!document.hidden){ loadSupabaseBoard(); } });
var finBtn=null; // NO EARLY FINISH in $1000 challenge
if(finBtn){ finBtn.addEventListener('click',async function(){
if(isSaving) return;
clearInterval(quizTimer); clearTimeout(autoNextTimer);
var ok=await moneraSaveDelta(qs,false);
if(ok){showToast("🏆 Saved! Total this run: "+qs+" points");qi=0;qs=0;savedScore=0;saveQuiz();quizStarted=false;document.getElementById('quizStartBox').style.display='block';document.getElementById('quizPlayBox').style.display='none';document.getElementById('leaderboardSection').scrollIntoView({behavior:'smooth'});}
});}
if(!localStorage.getItem('monera_challenge_v2')){localStorage.removeItem('monera_pending');localStorage.removeItem('moneraBoardPoints');localStorage.removeItem('moneraWithdrawnPoints');localStorage.removeItem('moneraQuiz');localStorage.removeItem('monera_fast');localStorage.removeItem('monera_tab');moneraFast=0;moneraTab=0;qi=0;qs=0;savedScore=0;moneraLives=3;moneraCorrect=0;localStorage.setItem('monera_challenge_v2','1');}
applyFilter();moneraShowUser();ensureLiveBar();loadSupabaseBoard();
syncPending();
// LIVE ONLY: auto-update every 10 seconds for readers too
setInterval(function(){ if(!document.hidden){ loadSupabaseBoard(); } updateLiveTime(); },10000);
setInterval(updateLiveTime,1000);
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('questionCount').textContent=moneraLevel(qi)+" • QUESTION "+(qi+1)+" OF "+questions.length;
document.getElementById('scoreText').textContent="❤️".repeat(moneraLives)+" • CORRECT: "+moneraCorrect;
document.getElementById('questionText').textContent= qi>0 ? "Press Start Quiz to continue at Q"+(qi+1)+" 👑" : "Press Start Quiz when you are ready 👑";
document.getElementById('answerList').innerHTML="";
document.getElementById('feedback').textContent= qi>0 ? "Paused at Q"+(qi+1)+" • Score: "+qs+" • Nothing will move until you press Start." : "Nothing will move until you press Start.";
document.getElementById('timeText').textContent="10";
document.getElementById('quizBar').style.width="100%";
homePage.style.display="block";reader.classList.remove("show");
window.addEventListener('online',function(){ syncPending(); loadSupabaseBoard(); });
window.addEventListener('scroll',function(){var d=document.documentElement;var p=d.scrollHeight-innerHeight;var bar=document.getElementById('readingProgress');if(bar)bar.style.width=(p>0?scrollY/p*100:0)+"%"});
// ===== MONERA REWARDS LIVE - ADD ONLY =====
var moneraRewardPoints = 0;
var moneraBoardPoints = Number(localStorage.getItem("moneraBoardPoints") || 0);
var moneraWithdrawnPoints = Number(localStorage.getItem("moneraWithdrawnPoints") || 0);
var moneraSyncingRewards = false;

function moneraDrawRewards(){return; // OLD REWARDS OFF - $1000 CHALLENGE ONLY
  var unsaved = Math.max(0, (Number(qs)||0) - (Number(savedScore)||0));
  moneraRewardPoints = Math.max(0, (Number(moneraBoardPoints)||0) + unsaved - (Number(moneraWithdrawnPoints)||0));
  document.querySelectorAll('[id="cashBalance"]').forEach(function(c){c.textContent="$"+(moneraRewardPoints/1000).toFixed(2);});
  document.querySelectorAll('[id="pointsBalance"]').forEach(function(p){p.textContent=moneraRewardPoints.toLocaleString()+" points";});
  var ranks=[
    {min:0,name:"🌱 Beginner",next:100,nextName:"⚔️ Competitor"},
    {min:100,name:"⚔️ Competitor",next:1000,nextName:"🛡️ Warrior"},
    {min:1000,name:"🛡️ Warrior",next:10000,nextName:"👑 King/Queen"},
    {min:10000,name:"👑 King/Queen",next:100000,nextName:"🏆 Legend"},
    {min:100000,name:"🏆 Legend",next:0,nextName:""}
  ];
  var r=ranks[0];
  for(var i=0;i<ranks.length;i++){ if(moneraRewardPoints>=ranks[i].min) r=ranks[i]; }
  var rt=document.getElementById("rankText"); if(rt) rt.textContent=r.name;
  var nr=document.getElementById("nextRankText");
  var bar=document.getElementById("rankProgress");
  if(r.next){
    var left=r.next-moneraRewardPoints;
    if(nr) nr.textContent=left.toLocaleString()+" points to "+r.nextName+" at "+r.next.toLocaleString();
    if(bar) bar.style.width=Math.min(100,Math.max(0,(moneraRewardPoints-r.min)/(r.next-r.min)*100))+"%";
  }else{
    if(nr) nr.textContent="Highest rank 👑 Legend pool up to $100,000";
    if(bar) bar.style.width="100%";
  }
  var wc=document.getElementById("weeklyCountdown");
  if(wc){
    var now=new Date(), end=new Date(now);
    end.setDate(now.getDate()+((7-now.getDay())%7));
    end.setHours(23,59,59,999);
    var ms=end-now;
    var d=Math.floor(ms/86400000),h=Math.floor(ms%86400000/3600000),m=Math.floor(ms%3600000/60000),s=Math.floor(ms%60000/1000);
    wc.textContent="⏰ Weekly pools end in: "+d+"d "+h+"h "+m+"m "+s+"s";
  }
}
async function moneraSyncRewards(){
  if(moneraSyncingRewards || !supabaseClient || !moneraUser || !moneraUser.email){ moneraDrawRewards(); return; }
  moneraSyncingRewards = true;
  try{
        var res = await supabaseClient.from('leaderboard').select('total_score').eq('email',moneraUser.email).order('total_score',{ascending:false}).limit(1);
    if(res.data && res.data[0]){
      moneraBoardPoints = Number(res.data[0].total_score || 0);
      localStorage.setItem("moneraBoardPoints", moneraBoardPoints);
    }
  }catch(e){}
  moneraSyncingRewards = false;
  moneraDrawRewards();
}
setInterval(moneraDrawRewards, 300);
setInterval(moneraSyncRewards, 10000);
moneraSyncRewards();

function requestWithdrawal(){alert('Old rewards closed. New prize: Answer 100/100 to win $1000 👑');return;
  var status=document.getElementById("withdrawStatus");
  var name=document.getElementById("withdrawName").value.trim();
  var phone=document.getElementById("withdrawPhone").value.trim();
  var method=document.getElementById("withdrawMethod").value.trim();
  moneraDrawRewards();
  if(moneraRewardPoints < 100000){
    status.textContent="You need 100,000 points ($100) to withdraw. You have "+moneraRewardPoints.toLocaleString()+" points ($"+(moneraRewardPoints/1000).toFixed(2)+").";
    return;
  }
  if(!name || !phone || !method){
    status.textContent="Enter name, phone/payment number, and payment method.";
    return;
  }
  var requests=[];
  try{ requests=JSON.parse(localStorage.getItem("moneraWithdrawals")||"[]"); }catch(e){}
  requests.push({name:name,phone:phone,method:method,email:moneraUser?moneraUser.email:"",points:100000,amount:100,date:new Date().toISOString(),status:"pending"});
  localStorage.setItem("moneraWithdrawals", JSON.stringify(requests));
  moneraWithdrawnPoints += 100000;
  localStorage.setItem("moneraWithdrawnPoints", moneraWithdrawnPoints);
  moneraDrawRewards();
  status.textContent="Withdrawal request submitted for verification: $100";
  showToast("Withdrawal $100 submitted 👑");
}
// ===== END MONERA REWARDS LIVE =====
async function moneraFinishQuiz(){
  clearInterval(quizTimer);clearTimeout(autoNextTimer);quizStarted=false;
  var finalCorrect=moneraCorrect;
  var won=(finalCorrect>=100);
  await moneraSaveDelta(qs,false);
  qi=0;qs=0;savedScore=0;saveQuiz();
  document.getElementById('quizStartBox').style.display='block';
  document.getElementById('quizPlayBox').style.display='none';
  document.getElementById('questionCount').textContent="QUESTION 1 OF 100";
  document.getElementById('scoreText').textContent="❤️❤️❤️ • CORRECT: 0";
  document.getElementById('questionText').textContent=won?"🏆 100/100! YOU WIN $1000! Contact MONÉRA for verification 👑":"Run ended 👑 You got "+finalCorrect+"/100 correct";
  document.getElementById('answerList').innerHTML="";
  document.getElementById('feedback').textContent=won?"Winner verification: we check tab switches, fast answers and account.":"Come back tomorrow for your next attempt. Share your score and challenge friends!";
  showToast(won?"🏆 $1000 WINNER!":"👑 "+finalCorrect+"/100 correct");
  var lb=document.getElementById('leaderboardSection');if(lb)lb.scrollIntoView({behavior:'smooth'});
}
// ===== END STOP AT FINISH =====

// ===== FIX ARTICLE - FULL, NO CHAPTERS =====
function openArticle(index){
const a=articles[index];const next=articles[(index+1)%articles.length];
document.title=a.title+' | MONÉRA';var md=document.querySelector('meta[name="description"]');if(md)md.content=a.description||'';var cn=document.querySelector('link[rel="canonical"]');if(cn)cn.href='https://www.moneraking.com/?article='+slugify(a.title);
homePage.style.display="none";document.querySelectorAll('.static-page').forEach(p=>p.classList.remove('show'));reader.classList.add("show");
let paras=String(a.content||"").split(/\|\||\n\s*\n/).map(x=>x.trim()).filter(Boolean);
let words=paras.join(" ").split(/\s+/).filter(Boolean).length;
let mins=Math.max(1,Math.round(words/200));
let html=paras.map(function(p){
 if(p.startsWith("## "))return '<h2 style="font-size:26px;margin:38px 0 14px">'+esc(p.slice(3))+'</h2>';
 return '<p style="font-size:17px;line-height:1.85;margin:0 0 20px">'+esc(p)+'</p>';
}).join("");
document.getElementById("readerContent").innerHTML=`<section class="article-hero"><img src="${esc(a.image)}" onerror="this.src='${fallback}'"><div class="article-hero-content"><div class="eyebrow">✦ ${esc(a.category).toUpperCase()}</div><h1>${esc(a.title)}</h1><p class="article-subtitle">${esc(a.description)}</p><div class="article-details"><span>◷ ${mins} min read · ${words.toLocaleString()} words</span><span>By ${esc(a.author)}</span></div></div></section><div class="reading-layout"><main class="article-main">${html}</main></div>`;
document.getElementById("nextArticle").innerHTML=`<div class="next-story" onclick="openArticle(${articles.indexOf(next)})"><img src="${esc(next.image)}" onerror="this.src='${fallback}'"><div><h3>${esc(next.title)}</h3><p>Continue discovering ↗</p></div></div>`;
const sb=document.getElementById("readerSave");sb.textContent=saved.has(index)?"♥ Saved":"♡ Save";
sb.onclick=()=>{if(saved.has(index))saved.delete(index);else saved.add(index);saveAll();sb.textContent=saved.has(index)?"♥ Saved":"♡ Save";render(currentArticles)};
window.scrollTo({top:0});
}
// ===== MONERA ANTI-CHEAT =====
var moneraQStart=0;
var moneraFast=Number(localStorage.getItem('monera_fast')||0);
var moneraTab=Number(localStorage.getItem('monera_tab')||0);

// 1. Shuffle answers every time (correct answer moves)
var _renderQuizOnly = renderQuizOnly;
renderQuizOnly = function(){
  _renderQuizOnly();
  moneraQStart = Date.now();
  var list = document.getElementById('answerList');
  if(!list) return;
  var btns = Array.from(list.children);
  for(var i=btns.length-1;i>0;i--){
    var j = Math.floor(Math.random()*(i+1));
    var t = btns[i]; btns[i]=btns[j]; btns[j]=t;
  }
  btns.forEach(function(b){ list.appendChild(b); });
};

// 2. Detect too-fast correct answers (AI / script)
var _answerQuiz = answerQuiz;
answerQuiz = function(n){
  var secs = (Date.now()-moneraQStart)/1000;
  if(questions[qi] && n===questions[qi].correct && secs < 2){
    moneraFast++;
    try{localStorage.setItem('monera_fast', moneraFast);}catch(e){}
    if(moneraFast>=5) showToast('⚠️ Fast answers flagged for prize check');
  }
  _answerQuiz(n);
};

// 3. Block copy question (cannot copy to AI)
document.addEventListener('copy', function(e){
  if(quizStarted){ e.preventDefault(); showToast('Copy blocked during quiz 👑'); }
});
document.addEventListener('contextmenu', function(e){
  if(quizStarted && e.target.closest('#quizPanel')) e.preventDefault();
});

// 4. Detect tab switching
document.addEventListener('visibilitychange', function(){
  if(document.hidden && quizStarted){
    moneraTab++;
    try{localStorage.setItem('monera_tab', moneraTab);}catch(e){}
    clearInterval(quizTimer);clearTimeout(autoNextTimer);
    moneraLives=0;qi=questions.length;saveQuiz();renderQuizOnly();
  }
});
// ===== END ANTI-CHEAT =====
// ===== SEND FLAGS TO SUPABASE =====
async function moneraSyncFlags(){
  if(!supabaseClient || !moneraUser || !moneraUser.email) return;
  try{
    await supabaseClient.from('leaderboard')
      .update({fast_flags: moneraFast, tab_flags: moneraTab})
      .eq('email', moneraUser.email);
  }catch(e){}
}
setInterval(moneraSyncFlags, 10000);
document.addEventListener('visibilitychange', function(){
  if(!document.hidden) setTimeout(moneraSyncFlags, 500);
});
// ===== END FLAGS =====
function paintYouRank(){var el=document.getElementById("pointsBalance");if(!el)return;var p=parseInt((el.textContent||"0").replace(/[^0-9]/g,""))||0;var idx=p>=100000?4:p>=10000?3:p>=1000?2:p>=100?1:0;document.querySelectorAll(".rank-row").forEach(function(row,i){row.classList.toggle("you",i===idx);var em=row.querySelector("em");if(i===idx&&!em){em=document.createElement("em");em.textContent="YOU";row.querySelector("span").appendChild(em);}if(i!==idx&&em)em.remove();});}
paintYouRank();setInterval(paintYouRank,1000);
// ===== GOOGLE ARTICLE LINKS =====
function slugify(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}

var _openArticle=openArticle;
openArticle=function(i){
  _openArticle(i);
  var a=articles[i], slug=slugify(a.title);
  history.pushState({article:slug},'', '/?article='+slug);
  document.title=a.title+' | MONÉRA';
  var m=document.querySelector('meta[name="description"]');
  if(m)m.setAttribute('content',a.description);
};

var _showHome=showHome;
showHome=function(){
  _showHome();
  history.pushState({},'','/');
  document.title='MONÉRA';
};

var _render=render;
render=function(list){
  _render(list);
  document.querySelectorAll('.article-card').forEach(function(card,i){
    var a=list[i]; if(!a)return;
    var link=document.createElement('a');
    link.href='/?article='+slugify(a.title);
    link.textContent=a.title;
    link.style.cssText='position:absolute;opacity:0;pointer-events:none';
    card.style.position='relative';
    card.appendChild(link);
  });
};
applyFilter();

// Open article if link has ?article=
(function(){
  var slug=new URLSearchParams(location.search).get('article');
  if(!slug)return;
  var i=articles.findIndex(a=>slugify(a.title)===slug);
  if(i>=0)openArticle(i);
})();

window.addEventListener('popstate',function(){
  var slug=new URLSearchParams(location.search).get('article');
  if(!slug){_showHome();return;}
  var i=articles.findIndex(a=>slugify(a.title)===slug);
  if(i>=0)_openArticle(i);
});
// NEWEST FIRST
var _newI=articles.findIndex(a=>a.title==='Have A Plan');
if(_newI>0)articles.unshift(articles.splice(_newI,1)[0]);
applyFilter();
// FIX CANONICAL ONLY
function moneraCanonical(u){var c=document.querySelector('link[rel="canonical"]');if(c)c.setAttribute('href',u);var o=document.querySelector('meta[property="og:url"]');if(o)o.setAttribute('content',u);}
var _openArticle2=openArticle;
openArticle=function(i){_openArticle2(i);moneraCanonical('https://www.moneraking.com/?article='+slugify(articles[i].title));};
var _showHome2=showHome;
showHome=function(){_showHome2();moneraCanonical('https://www.moneraking.com/');};
(function(){var s=new URLSearchParams(location.search).get('article');if(s)moneraCanonical('https://www.moneraking.com/?article='+s);})();
// ===== MONERA QUICK =====
(function(){
var st=document.createElement('style');
st.textContent=`
#quickRow{scrollbar-width:none;cursor:grab}
#quickRow::-webkit-scrollbar{display:none}
#quickRow:active{cursor:grabbing}
.quick-card{transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s}
.quick-card:hover{transform:translateY(-8px) scale(1.015);box-shadow:0 24px 50px rgba(0,0,0,.5),0 0 0 1px rgba(255,215,0,.45)}
.quick-btn{width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);backdrop-filter:blur(12px);color:#fff;font-size:20px;cursor:pointer;transition:.25s}
.quick-btn:hover{background:#ffd700;color:#111;border-color:#ffd700}
`;
document.head.appendChild(st);

var sec=document.createElement('section');
sec.className='section';sec.id='moneraQuick';
sec.innerHTML=`
<div style="position:relative;border-radius:28px;padding:28px 22px 8px;overflow:hidden;background:radial-gradient(600px 300px at 15% 0%,rgba(0,180,255,.22),transparent 60%),radial-gradient(600px 300px at 90% 10%,rgba(255,190,0,.20),transparent 60%),linear-gradient(160deg,rgba(255,255,255,.07),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.12);backdrop-filter:blur(16px)">
<div style="display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;margin-bottom:20px">
<div>
<div style="display:inline-flex;gap:7px;align-items:center;background:rgba(255,215,0,.14);border:1px solid rgba(255,215,0,.35);color:#ffd700;font-size:11px;font-weight:900;letter-spacing:1.6px;padding:7px 13px;border-radius:999px">⚡ LIVE BRIEFING · 30 SEC</div>
<h2 style="margin:12px 0 6px;font-size:clamp(30px,5vw,44px);letter-spacing:-1px;line-height:1">MONÉRA <span style="background:linear-gradient(90deg,#ffd700,#ff9d00,#7fd4ff);-webkit-background-clip:text;background-clip:text;color:transparent">Quick</span></h2>
<p style="margin:0;color:#aebdd2">Drag, swipe, or use arrows. Conclusion first.</p>
</div>
<div style="display:flex;gap:10px">
<button class="quick-btn" id="quickPrev">←</button>
<button class="quick-btn" id="quickNext">→</button>
</div>
</div>
<div id="quickRow" style="display:flex;gap:16px;overflow-x:auto;padding:4px 2px 22px;scroll-snap-type:x mandatory;scroll-behavior:smooth"></div>
<div style="height:4px;background:rgba(255,255,255,.10);border-radius:99px;margin:0 2px 18px;overflow:hidden"><div id="quickBar" style="height:100%;width:12%;background:linear-gradient(90deg,#ffd700,#7fd4ff);border-radius:99px;transition:width .2s"></div></div>
</div>`;

var art=document.getElementById('articles');
art.parentNode.insertBefore(sec,art);
var row=document.getElementById('quickRow');

articles.slice(0,12).forEach(function(a){
var idx=articles.indexOf(a);
var paras=String(a.content||'').split('||').map(function(x){return x.trim()}).filter(Boolean);
var concl=paras[paras.length-1]||a.description;
if(concl.length>150)concl=concl.slice(0,147)+'...';
var c=document.createElement('article');
c.className='quick-card';
c.style.cssText='flex:0 0 min(82vw,320px);scroll-snap-align:start;background:linear-gradient(165deg,rgba(255,255,255,.09),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.13);border-radius:24px;overflow:hidden;cursor:pointer;backdrop-filter:blur(14px)';
c.innerHTML=`
<div style="position:relative;height:150px">
<img src="${esc(a.image)}" onerror="this.style.display='none'" style="width:100%;height:100%;object-fit:cover;display:block">
<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05),rgba(5,8,18,.94))"></div>
<span style="position:absolute;top:14px;left:14px;background:rgba(10,14,28,.55);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.2);color:#fff;font-size:11px;font-weight:900;letter-spacing:1px;padding:7px 11px;border-radius:999px">⚡ ${esc(a.category).toUpperCase()}</span>
<span style="position:absolute;right:14px;bottom:14px;color:#ffd700;font-size:12px;font-weight:900">30 SEC</span>
</div>
<div style="padding:20px">
<h3 style="margin:0 0 9px;font-size:21px;line-height:1.25;letter-spacing:-.4px">${esc(a.title)}</h3>
<p style="color:#aebdd2;font-size:14px;line-height:1.65;margin:0 0 15px">${esc(a.description)}</p>
<div style="background:rgba(127,212,255,.09);border:1px solid rgba(127,212,255,.18);border-radius:16px;padding:14px">
<div style="color:#7fd4ff;font-size:11px;font-weight:900;letter-spacing:1.4px;margin-bottom:6px">CONCLUSION</div>
<p style="font-size:14px;line-height:1.65;margin:0">${esc(concl)}</p>
</div>
<div style="margin-top:17px;color:#ffd700;font-weight:900;font-size:14px">Read full article <span style="float:right">→</span></div>
</div>`;
c.onclick=function(){openArticle(idx)};
row.appendChild(c);
});

// arrows
document.getElementById('quickNext').onclick=function(){row.scrollBy({left:340,behavior:'smooth'})};
document.getElementById('quickPrev').onclick=function(){row.scrollBy({left:-340,behavior:'smooth'})};

// mouse drag scroll
var down=false,startX=0,startL=0,moved=false;
row.addEventListener('pointerdown',function(e){down=true;moved=false;startX=e.clientX;startL=row.scrollLeft});
window.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-startX;if(Math.abs(dx)>6)moved=true;row.scrollLeft=startL-dx});
window.addEventListener('pointerup',function(){down=false});
row.addEventListener('click',function(e){if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);

// mouse wheel sideways
row.addEventListener('wheel',function(e){if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();row.scrollLeft+=e.deltaY}},{passive:false});

// progress bar
row.addEventListener('scroll',function(){
var max=row.scrollWidth-row.clientWidth;
var p=max>0?(row.scrollLeft/max):0;
document.getElementById('quickBar').style.width=(12+p*88)+'%';
});
})();
// ===== MONERA QUIZ FINAL FIX =====
moneraShuffleLevels=function(){}; // keep Q1-Q100 stable

var _renderFix=renderQuizOnly;
renderQuizOnly=function(){
  _renderFix();
  var list=document.getElementById('answerList');
  if(!list)return;
  // undo anti-cheat shuffle, restore A B C D order
  Array.from(list.children)
    .sort(function(a,b){
      return Number(a.getAttribute('onclick').match(/\d+/)[0])-
             Number(b.getAttribute('onclick').match(/\d+/)[0]);
    })
    .forEach(function(b){list.appendChild(b)});
};

function moneraMarkAnswers(n){
  var q=questions[qi];
  document.querySelectorAll('#answerList .answer').forEach(function(b){
    b.disabled=true;
    var idx=Number(b.getAttribute('onclick').match(/\d+/)[0]);
    if(idx===q.correct)b.classList.add('correct');
    else if(idx===n)b.classList.add('wrong');
  });
  return q;
}
function moneraNextQuestion(){
  autoNextTimer=setTimeout(function(){
    if(!quizStarted)return;
    if(moneraLives<=0){qi=questions.length;saveQuiz();renderQuizOnly();return;}
    qi++;saveQuiz();renderQuizOnly();
  },3800);
}

answerQuiz=function(n){
  if(answered)return;answered=true;
  clearInterval(quizTimer);clearTimeout(autoNextTimer);
  var q=moneraMarkAnswers(n);
  if(n===q.correct){qs+=10;moneraCorrect++;}else{moneraLives--;}
  document.getElementById('feedback').innerHTML=
    (n===q.correct?'✅ <b>Correct!</b> ':'❌ <b>Wrong.</b> Correct: <b>'+esc(q.a[q.correct])+'</b> ')+
    '<br>💡 '+esc(q.why||'')+'<br>❤️ Lives: '+moneraLives;
  document.getElementById('scoreText').textContent=
    '❤️'.repeat(Math.max(0,moneraLives))+' • CORRECT: '+moneraCorrect;
  saveQuiz();moneraNextQuestion();
};

startQuizTimer=function(){
  clearInterval(quizTimer);quizTimeLeft=moneraTime(qi);updateQuizBar();
  quizTimer=setInterval(function(){
    quizTimeLeft--;updateQuizBar();
    if(quizTimeLeft<=0){
      clearInterval(quizTimer);
      if(answered)return;answered=true;
      var q=moneraMarkAnswers(-1);moneraLives--;
      document.getElementById('feedback').innerHTML=
        '⏱ <b>Time up.</b> Correct: <b>'+esc(q.a[q.correct])+'</b><br>💡 '+esc(q.why||'')+'<br>❤️ Lives: '+moneraLives;
      document.getElementById('scoreText').textContent=
        '❤️'.repeat(Math.max(0,moneraLives))+' • CORRECT: '+moneraCorrect;
      saveQuiz();moneraNextQuestion();
    }
  },1000);
};
// ===== END QUIZ FIX =====
