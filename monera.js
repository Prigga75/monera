// ===== MONERA.JS - FIXED PUBLIC - NEW SUPABASE - TABS READY =====
// Lessons are PUBLIC - Login ONLY for Profile, never for reading

var MONERA_SUPABASE_URL = 'https://lssnzaokwxwnybqyinqt.supabase.co';
var MONERA_SUPABASE_KEY = 'sb_publishable_HcHsbZ8CQiRtVp3pHtZ-Gg_eRJXyaHv';
if(typeof window !== 'undefined'){
  window.MONERA_SUPABASE_URL = MONERA_SUPABASE_URL;
  window.MONERA_SUPABASE_KEY = MONERA_SUPABASE_KEY;
}
function moneraGetSupabase(){ return window.supabaseClient || null; }
async function moneraWaitForSupabase(){
  for(var i=0;i<30;i++){
    if(window.supabaseClient) return window.supabaseClient;
    await new Promise(function(r){ setTimeout(r, 100); });
  }
  return window.supabaseClient || null;
}
function moneraGetDeviceId(){
  try{
    var id = localStorage.getItem('monera_device_id');
    if(!id){ id = 'dev_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2,10); localStorage.setItem('monera_device_id', id); }
    return id;
  }catch(e){ return 'dev_unknown'; }
}
function getMoneraUser(){
  try{
    if(localStorage.getItem('monera_logged_out') === '1') return null;
    var raw = localStorage.getItem('monera_user');
    if(!raw) return null;
    return JSON.parse(raw);
  }catch(e){ return null; }
}
function getMoneraLetter(user){
  var name = (user && user.name) ? user.name : '';
  var email = (user && user.email) ? user.email : '';
  if(name) return name.trim().charAt(0).toUpperCase();
  if(email) return email.trim().charAt(0).toUpperCase();
  return 'K';
}
function getMoneraDisplayName(user){
  if(user && user.name) return user.name;
  if(user && user.email) return user.email.split('@')[0];
  return 'King';
}
function moneraSmoothSwitch(fn){
  if(document.startViewTransition) document.startViewTransition(fn);
  else fn();
}
function moneraGetAllAccounts(){
  try{ var raw = localStorage.getItem('monera_accounts'); if(!raw) return []; var arr = JSON.parse(raw); return Array.isArray(arr) ? arr : []; }catch(e){ return []; }
}
function moneraSaveAllAccounts(arr){ try{ localStorage.setItem('monera_accounts', JSON.stringify(arr)); }catch(e){} }
function moneraFindAccount(email){
  var all = moneraGetAllAccounts(); email = email.toLowerCase().trim();
  for(var i=0;i<all.length;i++){ if((all[i].email||'').toLowerCase().trim() === email) return all[i]; }
  return null;
}

// ===== NEW: MONERA NOTIFY SYSTEM - 100% FREE UPDATES =====
function moneraGetNotifyList(){
  try{ var raw = localStorage.getItem('monera_notify_list'); if(!raw) return []; var a = JSON.parse(raw); return Array.isArray(a) ? a : []; }catch(e){ return []; }
}
function moneraSaveNotifyEmail(email, name){
  try{
    email = (email||'').toLowerCase().trim();
    if(!email || !email.includes('@')) return false;
    var list = moneraGetNotifyList();
    var found = false;
    for(var i=0;i<list.length;i++){ if((list[i].email||'').toLowerCase() === email) found = true; }
    if(!found) list.push({email:email, name:name||'', date:Date.now(), notify:true});
    localStorage.setItem('monera_notify_list', JSON.stringify(list));
    try{
      var sb = moneraGetSupabase();
      if(sb) sb.from('monera_notify').upsert({email:email, name:name||'', notify:true}).then(function(){}).catch(function(){});
    }catch(e){}
    if(typeof window !== 'undefined') window.monera_notify_count = list.length;
    return true;
  }catch(e){ return false; }
}
function handleNotifySignup(){
  var inp = document.getElementById('notifyEmail');
  var email = inp ? inp.value.trim().toLowerCase() : '';
  if(!email || !email.includes('@')){ alert('Enter a valid email King 👑'); return; }
  moneraSaveNotifyEmail(email,'');
  var d = document.getElementById('notifyDone'); if(d) d.style.display='block';
  alert('Done King 👑 You will get a message when MONÉRA updates!');
  setTimeout(function(){ if(typeof openSignup === 'function'){ openSignup(); var se=document.getElementById('signupEmail'); if(se) se.value=email; } }, 600);
}
function moneraNotifyNewLesson(lessonName){
  try{
    var list = moneraGetNotifyList();
    if(!list.length){ alert('No notify emails yet King. People need to sign up first.'); return; }
    var emails = list.map(function(x){return x.email;}).join(',');
    var subject = 'New Lesson On MONÉRA 👑 - ' + (lessonName||'');
    var body = 'King 👑 New lesson is live on MONÉRA: ' + (lessonName||'') + '\n\nMONÉRA is 100% FREE. You pay nothing. Go learn it now: ' + window.location.origin + '/lessons.html\n\nMONÉRA is here to save you. Believe the one who gives you free information.\n\n- MONÉRA, Where Money Is Born';
    window.location.href = 'mailto:' + emails + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }catch(e){ alert('Failed to open email King.'); }
}

// ===== NEW: ADMIN ONLY - Only YOU see admin box =====
function isMoneraAdmin(){
  try{
    var u = getMoneraUser();
    if(!u || !u.email) return false;
    return u.email.toLowerCase() === 'monerakingofmoney@gmail.com';
  }catch(e){ return false; }
}
function showAdminBox(){
  if(!isMoneraAdmin()) return;
  var box = document.getElementById('adminBox');
  if(box) box.style.display = 'block';
  try{
    var list = moneraGetNotifyList();
    var c = document.getElementById('adminCount');
    if(c) c.textContent = list.length;
  }catch(e){}
}
function adminSendUpdate(){
  if(!isMoneraAdmin()){ alert('Only Admin King can do this 👑'); return; }
  var name = prompt('What is the NEW lesson name King?');
  if(!name) return;
  moneraNotifyNewLesson(name);
}
if(typeof window !== 'undefined'){
  window.moneraSaveNotifyEmail = moneraSaveNotifyEmail;
  window.moneraGetNotifyList = moneraGetNotifyList;
  window.moneraNotifyNewLesson = moneraNotifyNewLesson;
  window.handleNotifySignup = handleNotifySignup;
  window.isMoneraAdmin = isMoneraAdmin;
  window.showAdminBox = showAdminBox;
  window.adminSendUpdate = adminSendUpdate;
}

async function moneraCheckOneDevice(supabaseUser){
  try{
    var sb = moneraGetSupabase(); if(!sb) return true;
    var myDevice = moneraGetDeviceId(); var saved = '';
    try{ saved = (supabaseUser.user_metadata && supabaseUser.user_metadata.device_id) ? supabaseUser.user_metadata.device_id : ''; }catch(e){}
    if(!saved){ try{ await sb.auth.updateUser({ data: { device_id: myDevice } }); }catch(e){} return true; }
    if(saved === myDevice) return true; return false;
  }catch(e){ return true; }
}
async function moneraLockDeviceToAccount(){
  try{
    var sb = await moneraWaitForSupabase(); if(!sb) return;
    var myDevice = moneraGetDeviceId(); var res = await sb.auth.getUser(); var user = res.data ? res.data.user : null;
    if(!user) return; var saved = (user.user_metadata && user.user_metadata.device_id) ? user.user_metadata.device_id : '';
    if(!saved){ await sb.auth.updateUser({ data: { device_id: myDevice } }); }
  }catch(e){}
}
if(typeof window !== 'undefined') window.moneraLockDeviceToAccount = moneraLockDeviceToAccount;
async function moneraFreeDeviceOnLogout(){
  try{
    var sb = moneraGetSupabase(); if(!sb) return; var myDevice = moneraGetDeviceId();
    var res = await sb.auth.getUser(); var user = res.data ? res.data.user : null;
    if(user && user.user_metadata && user.user_metadata.device_id === myDevice){ await sb.auth.updateUser({ data: { device_id: '' } }); }
  }catch(e){}
}
async function moneraRequireLogin(redirectIfNoLogin){
  if(redirectIfNoLogin === undefined) redirectIfNoLogin = true;
  var sb = await moneraWaitForSupabase();
  if(sb){
    try{
      var res = await sb.auth.getSession(); var session = res.data ? res.data.session : null;
      if(session && session.user){
        try{
          var nm = (session.user.user_metadata && session.user.user_metadata.full_name) ? session.user.user_metadata.full_name : '';
          localStorage.setItem('monera_user', JSON.stringify({email: session.user.email || '', name: nm}));
          localStorage.removeItem('monera_logged_out');
          if(typeof updateHomeForLogin === 'function') updateHomeForLogin();
        }catch(e){}
        var ok = await moneraCheckOneDevice(session.user);
        if(!ok){ if(redirectIfNoLogin) moneraForceToLogin('This account is already used on another phone. Private & Secure - Log out on the other phone first.'); return false; }
        return true;
      }
    }catch(e){}
    if(redirectIfNoLogin) moneraForceToLogin(); return false;
  }
  var u = getMoneraUser();
  if(!u || !u.email){ if(redirectIfNoLogin) moneraForceToLogin(); return false; }
  var acc = moneraFindAccount(u.email);
  if(acc && acc.device_id){ var myDevice = moneraGetDeviceId(); if(acc.device_id !== myDevice){ if(redirectIfNoLogin) moneraForceToLogin('This account is already used on another phone. 1 account = 1 person King 👑'); return false; } }
  return true;
}
if(typeof window !== 'undefined') window.moneraRequireLogin = moneraRequireLogin;
function moneraForceToLogin(msg){
  if(msg) alert(msg);
  var path = window.location.pathname.toLowerCase();
  var isIndex = path === '/' || path.indexOf('index.html') !== -1 || path === '' || path.endsWith('/');
  if(isIndex){ if(typeof openLogin === 'function') setTimeout(openLogin, 300); return; }
  window.location.href = 'index.html?need_login=1';
}
async function moneraCanAccessLesson(){ return true; }
if(typeof window !== 'undefined') window.moneraCanAccessLesson = moneraCanAccessLesson;
function syncAccountButton(){
  var user = getMoneraUser(); var profileBtn = document.getElementById('profileBtn');
  if(profileBtn){ if(user){ profileBtn.textContent = getMoneraLetter(user); profileBtn.classList.add('avatar-mode'); } else{ profileBtn.textContent = 'Join Now'; profileBtn.classList.remove('avatar-mode'); } }
  var btns = document.querySelectorAll('button.join');
  btns.forEach(function(btn){
    if(user){ btn.textContent = getMoneraLetter(user); btn.classList.add('avatar-btn'); btn.style.cssText = 'width:42px;height:42px;border-radius:50%;background:#ffca28;color:#000;font-weight:900;font-size:18px;display:flex;align-items:center;justify-content:center;padding:0;min-width:42px;cursor:pointer;border:2px solid #fff;'; btn.onclick = function(){ if(typeof showProfileView === 'function'){ moneraSmoothSwitch(function(){ showProfileView(); }); return; } window.location.href = 'lessons.html'; }; }
    else{ btn.textContent = 'Join Now'; btn.classList.remove('avatar-btn'); btn.style.cssText = ''; btn.onclick = function(){ if(typeof openSignup === 'function') openSignup(); }; }
  });
}
function moneraLoadProfile(){
  var user = getMoneraUser(); if(!user) return; var el;
  el = document.getElementById('profileAvatar'); if(el) el.textContent = getMoneraLetter(user);
  el = document.getElementById('profileLetter'); if(el) el.textContent = getMoneraLetter(user);
  el = document.getElementById('profileName'); if(el) el.textContent = getMoneraDisplayName(user);
  el = document.getElementById('profileEmail'); if(el) el.textContent = user.email || '';
  el = document.getElementById('infoName'); if(el) el.textContent = getMoneraDisplayName(user);
  el = document.getElementById('infoEmail'); if(el) el.textContent = user.email || '';
  el = document.getElementById('infoStatus'); if(el){ el.textContent = 'Verified King 👑 - 1 Account = 1 Person'; el.style.color = '#00ff88'; }
}
async function moneraLogout(){
  try{
    await moneraFreeDeviceOnLogout();
    var sb = moneraGetSupabase(); if(sb){ try{ await sb.auth.signOut(); }catch(e){} }
    localStorage.setItem('monera_logged_out','1'); localStorage.removeItem('monera_user');
    try{ document.body.classList.remove('logged-in'); }catch(e){}
  }catch(e){}
  window.location.href = 'index.html';
}
if(typeof window !== 'undefined') window.moneraLogout = moneraLogout;

// ===== TABS SYSTEM - FIXED FOR NEW SHORT HOME =====
function showTab(name){
  try{
    if(typeof closeMobileMenu === 'function') closeMobileMenu();
    if(typeof closePopups === 'function') closePopups();
    // If index.html has its own showTab, it will override this one - this is fallback
    var tabs = ['home','courses','trust','contact','terms'];
    var found = false;
    tabs.forEach(function(t){
      var el = document.getElementById('tab-'+t);
      if(el){ found = true; el.classList.toggle('active', t===name); }
      var nav = document.getElementById('nav-'+t);
      if(nav) nav.classList.toggle('active-tab', t===name);
    });
    if(found){
      // Hide profile if open, show homeView
      var pv = document.getElementById('profileView'); if(pv) pv.style.display='none';
      var hv = document.getElementById('homeView'); if(hv) hv.style.display='block';
      window.scrollTo({top:0, behavior:'smooth'});
      return;
    }
  }catch(e){}
  // Old fallback - if no tabs on this page, go to index
  window.location.href = 'index.html';
}
function goHome(){
  // If tabs exist, use them - don't scroll long page
  if(document.getElementById('tab-home')){ showTab('home'); return; }
  var el=document.getElementById('home'); if(el) el.scrollIntoView({behavior:'smooth'}); else window.location.href='index.html';
}
function goToContact(){
  if(document.getElementById('tab-contact')){ showTab('contact'); return; }
  var el=document.getElementById('contact'); if(el) el.scrollIntoView({behavior:'smooth'}); else window.location.href='index.html#contact';
}
function goToTerms(){
  if(document.getElementById('tab-terms')){ showTab('terms'); return; }
  var el=document.getElementById('terms'); if(el) el.scrollIntoView({behavior:'smooth'}); else window.location.href='index.html#terms';
}
function goToTrust(){
  if(document.getElementById('tab-trust')){ showTab('trust'); return; }
  window.location.href='index.html';
}
if(typeof window !== 'undefined'){ window.showTab = showTab; window.goHome = goHome; window.goToContact = goToContact; window.goToTerms = goToTerms; window.goToTrust = goToTrust; }
function closePopups(){ ['signupPopup','loginPopup','forgotPopup','resetPopup'].forEach(function(id){ var el=document.getElementById(id); if(el){ el.classList.remove('show'); el.style.display='none'; } }); }
function openSignup(){ closePopups(); var el=document.getElementById('signupPopup'); if(el){ el.classList.add('show'); el.style.display='flex'; } }
function openLogin(){ closePopups(); var el=document.getElementById('loginPopup'); if(el){ el.classList.add('show'); el.style.display='flex'; } }
function openPayment(){ return; }
function goBackFromPayment(){ closePopups(); }
function sendContact(){ var n=document.getElementById('contactName'); var e=document.getElementById('contactEmail'); var m=document.getElementById('contactMsg'); var name=n?n.value:''; var email=e?e.value:''; var msg=m?m.value:''; window.location.href='mailto:monerakingofmoney@gmail.com?subject=MONERA Contact from '+encodeURIComponent(name)+'&body='+encodeURIComponent(msg+'\n\nFrom: '+name+' ('+email+')'); var d=document.getElementById('contactDone'); if(d) d.style.display='block'; }
var moneraTips=[
"Money loves speed. The faster you start, the faster it comes.",
"You don't need a lot of money to start. You need to start to get a lot of money.",
"Every dollar you waste on showing off is a dollar that could have worked for you.",
"Rich is not what you earn. Rich is what you keep.",
"If your money doesn't work while you sleep, you will work until you die.",
"Don't work for money. Make money work for you.",
"Your salary is someone else's plan for your life. Your business is your own plan.",
"The poor buy things. The rich buy time.",
"Fear of losing money keeps more people poor than losing money ever will.",
"Money is a tool. A hammer can build a house or break a window. You decide.",
"You will never get rich complaining about the price of things. Get rich and prices stop mattering.",
"Save first, spend what's left. Not spend first, save what's left.",
"If you can't manage $100, you can't manage $100,000.",
"Money flows to people who solve problems, not to people who complain about problems.",
"Your future is expensive. Start paying for it now.",
"Broke is temporary. Poor is a mindset.",
"Don't buy to impress people who don't even care about you.",
"The best investment is in your brain. No one can steal it.",
"A job gives you money to survive. A skill gives you money to live.",
"Money doesn't sleep. So why are you?",
"If you want money you never had, you must do things you never did.",
"Discipline beats motivation. Motivation fades, discipline pays.",
"Every rich person was once broke and embarrassed. They just didn't stop.",
"Stop asking 'when will I be rich?' Start asking 'what can I sell today?'",
"Money respects action, not wishes.",
"You are one idea, one course, one customer away from changing your life.",
"Don't wait for perfect. Perfect never comes. Start broke, start scared, just start.",
"The money you want is in other people's problems. Solve one.",
"Spend on assets, not on attention.",
"One year of focus can change 10 years of your life.",
"Money doesn't change who you are. It reveals who you already are. Build the character first.",
"Nobody got rich by saving alone. They got rich by creating something people needed, then saving from that.",
"Your bank account is a mirror of your habits, not your luck.",
"If you can make $50 from your own idea, you can make $50,000. The first sale is the hardest, the rest is repetition.",
"Don't say 'I can't afford it.' Say 'How can I afford it?' That one question changes your whole brain."
];
var tipIndex = 0;
var moneraDays=['SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'];
var tipFading = false;
function updateTipDots(){}
function nextTip(){
  if(tipFading) return; var t = document.getElementById('tipText'); if(!t) return; tipFading = true; t.classList.add('tip-fading');
  setTimeout(function(){ tipIndex = (tipIndex + 1) % moneraTips.length; t.textContent = moneraTips[tipIndex]; var d = document.getElementById('tipDay'); if(d) d.textContent = moneraDays[new Date().getDay()]; t.classList.remove('tip-fading'); setTimeout(function(){ tipFading = false; }, 380); }, 350);
}
async function moneraEnforceLock(){ return; }
if(typeof window !== 'undefined') window.moneraEnforceLock = moneraEnforceLock;
function goToLesson(url){ if(!url) return; window.location.href = url; }
if(typeof window !== 'undefined') window.goToLesson = goToLesson;
document.addEventListener('DOMContentLoaded', function(){
  syncAccountButton();
  moneraEnforceLock();
  if(typeof updateHomeForLogin === 'function'){ try{ updateHomeForLogin(); }catch(e){} }
  showAdminBox();
  // FREE banner disappears after 15 sec - works on any page that has it
  setTimeout(function(){
    var b = document.getElementById('freeBanner');
    if(b){ b.classList.add('hide-banner'); setTimeout(function(){ b.style.display='none'; }, 900); }
  }, 15000);
  try{ var p = new URLSearchParams(window.location.search); if(p.get('need_login') === '1'){ setTimeout(openLogin, 500); } }catch(e){}
});
