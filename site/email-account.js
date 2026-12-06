showAccount=function(){
 const user=ornekAccount.user;const d=document.createElement('dialog');d.className='ornek-dialog';d.setAttribute('aria-labelledby','email-account-title');
 d.innerHTML=`<button class="dialog-close" aria-label="Жабу" onclick="this.closest('dialog').close()">×</button><h2 id="email-account-title">${user?'Менің аккаунтым':'Örnek-ке кіру'}</h2>${user?`<p>${escapeText(user.name)}</p><form onsubmit="event.preventDefault();registerOrnek(this)"><label>Есімің<input name="displayName" required minlength="2" maxlength="60" autocomplete="name" value="${escapeText(user.name)}"></label><button>Сақтау</button><p class="account-status" role="status"></p></form><button class="secondary" onclick="emailSignout(this)">Аккаунттан шығу</button>`:`<p>Email мен құпиясөз арқылы тіркел немесе кір.</p><form onsubmit="event.preventDefault();emailAuth(this,event.submitter.value)"><label>Email<input name="email" type="email" autocomplete="email" required></label><label>Құпиясөз<input name="password" type="password" autocomplete="current-password" minlength="8" required></label><label class="ornek-auth-privacy-consent" style="display:flex;align-items:flex-start;gap:9px;margin:14px 0;font-size:13px;line-height:1.5"><input id="ornek-privacy-signup-consent" type="checkbox" style="width:18px;height:18px;flex:none;margin-top:2px"><span>Мен <a href="/legal/privacy.html" target="_blank" rel="noopener noreferrer">құпиялық саясатымен</a> таныстым және <a href="/legal/consent.html" target="_blank" rel="noopener noreferrer">деректерді өңдеуге келісемін</a>.</span></label><div style="display:flex;gap:12px;margin-top:20px"><button type="submit" value="login">Кіру</button><button class="secondary" type="submit" value="signup">Тіркелу</button></div><p role="status" class="account-status" style="white-space:pre-line"></p></form><section class="ornek-phone-auth" aria-label="Телефонмен тіркелу және кіру"><h3>Телефон нөмірі арқылы</h3><p>SMS-кодпен тіркел немесе кір. Құпиясөз қажет емес.</p><form class="ornek-phone-send" onsubmit="event.preventDefault();phoneOrnekSendCode(this)"><label>Қазақстан нөмірі (+7)<span class="ornek-phone-input"><span aria-hidden="true">+7</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="701 234 56 78" maxlength="24" required></span></label><label class="ornek-phone-consent"><input name="privacyAccepted" type="checkbox"><span>Мен <a href="/legal/privacy.html" target="_blank" rel="noopener noreferrer">құпиялық саясатымен</a> таныстым және <a href="/legal/consent.html" target="_blank" rel="noopener noreferrer">деректерді өңдеуге келісемін</a>.</span></label><label class="ornek-phone-consent"><input name="guardianAccepted" type="checkbox"><span>Мен 18 жасқа толдым немесе баланың заңды өкілі ретінде келісім беремін.</span></label><button type="submit">SMS-код жіберу</button><p class="ornek-phone-status" role="status" aria-live="polite"></p></form><form class="ornek-phone-verify" hidden onsubmit="event.preventDefault();phoneOrnekVerifyCode(this)"><p class="ornek-phone-destination"></p><label>SMS-тегі 6 таңбалы код<input name="otp" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required placeholder="000000"></label><button type="submit">Растау және кіру</button><button type="button" class="secondary" onclick="phoneOrnekReset(this)">Нөмірді өзгерту</button><p class="ornek-phone-code-status" role="status" aria-live="polite"></p></form></section><button class="secondary" style="width:100%;margin:15px 0" onclick="googleOrnekLogin(this)">Google арқылы кіру</button><p class="google-status" role="status"></p><button class="secondary" onclick="this.closest('dialog').close()">Тіркелусіз жалғастыру</button>`}`;
 d.addEventListener('close',()=>d.remove());document.body.append(d);d.showModal();
};
async function emailAuth(form,mode){
 if(mode==='signup'&&!form.querySelector('#ornek-privacy-signup-consent')?.checked){const status=form.querySelector('[role=status]');status.textContent='Тіркелу үшін дербес деректерді өңдеуге келісім беріңіз.';form.querySelector('#ornek-privacy-signup-consent')?.focus();return;}
 const status=form.querySelector('[role=status]'),buttons=[...form.querySelectorAll('button')];buttons.forEach(b=>b.disabled=true);status.textContent='Күте тұр…';
 try{
  const email=form.elements.email.value.trim(),password=form.elements.password.value;
  const result=mode==='signup'?await ornekSupabase.auth.signUp({email,password}):await ornekSupabase.auth.signInWithPassword({email,password});
  if(result.error)throw result.error;
  if(mode==='signup'&&result.data.user?.id){
   rememberOrnekConsent(result.data.user.id);
   if(result.data.session)await syncOrnekConsent(result.data.user);
  }
  if(result.data.session){form.elements.password.value='';location.reload();return}
  status.textContent='Поштаңды тексер: тіркелуді растау хатын жібердік. Растағаннан кейін осы бетке оралып, «Кіру» батырмасын бас.';form.elements.password.value='';
 }catch(error){const messages={invalid_credentials:'Email немесе құпиясөз дұрыс емес.',email_not_confirmed:'Алдымен поштаңдағы растау сілтемесін аш.',over_email_send_rate_limit:'Хат жіберу шегіне жетті. Біраздан кейін қайта көр.',user_already_exists:'Бұл email тіркелген. «Кіру» батырмасын бас.',weak_password:'Күштірек құпиясөз таңда.'};status.textContent=messages[error.code]||'Әрекет орындалмады. Байланысты және енгізген деректерді тексеріп, қайта көр.';}
 finally{buttons.forEach(b=>b.disabled=false)}
}
async function emailSignout(button){button.disabled=true;await ornekFlush();const {error}=await ornekSupabase.auth.signOut();if(error){button.disabled=false;button.textContent='Қайта көр';return}location.reload()}
ornekSignout=async()=>emailSignout({disabled:false});

