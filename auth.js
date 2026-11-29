/* الحسابات: تسجيل الدخول وإنشاء حساب */
/* ---------- accounts ---------- */
function nc(v){v=String(v||'').trim();return v.indexOf('@')>-1?v.toLowerCase():v.replace(/[\s-]/g,'')}
function toHex(buf){return Array.prototype.map.call(new Uint8Array(buf),function(b){return ('0'+b.toString(16)).slice(-2)}).join('')}
function genSalt(){var a=new Uint8Array(12);try{crypto.getRandomValues(a)}catch(e){for(var i=0;i<12;i++)a[i]=Math.random()*256}return toHex(a)}
function hashPw(pw,salt){
  var weak=function(){var h=5381,s=salt+pw;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return 'x'+h};
  try{var enc=new TextEncoder();
    return crypto.subtle.importKey('raw',enc.encode(pw),'PBKDF2',false,['deriveBits'])
      .then(function(k){return crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode(salt),iterations:100000,hash:'SHA-256'},k,256)})
      .then(toHex).catch(function(){return weak()});
  }catch(e){return Promise.resolve(weak())}
}
function go(v){navV=v;closeAll();route();window.scrollTo(0,0)}
function setErrs(f,map){
  f.querySelectorAll('[data-e]').forEach(function(s){var k=s.dataset.e,m=map[k];s.textContent=m||'';s.hidden=!m;var i=f.querySelector('[data-f="'+k+'"]');if(i)i.setAttribute('aria-invalid',m?'true':'false')});
  var first=Object.keys(map)[0];if(first){var el=f.querySelector('[data-f="'+first+'"]');if(el)el.focus()}
}
function fv(f,k){var el=f.querySelector('[data-f="'+k+'"]');return el?el.value:''}
async function doSignup(f){
  var name=fv(f,'name').trim(),contact=nc(fv(f,'contact')),pw=fv(f,'pass'),pw2=fv(f,'pass2');
  var role=(f.querySelector('input[name=role]:checked')||{}).value;role=role==='merchant'?'merchant':'customer';terms=f.querySelector('[data-f=terms]').checked,er={};
  if(name.length<3)er.name='اكتب اسمك الكامل (3 أحرف على الأقل).';
  if(!validContact(contact))er.contact='أدخل رقم هاتف صحيحاً (مثل 0910000000) أو بريداً إلكترونياً صحيحاً.';
  else if(DB.users.some(function(u){return u.contact===contact}))er.contact='هذا الرقم أو البريد مسجّل من قبل. سجّل الدخول بدلاً من إنشاء حساب جديد.';
  if(pw.length<8)er.pass='كلمة المرور 8 أحرف على الأقل.';
  if(pw2!==pw)er.pass2='كلمتا المرور غير متطابقتين.';
  if(!terms)er.terms='وافق على الشروط حتى تتمكن من إنشاء الحساب.';
  setErrs(f,er);if(Object.keys(er).length)return;
  var btn=f.querySelector('button[type=submit]');btn.disabled=true;btn.textContent='جارٍ إنشاء الحساب…';
  var salt=genSalt(),h=await hashPw(pw,salt);
  var u={id:'u'+Date.now().toString(36)+salt.slice(0,4),name:name,contact:contact,role:role,salt:salt,hash:h,wallet:0,cart:[]};
  DB.users.push(u);DB.session=u.id;save();ui.contact='';toast('أهلاً '+name+'، تم إنشاء حسابك');go('store');
}
async function doLogin(f){
  var contact=nc(fv(f,'contact')),pw=fv(f,'pass'),er={};
  if(!contact)er.contact='أدخل رقم الهاتف أو البريد الإلكتروني.';
  if(!pw)er.pass='أدخل كلمة المرور.';
  setErrs(f,er);if(Object.keys(er).length)return;
  var btn=f.querySelector('button[type=submit]');btn.disabled=true;var bh=btn.innerHTML;btn.textContent='جارٍ الدخول…';
  var u=DB.users.filter(function(x){return x.contact===contact})[0];
  var h=u?await hashPw(pw,u.salt):null;
  if(u&&pw!==pw.trim()&&!(h===u.hash||(u.hashW&&h===u.hashW)))h=await hashPw(pw.trim(),u.salt);
  btn.disabled=false;btn.innerHTML=bh;
  if(!u||!(h===u.hash||(u.hashW&&h===u.hashW))){setErrs(f,{pass:'بيانات الدخول غير صحيحة. راجع الرقم أو البريد وكلمة المرور.'});return}
  if(u.suspended){setErrs(f,{pass:'هذا الحساب موقوف. تواصل مع إدارة المنصة.'});return}
  DB.session=u.id;save();ui.contact='';toast('مرحباً بعودتك، '+u.name);go(u.role==='admin'?'platform':'store');
}
var AI={
 user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
 mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
 lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
 shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.500 7-4.500 7-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
 bolt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
 wallet:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="14" rx="3"/><path d="M16 13h2M3 10h18M6 6l9-3 1 3"/></svg>',
 list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg>',
 store:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9 5.500 4h13L20 9M4 9v11h16V9M4 9a3 3 0 0 0 5.300 2 3 3 0 0 0 5.400 0A3 3 0 0 0 20 9M10 20v-5h4v5"/></svg>',
 arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>'
};
var ICON_OF={name:'user',contact:'mail',pass:'lock',pass2:'lock'};
function pwField(id,key,label,ac){
  return '<div class="field"><label class="lbl" for="'+id+'" style="margin:0">'+label+'</label><div class="inp pw"><span class="ic" aria-hidden="true">'+AI.lock+'</span><input id="'+id+'" data-f="'+key+'" type="password" autocomplete="'+ac+'" aria-invalid="false"><button class="pwtog" type="button" data-act="pw" data-t="'+id+'" aria-label="إظهار كلمة المرور">إظهار</button></div><span class="err" data-e="'+key+'" hidden></span></div>';
}
function textField(id,key,label,ph,ac){
  return '<div class="field"><label class="lbl" for="'+id+'" style="margin:0">'+label+'</label><div class="inp"><span class="ic" aria-hidden="true">'+AI[ICON_OF[key]||'user']+'</span><input id="'+id+'" data-f="'+key+'" type="text" autocomplete="'+ac+'" placeholder="'+ph+'" aria-invalid="false"></div><span class="err" data-e="'+key+'" hidden></span></div>';
}
function pwMeter(v){
  var m=document.getElementById('pwm'),t=document.getElementById('pwt');if(!m)return;m.style.display=v?'grid':'none';
  var s=0;if(v.length>=8)s++;if(/[a-z]/i.test(v)&&/\d/.test(v))s++;if(/[A-Z]/.test(v)&&/[a-z]/.test(v)||/[^\w\s]/.test(v))s++;if(v.length>=12)s++;if(!v)s=0;
  var col=['var(--line)','var(--bad)','var(--gold)','var(--blue)','var(--good)'][s],lbl=['','ضعيفة','مقبولة','جيدة','قوية'][s];
  m.querySelectorAll('i').forEach(function(b,i){b.style.background=i<s?col:''});
  t.textContent=lbl?'قوة كلمة المرور: '+lbl:'';
}
function viewAuth(mode){
  var su=mode==='signup';
  var form=su?
   '<form id="fSignup" novalidate>'+textField('s_name','name','الاسم الكامل','مثال: أحمد محمد','name')+
   textField('s_contact','contact','رقم الهاتف أو البريد الإلكتروني','0910000000','username')+
   pwField('s_pass','pass','كلمة المرور (8 أحرف على الأقل)','new-password')+'<div class="meter" id="pwm" aria-hidden="true"><i></i><i></i><i></i><i></i></div><span class="mt" id="pwt" aria-live="polite"></span>'+
   pwField('s_pass2','pass2','تأكيد كلمة المرور','new-password')+
   '<div><span class="lbl">نوع الحساب</span><div class="roles"><label class="role"><input type="radio" name="role" value="customer" checked><span class="ri">'+AI.user+'</span><b>عميل</b><small>أشتري الكروت وأتابع أكوادي</small></label><label class="role"><input type="radio" name="role" value="merchant"><span class="ri">'+AI.store+'</span><b>تاجر</b><small>أدير المخزون والمبيعات (للتجربة)</small></label></div></div>'+
   '<div><label class="chk"><input type="checkbox" data-f="terms" aria-invalid="false"><span>أوافق على شروط الاستخدام وسياسة الخصوصية</span></label><span class="err" data-e="terms" hidden></span></div>'+
   '<button class="btn gold block lg" type="submit">إنشاء الحساب'+AI.arrow+'</button></form>':
   '<form id="fLogin" novalidate>'+textField('l_contact','contact','رقم الهاتف أو البريد الإلكتروني','0910000000','username')+
   pwField('l_pass','pass','كلمة المرور','current-password')+
   '<button class="btn gold block lg" type="submit">تسجيل الدخول'+AI.arrow+'</button></form>';
  app.innerHTML='<section class="auth"><div class="wrap auth-in">'+
   '<div class="auth-side"><div class="side-logo"><img alt="شعار كروتي" src="assets/logo-large.jpg"></div><h2>كروتي، <em>كل الكروت</em><br>في حساب واحد</h2><p>اشترِ كروت الدفع المسبق، واحتفظ بأكوادك وطلباتك ومحفظتك في مكان واحد.</p><ul class="feats"><li><span class="fi">'+AI.bolt+'</span>أكوادك جاهزة فور إتمام الشراء</li><li><span class="fi">'+AI.wallet+'</span>محفظة لشحن رصيدك والدفع بسرعة</li><li><span class="fi">'+AI.list+'</span>سجل كامل لطلباتك وأكوادك</li></ul></div>'+
   '<div class="card auth-card"><div class="seg"><a href="#login"'+(su?'':' aria-current="page"')+'>تسجيل الدخول</a><a href="#signup"'+(su?' aria-current="page"':'')+'>إنشاء حساب</a></div>'+
   '<div class="auth-head"><span class="auth-badge" aria-hidden="true">'+(su?AI.user:AI.shield)+'</span><div><h1>'+(su?'إنشاء حساب جديد':'أهلاً بعودتك')+'</h1><p class="sub">'+(su?'حساب واحد لشراء الكروت ومتابعة أكوادك.':'سجّل الدخول للوصول إلى طلباتك ومحفظتك.')+'</p></div></div>'+form+
   '<p class="switch">'+(su?'لديك حساب بالفعل؟ <a href="#login">سجّل الدخول</a>':'ليس لديك حساب؟ <a href="#signup">أنشئ حساباً جديداً</a>')+'</p>'+
   '<div class="note">نسخة تجريبية: الحسابات تُحفظ في هذا المتصفح فقط، وكلمة المرور مشفّرة ولا تُخزَّن كما هي.</span></div></div></div></section>';
}
