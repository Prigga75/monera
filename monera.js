// ===== MONERA.JS - V15 AUTOMATIC - PAYPAL -> SUPABASE AUTO UNLOCK - NO BUTTON - NEVER LOG OUT =====
var MONERA_OWNER_EMAIL = 'monerakingofmoney@gmail.com';
var MONERA_SUPABASE_URL = 'https://zpaavavpeqyoqwcvwjmu.supabase.co';
var MONERA_SUPABASE_KEY = 'sb_publishable_0GktAqOPIT0LCRORS9WtnQ_DRRDM0LF';
var MONERA_PAYPAL_LINK = 'https://www.paypal.com/ncp/payment/VC8SZU9L9VHAG';
if (typeof window !== 'undefined') {
  window.MONERA_OWNER_EMAIL = MONERA_OWNER_EMAIL;
  window.MONERA_SUPABASE_URL = MONERA_SUPABASE_URL;
  window.MONERA_SUPABASE_KEY = MONERA_SUPABASE_KEY;
  window.MONERA_PAYPAL_LINK = MONERA_PAYPAL_LINK;
}
function getMoneraUser() {
  try {
    if (localStorage.getItem('monera_logged_out') === '1') return null;
    var raw = localStorage.getItem('monera_user');
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) { return null; }
}
function getMoneraLetter(user) {
  var name = (user && user.name) ? user.name : '';
  var email = (user && user.email) ? user.email : '';
  if (name) return name.trim().charAt(0).toUpperCase();
  if (email) return email.trim().charAt(0).toUpperCase();
  return 'K';
}
function getMoneraDisplayName(user) {
  if (user && user.name) return user.name;
  if (user && user.email) return user.email.split('@')[0];
  return 'King';
}
function moneraSmoothSwitch(fn) {
  if (document.startViewTransition) document.startViewTransition(fn);
  else fn();
}
let MONERA_PAID_CACHE = null;
let MONERA_PAID_CACHE_EMAIL = '';
async function moneraIsPaidFromServer(email) {
  if (!email) return false;
  email = email.toLowerCase().trim();
  if (email === MONERA_OWNER_EMAIL) return true;
  try {
    const res = await fetch(MONERA_SUPABASE_URL + '/rest/v1/paid_users?select=email&email=eq.' + encodeURIComponent(email), {
      headers: { 'apikey': MONERA_SUPABASE_KEY, 'Authorization': 'Bearer ' + MONERA_SUPABASE_KEY }
    });
    if (!res.ok) return false;
    const data = await res.json();
    return Array.isArray(data) && data.length > 0;
  } catch (e) { return false; }
}
async function moneraSavePaidToSupabase(email) {
  if (!email) return false;
  email = email.toLowerCase().trim();
  try {
    const res = await fetch(MONERA_SUPABASE_URL + '/rest/v1/paid_users', {
      method: 'POST',
      headers: {
        'apikey': MONERA_SUPABASE_KEY,
        'Authorization': 'Bearer ' + MONERA_SUPABASE_KEY,
        'Content-Type': 'application/json',
        'Prefer': 'resolution=merge-duplicates'
      },
      body: JSON.stringify({ email: email, paid: true, amount: 19 })
    });
    if (!res.ok) {
      console.error('MONERA: Supabase save failed', res.status);
      MONERA_PAID_CACHE = false;
      MONERA_PAID_CACHE_EMAIL = email;
      return false;
    }
    MONERA_PAID_CACHE = true;
    MONERA_PAID_CACHE_EMAIL = email;
    return true;
  } catch (e) {
    console.error('MONERA: Save error', e);
    MONERA_PAID_CACHE = false;
    MONERA_PAID_CACHE_EMAIL = email;
    return false;
  }
}
if (typeof window !== 'undefined') window.moneraSavePaidToSupabase = moneraSavePaidToSupabase;
function moneraMarkPaid(email) {
  console.warn('MONERA: Use moneraSavePaidToSupabase after real PayPal payment.');
  return false;
}
if (typeof window !== 'undefined') window.moneraMarkPaid = moneraMarkPaid;