async function googleOrnekLogin(button){
 const agreed=button.closest('dialog')?.querySelector('#ornek-privacy-signup-consent');if(!agreed?.checked){const status=button.parentElement.querySelector('.google-status');status.textContent='Google арқылы кіру үшін деректерді өңдеуге келісім беріңіз.';agreed?.focus();return;}
 button.disabled=true;
 const status=button.parentElement.querySelector('.google-status');status.textContent='Google-ға бағытталуда…';
 try{sessionStorage.setItem('ornek_google_privacy_consent',String(Date.now()));
  const {error}=await ornekSupabase.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+'/'}});if(error)throw error;}
 catch{sessionStorage.removeItem('ornek_google_privacy_consent');status.textContent='Google арқылы кіру ашылмады. Қайта көр немесе email арқылы кір.';button.disabled=false;}
}
(function(){
const VERSION='2026-11-11-phone-auth';
const GOOGLE_PENDING='ornek_google_privacy_consent';
const CONSENT_KEY='ornek_pending_privacy_consent:';
const inFlight=new Map();

window.rememberOrnekConsent=function(userId){
 try{localStorage.setItem(CONSENT_KEY+userId,VERSION)}catch{}
};

window.syncOrnekConsent=function(user){
 if(!user?.id)return Promise.resolve();
 const key=CONSENT_KEY+user.id;
 if(inFlight.has(key))return inFlight.get(key);
 try{if(localStorage.getItem(key)!==VERSION)return Promise.resolve()}catch{return Promise.resolve()}
 const write=(async()=>{
  try{
   const result=await ornekSupabase.from('ornek_privacy_events').insert({user_id:user.id,kind:'consent',policy_version:VERSION});
   if(!result.error)localStorage.removeItem(key);
  }catch{}
 })().finally(()=>inFlight.delete(key));
 inFlight.set(key,write);
 return write;
};
async function event(kind){const {data:{user},error}=await ornekSupabase.auth.getUser();if(error||!user)throw Error('Алдымен аккаунтқа кіріңіз.');const r=await ornekSupabase.from('ornek_privacy_events').insert({user_id:user.id,kind,policy_version:VERSION});if(r.error)throw r.error;}
window.openOrnekPrivacy=function(){const d=document.createElement('dialog');d.className='ornek-dialog';d.innerHTML=`<button class="dialog-close" aria-label="Жабу">×</button><h2>Құпиялық және деректер</h2><p>Деректер туралы сұрақтар мен өтініштер: <a href="mailto:erasylashirbay51@gmail.com">erasylashirbay51@gmail.com</a>. Өтініште құпиясөз немесе ЖСН жібермеңіз.</p><p>Email, аккаунт идентификаторы, есім және оқу нәтижелері аккаунтты жүргізу мен прогресті сақтау үшін өңделеді. Телефон арқылы тіркелсеңіз, нөміріңіз және SMS-растауға қатысты техникалық деректер де өңделеді. ЖСН мен мекенжай сұралмайды.</p><p>Авторизация мен база — Supabase, хостинг — Vercel; Google арқылы кіруді таңдасаңыз, Google қатысады. Өндірістік дерекқордың орналасқан жері мен Қазақстандағы сақтау талаптарына сәйкестігі тексерілуі қажет.</p><p><a href="/legal/privacy.html" target="_blank" rel="noopener">Құпиялық мәтіні</a> · <a href="/legal/consent.html" target="_blank" rel="noopener">Келісім шарттары</a></p><button class="secondary" id="privacy-cookies">Cookie таңдауын өзгерту</button><hr><p>Өтініш операторға база арқылы жіберіледі. Бұл батырма аккаунтты бірден жоймайды. Орындалғаны тексерілгенше өтініш күтілуде болады.</p><button class="secondary" id="privacy-withdraw">Келісімді кері қайтаруға өтініш</button><button class="secondary" id="privacy-delete">Аккаунт пен деректерді жоюға өтініш</button><p role="status" id="privacy-status"></p>`;d.querySelector('.dialog-close').onclick=()=>d.close();d.querySelector('#privacy-cookies').onclick=()=>{d.close();OrnekPrivacy.openSettings()};for(const [id,kind] of [['privacy-withdraw','withdrawal'],['privacy-delete','deletion_request']])d.querySelector('#'+id).onclick=async function(){this.disabled=true;const status=d.querySelector('#privacy-status');try{await event(kind);status.textContent='Өтініш тіркелді. Мәртебесі: қаралуда. Деректер автоматты түрде жойылған жоқ.'}catch{status.textContent='Өтініш жіберілмеді. Аккаунтқа кіріп, қайта көріңіз.';this.disabled=false}};d.onclose=()=>d.remove();document.body.append(d);d.showModal()};
const observer=new MutationObserver(()=>{document.querySelectorAll('dialog.ornek-dialog').forEach(d=>{if(!d.querySelector('#email-account-title')||d.dataset.privacyEnhanced)return;d.dataset.privacyEnhanced='1';const b=document.createElement('button');b.className='secondary';b.textContent='Құпиялық және деректер';b.onclick=openOrnekPrivacy;d.append(b);const c=d.querySelector('#ornek-privacy-signup-consent');if(c){const label=document.createElement('label');label.style.cssText='display:flex;gap:9px;margin:12px 0;font-size:13px';label.innerHTML='<input type="checkbox" id="ornek-adult-consent" style="width:18px;flex:none"><span>Мен 18 жасқа толдым немесе баланың заңды өкілі ретінде келісім беремін.</span>';c.closest('label').after(label)}})});observer.observe(document.body,{subtree:true,childList:true});
function confirmConsent(root){if(!root.querySelector('#ornek-privacy-signup-consent')?.checked||!root.querySelector('#ornek-adult-consent')?.checked){const s=root.querySelector('.account-status');if(s)s.textContent='Деректерді өңдеуге келісімді және жас/заңды өкіл растауын белгілеңіз.';return false}return true}
const originalEmail=emailAuth;emailAuth=async function(form,mode){if(mode==='signup'&&!confirmConsent(form.closest('dialog')))return;return originalEmail(form,mode)};
const originalGoogle=googleOrnekLogin;googleOrnekLogin=async function(button){if(!confirmConsent(button.closest('dialog')))return;return originalGoogle(button)};
ornekSupabase.auth.onAuthStateChange((authEvent,session)=>{
 const user=session?.user;
 if(authEvent==='SIGNED_IN'&&user?.app_metadata?.provider==='google'){
  try{
   const started=Number(sessionStorage.getItem(GOOGLE_PENDING));
   sessionStorage.removeItem(GOOGLE_PENDING);
   if(started>0&&Date.now()-started<15*60*1000)rememberOrnekConsent(user.id);
  }catch{}
 }
 setTimeout(()=>syncOrnekConsent(user),0);
});
})();