// ===== V15 - FULLY AUTOMATIC - NO BUTTON =====
async function moneraHandlePayPalReturn() {
  try {
    var params = new URLSearchParams(window.location.search);
    var isPaidReturn = params.get('paid') === 'success' || params.get('paypal') === 'success';
    var pending = '';
    try { pending = localStorage.getItem('monera_pending_email') || ''; } catch(e){}
    var u = getMoneraUser();
    var emailToSave = pending || (u && u.email ? u.email : '');
    if (!emailToSave) return;
    if (isPaidReturn) {
      var saved = await moneraSavePaidToSupabase(emailToSave);
      if (saved) {
        // NEVER LOG OUT - keep user logged in, just go to lessons
        window.location.href = 'lessons.html';
      }
      return;
    }
    // PayPal Link buyers: auto-check when they come back - NO BUTTON NEEDED
    var alreadyPaid = await moneraIsPaidFromServer(emailToSave);
    if (alreadyPaid) {
      MONERA_PAID_CACHE = true;
      MONERA_PAID_CACHE_EMAIL = emailToSave.toLowerCase().trim();
      document.querySelectorAll('.pill-locked').forEach(function(el){ el.textContent = '👑 UNLOCKED'; el.style.background = '#1a9a5a'; el.style.color = '#fff'; });
      document.querySelectorAll('.btn-glass-locked').forEach(function(el){ el.textContent = 'Start Lesson →'; el.className = 'btn-glass'; });
      var lock = document.getElementById('siteLock');
      if (lock) lock.classList.remove('show');
    }
  } catch(e) {}
}
if (typeof window !== 'undefined') window.moneraHandlePayPalReturn = moneraHandlePayPalReturn;

function moneraGoToCardStep() {
  var emailEl = document.getElementById('payEmail');
  var email = emailEl ? emailEl.value.trim().toLowerCase() : '';
  var u = getMoneraUser();
  if (!email && u && u.email) email = u.email.toLowerCase().trim();
  if (!email || !email.includes('@')) { alert('Enter a valid email first King 👑'); return; }
  try {
    localStorage.setItem('monera_pending_email', email);
    localStorage.setItem('monera_user', JSON.stringify({ email: email, name: (u && u.name) ? u.name : '' }));
    localStorage.removeItem('monera_logged_out');
  } catch(e){}
  var card = document.getElementById('stepCard');
  if (card) card.style.display = 'block';
  var err = document.getElementById('payError');
  if (err) { err.textContent = 'Pay with PayPal below King 👑 After you pay, you will unlock automatically.'; err.style.display = 'block'; }
  if (window.paypal && document.getElementById('paypal-buttons')) {
    document.getElementById('paypal-buttons').innerHTML = '';
    window.paypal.Buttons({
      createOrder: function(data, actions) {
        return actions.order.create({ purchase_units: [{ amount: { value: '19.00' }, description: 'MONERA All Access - 16 Lessons' }] });
      },
      onApprove: async function(data, actions) {
        var details = await actions.order.capture();
        var payerEmail = (details.payer && details.payer.email_address) ? details.payer.email_address.toLowerCase() : email;
        var ok1 = await moneraSavePaidToSupabase(payerEmail);
        var ok2 = await moneraSavePaidToSupabase(email);
        if (ok1 || ok2) {
          // NEVER LOG OUT - stay logged in, go straight to lessons unlocked forever
          alert('Paid ✅ Welcome King 👑 Lessons unlocked!');
          window.location.href = 'lessons.html';
        } else {
          alert('Payment captured. Give it 1 minute and refresh lessons page King 👑 It will unlock automatically.');
          window.location.href = 'lessons.html';
        }
      },
      onError: function(err) {
        try { localStorage.setItem('monera_pending_email', email); } catch(e){}
        window.open(MONERA_PAYPAL_LINK, '_blank');
      }
    }).render('#paypal-buttons');
  } else {
    try { localStorage.setItem('monera_pending_email', email); } catch(e){}
    alert('PayPal will open in a new tab King 👑\n\n1. Pay $19\n2. Come back here\n3. It will unlock automatically - no button');
    window.open(MONERA_PAYPAL_LINK, '_blank');
  }
}
if (typeof window !== 'undefined') window.moneraGoToCardStep = moneraGoToCardStep;

async function moneraCanAccessLesson(forceFresh) {
  var u = getMoneraUser();
  var email = (u && u.email) ? u.email.toLowerCase().trim() : '';
  if (!email) return false;
  if (email === MONERA_OWNER_EMAIL) return true;
  if (!forceFresh && MONERA_PAID_CACHE_EMAIL === email && MONERA_PAID_CACHE !== null) return MONERA_PAID_CACHE;
  const paid = await moneraIsPaidFromServer(email);
  MONERA_PAID_CACHE = paid;
  MONERA_PAID_CACHE_EMAIL = email;
  return paid;
}
async function isPaidKing() { return await moneraCanAccessLesson(); }
function syncAccountButton() {
  var user = getMoneraUser();
  var profileBtn = document.getElementById('profileBtn');
  if (profileBtn) {
    if (user) { profileBtn.textContent = getMoneraLetter(user); profileBtn.classList.add('avatar-mode'); }
    else { profileBtn.textContent = 'Join Now'; profileBtn.classList.remove('avatar-mode'); }
  }
  var btns = document.querySelectorAll('button.join');
  btns.forEach(function(btn) {
    if (user) {
      btn.textContent = getMoneraLetter(user);
      btn.classList.add('avatar-btn');
      btn.style.cssText = 'width:42px;height:42px;border-radius:50%;background:#ffca28;color:#000;font-weight:900;font-size:18px;display:flex;align-items:center;justify-content:center;padding:0;min-width:42px;cursor:pointer;border:2px solid #fff;';
      btn.onclick = function() { if (typeof showProfileView === 'function') { moneraSmoothSwitch(function() { showProfileView(); }); return; } window.location.href = 'lessons.html'; };
    } else {
      btn.textContent = 'Join Now'; btn.classList.remove('avatar-btn'); btn.style.cssText = '';
      btn.onclick = function() { if (typeof openSignup === 'function') openSignup(); };
    }
  });
}
function moneraLoginLive(user) {
  try { if (user) { localStorage.removeItem('monera_logged_out'); localStorage.removeItem('monera_paid'); localStorage.setItem('monera_user', JSON.stringify({ email: user.email || '', name: user.name || '' })); MONERA_PAID_CACHE = null; MONERA_PAID_CACHE_EMAIL = ''; } } catch (e) {}
  syncAccountButton();
}
function moneraLoadProfile() {
  var user = getMoneraUser(); if (!user) return; var el;
  el = document.getElementById('profileAvatar'); if (el) el.textContent = getMoneraLetter(user);
  el = document.getElementById('profileLetter'); if (el) el.textContent = getMoneraLetter(user);
  el = document.getElementById('profileName'); if (el) el.textContent = getMoneraDisplayName(user);
  el = document.getElementById('profileEmail'); if (el) el.textContent = user.email || '';
  el = document.getElementById('infoName'); if (el) el.textContent = getMoneraDisplayName(user);
  el = document.getElementById('infoEmail'); if (el) el.textContent = user.email || '';
  el = document.getElementById('infoStatus');
  if (el) { el.textContent = 'Checking...'; moneraCanAccessLesson(true).then(function(paid){ var isOwner = (user.email||'').toLowerCase().trim() === MONERA_OWNER_EMAIL; if (isOwner) el.textContent = 'Owner 👑 Never Locked - Full Access'; else el.textContent = paid ? 'Paid ✅ All Unlocked' : 'Logged In ✅ - Not Paid - Locked 🔒'; }); }
}
async function moneraLogout() {
  // ONLY runs when YOU press logout yourself - never automatic
  try { localStorage.setItem('monera_logged_out', '1'); localStorage.removeItem('monera_user'); localStorage.removeItem('monera_avatar'); localStorage.removeItem('monera_admin'); localStorage.removeItem('monera_paid'); localStorage.removeItem('monera_pending_email'); MONERA_PAID_CACHE = null; MONERA_PAID_CACHE_EMAIL = ''; if (window.supabaseClient) { try { await window.supabaseClient.auth.signOut(); } catch (e) {} } } catch (e) {}
  window.location.href = 'index.html';
}
function goHome() { var el = document.getElementById('home'); if (el) el.scrollIntoView({ behavior: 'smooth' }); else window.location.href = 'index.html'; }
function goToContact() { var el = document.getElementById('contact'); if (el) el.scrollIntoView({ behavior: 'smooth' }); else window.location.href = 'index.html#contact'; }
function goToTerms() { var el = document.getElementById('terms'); if (el) el.scrollIntoView({ behavior: 'smooth' }); else window.location.href = 'index.html#terms'; }
function closePopups() { ['signupPopup', 'loginPopup', 'paymentPopup'].forEach(function(id) { var el = document.getElementById(id); if (el) { el.classList.remove('show'); el.style.display = 'none'; } }); var k = document.getElementById('kingPopup'); if (k) k.classList.remove('show'); }
function openSignup() { closePopups(); var el = document.getElementById('signupPopup'); if (el) { el.classList.add('show'); el.style.display = 'flex'; } }
function openLogin() { closePopups(); var el = document.getElementById('loginPopup'); if (el) { el.classList.add('show'); el.style.display = 'flex'; } }
function openPayment() { closePopups(); var el = document.getElementById('paymentPopup'); if (el) { el.classList.add('show'); el.style.display = 'flex'; } var s1 = document.getElementById('stepEmail'); if (s1) s1.style.display = 'block'; var s2 = document.getElementById('stepCard'); if (s2) s2.style.display = 'none'; }
function goBackFromPayment() { closePopups(); }
function goBackToEmail(){ var s1 = document.getElementById('stepEmail'); if (s1) s1.style.display = 'block'; var s2 = document.getElementById('stepCard'); if (s2) s2.style.display = 'none'; }
function closeKingPopup() { var k = document.getElementById('kingPopup'); if (k) k.classList.remove('show'); }
function sendContact() { var n = document.getElementById('contactName'); var e = document.getElementById('contactEmail'); var m = document.getElementById('contactMsg'); var name = n ? n.value : ''; var email = e ? e.value : ''; var msg = m ? m.value : ''; window.location.href = 'mailto:monerakingofmoney@gmail.com?subject=MONERA Contact from ' + encodeURIComponent(name) + '&body=' + encodeURIComponent(msg + '\n\nFrom: ' + name + ' (' + email + ')'); var d = document.getElementById('contactDone'); if (d) d.style.display = 'block'; }
var moneraTips = ["A King does not wait for motivation. He moves, and motivation follows him.","Save first, spend what is left. Not spend first and save what is left.","Small money saved every day becomes big money. Consistency beats intensity.","Don't buy to impress people. Buy to build your future.","Your salary is a seed. Plant it, don't eat it all."];
var tipIndex = 0;
function nextTip() { tipIndex = (tipIndex + 1) % moneraTips.length; var t = document.getElementById('tipText'); if (t) t.textContent = moneraTips[tipIndex]; var days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY']; var d = document.getElementById('tipDay'); if (d) d.textContent = days[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1]; }
async function moneraEnforceLock() {
  var path = window.location.pathname.toLowerCase(); var decodedPath = ''; try { decodedPath = decodeURIComponent(path); } catch(e){ decodedPath = path; }
  var isLessonsPage = decodedPath.indexOf('lessons.html') !== -1;
  var isIndexPage = decodedPath === '/' || decodedPath.indexOf('index.html') !== -1 || decodedPath === '' || decodedPath.endsWith('/');
  if (isIndexPage) return;
  var isSingleLesson = false; if (!isLessonsPage && decodedPath.endsWith('.html')) { isSingleLesson = true; }
  if (isLessonsPage) {
    var paid = await moneraCanAccessLesson();
    // V15 AUTOMATIC: also check pending email (for PayPal Link buyers who just came back)
    if (!paid) {
      var pending2 = '';
      try { pending2 = localStorage.getItem('monera_pending_email') || ''; } catch(e){}
      if (pending2) paid = await moneraIsPaidFromServer(pending2);
    }
    if (!paid) { var lock = document.getElementById('siteLock'); if (lock) lock.classList.add('show'); }
    else { document.querySelectorAll('.pill-locked').forEach(function(el){ el.textContent = '👑 UNLOCKED'; el.style.background = '#1a9a5a'; el.style.color = '#fff'; }); document.querySelectorAll('.btn-glass-locked').forEach(function(el){ el.textContent = 'Start Lesson →'; el.className = 'btn-glass'; }); }
    return;
  }
  if (isSingleLesson) { var paid2 = await moneraCanAccessLesson(); if (!paid2) { window.location.href = 'lessons.html'; return; } }
}
document.addEventListener('DOMContentLoaded', function() {
  try { localStorage.removeItem('monera_paid'); } catch(e) {}
  MONERA_PAID_CACHE = null; MONERA_PAID_CACHE_EMAIL = '';
  syncAccountButton(); moneraHandlePayPalReturn(); moneraEnforceLock();
});