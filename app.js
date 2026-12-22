// 차량관제 화면 스크립트 — 2026-12-14 보안 조치 S-06: index.html 인라인 스크립트(170KB)를 그대로 옮김(내용 변경 없음).
// CSP script-src 'self' 로 불러옴 · sw.js 캐시 목록에 포함. 고칠 때는 이 파일을 고친다.
/* ═══════════ 초기 데이터 ═══════════ */
/* 차량 (법인차량 현황.xlsx 2026.07 기준 · 회장님/사장님 차량 제외) */
const SEED_VEHICLES=[
{plate:"19노8679",model:"EV9",dept:"부사장실",type:"전용",cat:"법인"},
{plate:"810로7971",model:"스타리아 3밴",dept:"품질/AS팀",type:"전용",cat:"법인"},
{plate:"811구7817",model:"스타리아 3밴",dept:"품질/AS팀",type:"전용",cat:"법인"},
{plate:"311수5686",model:"셀토스",dept:"샤시영업본부",type:"전용",cat:"법인"},
{plate:"383무5247",model:"셀토스",dept:"샤시영업본부",type:"전용",cat:"법인"},
{plate:"228루8048",model:"셀토스",dept:"샤시영업본부",type:"전용",cat:"법인"},
{plate:"231누5261",model:"셀토스",dept:"샤시영업본부",type:"전용",cat:"법인"},
{plate:"87더0991",model:"봉고III 1톤",dept:"샤시영업본부(부산)",type:"전용",cat:"법인"},
{plate:"83조8150",model:"마이티(3.5t)",dept:"완성창",type:"전용",cat:"법인"},
{plate:"83조3874",model:"마이티(2.5t)",dept:"완성창",type:"전용",cat:"법인"},
{plate:"87더0462",model:"봉고 1톤",dept:"목창호생산관리팀",type:"전용",cat:"법인"},
{plate:"89오0759",model:"마이티(3.5t)",dept:"물류팀",type:"전용",cat:"법인"},
{plate:"289구8972",model:"K5",dept:"영업본부",type:"전용",cat:"법인"},
{plate:"123가8358",model:"K3",dept:"영업본부",type:"전용",cat:"법인"},
{plate:"163서5541",model:"K3",dept:"영업본부",type:"전용",cat:"법인"},
{plate:"366러6790",model:"K3",dept:"영업본부",type:"전용",cat:"법인"},
{plate:"141서6680",model:"K3",dept:"기획홍보실",type:"공용",cat:"법인"},
{plate:"233소1816",model:"K3",dept:"본사 공용",type:"공용",cat:"법인"},
{plate:"274로8332",model:"K3",dept:"본사 공용",type:"공용",cat:"법인"},
{plate:"87더0976",model:"봉고III 1톤",dept:"물류팀",type:"공용",cat:"법인"},
{plate:"80모3572",model:"봉고 1톤 전기",dept:"유리사업부",type:"공용",cat:"법인"},
{plate:"80조5105",model:"스타리아 3밴",dept:"이천공장",type:"공용",cat:"법인"},
{plate:"156하5720",model:"K5",dept:"본사 공용",type:"공용",cat:"렌트"},
{plate:"195하2090",model:"K3",dept:"영업본부",type:"전용",cat:"렌트"},
{plate:"195하6441",model:"K3",dept:"완성창",type:"전용",cat:"렌트"},
{plate:"195하8557",model:"K3",dept:"샤시영업본부",type:"전용",cat:"렌트"},
{plate:"196하2581",model:"K3",dept:"영업본부",type:"전용",cat:"렌트"},
{plate:"196호8904",model:"K5 HEV",dept:"영업본부",type:"전용",cat:"렌트"},
{plate:"196호8905",model:"K5 HEV",dept:"영업본부",type:"전용",cat:"렌트"},
{plate:"196호8906",model:"K5 HEV",dept:"샤시영업본부",type:"전용",cat:"렌트"},
{plate:"177호7301",model:"K3",dept:"영업본부",type:"전용",cat:"렌트"},
{plate:"189호1131",model:"셀토스",dept:"영업본부",type:"전용",cat:"렌트"},
{plate:"189호1132",model:"셀토스",dept:"영업본부",type:"전용",cat:"렌트"}
];
/* 조직도 전체 인원 (회장님·사장님 2인 제외) — ID=이름, 초기 PW=1234 자동 생성 */
const SEED_ORG={
"부사장실":["가세현"],
"영업본부":["조성민","조강연","이정수","정근영","유종성","박기범","손만제","김도원","구현수","진소우","김승제","김규섭"],
"목창호생산관리팀":["김병철","신철호","김은진","유인상","정제윤","조희석","이광웅"],
"전산실":["장이현"],
"관리부":["지석근"],
"물류팀":["김형근","조재훈","문정환","이재인","임희춘","문영환","박성진"],
"구매부":["이재일","신용희"],
"유리사업부":["김대중","김형식","이성우","우정남"],
"영업지원팀":["장용남","김명진","이학영","이종미","윤승재","백선아","장윤천"],
"재경팀":["김애경","나미정"],
"연구전담부서":["이철희","가정임","박은미","홍진주"],
"품질/AS팀":["이민호","장정훈","유제동"],
"인사총무팀":["곽봉수","엄윤선","빈윤정","연은주","박병학"],
"기획홍보실":["엄지용","위성환"],
"세정·카스우드":["김은숙","최돈철"],
"완성창":["양인석","김대근","이정호","전상국","유승엽"],
"샤시영업본부":["김영신","오상규","지상근","박철휘","우영하","김정훈","이석현","오신교","김유찬","윤제현"],
"래핑몰딩":["우병수","김창호","박병규","최정식","한기호","김영기"],
"샤시생산관리팀":["오주형","최의원","배삼만","김영란","한천수","정진우","유동호","지홍규","차종권","서영일","조일오","최영호","김영갑","원명섭"]
};
/* 개인별 전용차량 지정 (현황 엑셀 기준 · 총무부 관리자 페이지에서 변경 가능) */
const SEED_VMAP={"가세현":"19노8679","유제동":"810로7971","장정훈":"811구7817","김유찬":"311수5686","이석현":"383무5247","김영신":"228루8048","지상근":"231누5261","윤제현":"87더0991","김대근":"83조8150","전상국":"83조3874","유인상":"87더0462","문영환":"89오0759","정근영":"289구8972","구현수":"123가8358","손만제":"163서5541","이정수":"366러6790","유종성":"195하2090","유승엽":"195하6441","박철휘":"195하8557","진소우":"196하2581","조성민":"196호8904","박기범":"196호8905","오신교":"196호8906","김규섭":"177호7301","김도원":"189호1131","조강연":"189호1132"};
const REQUIRED_ACCOUNTS=[
  {name:"이재일",dept:"구매부",title:"부장",sharedVehicleAccess:true},
  {name:"신용희",dept:"구매부",title:"차장",sharedVehicleAccess:true}
];
const HOLIDAYS=["2026-01-01","2026-02-16","2026-02-17","2026-02-18","2026-03-01","2026-03-02","2026-05-05","2026-05-24","2026-05-25","2026-06-06","2026-08-15","2026-08-17","2026-09-24","2026-09-25","2026-09-26","2026-10-03","2026-10-05","2026-10-09","2026-12-25","2027-01-01","2027-02-06","2027-02-07","2027-02-08","2027-02-09","2027-03-01","2027-05-05","2027-05-13","2027-06-06","2027-08-15","2027-08-16","2027-09-14","2027-09-15","2027-09-16","2027-10-03","2027-10-04","2027-10-09","2027-10-11","2027-12-25"];
const MAINT_ITEMS=[
{name:"엔진오일",km:10000,mo:12},{name:"브레이크오일",km:40000,mo:24},{name:"브레이크패드",km:30000,mo:0},
{name:"타이어",km:50000,mo:36},{name:"에어컨필터",km:15000,mo:12},{name:"와이퍼",km:0,mo:12},
{name:"미션오일",km:80000,mo:0},{name:"냉각수",km:40000,mo:24},{name:"배터리",km:60000,mo:36}];
const COMPANY="재현하늘창";
const INITIAL_EMPLOYEE_PASSWORD="1234";
const APP_VERSION="v3.2", APP_BUILD="2026-11-14";
/* 재현하늘창 통합앱 연결 (규격: C:\AI Test\JHC Korea_통합앱\contract\통합연결규격-v1.md) */
const JHC_EXCHANGE_URL="https://asia-northeast3-jhc-fleet.cloudfunctions.net/jhcTicketExchangeFleet";
const APP_VERSION_LABEL=`JHC Fleet ${APP_VERSION} · ${APP_BUILD} 업데이트`;
const ROOT_ADMIN_EMAIL="sehyun.ka@gmail.com";
const ROOT_ADMIN_NAME="가세현";
const ADMIN_OPERATORS=["곽봉수","빈윤정","연은주","지석근","엄지용","가세현"];

/* ═══════════ 저장소 (Firebase ↔ 기기저장 자동 전환) ═══════════ */
let useFB=false, fdb=null, fauth=null, messaging=null, serviceWorkerRegistration=null;
let pushGatePassed=false,pushGateBusy=false,pushGateWentBackground=false,notificationPermissionWatcher=null;
try{
  const c=window.FIREBASE_CONFIG||{};
  if(c.apiKey && !/여기에/.test(c.apiKey)){
    firebase.initializeApp(c);
    fdb=firebase.firestore();
    fauth=firebase.auth();
    useFB=true;
  }
}catch(e){ console.warn("Firebase 초기화 실패 → 기기저장 모드", e); }
/* ═══════════ Cloud Functions 호출 (직원 로그인·비밀번호) ═══════════ */
const FN_BASE=`https://asia-northeast3-${(window.FIREBASE_CONFIG||{}).projectId||"jhc-fleet"}.cloudfunctions.net/`;
let MY_PW_STATUS="";
const SESSION_MAX_DAYS=30, PW_MAX_DAYS=90;
function cachePwStatus(aid,status,changedAt){ try{ localStorage.setItem("jhc2_pwst_"+aid,JSON.stringify({status,changedAt:changedAt||null})); }catch(e){} }
function cachedPwStatus(aid){ try{ return JSON.parse(localStorage.getItem("jhc2_pwst_"+aid)||"null"); }catch(e){ return null; } }
function pwStatusFrom(status,changedAt){
  if(status==="expired") return "expired";
  if(status!=="changed") return "initial";
  const t=Number(changedAt)||0;
  return !t||Date.now()-t>PW_MAX_DAYS*86400000?"expired":"changed";
}
const PW_RULE_MSG="새 비밀번호는 영문과 숫자를 모두 포함해 8자 이상이어야 하며 특수문자는 사용할 수 없습니다";
/* 2026-12-17 보안 PW-01·02(조치지시-20261217) 비밀번호 칸 공용 — 통합앱 PwInput.tsx 와 같은 동작
   「보기」로 실제 들어간 글자 확인 · 한글 입력 경고 · Caps Lock 경고 · 자동수정(자동 대문자·맞춤법) 끄기
   (통합앱 사고: 자동 채움된 예전 비밀번호 · 한/영 상태 · 대소문자를 화면에서 확인할 방법이 없어 5회 잠김) */
const PW_HANGUL_RE=/[ᄀ-ᇿ㄰-㆏가-힯]/;
function pwField(id,ac,attrs=""){
  return `<div class="pw-box"><div class="pw-wrap"><input id="${id}" type="password" class="pw-inp" autocomplete="${ac}" autocapitalize="off" autocorrect="off" spellcheck="false" inputmode="text" ${attrs}><button type="button" class="pw-eye" onclick="togglePwField(this)" aria-pressed="false" aria-label="비밀번호 보기">보기</button></div><span class="pw-warn pw-hg" role="status" hidden>한글이 들어갔습니다 — 한/영 키를 확인해 주세요</span><span class="pw-warn pw-caps" role="status" hidden>Caps Lock(대문자)이 켜져 있습니다 — 영문 대·소문자는 구분됩니다</span></div>`;
}
function togglePwField(b){
  const i=b&&b.parentElement&&b.parentElement.querySelector("input"); if(!i) return;
  const show=i.type==="password"; i.type=show?"text":"password"; b.textContent=show?"숨기기":"보기";
  b.setAttribute("aria-pressed",String(show)); b.setAttribute("aria-label",show?"비밀번호 숨기기":"비밀번호 보기");
}
function pwBoxOf(t){ return t&&t.classList&&t.classList.contains("pw-inp")?t.closest(".pw-box"):null; }
document.addEventListener("input",e=>{ const bx=pwBoxOf(e.target); if(bx) bx.querySelector(".pw-hg").hidden=!PW_HANGUL_RE.test(e.target.value||""); });
["keydown","keyup"].forEach(ev=>document.addEventListener(ev,e=>{ const bx=pwBoxOf(e.target); if(bx&&e.getModifierState) bx.querySelector(".pw-caps").hidden=!e.getModifierState("CapsLock"); }));
document.addEventListener("focusout",e=>{ const bx=pwBoxOf(e.target); if(bx) bx.querySelector(".pw-caps").hidden=true; });
/* 비밀번호 변경 칸의 숨은 아이디 값 — 브라우저가 이 계정의 저장 비밀번호를 새 것으로 바꾸게 (직원 ID는 보통 이름) */
function pwUserName(){ let v=""; try{ v=sessionStorage.getItem("jhc2_lastid")||""; }catch(e){} return v||(SESSION&&SESSION.name)||""; }
const PW_OTHER_DEVICE_NOTE=`<p class="field-help">바꾼 뒤 <b>다른 기기에서는 새 비밀번호를 직접 입력</b>해 주세요. 자동 채움된 예전 비밀번호로 5회 틀리면 10분 잠깁니다.</p>`;
async function callFn(name,data,opts={}){
  const headers={"Content-Type":"application/json"};
  if(opts.auth){
    if(!fauth?.currentUser) throw new Error("다시 로그인해 주세요");
    headers.Authorization="Bearer "+await fauth.currentUser.getIdToken();
  }
  let res,body={};
  try{ res=await fetch(FN_BASE+name,{method:"POST",headers,body:JSON.stringify({data})}); }
  catch(e){ throw new Error("서버에 연결할 수 없습니다. 네트워크를 확인해 주세요"); }
  try{ body=await res.json(); }catch(e){ body={}; }
  if(!res.ok||body.error){
    const err=new Error(body.error?.message||"요청을 처리하지 못했습니다");
    err.code=body.error?.status||""; err.details=body.error?.details; throw err;
  }
  return body.result;
}
function pushTokenDocId(token){ return token.replace(/[^a-zA-Z0-9_-]/g,"_"); }
async function registerPushToken(){
  if(!useFB||!SESSION||isAdmin()||!("Notification" in window)||Notification.permission!=="granted"||!firebase.messaging) return false;
  try{
    serviceWorkerRegistration=serviceWorkerRegistration||await navigator.serviceWorker.register("sw.js");
    messaging=messaging||firebase.messaging();
    const options={serviceWorkerRegistration};
    if(SETTINGS.fcmVapidKey) options.vapidKey=SETTINGS.fcmVapidKey;
    const token=await messaging.getToken(options); if(!token) return false;
    await fdb.collection("pushTokens").doc(pushTokenDocId(token)).set({token,aid:SESSION.aid,name:SESSION.name,dept:SESSION.dept,active:true,updatedAt:firebase.firestore.FieldValue.serverTimestamp()},{merge:true});
    return true;
  }catch(error){ console.warn("푸시 알림 등록 실패",error); return false; }
}
async function registerPushTokenWithTimeout(timeoutMs=12000){
  let timer;
  try{
    return await Promise.race([registerPushToken(),new Promise(resolve=>{timer=setTimeout(()=>resolve(false),timeoutMs);})]);
  }finally{ clearTimeout(timer); }
}
function isDriverAccount(){ return !!SESSION&&SESSION.role==="user"&&!isAdmin(); }
function pushPermissionLabel(){
  if(!useFB) return "서버 연결 필요";
  if(!("Notification" in window)) return "현재 브라우저에서 알림 미지원";
  if(Notification.permission==="granted") return "알림 허용됨 · 기기 등록 필요";
  if(Notification.permission==="denied") return "휴대폰에서 JHC Fleet 알림이 꺼져 있습니다";
  return "알림 권한 설정 필요";
}
function renderPushGate(message=""){
  if(!isDriverAccount()) return;
  pushGatePassed=false;
  const modalRoot=$("#modal-root"); if(modalRoot) modalRoot.innerHTML="";
  document.body.classList.add("push-gated");
  updateShellMeta("my");
  $("#pageTitle").textContent="푸시 알림 필수 설정";
  $("#pageDesc").textContent="운행 종료 알림을 받을 수 있도록 현재 기기를 등록해 주세요.";
  $("#navbar").innerHTML=`<div class="nav-brand"><img src="icon-192.png" alt="재현하늘창 로고"><div><strong>JHC FLEET</strong><small>알림 설정 필요</small></div></div>`;
  const supported="Notification" in window,permission=supported?Notification.permission:"unsupported";
  const denied=permission==="denied",buttonText=denied?"알림을 켰습니다 · 확인":permission==="granted"?"설정 완료하기":"앱에서 알림 허용하기";
  $("#app").innerHTML=`<div class="push-gate-wrap"><section class="push-gate-card" aria-labelledby="pushGateTitle">
    <div class="push-gate-icon">🔔</div><h2 id="pushGateTitle">푸시 알림 설정이 필요합니다</h2>
    <p class="sub">운전자 계정은 미종료 운행 알림을 받을 수 있어야 앱을 사용할 수 있습니다.<br>Google 관리자 계정은 이 설정 대상에서 제외됩니다.</p>
    ${message?`<div class="banner warn" style="margin-top:16px">${esc(message)}</div>`:""}
    <div class="push-gate-status ${denied?"denied":""}"><i></i><span>${esc(pushPermissionLabel())}</span></div>
    ${denied?`<div class="push-gate-help-title">휴대폰에서 다음 4단계만 해주세요</div><ol class="push-gate-steps"><li>홈 화면의 <b>JHC Fleet 아이콘을 2초간 길게</b> 누릅니다.</li><li><b>ⓘ 앱 정보</b>를 누릅니다.</li><li><b>알림</b>을 누르고 <b>알림 허용</b>을 켭니다.</li><li>JHC Fleet로 돌아오면 <b>자동으로 확인</b>됩니다.</li></ol>`:`<div class="banner info">아래 초록색 버튼을 누르고 휴대폰 알림창에서 <b>허용</b>을 선택하세요.</div>`}
    <button class="btn grn" onclick="${denied?"reloadAfterPushPermissionChange()":"enableDrivePush()"}" ${pushGateBusy?"disabled":""}>${pushGateBusy?"잠시만 기다려 주세요…":buttonText}</button>
    <button class="btn sec" onclick="logout()">로그아웃</button>
    <p class="push-gate-note">처음 설정할 때는 앱에서 바로 허용할 수 있습니다.<br>한 번 차단한 경우에는 휴대폰의 JHC Fleet 앱 정보에서 다시 켜야 합니다.</p>
  </section></div>`;
  watchNotificationPermissionChange();
}
function reloadAfterPushPermissionChange(){
  pushGateBusy=false;
  location.reload();
}
async function watchNotificationPermissionChange(){
  if(notificationPermissionWatcher||!navigator.permissions?.query) return;
  try{
    notificationPermissionWatcher=await navigator.permissions.query({name:"notifications"});
    notificationPermissionWatcher.onchange=()=>{
      if(document.body.classList.contains("push-gated")) location.reload();
    };
  }catch(error){ notificationPermissionWatcher=null; }
}
async function verifyRequiredDriverPush(){
  if(!isDriverAccount()) return true;
  if(!useFB||!("Notification" in window)||Notification.permission!=="granted") return false;
  return await registerPushTokenWithTimeout();
}
async function retryRequiredPushRegistration(){
  if(!isDriverAccount()||pushGateBusy) return;
  if(!("Notification" in window)) return renderPushGate("Android Chrome 또는 알림을 지원하는 브라우저로 접속해 주세요.");
  if(Notification.permission!=="granted") return renderPushGate(Notification.permission==="denied"?"휴대폰의 JHC Fleet 앱 정보에서 알림 허용을 켜 주세요.":"초록색 알림 허용 버튼을 눌러 설정을 완료해 주세요.");
  pushGateBusy=true; renderPushGate();
  const registered=await registerPushTokenWithTimeout();
  pushGateBusy=false;
  if(!registered) return renderPushGate("기기 등록이 늦어지고 있습니다. 인터넷 연결을 확인하고 초록색 버튼을 다시 눌러 주세요.");
  pushGatePassed=true;
  await enterApp(true);
}
const LS={
  get(k){ try{return JSON.parse(localStorage.getItem("jhc2_"+k))||[]}catch(e){return[]} },
  set(k,v){ localStorage.setItem("jhc2_"+k,JSON.stringify(v)) }
};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const DATA_CACHE=new Map();
const DATA_CACHE_TTL={vehicles:60000,accounts:60000,trips:4000,users:60000,maintenance:30000,notices:30000,adminAccess:60000,auditLogs:4000};
function invalidateDataCache(...cols){ for(const col of cols) DATA_CACHE.delete(col); }
async function dbAll(col){
  if(useFB){
    const now=Date.now(),cached=DATA_CACHE.get(col),ttl=DATA_CACHE_TTL[col]??10000;
    if(cached?.data&&now-cached.at<ttl) return cached.data;
    if(cached?.pending) return cached.pending;
    const pending=fdb.collection(col).get().then(s=>{
      const data=s.docs.map(d=>({id:d.id,...d.data()})); DATA_CACHE.set(col,{data,at:Date.now()}); return data;
    }).catch(e=>{ DATA_CACHE.delete(col); throw e; });
    DATA_CACHE.set(col,{pending,at:now}); return pending;
  }
  return LS.get(col);
}
async function dbAdd(col,obj){
  if(useFB){ const r=await fdb.collection(col).add(obj); invalidateDataCache(col); return r.id; }
  obj.id=uid(); const a=LS.get(col); a.push(obj); LS.set(col,a); return obj.id;
}
async function dbUpd(col,id,patch){
  if(useFB){ await fdb.collection(col).doc(id).set(patch,{merge:true}); invalidateDataCache(col); return; }
  const a=LS.get(col); const i=a.findIndex(x=>x.id===id); if(i>-1){Object.assign(a[i],patch);LS.set(col,a);}
}
async function dbDel(col,id){
  if(useFB){ await fdb.collection(col).doc(id).delete(); invalidateDataCache(col); return; }
  LS.set(col,LS.get(col).filter(x=>x.id!==id));
}
async function getSettings(){
  if(useFB){ const d=await fdb.collection("settings").doc("main").get(); return d.exists?d.data():null; }
  const a=LS.get("settings"); return a.length?a[0]:null;
}
async function saveSettings(s){
  if(useFB){ await fdb.collection("settings").doc("main").set(s,{merge:true}); CORE_LOADED_AT=0; return; }
  const cur=(LS.get("settings")[0])||{}; LS.set("settings",[Object.assign(cur,s)]);
}

/* ═══════════ 시드 & 캐시 ═══════════ */
let VEHICLES=[],ACCOUNTS=[],SETTINGS={},CORE_LOADED_AT=0;
async function ensureSeed(){
  let st=await getSettings();
  if(useFB&&!isAdmin()){ SETTINGS=st||SETTINGS; return; }
  if(!st||st.seedV!==2){
    // 구버전 데이터 정리 후 v2 시드
    for(const col of ["vehicles","users","accounts"]){
      const old=await dbAll(col); for(const o of old) await dbDel(col,o.id);
    }
    for(const v of SEED_VEHICLES) await dbAdd("vehicles",{...v,active:true});
    for(const dept of Object.keys(SEED_ORG)) for(const name of SEED_ORG[dept])
      await dbAdd("accounts",{name,dept,userId:name,...(useFB?{}:{pw:INITIAL_EMPLOYEE_PASSWORD}),pwCaseInsensitive:false,passwordStatus:"initial",initialPasswordVersion:2,vehicle:SEED_VMAP[name]||"",sharedVehicleAccess:["가세현","이재일","신용희"].includes(name)});
    st=Object.assign({extraHolidays:"",seedV:2},st||{});
    st.seedV=2; await saveSettings(st);
  }
  SETTINGS=st;
}
async function ensureRequiredAccounts(){
  if(!useFB||!fauth?.currentUser||!isAdmin()) return 0;
  const current=await dbAll("accounts");
  let changed=0;
  for(const required of REQUIRED_ACCOUNTS){
    const existing=current.find(a=>a.name===required.name||a.userId===required.name);
    if(!existing){
      const account={name:required.name,dept:required.dept,title:required.title,userId:required.name,pwCaseInsensitive:false,passwordStatus:"initial",initialPasswordVersion:2,vehicle:"",vehicles:[],sharedVehicleAccess:true};
      await auditedMutation({operation:"create",collection:"accounts",before:null,after:account,reason:"전체 조직도 누락 계정 보정 · 공용차량 이용 권한 부여",label:required.name});
      current.push(account); changed++;
    }else{
      const patch={};
      if(existing.dept!==required.dept) patch.dept=required.dept;
      if(existing.title!==required.title) patch.title=required.title;
      if(existing.sharedVehicleAccess!==true) patch.sharedVehicleAccess=true;
      if(Object.keys(patch).length){
        await auditedMutation({operation:"update",collection:"accounts",id:existing.id,before:existing,after:patch,reason:"전체 조직도 구매부 정보 보정 · 공용차량 이용 권한 부여",label:required.name});
        Object.assign(existing,patch); changed++;
      }
    }
  }
  return changed;
}
async function loadCore(force=false){
  if(!force&&VEHICLES.length&&ACCOUNTS.length&&Date.now()-CORE_LOADED_AT<60000) return;
  // 직원은 비밀번호 정보가 없는 users(표시용 사본)만 읽고, 관리자는 accounts 원본을 읽습니다.
  const accountsCol=(useFB&&!isAdmin())?"users":"accounts";
  const [vehicles,accounts,settings]=await Promise.all([dbAll("vehicles"),dbAll(accountsCol),getSettings()]);
  VEHICLES=vehicles.filter(v=>v.active!==false).sort((a,b)=>(a.dept||"").localeCompare(b.dept||"")||a.plate.localeCompare(b.plate));
  ACCOUNTS=accounts.sort((a,b)=>(a.dept||"").localeCompare(b.dept||"")||(a.name||"").localeCompare(b.name||""));
  SETTINGS=settings||SETTINGS; CORE_LOADED_AT=Date.now();
  if(useFB&&isAdmin()) syncUsersMirror(accounts).catch(e=>console.warn("users 사본 동기화 실패",e));
}
function userMirrorDoc(a){
  const vehicles=accountVehiclePlates(a);
  return {name:a.name||"",dept:a.dept||"",title:a.title||"",vehicle:vehicles[0]||"",vehicles,sharedVehicleAccess:a.sharedVehicleAccess===true};
}
const stableJson=o=>JSON.stringify(o,Object.keys(o).sort());
let USERS_MIRROR_SIG="";
async function syncUsersMirror(accounts){
  if(!useFB||!isAdmin()) return;
  const want=new Map(accounts.map(a=>[a.id,userMirrorDoc(a)]));
  const sig=JSON.stringify([...want.entries()].sort((x,y)=>x[0].localeCompare(y[0])));
  if(sig===USERS_MIRROR_SIG) return;
  const snap=await fdb.collection("users").get(),have=new Map(snap.docs.map(d=>[d.id,d.data()])),ops=[];
  for(const [id,doc] of want) if(!have.has(id)||stableJson(have.get(id))!==stableJson(doc)) ops.push(["set",id,doc]);
  for(const id of have.keys()) if(!want.has(id)) ops.push(["del",id]);
  for(let i=0;i<ops.length;i+=400){
    const batch=fdb.batch();
    for(const [kind,id,doc] of ops.slice(i,i+400)){
      const ref=fdb.collection("users").doc(id);
      if(kind==="set") batch.set(ref,doc); else batch.delete(ref);
    }
    await batch.commit();
  }
  USERS_MIRROR_SIG=sig; invalidateDataCache("users");
}

/* ═══════════ 유틸 ═══════════ */
const $=s=>document.querySelector(s);
const todayStr=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const nowTime=()=>{const d=new Date();return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")};
function isOffday(ds){
  const d=new Date(ds+"T00:00:00"); const w=d.getDay();
  if(w===0||w===6) return true;
  const extra=(SETTINGS.extraHolidays||"").split(/[\s,]+/).filter(Boolean);
  return HOLIDAYS.includes(ds)||extra.includes(ds);
}
const REMINDER_HOURS=[19,20,21,22];
let reminderTimer=null,reminderTrip=null,reminderChoice="finish";
function currentReminderHour(date=new Date()){ const hour=date.getHours();return REMINDER_HOURS.includes(hour)?hour:null; }
function reminderKey(trip,hour){ return `jhc2_drive_reminder_${trip.id}_${todayStr()}_${hour}`; }
function isTripDriver(trip){ return !!SESSION&&!isAdmin()&&trip&&trip.uid===SESSION.aid; }
async function enableDrivePush(){
  if(pushGateBusy) return;
  const wasGated=document.body.classList.contains("push-gated");
  if(!("Notification" in window)){
    if(wasGated) renderPushGate("Android Chrome 또는 알림을 지원하는 브라우저로 접속해 주세요.");
    return toast("이 브라우저는 푸시 알림을 지원하지 않습니다");
  }
  if(Notification.permission==="denied"){
    pushGatePassed=false;
    renderPushGate("휴대폰의 JHC Fleet 앱 정보에서 알림 허용을 켜 주세요.");
    return toast("JHC Fleet 알림이 꺼져 있습니다");
  }
  const permission=Notification.permission==="granted"?"granted":await Notification.requestPermission();
  if(permission!=="granted"){
    pushGatePassed=false;
    renderPushGate("앱을 사용하려면 Chrome의 알림 요청에서 허용을 선택해 주세요.");
    return toast("브라우저 알림 권한이 허용되지 않았습니다");
  }
  pushGateBusy=true;
  if(wasGated) renderPushGate();
  const registered=await registerPushTokenWithTimeout();
  pushGateBusy=false;
  if(!registered){
    pushGatePassed=false;
    if(wasGated) renderPushGate("기기 등록이 늦어지고 있습니다. 인터넷 연결을 확인하고 초록색 버튼을 다시 눌러 주세요.");
    return toast("푸시 설정을 확인해 주세요");
  }
  pushGatePassed=true;
  toast("운행 종료 푸시 알림을 사용합니다");
  if(wasGated) await enterApp(true); else nav("my");
}
function reminderSignal(){
  try{
    if(navigator.vibrate) navigator.vibrate([180,100,180]);
    const AudioCtx=window.AudioContext||window.webkitAudioContext;
    if(AudioCtx){const ctx=new AudioCtx(),osc=ctx.createOscillator(),gain=ctx.createGain();osc.frequency.value=880;gain.gain.value=.07;osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.22);}
  }catch(e){}
}
function selectReminderChoice(choice){
  reminderChoice=choice==="continue"?"continue":"finish";
  document.querySelectorAll("[data-reminder-choice]").forEach(button=>button.classList.toggle("act",button.dataset.reminderChoice===reminderChoice));
  const label=$("#reminderKmLabel"),save=$("#reminderSave"),note=$("#reminderKmNote"),next=$("#reminderNext");
  if(label) label.textContent=reminderChoice==="continue"?"현재 KM":"종료 KM";
  if(save){save.textContent=reminderChoice==="continue"?"계속 운행으로 저장":"운행 종료 저장";save.className=`btn ${reminderChoice==="continue"?"drive-start-btn":"drive-end-btn"}`;}
  if(note) note.textContent=reminderChoice==="continue"?"현재 KM을 저장하고 운행 상태는 유지합니다.":"출발 KM보다 작은 값은 저장할 수 없습니다.";
  if(next) next.classList.toggle("show",reminderChoice==="continue");
}
function openDriveReminder(trip,hour=currentReminderHour()||19,choice="finish"){
  if(!isTripDriver(trip)) return;
  reminderTrip=trip; reminderChoice=choice;
  const vehicle=VEHICLES.find(v=>v.plate===trip.vehicle),nextHour=hour<22?`${String(hour+1).padStart(2,"0")}:00`:"오늘 마지막 알림";
  modal(`<section class="drive-reminder" role="dialog" aria-modal="true" aria-labelledby="driveReminderTitle">
    <div class="reminder-head"><div class="reminder-bell">♧</div><div><h3 id="driveReminderTitle">운행 종료 확인이 필요합니다</h3><p class="sub">회사 영업일 ${String(hour).padStart(2,"0")}:00 · 소리와 진동으로 안내</p><div class="reminder-recipient">운전자 본인 알림</div></div></div>
    <div class="reminder-hours">${REMINDER_HOURS.map(h=>`<div class="reminder-hour ${h===hour?"act":""}">${String(h).padStart(2,"0")}:00</div>`).join("")}</div>
    <div class="reminder-trip"><div><span>차량</span><strong>${esc(trip.vehicle)} · ${esc(vehicle?.model||trip.model||"")}</strong></div><div><span>출발 시각</span><strong>${esc(trip.startTime||"-")}</strong></div><div><span>출발 KM</span><strong>${fmt(trip.startKm)} KM</strong></div></div>
    <div class="reminder-choices" role="group" aria-label="운행 상태 선택"><button type="button" class="reminder-choice" data-reminder-choice="finish" onclick="selectReminderChoice('finish')"><strong>1. 운행 종료</strong><span>종료 KM을 입력하고 운행을 마감합니다.</span></button><button type="button" class="reminder-choice" data-reminder-choice="continue" onclick="selectReminderChoice('continue')"><strong>2. 계속 운행 중</strong><span>1시간 후 다시 알림을 받고 현재 KM을 입력합니다.</span></button></div>
    <label id="reminderKmLabel" for="reminderKm">종료 KM</label><input id="reminderKm" type="number" inputmode="numeric" min="${+trip.startKm}" placeholder="현재 계기판 숫자 입력"><div class="reminder-next" id="reminderNext">다음 알림: ${nextHour}</div><p class="field-help" id="reminderKmNote"></p>
    <div class="reminder-actions"><button type="button" class="btn sec" onclick="closeModal()">닫기</button><button type="button" class="btn drive-end-btn" id="reminderSave" onclick="saveDriveReminder()">운행 종료 저장</button></div></section>`);
  selectReminderChoice(choice);reminderSignal();
}
async function saveDriveReminder(){
  const trip=reminderTrip,km=+( $("#reminderKm")?.value||0 );
  if(!trip||!isTripDriver(trip)) return toast("운전자 본인만 처리할 수 있습니다");
  if(!km) return toast("현재 계기판 KM을 입력하세요");
  if(km<+trip.startKm) return toast("출발 KM보다 작은 값은 저장할 수 없습니다");
  if(DRIVE_BUSY) return;
  setDriveBusy(true);
  try{ const latest=(await freshTrips()).find(t=>t.id===trip.id); if(!latest||!isRunningTrip(latest)){ closeModal(); toast("이미 종료된 운행입니다"); return nav(VIEW); } }
  finally{ setDriveBusy(false); }
  if(reminderChoice==="finish"){
    if(km<=+trip.startKm) return toast("종료 KM은 출발 KM보다 커야 합니다");
    await dbUpd("trips",trip.id,{endKm:km,dist:km-(+trip.startKm),endDate:todayStr(),endTime:nowTime(),status:"완료",reminderAction:"finish",reminderActionAt:new Date().toISOString()});
    closeModal();toast(`운행 종료 · ${fmt(km-(+trip.startKm))} km`);await nav(VIEW);return;
  }
  const hour=new Date().getHours();
  await dbUpd("trips",trip.id,{lastReportedKm:km,lastReminderResponseAt:new Date().toISOString(),reminderAction:"continue",reminderNextHour:hour<22?hour+1:null});
  closeModal();toast(hour<22?"계속 운행으로 저장했습니다. 1시간 후 다시 알립니다.":"계속 운행으로 저장했습니다. 오늘 알림은 종료됩니다.");
}
async function checkDriveReminder(force=false){
  if(!SESSION||isAdmin()||isOffday(todayStr())||$(".drive-reminder")) return;
  const hour=currentReminderHour();if(!hour&&!force) return;
  const trip=openTrip((await dbAll("trips")).filter(t=>t.uid===SESSION.aid));
  if(!trip||trip.date>todayStr()) return;
  const alertHour=hour||19,key=reminderKey(trip,alertHour);if(!force&&localStorage.getItem(key)) return;
  localStorage.setItem(key,new Date().toISOString());openDriveReminder(trip,alertHour,"finish");
}
function startDriveReminderMonitor(){clearInterval(reminderTimer);reminderTimer=setInterval(()=>checkDriveReminder().catch(console.warn),30000);setTimeout(()=>checkDriveReminder().catch(console.warn),1200);}

  /* 운행 시작 미입력 알림 (평일 08·09·10시) */
  const START_REMINDER_HOURS=[8,9,10];
  let startReminderTimer=null;
  function currentStartReminderHour(date=new Date()){ const hour=date.getHours();return START_REMINDER_HOURS.includes(hour)?hour:null; }
  function startReminderKey(hour,dateStr=todayStr()){ return `jhc2_start_reminder_${SESSION?.aid}_${dateStr}_${hour}`; }
  function holidaySelfReportKey(dateStr=todayStr()){ return `jhc2_start_holiday_${SESSION?.aid}_${dateStr}`; }
  function hasAssignedVehicle(){ return !!SESSION&&accountVehiclePlates(SESSION).length>0; }
  async function hasStartedTripToday(){
      if(!SESSION) return true;
      const trips=(await dbAll("trips")).filter(t=>t.uid===SESSION.aid&&t.date===todayStr());
      return trips.length>0;
  }
  function openStartReminder(hour){
      reminderSignal();
      const plates=accountVehiclePlates(SESSION),nextHour=hour<10?`${String(hour+1).padStart(2,"0")}:00`:"오늘 마지막 알림";
      modal(`<section class="drive-reminder" role="dialog" aria-modal="true" aria-labelledby="startReminderTitle">
          <div class="reminder-head"><div class="reminder-bell">▲</div><div><h3 id="startReminderTitle">운행 시작 확인이 필요합니다</h3><p class="sub">회사 영업일 ${String(hour).padStart(2,"0")}:00 · 소리와 진동으로 안내</p><div class="reminder-recipient">${esc(SESSION.name)} 님 · ${esc(plates.join(", ")||"지정 차량")}</div></div></div>
    <div class="reminder-hours">${START_REMINDER_HOURS.map(h=>`<div class="reminder-hour ${h===hour?"act":""}">${String(h).padStart(2,"0")}:00</div>`).join("")}</div>
        <p class="field-help">오늘 운행을 시작하시면 [운행 입력] 메뉴에서 출발 계기판 KM을 기록해 주세요.</p>
            <div class="reminder-actions" style="display:flex;flex-direction:column;gap:8px">
                  <button type="button" class="btn grn drive-start-btn" onclick="closeModal();nav('drive')">① 시작 버튼 입력</button>
                        <button type="button" class="btn sec" onclick="closeModal()">② 잠시 후 입력 (${nextHour})</button>
                              <button type="button" class="btn" style="background:var(--jhc-muted)" onclick="reportTodayHoliday()">③ 금일 휴일 (오늘 운행하지 않음)</button>
                                  </div></section>`);
  }
  async function reportTodayHoliday(){
      localStorage.setItem(holidaySelfReportKey(),new Date().toISOString());
      if(useFB&&fdb&&SESSION){
            try{
                    await fdb.collection("selfHolidayReports").doc(`${SESSION.aid}_${todayStr()}`).set({aid:SESSION.aid,name:SESSION.name,dept:SESSION.dept,date:todayStr(),reportedAt:firebase.firestore.FieldValue.serverTimestamp(),kind:"leave",by:"self"},{merge:true});
            }catch(e){ console.warn("휴일 신고 저장 실패",e); }
      }
      closeModal();
      toast("오늘은 휴일로 표시했습니다. 이후 시작 알림이 표시되지 않습니다.");
  }
  async function checkStartReminder(force=false){
      if(!SESSION||isAdmin()||isOffday(todayStr())||$(".drive-reminder")) return;
      if(!hasAssignedVehicle()) return;
      if(localStorage.getItem(holidaySelfReportKey())) return;
      const hour=currentStartReminderHour();if(!hour&&!force) return;
      const alertHour=hour||8,key=startReminderKey(alertHour);if(!force&&localStorage.getItem(key)) return;
      if(await hasStartedTripToday()) return;
      localStorage.setItem(key,new Date().toISOString());openStartReminder(alertHour);
  }
  function startStartReminderMonitor(){clearInterval(startReminderTimer);startReminderTimer=setInterval(()=>checkStartReminder().catch(console.warn),30000);setTimeout(()=>checkStartReminder().catch(console.warn),1500);}

  /* 주간 개인별 습관 점검 팝업 (매주 월요일 08시) */
  let weeklyReportTimer=null;
  function mondayOf(dateStr){ const d=new Date(dateStr+"T00:00:00");const day=d.getDay();const diff=day===0?-6:1-day;d.setDate(d.getDate()+diff);return localDateValue(d); }
  function addDaysStr(dateStr,n){ const d=new Date(dateStr+"T00:00:00");d.setDate(d.getDate()+n);return localDateValue(d); }
  function prevWeekRange(baseDateStr=todayStr()){ const thisMonday=mondayOf(baseDateStr),prevMonday=addDaysStr(thisMonday,-7),prevFriday=addDaysStr(prevMonday,4);return {from:prevMonday,to:prevFriday}; }
  function weeklyReportKey(weekStart){ return `jhc2_weekly_report_${SESSION?.aid}_${weekStart}`; }
  function workdaysInRangeClient(from,to){ const days=[];let d=new Date(from+"T00:00:00");const end=new Date(to+"T00:00:00");while(d<=end){const ds=localDateValue(d);if(!isOffday(ds))days.push(ds);d.setDate(d.getDate()+1);}return days; }
  function computePersonalWeekStats(from,to,trips){
      const days=workdaysInRangeClient(from,to);
      let successDays=0,failDays=0;const details=[];
      for(const ds of days){
            const dayTrips=trips.filter(t=>t.date===ds);
            const started=dayTrips.length>0;
            const ended=dayTrips.some(t=>!isRunningTrip(t));
            if(!started){ failDays++; details.push({date:ds,ok:false,reason:"미시작"}); }
            else if(!ended){ failDays++; details.push({date:ds,ok:false,reason:"종료 미완료"}); }
            else { successDays++; details.push({date:ds,ok:true,reason:"완료"}); }
      }
      return {totalDays:days.length,successDays,failDays,details};
  }
  function openWeeklyReportPopup(stats,from,to){
      const {successDays,failDays,totalDays,details}=stats,need=failDays>0;
      modal(`<section class="drive-reminder weekly-report" role="dialog" aria-modal="true" aria-labelledby="weeklyReportTitle">
          <div class="reminder-head"><div class="reminder-bell">■</div><div><h3 id="weeklyReportTitle">주간 운행기록 점검</h3><p class="sub">${esc(from)} ~ ${esc(to)} · ${esc(SESSION.name)} 님의 지난주 시작·종료 기록입니다.</p></div></div>
              <p style="font-size:15px;font-weight:800;margin:10px 0;color:${need?"var(--red)":"var(--grn)"}">${totalDays}일 중 ${successDays}일 성공, ${failDays}일 실패${need?" — 개선이 필요합니다.":" — 잘 지켜주고 계십니다!"}</p>
                  <div class="tbl-wrap"><table><thead><tr><th>일자</th><th>결과</th></tr></thead><tbody>
                      ${details.map(x=>`<tr><td>${esc(x.date)}</td><td>${x.ok?`<span class="status-pill ok">완료</span>`:`<span class="status-pill due">${esc(x.reason)}</span>`}</td></tr>`).join("")||"<tr><td colspan=2>해당 주간 근무일 없음</td></tr>"}
                          </tbody></table></div>
                              <button class="btn" onclick="closeModal()">확인</button></section>`);
  }
  async function checkWeeklyPersonalReport(force=false){
      if(!SESSION||isAdmin()||$(".drive-reminder")) return;
      if(!hasAssignedVehicle()) return;
      const now=new Date();
      if(!force&&!(now.getDay()>=1&&now.getDay()<=5&&(now.getDay()>1||now.getHours()>=8))) return;
      const {from,to}=prevWeekRange();
      const key=weeklyReportKey(from);if(!force&&localStorage.getItem(key)) return;
      const trips=(await dbAll("trips")).filter(t=>t.uid===SESSION.aid&&t.date>=from&&t.date<=to);
      const stats=computePersonalWeekStats(from,to,trips);
      localStorage.setItem(key,new Date().toISOString());
      openWeeklyReportPopup(stats,from,to);
  }
  function startWeeklyReportMonitor(){clearInterval(weeklyReportTimer);weeklyReportTimer=setInterval(()=>checkWeeklyPersonalReport().catch(console.warn),300000);setTimeout(()=>checkWeeklyPersonalReport().catch(console.warn),2000);}

  
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=n=>n==null||n===""?"-":Number(n).toLocaleString();
function toast(m){const t=$("#toast");t.textContent=m;t.style.display="block";clearTimeout(t._h);t._h=setTimeout(()=>t.style.display="none",Math.max(2500,Math.min(8000,String(m).length*110)));}
let PW_GATE_OPEN=false;
function modal(html){ if(PW_GATE_OPEN) return; $("#modal-root").innerHTML='<div class="modal-bg" onclick="if(event.target===this)closeModal()"><div class="modal">'+html+'</div></div>';}
function closeModal(force){ if(PW_GATE_OPEN&&force!==true) return; $("#modal-root").innerHTML=""; }
async function vehicleTrips(plate){
  if(!canAccessVehicle(plate)) return [];
  return (await dbAll("trips")).filter(t=>t.vehicle===plate);
}
function lastKm(trips){ let m=0; for(const t of trips){ if(t.endKm&&+t.endKm>m)m=+t.endKm; if(t.lastReportedKm&&+t.lastReportedKm>m)m=+t.lastReportedKm; if(t.startKm&&+t.startKm>m)m=+t.startKm;} return m; }
function isRunningTrip(trip){ return !!trip&&(trip.status==="운행중"||trip.endKm==null||trip.endKm===""); }
function openTrip(trips){ return trips.filter(isRunningTrip).sort((a,b)=>(b.date+(b.startTime||"")).localeCompare(a.date+(a.startTime||"")))[0]; }

/* ═══════════ 세션 · 로그인 ═══════════ */
let SESSION=null;
// Firebase 모드의 세션은 Firebase Auth(사용자 지정 토큰/Google)가 유지합니다. 기기 저장 모드에서만 localStorage를 씁니다.
function saveSession(){ if(!useFB) localStorage.setItem("jhc2_sess",JSON.stringify(SESSION)); }
function loadSession(){ if(useFB){ SESSION=null; return; } try{SESSION=JSON.parse(localStorage.getItem("jhc2_sess"))}catch(e){SESSION=null} }
function normalizedEmail(value){ return String(value||"").trim().toLowerCase(); }
function isAdmin(){
  const user=fauth?.currentUser,email=normalizedEmail(user?.email);
  return !!(SESSION&&SESSION.role==="admin"&&user&&email&&email===normalizedEmail(SESSION.adminEmail));
}
function isRootAdmin(){ return isAdmin()&&normalizedEmail(SESSION.adminEmail)===ROOT_ADMIN_EMAIL; }
const MAX_ASSIGNED_VEHICLES=3;
function accountVehiclePlates(account){
  if(!account) return [];
  const raw=Array.isArray(account.vehicles)&&account.vehicles.length?account.vehicles:(account.vehicle?[account.vehicle]:[]);
  return [...new Set(raw.filter(Boolean))].slice(0,MAX_ASSIGNED_VEHICLES);
}
function userSession(acc){
  const vehicles=accountVehiclePlates(acc);
  return {aid:acc.id||acc.aid,name:acc.name,dept:acc.dept,role:"user",vehicle:vehicles[0]||"",vehicles,sharedVehicleAccess:acc.sharedVehicleAccess===true};
}
function canUseSharedVehicles(account){ return account?.sharedVehicleAccess===true; }
function vehicleOwners(plate){ return ACCOUNTS.filter(a=>accountVehiclePlates(a).includes(plate)); }
function vehicleOwnerNames(plate){ return vehicleOwners(plate).map(a=>a.name).join(", "); }
const HANGUL_INITIAL=[..."ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"];
const HANGUL_MEDIAL=[..."ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ"];
const HANGUL_FINAL=["",..."ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ"];
const HANGUL_COMPOUND_MEDIAL={"ㅗㅏ":"ㅘ","ㅗㅐ":"ㅙ","ㅗㅣ":"ㅚ","ㅜㅓ":"ㅝ","ㅜㅔ":"ㅞ","ㅜㅣ":"ㅟ","ㅡㅣ":"ㅢ"};
const HANGUL_COMPOUND_FINAL={"ㄱㅅ":"ㄳ","ㄴㅈ":"ㄵ","ㄴㅎ":"ㄶ","ㄹㄱ":"ㄺ","ㄹㅁ":"ㄻ","ㄹㅂ":"ㄼ","ㄹㅅ":"ㄽ","ㄹㅌ":"ㄾ","ㄹㅍ":"ㄿ","ㄹㅎ":"ㅀ","ㅂㅅ":"ㅄ"};
function modernJamoToCompatibility(char){
  const code=char.codePointAt(0);
  if(code>=0x1100&&code<=0x1112) return HANGUL_INITIAL[code-0x1100];
  if(code>=0x1161&&code<=0x1175) return HANGUL_MEDIAL[code-0x1161];
  if(code>=0x11a8&&code<=0x11c2) return HANGUL_FINAL[code-0x11a8+1];
  return char;
}
function composeCompatibilityJamo(value){
  const chars=Array.from(String(value??"").normalize("NFD"),modernJamoToCompatibility);
  let out="",i=0;
  while(i<chars.length){
    const initial=HANGUL_INITIAL.indexOf(chars[i]),firstMedial=chars[i+1];
    let medial=HANGUL_MEDIAL.indexOf(firstMedial);
    if(initial<0||medial<0){ out+=chars[i++]; continue; }
    i+=2;
    const compoundMedial=HANGUL_COMPOUND_MEDIAL[firstMedial+(chars[i]||"")];
    if(compoundMedial){ medial=HANGUL_MEDIAL.indexOf(compoundMedial); i++; }
    let final=0;
    const firstFinal=chars[i],firstFinalIndex=HANGUL_FINAL.indexOf(firstFinal);
    if(firstFinalIndex>0&&!HANGUL_MEDIAL.includes(chars[i+1])){
      let finalChar=firstFinal; i++;
      const compoundFinal=HANGUL_COMPOUND_FINAL[finalChar+(chars[i]||"")];
      if(compoundFinal&&!HANGUL_MEDIAL.includes(chars[i+1])){ finalChar=compoundFinal; i++; }
      final=HANGUL_FINAL.indexOf(finalChar);
    }
    out+=String.fromCodePoint(0xac00+(initial*21+medial)*28+final);
  }
  return out.normalize("NFC");
}
function normalizeCredential(value,trim=false){
  const normalized=composeCompatibilityJamo(String(value??"").replace(/[\u200B-\u200D\u2060\uFEFF]/g,""));
  return trim?normalized.trim():normalized;
}
function passwordMatches(account,entered){
  const stored=normalizeCredential(account?.pw,true), value=normalizeCredential(entered,true);
  return account?.pwCaseInsensitive===true?stored.toLowerCase()===value.toLowerCase():stored===value;
}
function isLegacyInitialPassword(account){
  return !!account&&normalizeCredential(account.pw,true)===normalizeCredential(account.name,true);
}
function accountPasswordState(account){
  if(account?.passwordStatus==="initial"||isLegacyInitialPassword(account)) return "initial";
  return "changed";
}
  function initialPasswordGateNeeded(){
    if(!SESSION||isAdmin()) return false;
    if(useFB) return MY_PW_STATUS!=="changed";
    const acc=ACCOUNTS.find(a=>a.id===SESSION.aid);
    return !!acc&&accountPasswordState(acc)==="initial";
  }
function validNewPassword(value){
  return /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,64}$/.test(value);
}
function auditSafe(value){
  if(value==null||typeof value!=="object") return value;
  if(Array.isArray(value)) return value.map(auditSafe);
  const out={};
  for(const [key,item] of Object.entries(value)) out[key]=/pw|password/i.test(key)?"[보호됨]":auditSafe(item);
  return out;
}
function auditRecord({operation,collection,targetId,label,before,after,reason}){
  return {
    operation,collection,targetId:targetId||"",label:label||targetId||collection,
    operatorName:SESSION?.operatorName||"미확인",adminEmail:SESSION?.adminEmail||"",adminUid:SESSION?.adminUid||"",reason:reason||"신규 등록",
    before:auditSafe(before||null),after:auditSafe(after||null),createdAt:new Date().toISOString()
  };
}
async function auditedMutation({operation,collection,id,before,after,reason,label}){
  if(!isAdmin()) throw new Error("관리자만 변경할 수 있습니다");
  const why=String(reason||"").trim();
  if((operation==="update"||operation==="delete")&&!why) throw new Error("변경 사유를 입력하세요");
  const recordedAfter=operation==="update"?{...(before||{}),...(after||{})}:after;
  let targetId=id||"";
  if(useFB){
    const targetRef=id?fdb.collection(collection).doc(id):fdb.collection(collection).doc();
    targetId=targetRef.id;
    const logRef=fdb.collection("auditLogs").doc();
    const batch=fdb.batch();
    if(operation==="create") batch.set(targetRef,after);
    else if(operation==="update") batch.set(targetRef,after,{merge:true});
    else if(operation==="delete") batch.delete(targetRef);
    else throw new Error("지원하지 않는 변경 작업입니다");
    batch.set(logRef,{...auditRecord({operation,collection,targetId,label,before,after:recordedAfter,reason:why}),serverAt:firebase.firestore.FieldValue.serverTimestamp()});
    await batch.commit();
    invalidateDataCache(collection,"auditLogs");
    if(collection==="vehicles"||collection==="accounts"||collection==="settings") CORE_LOADED_AT=0;
    return targetId;
  }
  if(collection==="settings"&&id==="main") await saveSettings(after);
  else if(operation==="create") targetId=await dbAdd(collection,{...after});
  else if(operation==="update") await dbUpd(collection,id,after);
  else if(operation==="delete") await dbDel(collection,id);
  await dbAdd("auditLogs",auditRecord({operation,collection,targetId,label,before,after:recordedAfter,reason:why}));
  return targetId;
}
let loginComposing=false,loginAfterComposition=false,loginSettleTimer=null;
function startLoginComposition(){ loginComposing=true; }
function queueSettledLogin(){
  clearTimeout(loginSettleTimer);
  loginSettleTimer=setTimeout(()=>{
    loginSettleTimer=null;
    if(loginComposing){ loginAfterComposition=true; return; }
    loginAfterComposition=false;
    doLogin();
  },120);
}
function finishLoginComposition(){
  loginComposing=false;
  if(loginAfterComposition) queueSettledLogin();
}
function requestLogin(){
  loginAfterComposition=true;
  if(loginComposing&&document.activeElement?.blur) document.activeElement.blur();
  queueSettledLogin();
}
function loginOnEnter(event){
  if(event.key!=="Enter") return;
  event.preventDefault();
  loginAfterComposition=true;
  if((event.isComposing||event.keyCode===229||loginComposing)&&event.target?.blur) event.target.blur();
  queueSettledLogin();
}
function renderLogin(msg){
  loginComposing=false; loginAfterComposition=false; clearTimeout(loginSettleTimer); loginSettleTimer=null;
  document.body.classList.remove("inapp","push-gated");
  const navEl=$("#navbar"); if(navEl) navEl.innerHTML="";
  $("#login").style.display="flex"; $("#app").innerHTML="";
  $("#login").innerHTML=`
  <div class="login-card">
    <img src="logo-h.png" alt="${COMPANY}">
    <div class="login-kicker">CORPORATE FLEET OPERATIONS</div>
    ${msg?`<div class="banner warn">${esc(msg)}</div>`:""}
    <label>ID</label><input id="liId" value="${esc(localStorage.getItem("jhc2_saveid")||"")}" autocomplete="username" autocapitalize="off" spellcheck="false" oncompositionstart="startLoginComposition()" oncompositionend="finishLoginComposition()" onkeydown="loginOnEnter(event)">
    <label>PW</label>${pwField("liPw","current-password",'oncompositionstart="startLoginComposition()" oncompositionend="finishLoginComposition()" onkeydown="loginOnEnter(event)"')}
    <div class="chk"><input type="checkbox" id="liSave" ${localStorage.getItem("jhc2_saveid")?"checked":""}><label for="liSave" style="margin:0">아이디 저장</label></div>
    <button class="btn" style="background:var(--navy)" onclick="requestLogin()">직원 로그인</button>
    <button class="btn sec admin-login" onclick="requestAdminGoogleLogin()">Google 관리자 로그인</button>
    <p class="field-help" style="text-align:center">관리자는 등록된 본인 Google 계정으로만 접속할 수 있습니다.</p>
    <div class="note">ⓘ 접속 안내<br>${COMPANY} 임직원 전용 법인차량 관리 시스템입니다.<br>직원 ID는 이름이며, 초기 비밀번호는 총무부 안내를 확인하세요.</div>
    <p class="field-help" style="text-align:center;margin-top:12px;font-weight:600">${APP_VERSION_LABEL}</p>
  </div>`;
}
let loginBusy=false;
async function doLogin(){
  if(loginBusy) return;
  const id=normalizeCredential($("#liId").value,true), pw=normalizeCredential($("#liPw").value,true);
  if(!id||!pw) return toast("ID와 PW를 입력하세요");
  if($("#liSave").checked) localStorage.setItem("jhc2_saveid",id); else localStorage.removeItem("jhc2_saveid");
  loginBusy=true;
  try{
    if(!useFB){
      await ensureSeed(); await loadCore();
      const acc=ACCOUNTS.find(a=>normalizeCredential(a.userId,true)===id&&passwordMatches(a,pw));
      if(!acc) return toast("ID 또는 비밀번호가 올바르지 않습니다");
      seenNotices.clear(); SESSION=userSession(acc); saveSession(); enterApp(true); return;
    }
    let result;
    try{ result=await callFn("employeeLogin",{userId:id,pw}); }
    catch(e){ return toast(e.message||"로그인하지 못했습니다"); }
    resetClientData();
    try{ sessionStorage.setItem("jhc2_lastid",id); }catch(e){} // 2026-12-17 보안 PW-02: 변경 칸 숨은 아이디 값
    await fauth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);
    await fauth.signInWithCustomToken(result.token);
    seenNotices.clear();
    SESSION=userSession({id:result.profile.aid,...result.profile});
    MY_PW_STATUS=["changed","expired"].includes(result.profile.passwordStatus)?result.profile.passwordStatus:"initial";
    cachePwStatus(result.profile.aid,result.profile.passwordStatus,result.profile.pwChangedAt);
    try{ await loadCore(true); }catch(e){ console.warn(e); }
    enterApp(true);
  }catch(e){
    console.warn(e); toast("로그인 중 오류가 발생했습니다. 잠시 후 다시 시도하세요");
  }finally{ loginBusy=false; }
}
function resetClientData(){
  DATA_CACHE.clear(); CORE_LOADED_AT=0; ACCOUNTS=[]; VEHICLES=[]; USERS_MIRROR_SIG="";
}
/* 통합앱에서 출입권(#jhc_ticket)과 함께 열리면 다시 로그인하지 않고 들어간다. 실패하면 기존 로그인 화면 그대로(비상 경로) */
async function jhcShellLogin(){
  if(!useFB||!window.JHC) return false;
  const t=JHC.readTicket();
  if(!t) return false;
  try{
    const r=await JHC.exchange(JHC_EXCHANGE_URL,t);
    if(!r||!r.ok||!r.customToken) { toast("재현하늘창 통합 로그인에 실패했습니다. 아이디로 로그인해 주세요"); return false; }
    resetClientData();
    await fauth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);
    await fauth.signInWithCustomToken(r.customToken);
    seenNotices.clear();
    SESSION=userSession({id:r.profile.aid,...r.profile});
    MY_PW_STATUS="changed"; // 통합앱 비밀번호로 들어옴 — 이 앱 비밀번호 변경 안내는 띄우지 않음
    try{ await loadCore(true); }catch(e){ console.warn(e); }
    try{ JHC.logUsage("open"); }catch(e){}
    enterApp(true);
    return true;
  }catch(e){ console.warn("jhcShellLogin",e); return false; }
}
async function restoreEmployeeSession(){
  const user=fauth?.currentUser;
  if(!user) return false;
  try{
    const token=await user.getIdTokenResult(),aid=token.claims.aid;
    if(token.claims.role!=="employee"||!aid) return false;
    const authTime=Number(token.claims.auth_time)||0;
    if(!authTime||Date.now()/1000-authTime>SESSION_MAX_DAYS*86400) return "expired";
    const u=await fdb.collection("users").doc(aid).get();
    let st=null;
    try{ st=await fdb.collection("accountStatus").doc(aid).get(); }catch(e){ console.warn("비밀번호 상태 조회 실패 → 기기 기록 사용",e); }
    if(!u.exists) return false;
    SESSION=userSession({id:aid,...u.data()});
    const cached=cachedPwStatus(aid);
    MY_PW_STATUS=st&&st.exists?pwStatusFrom(st.data().passwordStatus,st.data().pwChangedAt)
      :cached?pwStatusFrom(cached.status,cached.changedAt):"initial";
    return true;
  }catch(e){ console.warn("직원 세션 복원 실패",e); return false; }
}
async function adminProfileForUser(user){
  const email=normalizedEmail(user?.email);
  if(!email) return null;
  if(email===ROOT_ADMIN_EMAIL) return {name:ROOT_ADMIN_NAME,email,root:true,active:true};
  if(!useFB) return null;
  const snap=await fdb.collection("adminAccess").doc(email).get();
  if(!snap.exists||snap.data().active===false) return null;
  const profile=snap.data();
  return ADMIN_OPERATORS.includes(profile.name)?{...profile,email,root:false}:null;
}
function createAdminSession(user,profile){
  return {aid:"__admin",name:"총무부 관리자",operatorName:profile.name,dept:"인사총무팀",role:"admin",vehicle:"",vehicles:[],adminEmail:normalizedEmail(user.email),adminUid:user.uid,root:profile.root===true,loginAt:new Date().toISOString()};
}
async function cleanupLegacyAdminCredentials(){
  if(!useFB||!isRootAdmin()) return;
  const snap=await fdb.collection("settings").doc("main").get();
  if(!snap.exists) return;
  const data=snap.data();
  if(!Object.prototype.hasOwnProperty.call(data,"adminId")&&!Object.prototype.hasOwnProperty.call(data,"adminPw")) return;
  const settingsRef=fdb.collection("settings").doc("main"),logRef=fdb.collection("auditLogs").doc(),batch=fdb.batch();
  batch.update(settingsRef,{adminId:firebase.firestore.FieldValue.delete(),adminPw:firebase.firestore.FieldValue.delete()});
  batch.set(logRef,{...auditRecord({operation:"update",collection:"settings",targetId:"main",label:"기존 공용 관리자 인증정보",before:{legacyAdminCredentials:"존재"},after:{legacyAdminCredentials:"삭제됨"},reason:"Google 개별 관리자 인증 전환"}),serverAt:firebase.firestore.FieldValue.serverTimestamp()});
  await batch.commit();
  delete SETTINGS.adminId; delete SETTINGS.adminPw;
}
async function requestAdminGoogleLogin(){
  if(!fauth||!useFB) return toast("Firebase 연결이 필요합니다");
  try{
    await fauth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);
    const provider=new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({prompt:"select_account"});
    const result=await fauth.signInWithPopup(provider),profile=await adminProfileForUser(result.user);
    if(!profile){ await fauth.signOut(); return toast("관리자로 등록되지 않은 Google 계정입니다"); }
    SESSION=createAdminSession(result.user,profile);
    resetClientData();
    await ensureSeed(); await loadCore(); await ensureRequiredAccounts(); await loadCore(true);
    seenNotices.clear(); aTab="status"; fleetStatusFilter="running";
    saveSession();
    try{ await cleanupLegacyAdminCredentials(); }catch(e){ console.warn("기존 관리자 인증정보 정리 실패",e); }
    await enterApp(true);
  }catch(e){
    if(e?.code!=="auth/popup-closed-by-user"&&e?.code!=="auth/cancelled-popup-request") console.warn(e);
    if(fauth?.currentUser) try{await fauth.signOut();}catch(signOutError){console.warn(signOutError);}
    toast(e?.code==="auth/popup-closed-by-user"?"Google 로그인이 취소되었습니다":"Google 관리자 로그인에 실패했습니다");
  }
}
async function restoreAdminSession(){
  const user=fauth?.currentUser;
  if(!user) return false;
  try{
    const profile=await adminProfileForUser(user);
    if(!profile){ await fauth.signOut(); return false; }
    SESSION=createAdminSession(user,profile); saveSession(); return true;
  }catch(e){ console.warn("관리자 세션 확인 실패",e); return false; }
}
async function logout(){
  clearInterval(reminderTimer);reminderTimer=null;reminderTrip=null;
  pushGatePassed=false;pushGateBusy=false;pushGateWentBackground=false;
  if(notificationPermissionWatcher) notificationPermissionWatcher.onchange=null;
  notificationPermissionWatcher=null;document.body.classList.remove("push-gated");
  seenNotices.clear(); SESSION=null; MY_PW_STATUS=""; PW_GATE_OPEN=false; closeModal(true); resetClientData(); localStorage.removeItem("jhc2_sess");
  if(fauth?.currentUser){ try{await fauth.signOut();}catch(e){console.warn(e);} }
  renderLogin();
}
const PAGE_META={
  home:["운영 현황","법인차량 운영 상태와 필요한 업무를 한눈에 확인합니다."],
  drive:["운행 입력","차량 선택부터 출발·도착 기록까지 빠르게 처리합니다."],
  shared:["운행 입력","차량 선택부터 출발·도착 기록까지 빠르게 처리합니다."],
  vehicles:["차량 관리","차량별 운행 상태, 담당자와 누적 주행거리를 확인합니다."],
  maint:["정비 관리","실제 교체 이력과 권장 주기를 기준으로 점검 우선순위를 확인합니다."],
  history:["운행 기록","날짜, 차량, 운전자 조건으로 운행 이력을 조회합니다."],
  admin:["관리","계정, 차량, 기록과 앱 설정을 안전하게 관리합니다."],
  my:["내 정보","계정과 지정 차량 정보를 확인하고 비밀번호를 관리합니다."]
};
function updateShellMeta(v){
  const m=PAGE_META[v]||PAGE_META.home;
  $("#pageTitle").textContent=m[0]; $("#pageDesc").textContent=m[1];
}
// [usage-20261021] 접속 기록: 직원이 앱을 열 때(기기당 10분 1회) 하루 1문서에 횟수·시간대만 기록. 위치·입력값 없음. 실패해도 화면은 계속.
const USAGE_GAP_MS=10*60*1000;
function recordUsage(){
  try{
    if(!useFB||isAdmin()||!SESSION||!SESSION.aid) return;
    const k="jhc.usage.last."+SESSION.aid;
    let prev=0; try{ prev=+(localStorage.getItem(k)||0); }catch(e){}
    if(Date.now()-prev<USAGE_GAP_MS) return;
    try{ localStorage.setItem(k,String(Date.now())); }catch(e){}
    const d=new Date(Date.now()+9*3600e3),day=d.toISOString().slice(0,10),hh=String(d.getUTCHours()).padStart(2,"0");
    const FV=firebase.firestore.FieldValue;
    const standalone=(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true;
    fdb.collection("usageDaily").doc(day+"_"+SESSION.aid).set({
      day,aid:SESSION.aid,name:String(SESSION.name||"").slice(0,40),dept:String(SESSION.dept||"").slice(0,40),
      opens:FV.increment(1),hours:{[hh]:FV.increment(1)},last:FV.serverTimestamp(),
      mode:standalone?"app":"browser",device:/Mobi|Android|iPhone|iPad/.test(navigator.userAgent)?"phone":"pc"
    },{merge:true}).catch(e=>console.warn("접속 기록 실패(무시)",e));
  }catch(e){ console.warn("접속 기록 실패(무시)",e); }
}
document.addEventListener("visibilitychange",()=>{ if(document.visibilityState==="visible"&&document.body.classList.contains("inapp")) recordUsage(); });
async function enterApp(showNotice){
  document.body.classList.add("inapp");
  if(!isAdmin()) recordUsage();
  $("#login").style.display="none";
  $("#uName").textContent=isAdmin()?`${SESSION.operatorName||"미확인"} · 관리자`:SESSION.name;
  $("#uDept").textContent=SESSION.dept||"재현하늘창";
  $("#mode").textContent=useFB?"서버 공유":"기기 저장";
  $("#mode").className="badge"+(useFB?" on":"");
  if(isDriverAccount()&&!pushGatePassed){
    const ready=await verifyRequiredDriverPush();
    if(!ready){ renderPushGate(); return; }
    pushGatePassed=true;
  }
  document.body.classList.remove("push-gated");
  const items=[["home","▦","홈"]];
  if(!isAdmin()) items.push(["drive","↗","운행 입력"]);
  items.push(["vehicles","▤","차량 관리"],["maint","◇","정비 관리"],["history","≡","운행 기록"]);
  items.push(isAdmin()?["admin","⚙","관리"]:["my","●","내 정보"]);
  $("#navbar").innerHTML=`<div class="nav-brand"><img src="icon-192.png" alt="재현하늘창 로고"><div><strong>JHC FLEET</strong><small>Fleet Command</small></div></div>`+
    items.map(i=>`<button data-v="${i[0]}" onclick="nav('${i[0]}')"><span class="nav-icon">${i[1]}</span><span class="nav-label">${i[2]}</span></button>`).join("");
  try{ await nav("home"); }catch(e){ console.warn("홈 화면 로드 실패",e); }
  if(!isAdmin()){
    startDriveReminderMonitor();
        startStartReminderMonitor();
        startWeeklyReportMonitor();
    if("Notification" in window&&Notification.permission==="granted") registerPushToken();
    const query=new URLSearchParams(location.search),tripId=query.get("tripReminder"),choice=query.get("choice");
        const startReminderFlag=query.get("startReminder"),weeklyReminderFlag=query.get("weeklyReminder");
    if(tripId){
      const trip=(await dbAll("trips")).find(t=>t.id===tripId);
      if(trip&&isTripDriver(trip)) setTimeout(()=>openDriveReminder(trip,currentReminderHour()||19,choice==="continue"?"continue":"finish"),350);
      history.replaceState({},"",location.pathname+location.hash);
    }else if(startReminderFlag){
            if(choice==="holiday") setTimeout(()=>reportTodayHoliday(),350);
            else if(choice!=="later") setTimeout(()=>checkStartReminder(true),350);
            history.replaceState({},"",location.pathname+location.hash);
    }else if(weeklyReminderFlag){
            setTimeout(()=>checkWeeklyPersonalReport(true),350);
            history.replaceState({},"",location.pathname+location.hash);
    }
  }
  if(!isAdmin()&&initialPasswordGateNeeded()){
    openInitialPasswordGate();
  }else if(showNotice){
    showNotices();
  }
}

/* ═══════════ 공지 팝업 ═══════════ */
const seenNotices=new Set();
function localDateTimeKey(d=new Date()){ return localDateValue(d)+"T"+String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0"); }
function noticeStartKey(n){ return n.startDate&&n.startTime?`${n.startDate}T${n.startTime}`:""; }
function noticeEndKey(n){ return n.endDate&&n.endTime?`${n.endDate}T${n.endTime}`:""; }
function noticeWindowState(n,nowKey=localDateTimeKey()){
  if(n.active===false) return {key:"disabled",label:"게시 중단",level:"unknown"};
  const start=noticeStartKey(n),end=noticeEndKey(n);
  if(!start||!end) return {key:"active",label:"게시 중",level:"run",legacy:true};
  if(nowKey<start) return {key:"scheduled",label:"게시 예정",level:"warn"};
  if(nowKey>=end) return {key:"ended",label:"게시 종료",level:"unknown"};
  return {key:"active",label:"게시 중",level:"run"};
}
function noticeScheduleLabel(n){
  const start=noticeStartKey(n),end=noticeEndKey(n);
  return start&&end?`${n.startDate} ${n.startTime} ~ ${n.endDate} ${n.endTime}`:"기존 공지 · 게시 기간 미설정";
}
function noticeHideKey(id){
  const viewer=isAdmin()?`admin:${SESSION?.operatorName||SESSION?.aid||""}`:(SESSION?.aid||"guest");
  return `jhc2_nhide_${viewer}_${id}`;
}
async function showNotices(){
  const ns=(await dbAll("notices")).filter(n=>noticeWindowState(n).key==="active").sort((a,b)=>(noticeStartKey(b)||b.date||"").localeCompare(noticeStartKey(a)||a.date||""));
  const show=ns.filter(n=>!seenNotices.has(n.id)&&localStorage.getItem(noticeHideKey(n.id))!==todayStr());
  if(!show.length) return;
  const n=show[0];
  modal(`<h3>📢 ${esc(n.title)}</h3><p class="sub">${esc(noticeScheduleLabel(n))} · 총무부(관리부서)</p>
  <div class="notice-body">${esc(n.body)}</div>
  ${show.length>1?`<p class="sub">외 공지 ${show.length-1}건 — 닫으면 이어서 표시됩니다.</p>`:""}
  <div class="chk" style="display:flex;gap:6px;align-items:center;font-size:13px;color:var(--mut)"><input type="checkbox" id="nHide" style="width:auto"><label for="nHide" style="margin:0">오늘 하루 이 공지 열지 않기</label></div>
  <button class="btn" onclick="closeNotice('${n.id}')">닫기</button>`);
}
function closeNotice(id){
  if($("#nHide")&&$("#nHide").checked) localStorage.setItem(noticeHideKey(id),todayStr());
  seenNotices.add(id);
  closeModal(); showNotices();
}

/* ═══════════ 권한: 조회 가능 차량 ═══════════ */
function visibleVehicles(){
  if(isAdmin()) return VEHICLES;
  const assigned=new Set(accountVehiclePlates(SESSION));
  const publicAllowed=canUseSharedVehicles(SESSION);
  return VEHICLES.filter(v=>v.type==="공용"?publicAllowed:assigned.has(v.plate));
}
function canAccessVehicle(plate){
  return !!plate&&visibleVehicles().some(v=>v.plate===plate);
}
function denyVehicleAccess(){ toast("지정되지 않은 차량에는 접근할 수 없습니다."); }
function syncSessionAccount(){
  if(!SESSION||isAdmin()) return true;
  const acc=ACCOUNTS.find(a=>a.id===SESSION.aid);
  if(!acc){ logout(); return false; }
  SESSION=userSession(acc);
  saveSession();
  const nameEl=$("#uName"),deptEl=$("#uDept");
  if(nameEl) nameEl.textContent=SESSION.name;
  if(deptEl) deptEl.textContent=SESSION.dept||"재현하늘창";
  return true;
}

/* ═══════════ 라우팅 ═══════════ */
let VIEW="home",NAV_SEQUENCE=0;
async function nav(v){
  if(!SESSION) return renderLogin();
  if(isDriverAccount()&&!pushGatePassed) return renderPushGate();
  const sequence=++NAV_SEQUENCE;
  const requestedV=v==="shared"?"drive":v;
  const activeV=isAdmin()&&requestedV==="drive"?"home":requestedV;
  VIEW=activeV; updateShellMeta(activeV);
  document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("act",b.dataset.v===activeV));
  const loadingTimer=setTimeout(()=>{if(sequence===NAV_SEQUENCE) $("#app").innerHTML="<div class='card'><div class='empty-state'>데이터를 불러오는 중입니다…</div></div>";},180);
  try{
    await loadCore();
    if(sequence!==NAV_SEQUENCE) return;
    if(!syncSessionAccount()) return;
    await ({home:vHome,drive:vDrive,shared:vDrive,vehicles:vVehicles,maint:vMaint,history:vHistory,admin:vAdmin,my:vMy})[activeV]();
  }
  catch(e){ $("#app").innerHTML=`<div class='banner warn'>오류: ${esc(e.message)}</div>`; }
  finally{ clearTimeout(loadingTimer); }
}
function offBanner(){ return isOffday(todayStr())?`<div class="banner warn">⚠️ 오늘은 휴무일(토·일·공휴일)입니다.<br>법인차량 운행은 사전 승인된 경우만 가능합니다.</div>`:""; }
function personSelectors(selDept,selName,publicOnly=false){
  const eligible=ACCOUNTS.filter(a=>!publicOnly||canUseSharedVehicles(a));
  const depts=[...new Set(eligible.map(a=>a.dept))];
  if(!depts.includes(selDept)) selDept=depts[0]||"";
  const names=eligible.filter(a=>a.dept===selDept);
  return `<div class="row">
  <div><label>부서</label><select id="drvDept" onchange="onDrvDept()">${depts.map(d=>`<option ${d===selDept?"selected":""}>${esc(d)}</option>`).join("")}</select></div>
  <div><label>이름</label><select id="drvName">${names.map(a=>`<option ${a.name===selName?"selected":""}>${esc(a.name)}</option>`).join("")}</select></div>
  </div>`;
}
function onDrvDept(){
  const d=$("#drvDept").value;
  $("#drvName").innerHTML=ACCOUNTS.filter(a=>a.dept===d&&canUseSharedVehicles(a)).map(a=>`<option>${esc(a.name)}</option>`).join("");
  const p=$("#purpose"); if(p&&!p.dataset.touched) p.value=/영업/.test(d)?"거래처 방문":"";
}
function maintAlerts(plate,trips,recs){
  const cur=lastKm(trips); const out=[];
  for(const it of MAINT_ITEMS){
    const last=recs.filter(r=>r.vehicle===plate&&r.item===it.name).sort((a,b)=>b.date.localeCompare(a.date))[0];
    if(!last) continue;
    if(it.km&&cur){ const rem=it.km-(cur-(+last.km||0));
      if(rem<=0) out.push(`<span class="m-due">${esc(it.name)} 교체시기 ${fmt(-rem)}km 초과</span>`);
      else if(rem<=1000) out.push(`<span class="m-warn">${esc(it.name)} ${fmt(rem)}km 남음</span>`);}
    if(it.mo){ const due=new Date(last.date); due.setMonth(due.getMonth()+it.mo);
      const dd=Math.round((due-new Date())/864e5);
      if(dd<=0) out.push(`<span class="m-due">${esc(it.name)} 교체기간 경과</span>`);
      else if(dd<=30) out.push(`<span class="m-warn">${esc(it.name)} ${dd}일 남음</span>`);}
  }
  return out.length?`<div class="banner warn" style="font-weight:400">🔧 <b>소모품 알림</b><br>${out.join(" · ")}</div>`:"";
}

/* ═══════════ Fleet Command 요약 계산 ═══════════ */
function localDateValue(d){ return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
function maintenanceState(plate,trips,recs){
  const cur=lastKm(trips), alerts=[];
  for(const it of MAINT_ITEMS){
    const last=recs.filter(r=>r.vehicle===plate&&r.item===it.name).sort((a,b)=>b.date.localeCompare(a.date))[0];
    if(!last) continue;
    let level="ok", label="정상", nextDate="";
    if(it.km&&cur){
      const rem=it.km-(cur-(+last.km||0));
      if(rem<=0){ level="due"; label=`${fmt(-rem)}km 초과`; }
      else if(rem<=1000){ level="warn"; label=`${fmt(rem)}km 남음`; }
      else label=`${fmt(rem)}km 남음`;
    }
    if(it.mo){
      const due=new Date(last.date+"T00:00:00"); due.setMonth(due.getMonth()+it.mo);
      nextDate=localDateValue(due);
      const dd=Math.ceil((due-new Date())/864e5);
      if(dd<=0){ level="due"; label="기간 경과"; }
      else if(dd<=30&&level!=="due"){ level="warn"; label=`${dd}일 남음`; }
    }
    alerts.push({plate,item:it.name,level,label,lastDate:last.date,nextDate,cost:+last.cost||0,km:+last.km||0});
  }
  const level=alerts.some(a=>a.level==="due")?"due":alerts.some(a=>a.level==="warn")?"warn":alerts.length?"ok":"unknown";
  return {level,alerts,cur};
}
function vehicleOperationalState(v,trips,recs){
  const vt=trips.filter(t=>t.vehicle===v.plate), running=openTrip(vt), maint=maintenanceState(v.plate,vt,recs);
  if(running) return {level:"run",label:"운행 중",running,maint};
  if(maint.level==="due") return {level:"due",label:"점검 필요",running:null,maint};
  if(maint.level==="warn") return {level:"warn",label:"점검 예정",running:null,maint};
  if(maint.level==="unknown") return {level:"unknown",label:"점검 이력 없음",running:null,maint};
  return {level:"ok",label:"운행 가능",running:null,maint};
}
function isVehicleAvailableState(state){ return state.level==="ok"||state.level==="unknown"; }
function statusBadge(state){ return `<span class="status-pill ${state.level}">${esc(state.label)}</span>`; }

/* ═══════════ 홈 대시보드 ═══════════ */
async function vHome(){
  const scope=visibleVehicles(), plates=new Set(scope.map(v=>v.plate));
  const allTrips=await dbAll("trips"), trips=allTrips.filter(t=>plates.has(t.vehicle));
  const recs=await dbAll("maintenance");
  const states=scope.map(v=>({v,state:vehicleOperationalState(v,trips,recs)}));
  const running=states.filter(x=>x.state.level==="run").length;
  const today=trips.filter(t=>t.date===todayStr());
  const maintNeeded=states.filter(x=>x.state.level==="due"||x.state.level==="warn");
  const recent=trips.slice().sort((a,b)=>(b.date+(b.startTime||"")).localeCompare(a.date+(a.startTime||""))).slice(0,6);
  const alerts=states.flatMap(x=>x.state.maint.alerts.filter(a=>a.level==="due"||a.level==="warn").map(a=>({...a,vehicle:x.v}))).sort((a,b)=>(a.level==="due"?-1:1)-(b.level==="due"?-1:1)).slice(0,6);
  const scopeLabel=isAdmin()?"등록 차량":"조회 가능 차량";
  $("#app").innerHTML=offBanner()+`
  <div class="metrics-grid">
    <div class="metric-card"><div class="metric-label">${scopeLabel}</div><div class="metric-value">${scope.length}<small>대</small></div><div class="metric-note">활성 차량 기준</div></div>
    <div class="metric-card active"><div class="metric-label">운행 중 차량</div><div class="metric-value">${running}<small>대</small></div><div class="metric-note">미종료 운행 기록 기준</div></div>
    <div class="metric-card"><div class="metric-label">금일 운행</div><div class="metric-value">${today.length}<small>건</small></div><div class="metric-note">${fmt(today.reduce((s,t)=>s+(+t.dist||0),0))} km 완료·진행 합계</div></div>
    <div class="metric-card ${maintNeeded.length?"alert":""}"><div class="metric-label">정비 확인 필요</div><div class="metric-value">${maintNeeded.length}<small>대</small></div><div class="metric-note">교체 이력으로 계산 가능한 차량</div></div>
  </div>
  ${isAdmin()?"":`<div class="quick-action"><div><h2>빠른 운행 입력</h2><p>차량을 선택하고 계기판 거리와 목적을 기록합니다.</p></div><button class="btn" onclick="nav('drive')">운행 입력 시작</button></div>`}
  <div class="dashboard-grid">
    <section class="panel"><div class="panel-head"><div><h2>최근 운행 기록</h2><p class="sub">현재 권한 범위 내 차량의 최신 기록입니다.</p></div><button class="btn sm sec" onclick="nav('history')">전체 보기</button></div>
      ${recent.length?`<div class="activity-list">${recent.map(t=>`<div class="activity-row"><div><strong>${esc(t.vehicle)}</strong><div class="sub">${esc(t.model||"")}</div></div><div>${statusBadge({level:isRunningTrip(t)?"run":"ok",label:isRunningTrip(t)?"운행중":"완료"})}</div><div>${esc(t.user||"-")}</div><div>${esc(t.date)} · ${isRunningTrip(t)?esc(t.startTime||""):fmt(t.dist)+" km"}</div></div>`).join("")}</div>`:`<div class="empty-state"><strong>운행 기록 없음</strong>저장된 실제 운행 기록이 없습니다.</div>`}
    </section>
    <section class="panel"><div class="panel-head"><div><h2>정비 알림</h2><p class="sub">권장 주기와 실제 교체 이력을 비교합니다.</p></div><button class="btn sm sec" onclick="nav('maint')">정비 관리</button></div>
      ${alerts.length?`<div class="alert-list">${alerts.map(a=>`<div class="alert-row"><div><strong>${esc(a.vehicle.plate)} · ${esc(a.item)}</strong><div class="sub">최근 교체 ${esc(a.lastDate)}${a.nextDate?` · 다음 ${esc(a.nextDate)}`:""}</div></div>${statusBadge({level:a.level,label:a.label})}</div>`).join("")}</div>`:`<div class="empty-state"><strong>긴급 알림 없음</strong>${states.some(x=>x.state.maint.level==="unknown")?"일부 차량은 교체 이력이 없어 계산에서 제외되었습니다.":"현재 계산 가능한 정비 알림이 없습니다."}</div>`}
    </section>
  </div>
  <section class="panel"><div class="panel-head"><div><h2>차량별 상태</h2><p class="sub">운행 기록과 정비 이력으로 계산한 현재 상태입니다.</p></div><button class="btn sm sec" onclick="nav('vehicles')">차량 전체 보기</button></div>
    ${states.length?`<div class="fleet-grid">${states.slice(0,6).map(x=>{const owners=vehicleOwnerNames(x.v.plate),vt=trips.filter(t=>t.vehicle===x.v.plate);return `<div class="fleet-card"><div class="fleet-card-top"><div><div class="plate">${esc(x.v.plate)}</div><div class="sub">${esc(x.v.model)} · ${esc(x.v.type)}</div></div>${statusBadge(x.state)}</div><div class="fleet-meta"><div><span>담당</span><strong>${owners?esc(owners):x.v.type==="공용"?"공용 차량":"미지정"}</strong></div><div><span>누적 주행</span><strong>${fmt(lastKm(vt))} km</strong></div></div></div>`}).join("")}</div>`:`<div class="empty-state"><strong>조회 가능 차량 없음</strong>현재 계정에서 조회하거나 이용할 수 있는 차량이 없습니다.</div>`}
  </section>`;
}

/* ═══════════ 운행 입력 ═══════════ */
let drivePlate="";
async function vDrive(){
  if(isAdmin()){ nav("home"); return; }
  const vlist=visibleVehicles();
  if(!vlist.length){ $("#app").innerHTML=`<div class="card"><div class="empty-state"><strong>운행 가능한 차량 없음</strong>현재 계정에서 선택할 수 있는 차량이 없습니다.</div></div>`; return; }
  if(!drivePlate||!vlist.some(v=>v.plate===drivePlate)) drivePlate=SESSION.vehicle&&vlist.some(v=>v.plate===SESSION.vehicle)?SESSION.vehicle:vlist[0].plate;
  const trips=await dbAll("trips"), v=vlist.find(x=>x.plate===drivePlate), vt=trips.filter(t=>t.vehicle===drivePlate), ot=openTrip(vt), cur=lastKm(vt);
  $("#app").innerHTML=offBanner()+`
  <div class="metrics-grid">
    <div class="metric-card"><div class="metric-label">선택 차량</div><div class="metric-value" style="font-size:22px">${esc(v.plate)}</div><div class="metric-note">${esc(v.model)} · ${esc(v.type)}</div></div>
    <div class="metric-card"><div class="metric-label">현재 계기판</div><div class="metric-value">${fmt(cur)}<small> km</small></div><div class="metric-note">최근 저장 기록 기준</div></div>
    <div class="metric-card ${ot?"active":""}"><div class="metric-label">차량 상태</div><div class="metric-value" style="font-size:22px">${ot?"운행 중":"운행 가능"}</div><div class="metric-note">${ot?esc(ot.user)+" · "+esc(ot.startTime):"미종료 기록 없음"}</div></div>
    <div class="metric-card"><div class="metric-label">금일 운행</div><div class="metric-value">${vt.filter(t=>t.date===todayStr()).length}<small>건</small></div><div class="metric-note">선택 차량 기준</div></div>
  </div>
  <section class="panel"><div class="panel-head"><div><h2>운행 차량 선택</h2><p class="sub">지정 전용차량과 이용 가능한 공용차량 중에서 선택합니다.</p></div></div>
    <label for="driveVehicle">차량</label><select id="driveVehicle" onchange="drivePlate=this.value;renderDriveForm()">${vlist.map(x=>`<option value="${esc(x.plate)}" ${x.plate===drivePlate?"selected":""}>${esc(x.plate)} · ${esc(x.model)} · ${esc(x.type)}</option>`).join("")}</select>
  </section><div id="driveForm"></div>`;
  await renderDriveForm();
}
async function renderDriveForm(){
  if(!canAccessVehicle(drivePlate)) return denyVehicleAccess();
  const v=visibleVehicles().find(x=>x.plate===drivePlate); if(!v) return;
  const vt=await vehicleTrips(v.plate), ot=openTrip(vt), cur=lastKm(vt), canEnd=ot&&(ot.uid===SESSION.aid||isAdmin()), pub=v.type==="공용";
  const el=$("#driveForm"); if(!el) return;
  if(ot){
    el.innerHTML=canEnd?`<section class="panel"><div class="panel-head"><div><h2>운행 종료</h2><p class="sub">${esc(ot.date)} ${esc(ot.startTime)} 출발 · ${esc(ot.user)}</p></div>${statusBadge({level:"run",label:"운행 중"})}</div>
      <div class="form-grid"><div><label>출발 계기판</label><div class="field-box">${fmt(ot.startKm)} km</div></div><div><label>도착 시각</label><div class="field-box">현재 시각 ${nowTime()}</div></div><div class="span-2"><label for="endKm">도착 계기판 총 주행거리 <span class="required">필수</span></label><input type="number" id="endKm" inputmode="numeric" min="${(+ot.startKm)+1}" oninput="calcDist(${ot.startKm})" placeholder="${(+ot.startKm)+1} 이상 입력"><p class="field-help" id="distView">운행거리: - km</p></div></div><button class="btn red drive-end-btn" onclick="endDrive('${ot.id}',${ot.startKm})">운행 종료 기록</button></section>`:
      `<section class="panel"><div class="panel-head"><div><h2>${esc(v.plate)} 운행 중</h2><p class="sub">${esc(ot.user)} 님이 ${esc(ot.date)} ${esc(ot.startTime)}부터 사용 중입니다.</p></div>${statusBadge({level:"run",label:"사용 중"})}</div><div class="banner info">본인이 시작한 운행 또는 관리자만 종료할 수 있습니다.</div></section>`;
    return;
  }
  const defPurpose=/영업/.test(SESSION.dept)?"거래처 방문":"";
  el.innerHTML=`<section class="panel"><div class="panel-head"><div><h2>운행 시작</h2><p class="sub">필수 정보를 확인한 뒤 출발 기록을 저장합니다.</p></div>${statusBadge({level:"ok",label:"운행 가능"})}</div>
    <div class="form-grid">${pub?`<div class="span-2">${personSelectors(SESSION.dept,SESSION.name,true)}</div>`:`<div class="span-2"><label>운전자</label><div class="field-box">${esc(SESSION.dept)} · ${esc(SESSION.name)}</div><p class="field-help">전용차량의 운전자 변경은 관리 메뉴에서만 가능합니다.</p></div>`}
      <div><label>출발 시각</label><div class="field-box">${todayStr()} · ${nowTime()}</div></div>
      <div><label for="startKm">출발 계기판 총 주행거리 <span class="required">필수</span></label><input type="number" id="startKm" inputmode="numeric" value="${cur||""}" placeholder="예: 45230"></div>
      <div class="span-2"><label for="purpose">운행 목적 · 비고 ${pub?`<span class="required">필수</span>`:""}</label><textarea id="purpose" rows="3" placeholder="예: 거래처 방문 / 자재 운반" oninput="this.dataset.touched=1">${esc(defPurpose)}</textarea><p class="field-help">기존 운행 기록의 목적 필드에 저장됩니다.</p></div>
    </div><button class="btn grn drive-start-btn" onclick="startDrive('${esc(v.plate)}',${pub})">운행 시작 기록</button></section>`;
}
function calcDist(s){ const e=+$("#endKm").value; $("#distView").innerHTML=e>s?`운행거리: <b>${fmt(e-s)} km</b>`:"운행거리: - km"; }
/* 운행 시작·종료 저장 (2026-11-19 중복 방지 보강)
   - 같은 날 여러 번 운행은 규정 제7조(매 운행마다 기록)·공용차량 때문에 허용
   - 단, 버튼 연속 누름·지난 화면·다른 기기로 생기던 중복/겹침 기록은 막음 */
let DRIVE_BUSY=false;
function setDriveBusy(on){ DRIVE_BUSY=on; document.querySelectorAll(".drive-start-btn,.drive-end-btn").forEach(b=>{b.disabled=on;}); }
async function freshTrips(){ invalidateDataCache("trips"); return dbAll("trips"); }
async function startDrive(plate,pubRequired){
  if(DRIVE_BUSY) return;
  if(!canAccessVehicle(plate)) return denyVehicleAccess();
  const v=visibleVehicles().find(x=>x.plate===plate); if(!v) return denyVehicleAccess();
  const dept=$("#drvDept")?$("#drvDept").value:SESSION.dept;
  const name=$("#drvName")?$("#drvName").value:SESSION.name;
  const kmRaw=$("#startKm").value, km=Math.round(+kmRaw), pur=($("#purpose")?$("#purpose").value.trim():"");
  if(!name) return toast("이름을 선택하세요");
  const driverAccount=ACCOUNTS.find(a=>a.dept===dept&&a.name===name);
  if(pubRequired&&!canUseSharedVehicles(driverAccount)) return toast("공용차량 이용 권한이 없는 계정입니다");
  if(!kmRaw||!(km>0)) return toast("시작 키로수를 입력하세요");
  if(pubRequired&&!pur) return toast("공용차량은 운행 목적을 반드시 입력해야 합니다");
  setDriveBusy(true);
  try{
    const all=await freshTrips(), vt=all.filter(t=>t.vehicle===plate), ot=openTrip(vt);
    if(ot){ toast(`${plate} 차량은 ${ot.user} 님이 ${ot.date} ${ot.startTime||""}부터 운행 중입니다. 먼저 종료해 주세요`); return nav(VIEW); }
    const mine=openTrip(all.filter(t=>t.user===name&&t.dept===dept));
    if(mine){ toast(`${name} 님의 ${mine.vehicle} 운행(${mine.date} ${mine.startTime||""} 출발)이 아직 종료되지 않았습니다. 먼저 종료해 주세요`); drivePlate=mine.vehicle; return nav(VIEW); }
    const cur=lastKm(vt);
    if(cur&&km<cur) return toast(`출발 KM은 마지막 기록(${fmt(cur)} km)보다 작을 수 없습니다`);
    if(cur&&km-cur>1000&&!confirm(`출발 KM(${fmt(km)})이 마지막 기록(${fmt(cur)} km)보다 ${fmt(km-cur)} km 많습니다.\n계기판 숫자가 맞습니까?`)) return;
    const off=isOffday(todayStr());
    if(off && !confirm("⚠️ 오늘은 휴무일입니다.\n사전 승인된 운행입니까?\n(휴무일 운행으로 기록되며 관리부서에 표시됩니다)")) return;
    await dbAdd("trips",{vehicle:plate,model:v?v.model:"",dept:dept,user:name,uid:SESSION.aid,date:todayStr(),startTime:nowTime(),endTime:"",startKm:km,endKm:null,dist:null,purpose:pur,offday:off,status:"운행중"});
    toast(off?"⚠️ 휴무일 운행 시작 기록됨":"운행 시작 기록됨"); nav(VIEW);
  }catch(e){ console.error(e); toast("저장에 실패했습니다. 잠시 후 다시 시도해 주세요"); }
  finally{ setDriveBusy(false); }
}
async function endDrive(id,startKm){
  if(DRIVE_BUSY) return;
  const e=Math.round(+$("#endKm").value);
  if(!e) return toast("종료 키로수를 입력하세요");
  if(e<=startKm) return toast("종료 키로수는 시작보다 커야 합니다");
  setDriveBusy(true);
  try{
    const trip=(await freshTrips()).find(t=>t.id===id);
    if(!trip||!canAccessVehicle(trip.vehicle)) return denyVehicleAccess();
    if(!isAdmin()&&trip.uid!==SESSION.aid) return toast("본인이 시작한 운행만 종료할 수 있습니다");
    if(!isRunningTrip(trip)){ toast("이미 종료된 운행입니다"); return nav(VIEW); }
    if(e-startKm>1500&&!confirm(`운행거리가 ${fmt(e-startKm)} km입니다.\n계기판 숫자가 맞습니까?`)) return;
    await dbUpd("trips",id,{endKm:e,dist:e-startKm,endDate:todayStr(),endTime:nowTime(),status:"완료"});
    toast(`운행 종료 · ${fmt(e-startKm)} km`); nav(VIEW);
  }catch(err){ console.error(err); toast("저장에 실패했습니다. 잠시 후 다시 시도해 주세요"); }
  finally{ setDriveBusy(false); }
}

/* ═══════════ 공용차량 ═══════════ */
let shDept="",shPlate="";
async function vShared(){
  return vDrive();
  const pubs=VEHICLES.filter(v=>v.type==="공용");
  const depts=[...new Set(pubs.map(v=>v.dept))];
  if(!shDept||!depts.includes(shDept)) shDept=depts[0]||"";
  const list=pubs.filter(v=>v.dept===shDept);
  const trips=await dbAll("trips");
  let html=offBanner()+`<div class="card"><h2>🚐 공용차량 이용</h2>
    <label>차량 소속 부서 선택</label>
    <select onchange="shDept=this.value;shPlate='';nav('shared')">${depts.map(d=>`<option ${d===shDept?"selected":""}>${esc(d)}</option>`).join("")}</select>
  </div><div class="vlist">`;
  for(const v of list){
    const vt=trips.filter(t=>t.vehicle===v.plate);
    const ot=openTrip(vt), cur=lastKm(vt);
    html+=`<div class="vitem" onclick="shPlate='${esc(v.plate)}';renderSharedForm()">
      <div><b>${esc(v.plate)}</b> <span class="sub">${esc(v.model)}</span><div class="sub">총 ${fmt(cur)} km</div></div>
      <div class="r">${ot?`<span class="tag off">사용중 · ${esc(ot.user)}</span>`:`<span class="tag pub">이용가능</span>`}</div></div>`;
  }
  html+=`</div><div id="shForm"></div>`;
  $("#app").innerHTML=html;
  if(shPlate) renderSharedForm();
}
async function renderSharedForm(){
  if(!canAccessVehicle(shPlate)) return denyVehicleAccess();
  const v=visibleVehicles().find(x=>x.plate===shPlate); if(!v) return;
  const vt=await vehicleTrips(shPlate); const ot=openTrip(vt), cur=lastKm(vt);
  const el=$("#shForm"); if(!el) return;
  const canEnd=ot&&(ot.uid===SESSION.aid||isAdmin());
  el.innerHTML=ot?(canEnd?`
  <div class="card"><h2>🟢 ${esc(v.plate)} 반납 (사용 종료)</h2>
    <p class="sub">${esc(ot.date)} ${esc(ot.startTime)} 시작 · ${esc(ot.user)} · 시작 ${fmt(ot.startKm)} km</p>
    <label>종료 시 계기판 총 키로수 (km)</label>
    <input type="number" id="endKm" inputmode="numeric" oninput="calcDist(${ot.startKm})">
    <p class="sub" id="distView" style="margin-top:6px">운행거리: - km</p>
    <button class="btn red drive-end-btn" onclick="endDrive('${ot.id}',${ot.startKm})">운행 종료</button>
  </div>`:`<div class="card"><h2>🟢 ${esc(v.plate)} 사용 중</h2><p class="sub">${esc(ot.user)} 님이 ${esc(ot.date)} ${esc(ot.startTime)}부터 사용 중입니다. 본인이 시작한 기록만 종료할 수 있습니다.</p></div>`):`
  <div class="card"><h2>${esc(v.plate)} 사용 시작</h2>
    ${personSelectors(SESSION.dept,SESSION.name,true)}
    <label>시작 시 계기판 총 키로수 (km)</label>
    <input type="number" id="startKm" inputmode="numeric" value="${cur||""}">
    <label>운행 목적 <b style="color:var(--red)">(필수)</b></label><input id="purpose" placeholder="예: 자재 운반" oninput="this.dataset.touched=1">
    <button class="btn grn drive-start-btn" onclick="startDrive('${esc(v.plate)}',true)">운행 시작</button>
  </div>`;
  if(el.scrollIntoView) el.scrollIntoView({behavior:"smooth"});
}

/* ═══════════ 차량 관리 ═══════════ */
let vehicleQuery="", vehicleStatusFilter="all";
function applyVehicleFilters(){
  vehicleQuery=($("#vehicleSearch")?.value||"").trim(); vehicleStatusFilter=$("#vehicleStatus")?.value||"all"; nav("vehicles");
}
function resetVehicleFilters(){ vehicleQuery=""; vehicleStatusFilter="all"; nav("vehicles"); }
async function vVehicles(){
  const scope=visibleVehicles(),[trips,recs]=await Promise.all([dbAll("trips"),dbAll("maintenance")]);
  const rows=scope.map(v=>{const vt=trips.filter(t=>t.vehicle===v.plate),owners=vehicleOwnerNames(v.plate),maintenance=recs.filter(r=>r.vehicle===v.plate).sort((a,b)=>String(b.date||"").localeCompare(String(a.date||"")));return {v,vt,owners,maintenance,latestMaintenance:maintenance[0]||null,state:vehicleOperationalState(v,trips,recs),km:lastKm(vt)};});
  const q=vehicleQuery.toLowerCase();
  const filtered=rows.filter(x=>(!q||[x.v.plate,x.v.model,x.v.dept,x.owners,x.latestMaintenance?.item,x.latestMaintenance?.shop].some(s=>String(s||"").toLowerCase().includes(q)))&&(vehicleStatusFilter==="all"||(vehicleStatusFilter==="ok"&&isVehicleAvailableState(x.state))||(vehicleStatusFilter==="maintenance"&&x.maintenance.length>0)||x.state.level===vehicleStatusFilter||(vehicleStatusFilter==="attention"&&(x.state.level==="due"||x.state.level==="warn"))));
  const available=rows.filter(x=>isVehicleAvailableState(x.state)).length, running=rows.filter(x=>x.state.level==="run").length, maintenanceCount=rows.filter(x=>x.maintenance.length>0).length;
  $("#app").innerHTML=`
  <div class="metrics-grid"><div class="metric-card"><div class="metric-label">${isAdmin()?"등록 차량":"조회 가능 차량"}</div><div class="metric-value">${rows.length}<small>대</small></div><div class="metric-note">현재 계정 권한 기준</div></div><div class="metric-card"><div class="metric-label">운행 가능</div><div class="metric-value">${available}<small>대</small></div><div class="metric-note">운행 중 기록 없음</div></div><div class="metric-card active"><div class="metric-label">운행 중</div><div class="metric-value">${running}<small>대</small></div><div class="metric-note">미종료 기록 기준</div></div><div class="metric-card"><div class="metric-label">정비 이력 차량</div><div class="metric-value">${maintenanceCount}<small>대</small></div><div class="metric-note">실제 정비 등록 기준</div></div></div>
  <section class="panel"><div class="panel-head"><div><h2>차량 검색</h2><p class="sub">차량번호, 차종, 부서 또는 지정 운전자로 검색합니다.</p></div>${isAdmin()?`<button class="btn sm" onclick="aTab='veh';nav('admin')">차량 추가·수정</button>`:""}</div>
    <div class="filter-bar"><div><label for="vehicleSearch">검색어</label><input id="vehicleSearch" value="${esc(vehicleQuery)}" placeholder="차량번호·차종·정비항목"></div><div><label for="vehicleStatus">차량 상태</label><select id="vehicleStatus"><option value="all" ${vehicleStatusFilter==="all"?"selected":""}>전체 상태</option><option value="ok" ${vehicleStatusFilter==="ok"?"selected":""}>운행 가능</option><option value="run" ${vehicleStatusFilter==="run"?"selected":""}>운행 중</option><option value="maintenance" ${vehicleStatusFilter==="maintenance"?"selected":""}>정비 이력 있음</option><option value="attention" ${vehicleStatusFilter==="attention"?"selected":""}>정비 필요·예정</option><option value="unknown" ${vehicleStatusFilter==="unknown"?"selected":""}>점검 이력 없음</option></select></div><div><button class="btn" onclick="applyVehicleFilters()">필터 적용</button></div><div><button class="btn sec" onclick="resetVehicleFilters()">초기화</button></div></div>
  </section>
  <section class="panel table-card"><div class="panel-head" style="padding:20px 20px 0"><div><h2>차량 운영 목록</h2><p class="sub">검색 결과 ${filtered.length}대</p></div></div>
    ${filtered.length?`<div class="tbl-wrap desktop-table"><table><thead><tr><th>차량번호</th><th>차종</th><th>소속</th><th>지정 담당자</th><th>누적 주행</th><th>최근 정비 이력</th><th>상태</th></tr></thead><tbody>${filtered.map(x=>`<tr><td><b>${esc(x.v.plate)}</b><div class="sub">${esc(x.v.type)}</div></td><td>${esc(x.v.model)}</td><td>${esc(x.v.dept)}</td><td>${x.owners?esc(x.owners):x.v.type==="공용"?"공용":"미지정"}</td><td>${fmt(x.km)} km</td><td>${x.latestMaintenance?`<button class="btn sm sec" onclick="mPlate='${esc(x.v.plate)}';nav('maint')">${x.maintenance.length}건 · ${esc(x.latestMaintenance.date)}</button><div class="sub">${esc(x.latestMaintenance.item)}${x.latestMaintenance.shop?` · ${esc(x.latestMaintenance.shop)}`:""}</div>`:"-"}</td><td>${statusBadge(x.state)}</td></tr>`).join("")}</tbody></table></div><div class="mobile-list" style="padding:0 14px 14px">${filtered.map(x=>`<div class="mobile-record"><div class="mobile-record-head"><div><div class="plate">${esc(x.v.plate)}</div><div class="sub">${esc(x.v.model)} · ${esc(x.v.type)}</div></div>${statusBadge(x.state)}</div><div class="mobile-record-grid"><div><span>소속</span><strong>${esc(x.v.dept)}</strong></div><div><span>담당</span><strong>${x.owners?esc(x.owners):x.v.type==="공용"?"공용":"미지정"}</strong></div><div><span>누적 주행</span><strong>${fmt(x.km)} km</strong></div><div><span>최근 정비</span><strong>${x.latestMaintenance?`${esc(x.latestMaintenance.date)} · ${esc(x.latestMaintenance.item)}`:"이력 없음"}</strong></div></div>${x.latestMaintenance?`<button class="btn sm sec" onclick="mPlate='${esc(x.v.plate)}';nav('maint')">정비 이력 ${x.maintenance.length}건 보기</button>`:""}</div>`).join("")}</div>`:`<div class="empty-state"><strong>검색 결과 없음</strong>필터 조건을 변경해 주세요.</div>`}
  </section>`;
}

/* ═══════════ 소모품 ═══════════ */
let mPlate="";
async function vMaint(){
  const vlist=visibleVehicles();
  if(!vlist.length){ $("#app").innerHTML=`<div class="card"><div class="empty-state"><strong>조회 차량 없음</strong>정비 이력을 확인할 차량이 없습니다.</div></div>`; return; }
  if(!mPlate||!vlist.some(v=>v.plate===mPlate)) mPlate=SESSION.vehicle&&vlist.some(v=>v.plate===SESSION.vehicle)?SESSION.vehicle:vlist[0].plate;
  const plates=new Set(vlist.map(v=>v.plate)), allTrips=await dbAll("trips"), allRecs=(await dbAll("maintenance")).filter(r=>plates.has(r.vehicle));
  const summaries=vlist.map(v=>({v,state:maintenanceState(v.plate,allTrips.filter(t=>t.vehicle===v.plate),allRecs)}));
  const priority=summaries.flatMap(x=>x.state.alerts.filter(a=>a.level==="due"||a.level==="warn").map(a=>({...a,vehicle:x.v}))).sort((a,b)=>({due:0,warn:1}[a.level]-({due:0,warn:1}[b.level]))||String(a.nextDate||"").localeCompare(String(b.nextDate||"")));
  const dueCnt=priority.filter(x=>x.level==="due").length, warnCnt=priority.filter(x=>x.level==="warn").length, month=todayStr().slice(0,7), monthCost=allRecs.filter(r=>r.date&&r.date.startsWith(month)).reduce((s,r)=>s+(+r.cost||0),0), healthy=summaries.filter(x=>x.state.level==="ok").length;
  const v=vlist.find(x=>x.plate===mPlate), trips=allTrips.filter(t=>t.vehicle===mPlate), cur=lastKm(trips), recs=allRecs.filter(r=>r.vehicle===mPlate), state=maintenanceState(mPlate,trips,allRecs);
  const itemRows=MAINT_ITEMS.map(it=>{
    const last=recs.filter(r=>r.item===it.name).sort((a,b)=>b.date.localeCompare(a.date))[0], alert=state.alerts.find(a=>a.item===it.name);
    const badge=alert?statusBadge({level:alert.level,label:alert.label}):statusBadge({level:"unknown",label:"기록 없음"});
    return `<tr><td><b>${esc(it.name)}</b><div class="sub">${it.km?fmt(it.km)+" km":""}${it.km&&it.mo?" · ":""}${it.mo?it.mo+"개월":""}</div></td><td>${last?esc(last.date):"-"}</td><td>${alert?.nextDate?esc(alert.nextDate):it.km?"주행거리 기준":"-"}</td><td>${badge}</td><td><button class="btn sm" onclick="maintForm('${esc(it.name)}',${cur})">교체 기록</button></td></tr>`;
  }).join("");
  const history=allRecs.slice().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,50);
  $("#app").innerHTML=`
  <div class="metrics-grid"><div class="metric-card ${dueCnt?"alert":""}"><div class="metric-label">정비 지연·초과</div><div class="metric-value">${dueCnt}<small>건</small></div><div class="metric-note">즉시 확인</div></div><div class="metric-card"><div class="metric-label">정비 예정</div><div class="metric-value">${warnCnt}<small>건</small></div><div class="metric-note">30일 또는 1,000km 이내</div></div><div class="metric-card"><div class="metric-label">이번 달 비용</div><div class="metric-value" style="font-size:24px">${fmt(monthCost)}<small>원</small></div><div class="metric-note">실제 입력 비용 합계</div></div><div class="metric-card"><div class="metric-label">정상 차량</div><div class="metric-value">${healthy}<small>대</small></div><div class="metric-note">계산 가능한 차량 기준</div></div></div>
  <div class="dashboard-grid"><section class="panel"><div class="panel-head"><div><h2>정비 우선순위</h2><p class="sub">지연 항목을 먼저, 예정 항목을 다음으로 표시합니다.</p></div></div>${priority.length?`<div class="alert-list">${priority.slice(0,10).map(a=>`<div class="alert-row"><div><strong>${esc(a.vehicle.plate)} · ${esc(a.item)}</strong><div class="sub">최근 ${esc(a.lastDate)}${a.nextDate?` · 다음 ${esc(a.nextDate)}`:" · 주행거리 기준"}</div></div>${statusBadge({level:a.level,label:a.label})}</div>`).join("")}</div>`:`<div class="empty-state"><strong>우선 처리 항목 없음</strong>계산 가능한 지연·예정 항목이 없습니다.</div>`}</section>
  <section class="panel"><div class="panel-head"><div><h2>빠른 교체 기록</h2><p class="sub">차량과 항목을 선택해 기존 저장 기능을 실행합니다.</p></div></div><label for="maintVehicle">차량</label><select id="maintVehicle" onchange="mPlate=this.value;nav('maint')">${vlist.map(x=>`<option value="${esc(x.plate)}" ${x.plate===mPlate?"selected":""}>${esc(x.plate)} · ${esc(x.model)}</option>`).join("")}</select><label>현재 누적 주행</label><div class="field-box">${fmt(cur)} km</div><div class="btn-row">${MAINT_ITEMS.slice(0,4).map(it=>`<button class="btn sm sec" onclick="maintForm('${esc(it.name)}',${cur})">${esc(it.name)}</button>`).join("")}</div></section></div>
  <section class="panel table-card"><div class="panel-head" style="padding:20px 20px 0"><div><h2>${esc(v.plate)} 점검 항목</h2><p class="sub">${esc(v.model)} · ${esc(v.dept)} · 현재 ${fmt(cur)} km</p></div>${statusBadge({level:state.level,label:state.level==="due"?"점검 필요":state.level==="warn"?"점검 예정":state.level==="ok"?"정상":"이력 부족"})}</div><div class="tbl-wrap"><table><thead><tr><th>정비 항목</th><th>최근 교체일</th><th>다음 점검 기준</th><th>상태</th><th></th></tr></thead><tbody>${itemRows}</tbody></table></div></section>
  <section class="panel table-card"><div class="panel-head" style="padding:20px 20px 0"><div><h2>정비 완료 이력</h2><p class="sub">조회 가능한 차량의 실제 저장 기록 최근 50건입니다.</p></div></div>${history.length?`<div class="tbl-wrap"><table><thead><tr><th>정비일</th><th>차량번호</th><th>정비 항목</th><th>비용</th><th>다음 정비일</th><th>상태</th></tr></thead><tbody>${history.map(r=>{const it=MAINT_ITEMS.find(x=>x.name===r.item);let next="-";if(it?.mo){const d=new Date(r.date+"T00:00:00");d.setMonth(d.getMonth()+it.mo);next=localDateValue(d);}return `<tr><td>${esc(r.date)}</td><td><b>${esc(r.vehicle)}</b></td><td>${esc(r.item)}</td><td>${r.cost?fmt(r.cost)+"원":"-"}</td><td>${esc(next)}</td><td>${statusBadge({level:"ok",label:"완료"})}</td></tr>`}).join("")}</tbody></table></div>`:`<div class="empty-state"><strong>정비 이력 없음</strong>저장된 정비 기록이 없습니다.</div>`}</section>`;
}
async function vMaintLegacy(){
  const vlist=visibleVehicles();
  if(!vlist.length){ $("#app").innerHTML=`<div class="card"><p class="sub">조회 가능한 차량이 없습니다.</p></div>`; return; }
  if(!mPlate||!vlist.find(v=>v.plate===mPlate)) mPlate=SESSION.vehicle&&vlist.find(v=>v.plate===SESSION.vehicle)?SESSION.vehicle:vlist[0].plate;
  const trips=await vehicleTrips(mPlate);
  const cur=lastKm(trips);
  const recs=(await dbAll("maintenance")).filter(m=>m.vehicle===mPlate);
  let rows="";
  for(const it of MAINT_ITEMS){
    const last=recs.filter(r=>r.item===it.name).sort((a,b)=>b.date.localeCompare(a.date))[0];
    let st=`<span class="sub">기록 없음</span>`;
    if(last){
      let parts=[];
      if(it.km&&cur){ const rem=it.km-(cur-(+last.km||0));
        parts.push(rem<=0?`<span class="m-due">${fmt(-rem)}km 초과</span>`:rem<=1000?`<span class="m-warn">${fmt(rem)}km 남음</span>`:`<span class="m-ok">${fmt(rem)}km 남음</span>`);}
      if(it.mo){ const due=new Date(last.date); due.setMonth(due.getMonth()+it.mo);
        const dd=Math.round((due-new Date())/864e5);
        parts.push(dd<=0?`<span class="m-due">기간 경과</span>`:dd<=30?`<span class="m-warn">${dd}일 남음</span>`:``);}
      st=`<div class="sub">${esc(last.date)} · ${fmt(last.km)}km</div>${parts.filter(Boolean).join(" ")}`;
    }
    rows+=`<tr><td style="text-align:left"><b>${esc(it.name)}</b><div class="sub">${it.km?fmt(it.km)+"km":""}${it.km&&it.mo?" / ":""}${it.mo?it.mo+"개월":""}</div></td>
      <td style="text-align:left">${st}</td>
      <td><button class="btn sm" onclick="maintForm('${esc(it.name)}',${cur})">교체기록</button></td></tr>`;
  }
  $("#app").innerHTML=`
  <div class="card"><h2>🔧 소모품 교체 관리</h2>
    <label>차량</label>
    <select onchange="mPlate=this.value;nav('maint')">${vlist.map(x=>`<option value="${esc(x.plate)}" ${x.plate===mPlate?"selected":""}>${esc(x.plate)} ${esc(x.model)} (${esc(x.type)})</option>`).join("")}</select>
    <p class="sub" style="margin-top:8px">현재 총 주행거리: <b>${fmt(cur)} km</b></p>
  </div>
  <div class="card"><div class="tbl-wrap"><table><thead><tr><th>항목 (권장주기)</th><th>최근 교체 / 상태</th><th></th></tr></thead><tbody>${rows}</tbody></table></div></div>
  ${recs.length?`<div class="card"><h2>교체 이력</h2><div class="tbl-wrap"><table><thead><tr><th>일자</th><th>항목</th><th>km</th><th>정비소</th><th>비용</th><th>내역</th></tr></thead><tbody>
    ${recs.sort((a,b)=>b.date.localeCompare(a.date)).slice(0,30).map(r=>`<tr><td>${esc(r.date)}</td><td>${esc(r.item)}</td><td>${fmt(r.km)}</td><td>${esc(r.shop||"")}</td><td>${r.cost?fmt(r.cost)+"원":""}</td><td>${esc(maintDetail(r))}</td></tr>`).join("")}
  </tbody></table></div></div>`:""}`;
}
function maintDetail(r){
  let s=[];
  if(r.item==="타이어"&&(r.tireF||r.tireR)) s.push(`앞 ${r.tireF||0}개·뒤 ${r.tireR||0}개`);
  if(r.memo) s.push(r.memo);
  return s.join(" / ");
}
function maintForm(item,cur){
  if(!canAccessVehicle(mPlate)) return denyVehicleAccess();
  const tire=item==="타이어";
  modal(`<h3>🔧 ${esc(item)} 교체 기록</h3><p class="sub">${esc(mPlate)} · 실제 정비 내용을 정확히 입력하세요.</p>
  <label>교체 일자</label><input type="date" id="mDate" value="${todayStr()}">
  <label>교체 시 총 키로수 (km)</label><input type="number" id="mKm" inputmode="numeric" value="${cur||""}">
  ${tire?`<div class="row"><div><label>앞 타이어 교체 (개)</label><select id="mTf"><option>0</option><option>1</option><option selected>2</option></select></div>
  <div><label>뒤 타이어 교체 (개)</label><select id="mTr"><option>0</option><option>1</option><option selected>2</option></select></div></div>`:""}
  <label>정비소 이름</label><input id="mShop" placeholder="예: OO모터스">
  <label>비용 (원)</label><input type="number" id="mCost" inputmode="numeric" placeholder="예: 480000">
  <label>메모 (선택)</label><input id="mMemo" placeholder="기타 특이사항">
  ${isAdmin()?`<label>등록 사유 <span class="required">필수</span></label><textarea id="mReason" rows="2" placeholder="예: 정비 영수증 확인 후 등록"></textarea>`:""}
  <button class="btn" onclick="saveMaint('${esc(item)}',${tire})">저장</button>
  <button class="btn sec" onclick="closeModal()">취소</button>`);
}
async function saveMaint(item,tire){
  if(!canAccessVehicle(mPlate)) return denyVehicleAccess();
  const d=$("#mDate").value,k=$("#mKm").value;
  if(!d||!k) return toast("일자와 키로수를 입력하세요");
  const rec={vehicle:mPlate,item,date:d,km:+k,shop:$("#mShop").value.trim(),cost:+($("#mCost").value||0),memo:$("#mMemo").value.trim(),uid:SESSION.aid,by:isAdmin()?(SESSION.operatorName||SESSION.name):SESSION.name};
  if(tire){ rec.tireF=+$("#mTf").value; rec.tireR=+$("#mTr").value;
    if(!rec.tireF&&!rec.tireR) return toast("교체한 타이어 개수를 선택하세요"); }
  if(item==="타이어"&&!rec.shop) return toast("정비소 이름을 입력하세요");
  if(isAdmin()){
    const reason=$("#mReason")?.value.trim(); if(!reason) return toast("등록 사유를 입력하세요");
    await auditedMutation({operation:"create",collection:"maintenance",before:null,after:rec,reason,label:`${rec.vehicle} ${rec.date} ${rec.item}`});
  }else await dbAdd("maintenance",rec);
  closeModal(); toast("교체 기록 저장됨"); nav("maint");
}

/* ═══════════ 기록 (관리자 전체 · 담당자 지정 차량만) ═══════════ */
let historyFilters={vehicle:"",user:"",from:"",to:""};
function applyHistoryFilters(){
  historyFilters={vehicle:$("#historyVehicle")?.value||"",user:$("#historyUser")?.value||"",from:$("#historyFrom")?.value||"",to:$("#historyTo")?.value||""}; nav("history");
}
function resetHistoryFilters(){ historyFilters={vehicle:"",user:"",from:"",to:""}; nav("history"); }
async function vHistory(){
  const vlist=visibleVehicles();
  if(!vlist.length){ $("#app").innerHTML=`<div class="card"><div class="empty-state"><strong>조회 차량 없음</strong>운행 기록을 확인할 차량이 없습니다.</div></div>`; return; }
  const plates=new Set(vlist.map(v=>v.plate)), all=(await dbAll("trips")).filter(t=>plates.has(t.vehicle)).sort((a,b)=>(b.date+(b.startTime||"")).localeCompare(a.date+(a.startTime||""))), users=[...new Set(all.map(t=>t.user).filter(Boolean))].sort();
  const f=historyFilters, list=all.filter(t=>(!f.vehicle||t.vehicle===f.vehicle)&&(!f.user||t.user===f.user)&&(!f.from||t.date>=f.from)&&(!f.to||t.date<=f.to));
  const dist=list.reduce((s,t)=>s+(+t.dist||0),0), off=list.filter(t=>t.offday).length, open=list.filter(isRunningTrip).length;
  $("#app").innerHTML=`
  <div class="metrics-grid"><div class="metric-card"><div class="metric-label">운행 건수</div><div class="metric-value">${list.length}<small>건</small></div><div class="metric-note">현재 필터 결과</div></div><div class="metric-card"><div class="metric-label">총 운행거리</div><div class="metric-value">${fmt(dist)}<small> km</small></div><div class="metric-note">완료 기록 합계</div></div><div class="metric-card"><div class="metric-label">휴무일 운행</div><div class="metric-value">${off}<small>건</small></div><div class="metric-note">관리 확인 대상</div></div><div class="metric-card ${open?"active":""}"><div class="metric-label">미종료 기록</div><div class="metric-value">${open}<small>건</small></div><div class="metric-note">현재 운행 중</div></div></div>
  <section class="panel"><div class="panel-head"><div><h2>운행 기록 검색</h2><p class="sub">조회 권한 내에서 날짜, 차량, 운전자 조건을 함께 적용합니다.</p></div>${isAdmin()?`<button class="btn sm sec" onclick="aTab='trips';nav('admin')">엑셀·관리 기능</button>`:""}</div><div class="filter-bar"><div><label for="historyVehicle">차량</label><select id="historyVehicle"><option value="">전체 차량</option>${vlist.map(v=>`<option value="${esc(v.plate)}" ${f.vehicle===v.plate?"selected":""}>${esc(v.plate)} · ${esc(v.model)}</option>`).join("")}</select></div><div><label for="historyUser">운전자</label><select id="historyUser"><option value="">전체 운전자</option>${users.map(u=>`<option value="${esc(u)}" ${f.user===u?"selected":""}>${esc(u)}</option>`).join("")}</select></div><div><label for="historyFrom">시작일</label><input type="date" id="historyFrom" value="${esc(f.from)}"></div><div><label for="historyTo">종료일</label><input type="date" id="historyTo" value="${esc(f.to)}"></div></div><div class="btn-row"><button class="btn" onclick="applyHistoryFilters()">필터 적용</button><button class="btn sec" onclick="resetHistoryFilters()">초기화</button></div></section>
  <section class="panel table-card"><div class="panel-head" style="padding:20px 20px 0"><div><h2>운행 기록</h2><p class="sub">최근순 최대 100건 표시 · 실제 검색 결과 ${list.length}건</p></div></div>${list.length?`<div class="tbl-wrap desktop-table"><table><thead><tr><th>날짜</th><th>차량</th><th>운전자</th><th>부서</th><th>상태</th><th>시작 km</th><th>종료 km</th><th>거리</th><th>목적·비고</th></tr></thead><tbody>${list.slice(0,100).map(t=>{const running=isRunningTrip(t);return `<tr class="${t.offday?"off":""}"><td>${esc(t.date)}${t.offday?` <span class="tag off">휴무</span>`:""}</td><td><b>${esc(t.vehicle)}</b><div class="sub">${esc(t.model||"")}</div></td><td>${esc(t.user)}</td><td>${esc(t.dept)}</td><td>${statusBadge({level:running?"run":"ok",label:running?"운행중":"완료"})}</td><td>${fmt(t.startKm)}</td><td>${running?"-":fmt(t.endKm)}</td><td>${fmt(t.dist)} km</td><td>${esc(t.purpose||"-")}</td></tr>`}).join("")}</tbody></table></div><div class="mobile-list" style="padding:0 14px 14px">${list.slice(0,100).map(t=>{const running=isRunningTrip(t);return `<div class="mobile-record"><div class="mobile-record-head"><div><strong>${esc(t.vehicle)}</strong><div class="sub">${esc(t.date)} · ${esc(t.user)}</div></div>${statusBadge({level:running?"run":"ok",label:running?"운행중":"완료"})}</div><div class="mobile-record-grid"><div><span>출발</span><strong>${fmt(t.startKm)} km</strong></div><div><span>도착</span><strong>${running?"운행 중":fmt(t.endKm)+" km"}</strong></div><div><span>운행거리</span><strong>${fmt(t.dist)} km</strong></div><div><span>목적·비고</span><strong>${esc(t.purpose||"-")}</strong></div></div></div>`}).join("")}</div>`:`<div class="empty-state"><strong>운행 기록 없음</strong>현재 필터에 해당하는 실제 기록이 없습니다.</div>`}</section>`;
}
async function vHistoryLegacy(){
  const vlist=visibleVehicles();
  if(!vlist.length){ $("#app").innerHTML=`<div class="card"><p class="sub">조회 가능한 차량이 없습니다.</p></div>`; return; }
  let p=localStorage.getItem("jhc2_hview");
  if(!p||!vlist.find(v=>v.plate===p)) p=SESSION.vehicle&&vlist.find(v=>v.plate===SESSION.vehicle)?SESSION.vehicle:vlist[0].plate;
  const trips=(await vehicleTrips(p)).sort((a,b)=>(b.date+(b.startTime||"")).localeCompare(a.date+(a.startTime||"")));
  const mTot=trips.filter(t=>t.date.startsWith(todayStr().slice(0,7))).reduce((s,t)=>s+(+t.dist||0),0);
  $("#app").innerHTML=`
  <div class="card"><h2>📋 운행기록</h2><label>차량</label>
  <select onchange="localStorage.setItem('jhc2_hview',this.value);nav('history')">${vlist.map(x=>`<option value="${esc(x.plate)}" ${x.plate===p?"selected":""}>${esc(x.plate)} ${esc(x.model)} (${esc(x.type)})</option>`).join("")}</select>
  <p class="sub" style="margin-top:8px">이번 달 운행거리: <b>${fmt(mTot)} km</b> · 총 ${trips.length}건 · 기록은 저장 후 수정할 수 없습니다.</p></div>
  <div class="card"><div class="tbl-wrap"><table><thead><tr><th>일자</th><th>부서</th><th>사용자</th><th>시작km</th><th>종료km</th><th>거리</th><th>목적</th></tr></thead><tbody>
  ${trips.slice(0,50).map(t=>`<tr class="${t.offday?"off":""}"><td>${esc(t.date.slice(5))}${t.offday?" <span class='tag off'>휴무</span>":""}</td><td>${esc(t.dept)}</td><td>${esc(t.user)}</td><td>${fmt(t.startKm)}</td><td>${isRunningTrip(t)?"<b style='color:var(--grn)'>운행중</b>":fmt(t.endKm)}</td><td><b>${fmt(t.dist)}</b></td><td>${esc(t.purpose||"")}</td></tr>`).join("")||"<tr><td colspan=7>기록 없음</td></tr>"}
  </tbody></table></div></div>`;
}

/* ═══════════ 내정보 ═══════════ */
async function vMy(){
  const assignedPlates=new Set(accountVehiclePlates(SESSION));
  const assigned=VEHICLES.filter(v=>assignedPlates.has(v.plate));
  const publicCount=canUseSharedVehicles(SESSION)?VEHICLES.filter(v=>v.type==="공용").length:0;
  $("#app").innerHTML=`
  <div class="card"><h2>👤 내 정보</h2>
    <p style="font-size:15px;margin:6px 0"><b>${esc(SESSION.name)}</b> · ${esc(SESSION.dept)}</p>
    <p class="sub">지정 차량 (${assigned.length}/${MAX_ASSIGNED_VEHICLES}대): ${assigned.length?assigned.map(v=>`${esc(v.plate)} (${esc(v.model)})`).join(", "):"없음"}</p>
    <p class="sub">공용차량 이용: ${publicCount?`${publicCount}대 선택 가능`:"권한 없음"}</p>
    <p class="sub">차량 지정 변경·부서 이동은 총무부에 문의하세요.</p></div>
  <div class="card"><h2>🔔 운행 종료 알림</h2><p class="sub">회사 영업일 19·20·21·22시에 본인의 미종료 운행을 확인합니다. 앱 실행 중에는 팝업·소리·진동, 앱 종료 시에는 푸시 알림으로 안내합니다.</p>
    <p style="margin-top:10px"><b>현재 상태:</b> ${!("Notification" in window)?"지원하지 않는 브라우저":Notification.permission==="granted"?"알림 허용됨":Notification.permission==="denied"?"브라우저에서 차단됨":"설정 필요"}</p>
    <button class="btn sm grn" onclick="enableDrivePush()">푸시 알림 사용</button></div>
  <div class="card"><h2>비밀번호 변경</h2>
    <input type="text" name="username" autocomplete="username" value="${esc(pwUserName())}" readonly hidden>
    <label>현재 비밀번호</label>${pwField("cpw","current-password")}
    <label>새 비밀번호</label>${pwField("npw","new-password")}
    <p class="field-warning">영문과 숫자를 각각 1개 이상 포함해 8자리 이상 입력하세요. 특수문자는 사용할 수 없으며 영문 대·소문자는 구분됩니다.</p>${PW_OTHER_DEVICE_NOTE}
    <button class="btn sm" onclick="chMyPw()">변경</button></div>
  <button class="btn red" onclick="logout()">로그아웃</button>
  <p class="field-help" style="text-align:center;margin-top:12px">${APP_VERSION_LABEL}</p>`;
}
async function chMyPw(){
  const cur=($("#cpw").value||"").trim(),p=($("#npw").value||"").trim();
  if(!cur) return toast("현재 비밀번호를 입력하세요");
  if(!validNewPassword(p)) return toast(PW_RULE_MSG);
  if(useFB){
    try{
      await callFn("changePassword",{current:normalizeCredential(cur,true),next:p},{auth:true});
      MY_PW_STATUS="changed"; cachePwStatus(SESSION.aid,"changed",Date.now()); $("#cpw").value=""; $("#npw").value="";
      toast("비밀번호가 변경되었습니다. 영문 대·소문자는 구분됩니다");
    }catch(e){ toast(e.message||"비밀번호를 변경하지 못했습니다"); }
    return;
  }
  const acc=ACCOUNTS.find(a=>a.id===SESSION.aid);
  if(!acc) return toast("계정 오류");
  if(!passwordMatches(acc,cur)) return toast("현재 비밀번호가 틀립니다");
  await dbUpd("accounts",acc.id,{pw:p,pwCaseInsensitive:false,passwordStatus:"changed"});
  toast("비밀번호가 변경되었습니다");
}

  function openInitialPasswordGate(){
    PW_GATE_OPEN=true;
    $("#modal-root").innerHTML=`<div class="modal-bg"><div class="modal"><h3>🔒 비밀번호 변경이 필요합니다</h3><p class="sub">${MY_PW_STATUS==="expired"?`비밀번호를 사용한 지 ${PW_MAX_DAYS}일이 지났습니다. 보안을 위해 새 비밀번호로 변경해 주세요.`:"보안 강화로 지금 사용 중인 비밀번호를 계속 사용할 수 없습니다. 새 비밀번호를 설정해야 앱을 계속 이용할 수 있습니다."}</p><input type="text" name="username" autocomplete="username" value="${esc(pwUserName())}" readonly hidden><label>현재 비밀번호</label>${pwField("ipw0","current-password")}<label>새 비밀번호</label>${pwField("ipw1","new-password")}<label>새 비밀번호 확인</label>${pwField("ipw2","new-password")}<p class="field-warning">영문과 숫자를 각각 1개 이상 포함해 8자리 이상 입력하세요. 특수문자는 사용할 수 없으며 영문 대·소문자는 구분됩니다. 초기 비밀번호와 ID는 사용할 수 없습니다.</p>${PW_OTHER_DEVICE_NOTE}<button class="btn" onclick="submitInitialPasswordChange()">비밀번호 변경하고 계속하기</button></div></div>`;
  }

async function submitInitialPasswordChange(){
  const cur=($("#ipw0").value||"").trim(),p1=($("#ipw1").value||"").trim(),p2=($("#ipw2").value||"").trim();
  if(!cur) return toast("현재 비밀번호를 입력하세요");
  if(!validNewPassword(p1)) return toast(PW_RULE_MSG);
  if(p1!==p2) return toast("새 비밀번호가 일치하지 않습니다");
  if(useFB){
    try{ await callFn("changePassword",{current:normalizeCredential(cur,true),next:p1},{auth:true}); }
    catch(e){ return toast(e.message||"비밀번호를 변경하지 못했습니다"); }
    MY_PW_STATUS="changed"; cachePwStatus(SESSION.aid,"changed",Date.now());
  }else{
    const acc=ACCOUNTS.find(a=>a.id===SESSION.aid);
    if(!acc) return toast("계정 오류");
    if(!passwordMatches(acc,cur)) return toast("현재 비밀번호가 틀립니다");
    await dbUpd("accounts",acc.id,{pw:p1,pwCaseInsensitive:false,passwordStatus:"changed"});
    await loadCore(true);
  }
  PW_GATE_OPEN=false; closeModal(true);
  toast("비밀번호가 변경되었습니다. 영문 대·소문자는 구분됩니다");
}
  /* ═══════════ 관리자 ═══════════ */
let aTab="status", fleetStatusFilter="running";
async function vAdmin(){
  if(!isAdmin()){ $("#app").innerHTML=`<div class="banner warn">총무부 관리자만 접근할 수 있습니다.</div>`; return; }
  const activeTrips=(await dbAll("trips")).filter(isRunningTrip).length;
  const tabs=[["status","실시간 운행 현황"],["trips","운행 기록"],["book","운행기록부"],["weekly","주간 리포트"],["leave","휴가 관리"],["veh","차량 관리"],["acc","직원·계정"],["maint","정비 이력"],["notice","공지"],["set","앱 설정"],["audit","변경 이력"]];
  $("#app").innerHTML=`<div class="metrics-grid"><div class="metric-card"><div class="metric-label">활성 차량</div><div class="metric-value">${VEHICLES.length}<small>대</small></div><div class="metric-note">차량 관리 데이터</div></div><div class="metric-card"><div class="metric-label">직원 계정</div><div class="metric-value">${ACCOUNTS.length}<small>명</small></div><div class="metric-note">로그인 계정 기준</div></div><div class="metric-card active"><div class="metric-label">운행 중</div><div class="metric-value">${activeTrips}<small>건</small></div><div class="metric-note">미종료 기록</div></div><div class="metric-card"><div class="metric-label">저장 모드</div><div class="metric-value" style="font-size:21px">${useFB?"서버 공유":"기기 저장"}</div><div class="metric-note">현재 연결 상태</div></div></div><section class="panel"><div class="panel-head"><div><h2>관리 영역</h2><p class="sub">직원, 차량, 기록과 앱 설정을 구역별로 관리합니다.</p></div></div><div class="tabs">${tabs.map(t=>`<div class="tab ${aTab===t[0]?"act":""}" onclick="aTab='${t[0]}';nav('admin')">${t[1]}</div>`).join("")}</div></section><div id="aBody"></div>`;
  await ({status:aFleetStatus,trips:aTrips,weekly:aWeekly,leave:window.aLeave,book:aBook,veh:aVeh,acc:aAcc,maint:aMaint,notice:aNotice,set:aSet,audit:aAudit})[aTab]();
}
function fleetTripKey(t,end=false){ return `${end?(t.endDate||t.date||""):(t.date||"")}${end?(t.endTime||""):(t.startTime||"")}`; }
function setFleetStatusFilter(value){ fleetStatusFilter=value; nav("admin"); }
async function aFleetStatus(){
  const trips=await dbAll("trips");
  const rows=VEHICLES.map(v=>{
    const vehicleTrips=trips.filter(t=>t.vehicle===v.plate);
    const running=openTrip(vehicleTrips);
    const completed=vehicleTrips.filter(t=>!isRunningTrip(t)&&t.endKm!=null&&t.endKm!=="").sort((a,b)=>fleetTripKey(b,true).localeCompare(fleetTripKey(a,true)))[0]||null;
    return {v,running,completed,state:running?"running":completed?"ended":"none",trip:running||completed};
  }).sort((a,b)=>{
    const rank={running:0,ended:1,none:2};
    return rank[a.state]-rank[b.state]||fleetTripKey(b.trip||{},b.state==="ended").localeCompare(fleetTripKey(a.trip||{},a.state==="ended"))||a.v.plate.localeCompare(b.v.plate);
  });
  const runningCount=rows.filter(x=>x.state==="running").length,endedCount=rows.filter(x=>x.state==="ended").length,noneCount=rows.filter(x=>x.state==="none").length;
  const filtered=rows.filter(x=>fleetStatusFilter==="all"||x.state===fleetStatusFilter);
  $("#aBody").innerHTML=`
  <div class="metrics-grid"><div class="metric-card"><div class="metric-label">전체 차량</div><div class="metric-value">${rows.length}<small>대</small></div><div class="metric-note">등록 차량 기준</div></div>
  <div class="metric-card active"><div class="metric-label">운행 중</div><div class="metric-value">${runningCount}<small>대</small></div><div class="metric-note">종료 km 미입력 기록</div></div>
  <div class="metric-card"><div class="metric-label">운행 종료</div><div class="metric-value">${endedCount}<small>대</small></div><div class="metric-note">차량별 최근 완료 기록</div></div>
  <div class="metric-card"><div class="metric-label">운행 기록 없음</div><div class="metric-value">${noneCount}<small>대</small></div><div class="metric-note">전체 필터에서 확인</div></div></div>
  <section class="panel"><div class="panel-head"><div><h2>차량별 실시간 운행 현황</h2><p class="sub">운행 종료 목록은 차량별 가장 최근 완료 운행 1건을 표시합니다.</p></div></div>
    <div class="tabs"><div class="tab ${fleetStatusFilter==="all"?"act":""}" onclick="setFleetStatusFilter('all')">전체 ${rows.length}</div><div class="tab ${fleetStatusFilter==="running"?"act":""}" onclick="setFleetStatusFilter('running')">운행 중 ${runningCount}</div><div class="tab ${fleetStatusFilter==="ended"?"act":""}" onclick="setFleetStatusFilter('ended')">운행 종료 ${endedCount}</div></div>
  </section>
  <section class="panel table-card"><div class="tbl-wrap desktop-table"><table><thead><tr><th>차량</th><th>차종·유형</th><th>상태</th><th>사용자</th><th>부서</th><th>시작 일시</th><th>시작 km</th><th>종료 일시</th><th>종료 km</th><th>운행 km</th></tr></thead><tbody>
  ${filtered.map(x=>{const t=x.trip,state=x.state==="running"?{level:"run",label:"운행 중"}:x.state==="ended"?{level:"ok",label:"운행 종료"}:{level:"unknown",label:"기록 없음"};return `<tr><td><b>${esc(x.v.plate)}</b></td><td>${esc(x.v.model)}<div class="sub">${esc(x.v.type)}</div></td><td>${statusBadge(state)}</td><td>${esc(t?.user||"-")}</td><td>${esc(t?.dept||x.v.dept||"-")}</td><td>${t?`${esc(t.date||"-")}<br>${esc(t.startTime||"-")}`:"-"}</td><td>${t?fmt(t.startKm):"-"}</td><td>${x.state==="running"?`<span class="m-warn">미종료</span>`:t?`${esc(t.endDate||t.date||"-")}<br>${esc(t.endTime||"-")}`:"-"}</td><td>${x.state==="ended"?fmt(t.endKm):"-"}</td><td>${x.state==="ended"&&t?fmt(t.dist!=null?t.dist:(t.endKm-t.startKm)):"-"}</td></tr>`}).join("")||"<tr><td colspan=10>해당 상태의 차량이 없습니다.</td></tr>"}
  </tbody></table></div><div class="mobile-list" style="padding:14px">${filtered.map(x=>{const t=x.trip,state=x.state==="running"?{level:"run",label:"운행 중"}:x.state==="ended"?{level:"ok",label:"운행 종료"}:{level:"unknown",label:"기록 없음"};return `<div class="mobile-record"><div class="mobile-record-head"><div><strong>${esc(x.v.plate)}</strong><div class="sub">${esc(x.v.model)} · ${esc(x.v.type)}</div></div>${statusBadge(state)}</div><div class="mobile-record-grid"><div><span>사용자</span><strong>${esc(t?.user||"-")}</strong></div><div><span>부서</span><strong>${esc(t?.dept||x.v.dept||"-")}</strong></div><div><span>시작</span><strong>${t?`${esc(t.date||"-")} ${esc(t.startTime||"-")}`:"-"}</strong></div><div><span>종료</span><strong>${x.state==="running"?"미종료":t?`${esc(t.endDate||t.date||"-")} ${esc(t.endTime||"-")}`:"-"}</strong></div><div><span>시작 km</span><strong>${t?fmt(t.startKm):"-"}</strong></div><div><span>종료 km</span><strong>${x.state==="ended"?fmt(t.endKm):"-"}</strong></div></div></div>`}).join("")||`<div class="empty-state"><strong>해당 차량 없음</strong>다른 상태 필터를 선택해 주세요.</div>`}</div></section>`;
}
/* 주간 리포트 (관리부서 · 차량별 시작·종료 미입력 점검) */
  function defaultWeeklyRange(){ return prevWeekRange(); }
  window._wf=window._wf||null;
  async function aWeekly(){
      const range=window._wf||defaultWeeklyRange();
      $("#aBody").innerHTML=`
        <div class="card"><h2>📋 주간 차량별 운행 점검 리포트</h2>
            <p class="sub">선택 기간(근무일 기준)에 시작 또는 종료 기록이 누락된 차량을 확인합니다. 기본은 지난주(월~금)이며 기간을 늘려 조회할 수 있습니다.</p>
                <div class="row"><div><label>조회 시작일</label><input type="date" id="wF" value="${esc(range.from)}"></div>
                    <div><label>조회 종료일</label><input type="date" id="wT" value="${esc(range.to)}"></div></div>
                        <div class="row">
                            <button class="btn sm teal" onclick="window._wf={from:$('#wF').value,to:$('#wT').value};nav('admin')">🔍 조회</button>
                                <button class="btn sm sec" onclick="window._wf=null;nav('admin')">지난주로 초기화</button>
                                    <button class="btn sm grn" onclick="dlWeeklyExcel()">📥 엑셀 다운로드</button>
                                        <button class="btn sm sec" onclick="window.print()">🖨 PDF·인쇄</button></div>
                                          </div>
                                            <div id="wBody"></div>`;
      await renderWeeklyReport(range.from,range.to);
  }
async function renderWeeklyReport(from,to){
    const el=$("#wBody"); if(!el) return;
    const workdays=workdaysInRangeClient(from,to);
    const trips=(await dbAll("trips")).filter(t=>t.date>=from&&t.date<=to);
    const rows=VEHICLES.map(v=>{
          const vTrips=trips.filter(t=>t.vehicle===v.plate);
          let missingStart=0,missingEnd=0;
          const dayDetails=workdays.map(ds=>{
                  const dayTrips=vTrips.filter(t=>t.date===ds);
                  const started=dayTrips.length>0,ended=dayTrips.some(t=>!isRunningTrip(t));
                  if(!started) missingStart++; else if(!ended) missingEnd++;
                  return {date:ds,started,ended};
          });
          const owners=vehicleOwnerNames(v.plate)||(v.type==="공용"?"공용 차량":"미지정");
          const compliant=missingStart===0&&missingEnd===0;
          return {v,owners,totalDays:workdays.length,missingStart,missingEnd,compliant,dayDetails};
    });
    const nonCompliant=rows.filter(x=>!x.compliant);
    el.innerHTML=`
      <div class="metrics-grid">
          <div class="metric-card"><div class="metric-label">조회 대상 차량</div><div class="metric-value">${rows.length}<small>대</small></div><div class="metric-note">${esc(from)} ~ ${esc(to)} · 근무일 ${workdays.length}일</div></div>
              <div class="metric-card ${nonCompliant.length?"alert":""}"><div class="metric-label">시작·종료 미준수</div><div class="metric-value">${nonCompliant.length}<small>대</small></div><div class="metric-note">근무일 중 하루라도 누락된 차량</div></div>
                  <div class="metric-card"><div class="metric-label">전체 준수</div><div class="metric-value">${rows.length-nonCompliant.length}<small>대</small></div><div class="metric-note">해당 기간 모두 정상 입력</div></div>
                      <div class="metric-card"><div class="metric-label">미준수 비율</div><div class="metric-value">${rows.length?Math.round(nonCompliant.length/rows.length*100):0}<small>%</small></div><div class="metric-note">전체 등록 차량 대비</div></div>
                        </div>
                          <section class="panel"><div class="panel-head"><div><h2>미준수 차량 (교육 대상)</h2><p class="sub">근무일 중 시작 또는 종료 기록이 1일 이상 누락된 차량입니다. 담당자에게 개별 통보 후 습관화 교육을 진행하세요.</p></div></div>
                            <div class="tbl-wrap desktop-table"><table><thead><tr><th>차량</th><th>담당자</th><th>부서</th><th>근무일</th><th>시작 누락</th><th>종료 누락</th><th>상태</th></tr></thead><tbody>
                              ${nonCompliant.map(x=>`<tr><td><b>${esc(x.v.plate)}</b><div class="sub">${esc(x.v.model)}</div></td><td>${esc(x.owners)}</td><td>${esc(x.v.dept||"-")}</td><td>${x.totalDays}일</td><td>${x.missingStart?`<span class="m-due">${x.missingStart}일</span>`:"-"}</td><td>${x.missingEnd?`<span class="m-warn">${x.missingEnd}일</span>`:"-"}</td><td><span class="status-pill due">교육 필요</span></td></tr>`).join("")||"<tr><td colspan=7>미준수 차량이 없습니다. 모두 정상 입력되었습니다.</td></tr>"}
                                </tbody></table></div></section>
                                  <section class="panel"><div class="panel-head"><div><h2>전체 차량 현황</h2><p class="sub">등록된 전체 ${rows.length}대 기준입니다.</p></div></div>
                                    <div class="tbl-wrap desktop-table"><table><thead><tr><th>차량</th><th>담당자</th><th>부서</th><th>근무일</th><th>시작 누락</th><th>종료 누락</th><th>상태</th></tr></thead><tbody>
                                      ${rows.map(x=>`<tr><td><b>${esc(x.v.plate)}</b><div class="sub">${esc(x.v.model)}</div></td><td>${esc(x.owners)}</td><td>${esc(x.v.dept||"-")}</td><td>${x.totalDays}일</td><td>${x.missingStart?`<span class="m-due">${x.missingStart}일</span>`:"-"}</td><td>${x.missingEnd?`<span class="m-warn">${x.missingEnd}일</span>`:"-"}</td><td>${x.compliant?`<span class="status-pill ok">정상</span>`:`<span class="status-pill due">교육 필요</span>`}</td></tr>`).join("")||"<tr><td colspan=7>등록된 차량이 없습니다.</td></tr>"}
                                        </tbody></table></div></section>`;
    window._wRows=rows;window._wRange={from,to};
}
  async function dlWeeklyExcel(){
      const rows=window._wRows,range=window._wRange;
      if(!rows){ toast("먼저 조회를 실행해 주세요"); return; }
      const wb=XLSX.utils.book_new();
      const data=rows.map(x=>({차량번호:x.v.plate,차종:x.v.model,담당자:x.owners,부서:x.v.dept||"",근무일수:x.totalDays,시작누락일수:x.missingStart,종료누락일수:x.missingEnd,준수여부:x.compliant?"정상":"교육 필요"}));
      const s1=XLSX.utils.json_to_sheet(data);
      s1["!cols"]=[{wch:11},{wch:14},{wch:12},{wch:16},{wch:9},{wch:11},{wch:11},{wch:10}];
      XLSX.utils.book_append_sheet(wb,s1,"차량별 현황");
      const nonCompliant=rows.filter(x=>!x.compliant);
      const s2=XLSX.utils.json_to_sheet(nonCompliant.map(x=>({차량번호:x.v.plate,담당자:x.owners,부서:x.v.dept||"",시작누락일수:x.missingStart,종료누락일수:x.missingEnd})));
      s2["!cols"]=[{wch:11},{wch:12},{wch:16},{wch:11},{wch:11}];
      XLSX.utils.book_append_sheet(wb,s2,"미준수 차량(교육대상)");
      XLSX.writeFile(wb,`주간운행점검_${range.from.replace(/-/g,"")}_${range.to.replace(/-/g,"")}.xlsx`);
  }
  async function aTrips(){
  const trips=(await dbAll("trips")).sort((a,b)=>(b.date+(b.startTime||"")).localeCompare(a.date+(a.startTime||"")));
  const f=window._af||{v:"",u:"",from:"",to:""};
  const users=[...new Set(trips.map(t=>t.user))].sort();
  const list=trips.filter(t=>(!f.v||t.vehicle===f.v)&&(!f.u||t.user===f.u)&&(!f.from||t.date>=f.from)&&(!f.to||t.date<=f.to));
  const offCnt=list.filter(t=>t.offday).length;
  $("#aBody").innerHTML=`
  <div class="stat"><div class="card"><div class="n">${list.length}</div><div class="l">운행 건수</div></div>
  <div class="card"><div class="n">${fmt(list.reduce((s,t)=>s+(+t.dist||0),0))}</div><div class="l">총 운행거리(km)</div></div>
  <div class="card"><div class="n" style="color:${offCnt?"var(--red)":"var(--navy)"}">${offCnt}</div><div class="l">휴무일 운행</div></div></div>
  <div class="card">
    <div class="row"><div><label>차량</label><select id="fV"><option value="">전체</option>${VEHICLES.map(v=>`<option ${f.v===v.plate?"selected":""}>${esc(v.plate)}</option>`).join("")}</select></div>
    <div><label>사용자</label><select id="fU"><option value="">전체</option>${users.map(u=>`<option ${f.u===u?"selected":""}>${esc(u)}</option>`).join("")}</select></div></div>
    <div class="row"><div><label>시작일</label><input type="date" id="fF" value="${f.from}"></div>
    <div><label>종료일</label><input type="date" id="fT" value="${f.to}"></div></div>
    <div class="row">
    <button class="btn sm sec" onclick="window._af={v:$('#fV').value,u:$('#fU').value,from:$('#fF').value,to:$('#fT').value};nav('admin')">필터 적용</button>
    <button class="btn sm grn" onclick="dlExcel()">📥 전체기록 엑셀</button></div>
  </div>
  <div class="card"><div class="tbl-wrap"><table><thead><tr><th>일자</th><th>차량</th><th>부서</th><th>사용자</th><th>시작</th><th>종료</th><th>거리</th><th>목적</th><th></th></tr></thead><tbody>
  ${list.slice(0,100).map(t=>`<tr class="${t.offday?"off":""}"><td>${esc(t.date)}${t.offday?"<br><span class='tag off'>휴무일</span>":""}</td><td>${esc(t.vehicle)}</td><td>${esc(t.dept)}</td><td>${esc(t.user)}</td><td>${fmt(t.startKm)}</td><td>${isRunningTrip(t)?"운행중":fmt(t.endKm)}</td><td><b>${fmt(t.dist)}</b></td><td>${esc(t.purpose||"")}</td><td><button class="btn sm sec" onclick="tripEditForm('${t.id}')">수정</button><button class="btn sm red" onclick="tripDeleteForm('${t.id}')">삭제</button></td></tr>`).join("")}
  </tbody></table></div><p class="sub" style="margin-top:6px">최근 100건 표시 · 전체는 엑셀 다운로드 이용 · 기록 수정·삭제는 관리자만 가능</p></div>`;
}
async function tripEditForm(id){
  const t=(await dbAll("trips")).find(x=>x.id===id); if(!t) return toast("운행 기록을 찾을 수 없습니다");
  const vehicleOptions=VEHICLES.map(v=>`<option value="${esc(v.plate)}" ${v.plate===t.vehicle?"selected":""}>${esc(v.plate)} · ${esc(v.model)}</option>`).join("");
  modal(`<h3>운행 기록 수정</h3><p class="sub">저장 즉시 변경 전·후 값과 접속자명이 감사 로그에 기록됩니다.</p>
    <div class="form-grid"><div><label>날짜</label><input type="date" id="etDate" value="${esc(t.date)}"></div><div><label>차량</label><select id="etVehicle">${vehicleOptions}</select></div>
    <div><label>부서</label><input id="etDept" value="${esc(t.dept||"")}" list="deptListTrip"></div><div><label>사용자</label><input id="etUser" value="${esc(t.user||"")}" list="userListTrip"></div>
    <datalist id="deptListTrip">${[...new Set(ACCOUNTS.map(a=>a.dept))].map(d=>`<option value="${esc(d)}">`).join("")}</datalist><datalist id="userListTrip">${ACCOUNTS.map(a=>`<option value="${esc(a.name)}">`).join("")}</datalist>
    <div><label>시작 시각</label><input type="time" id="etStartTime" value="${esc(t.startTime||"")}"></div><div><label>종료 일자</label><input type="date" id="etEndDate" value="${esc(t.endDate||(!isRunningTrip(t)?t.date:"")||"")}"></div>
    <div><label>종료 시각</label><input type="time" id="etEndTime" value="${esc(t.endTime||"")}"></div>
    <div><label>시작 km</label><input type="number" id="etStartKm" min="0" value="${esc(t.startKm??"")}"></div><div><label>종료 km</label><input type="number" id="etEndKm" min="0" value="${esc(t.endKm??"")}"></div>
    <div class="span-2"><label>목적·비고</label><textarea id="etPurpose" rows="3">${esc(t.purpose||"")}</textarea></div><div class="span-2"><label>상태</label><select id="etStatus"><option ${isRunningTrip(t)?"selected":""}>운행중</option><option ${!isRunningTrip(t)?"selected":""}>완료</option></select></div>
    <div class="span-2"><label>변경 사유 <span class="required">필수</span></label><textarea id="etReason" rows="2" placeholder="예: 계기판 입력 오류 정정"></textarea></div></div>
    <button class="btn" onclick="saveTripEdit('${id}')">수정 저장</button><button class="btn sec" onclick="closeModal()">취소</button>`);
}
async function saveTripEdit(id){
  const before=(await dbAll("trips")).find(x=>x.id===id); if(!before) return toast("운행 기록을 찾을 수 없습니다");
  const date=$("#etDate").value,vehicle=$("#etVehicle").value,dept=$("#etDept").value.trim(),user=$("#etUser").value.trim(),status=$("#etStatus").value,endDate=$("#etEndDate").value;
  const startKm=Number($("#etStartKm").value), endRaw=$("#etEndKm").value, endKm=endRaw===""?null:Number(endRaw), reason=$("#etReason").value.trim();
  if(!date||!vehicle||!dept||!user||!$("#etStartTime").value) return toast("날짜, 차량, 부서, 사용자, 시작 시각은 필수입니다");
  if(!Number.isFinite(startKm)||startKm<0) return toast("시작 km를 확인하세요");
  if(status==="완료"&&(!Number.isFinite(endKm)||endKm<startKm)) return toast("완료 기록의 종료 km는 시작 km 이상이어야 합니다");
  if(status==="완료"&&(!endDate||!$("#etEndTime").value)) return toast("완료 기록의 종료 일자와 시각을 입력하세요");
  if(!reason) return toast("변경 사유를 입력하세요");
  const v=VEHICLES.find(x=>x.plate===vehicle);
  const patch={date,vehicle,model:v?.model||before.model||"",dept,user,startTime:$("#etStartTime").value,endDate:status==="완료"?endDate:"",endTime:status==="완료"?$("#etEndTime").value:"",startKm,endKm:status==="완료"?endKm:null,dist:status==="완료"?endKm-startKm:null,purpose:$("#etPurpose").value.trim(),status,offday:isOffday(date)};
  await auditedMutation({operation:"update",collection:"trips",id,before,after:patch,reason,label:`${before.vehicle} ${before.date} ${before.user}`});
  closeModal(); toast("운행 기록이 수정되었습니다"); nav("admin");
}
async function tripDeleteForm(id){
  const t=(await dbAll("trips")).find(x=>x.id===id); if(!t) return toast("운행 기록을 찾을 수 없습니다");
  modal(`<h3>운행 기록 삭제</h3><div class="banner warn">${esc(t.date)} · ${esc(t.vehicle)} · ${esc(t.user)} 기록을 삭제합니다. 삭제 전 내용은 감사 로그에 남습니다.</div><label>삭제 사유 <span class="required">필수</span></label><textarea id="dtReason" rows="3"></textarea><button class="btn red" onclick="delTrip('${id}')">삭제 실행</button><button class="btn sec" onclick="closeModal()">취소</button>`);
}
async function delTrip(id){
  const before=(await dbAll("trips")).find(x=>x.id===id),reason=$("#dtReason")?.value.trim();
  if(!before) return toast("운행 기록을 찾을 수 없습니다"); if(!reason) return toast("삭제 사유를 입력하세요");
  await auditedMutation({operation:"delete",collection:"trips",id,before,after:null,reason,label:`${before.vehicle} ${before.date} ${before.user}`});
  closeModal(); toast("운행 기록이 삭제되었습니다"); nav("admin");
}
async function dlExcel(){
  const trips=(await dbAll("trips")).sort((a,b)=>(a.date+(a.startTime||"")).localeCompare(b.date+(b.startTime||"")));
  const f=window._af||{v:"",u:"",from:"",to:""};
  const list=trips.filter(t=>(!f.v||t.vehicle===f.v)&&(!f.u||t.user===f.u)&&(!f.from||t.date>=f.from)&&(!f.to||t.date<=f.to));
  const recs=await dbAll("maintenance");
  const wb=XLSX.utils.book_new();
  const s1=XLSX.utils.json_to_sheet(list.map(t=>({시작일자:t.date,종료일자:t.endDate||t.date,요일:"일월화수목금토"[new Date(t.date+"T00:00:00").getDay()],휴무일운행:t.offday?"⚠휴무일":"",차량번호:t.vehicle,차종:t.model,부서:t.dept,사용자:t.user,시작시각:t.startTime,종료시각:t.endTime,"시작km":t.startKm,"종료km":t.endKm,"운행거리km":t.dist,목적:t.purpose||"",상태:t.status})));
  s1["!cols"]=[{wch:11},{wch:11},{wch:5},{wch:9},{wch:11},{wch:12},{wch:14},{wch:9},{wch:8},{wch:8},{wch:9},{wch:9},{wch:10},{wch:16},{wch:7}];
  XLSX.utils.book_append_sheet(wb,s1,"운행기록");
  const s2=XLSX.utils.json_to_sheet(recs.map(r=>({차량번호:r.vehicle,항목:r.item,교체일:r.date,"교체시km":r.km,정비소:r.shop||"",비용:r.cost||"",타이어앞:r.tireF||"",타이어뒤:r.tireR||"",메모:r.memo||"",입력자:r.by||""})));
  s2["!cols"]=[{wch:11},{wch:10},{wch:11},{wch:10},{wch:14},{wch:10},{wch:8},{wch:8},{wch:20},{wch:8}];
  XLSX.utils.book_append_sheet(wb,s2,"소모품교체");
  const s3=XLSX.utils.json_to_sheet(VEHICLES.map(v=>({차량번호:v.plate,차종:v.model,구분:v.cat,유형:v.type,부서:v.dept,지정사용자:vehicleOwnerNames(v.plate)})));
  s3["!cols"]=[{wch:11},{wch:14},{wch:6},{wch:6},{wch:16},{wch:10}];
  XLSX.utils.book_append_sheet(wb,s3,"차량현황");
  XLSX.writeFile(wb,`법인차량_전체기록_${todayStr().replace(/-/g,"")}.xlsx`);
}
/* 운행기록부 (회계감사·세무 제출용, 국세청 별지 제29호 서식 준용) */
async function aBook(){
  const y=todayStr().slice(0,4);
  $("#aBody").innerHTML=`
  <div class="card"><h2>📑 업무용승용차 운행기록부 (감사·세무 제출용)</h2>
    <p class="sub">법인세법 시행규칙 별지 제29호 서식 준용 · 화면 조회 후 엑셀 저장 또는 인쇄 가능.</p>
    <div class="row"><div><label>과세기간 시작</label><input type="date" id="bF" value="${y}-01-01"></div>
    <div><label>과세기간 종료</label><input type="date" id="bT" value="${todayStr()}"></div></div>
    <label>차량</label><select id="bV" onchange="viewBook()"><option value="">전체 차량 (차량별 요약)</option>${VEHICLES.map(v=>`<option value="${esc(v.plate)}">${esc(v.plate)} ${esc(v.model)}</option>`).join("")}</select>
    <div class="row">
    <button class="btn sm teal" onclick="viewBook()">🔍 화면으로 조회</button>
    <button class="btn sm grn" onclick="dlBook()">📥 엑셀 생성</button>
    <button class="btn sm sec" onclick="window.print()">🖨 인쇄</button></div></div>
  <div id="bView"></div>`;
  viewBook();
}
async function viewBook(){
  const from=$("#bF").value,to=$("#bT").value,only=$("#bV").value;
  const trips=(await dbAll("trips")).filter(t=>!isRunningTrip(t)&&(!from||t.date>=from)&&(!to||t.date<=to)).sort((a,b)=>(a.date+(a.startTime||"")).localeCompare(b.date+(b.startTime||"")));
  const el=$("#bView"); if(!el) return;
  if(only){
    const v=VEHICLES.find(x=>x.plate===only);
    el.innerHTML=bookTable(v,trips.filter(t=>t.vehicle===only),from,to)+`<button class="btn sec" onclick="$('#bV').value='';viewBook()">← 전체 차량 요약으로</button>`;
    return;
  }
  const sums=VEHICLES.map(v=>{
    const r=trips.filter(t=>t.vehicle===v.plate);
    return {v,cnt:r.length,dist:r.reduce((s,t)=>s+(+t.dist||0),0),off:r.filter(t=>t.offday).length};
  }).filter(x=>x.cnt>0);
  const tCnt=sums.reduce((s,x)=>s+x.cnt,0), tDist=sums.reduce((s,x)=>s+x.dist,0);
  el.innerHTML=`<div class="card"><h2>차량별 요약 (${esc(from)} ~ ${esc(to)})</h2>
  <div class="tbl-wrap"><table><thead><tr><th>차량번호</th><th>차종</th><th>부서</th><th>운행건수</th><th>총 주행거리(km)</th><th>업무용(km)</th><th>비율</th><th>휴무일운행</th><th></th></tr></thead><tbody>
  ${sums.map(x=>`<tr><td><b>${esc(x.v.plate)}</b></td><td>${esc(x.v.model)}</td><td>${esc(x.v.dept)}</td><td>${x.cnt}</td><td>${fmt(x.dist)}</td><td>${fmt(x.dist)}</td><td>100%</td><td>${x.off?`<span class="tag off">${x.off}건</span>`:"-"}</td>
  <td><button class="btn sm sec" onclick="$('#bV').value='${esc(x.v.plate)}';viewBook()">기록부 보기</button></td></tr>`).join("")||"<tr><td colspan=9>해당 기간 기록 없음</td></tr>"}
  ${sums.length?`<tr style="font-weight:800;background:var(--jhc-row-hover)"><td colspan=3>합계 (${sums.length}대)</td><td>${tCnt}</td><td>${fmt(tDist)}</td><td>${fmt(tDist)}</td><td>100%</td><td colspan=2></td></tr>`:""}
  </tbody></table></div></div>`;
}
function bookTable(v,rows,from,to){
  const total=rows.reduce((s,t)=>s+(+t.dist||0),0);
  return `<div class="card book-sheet"><h2 style="text-align:center">업무용승용차 운행기록부</h2>
  <div class="tbl-wrap"><table style="margin-bottom:8px"><tbody>
  <tr><th>과세기간</th><td>${esc(from)} ~ ${esc(to)}</td><th>법인명</th><td>${esc(COMPANY)}</td></tr>
  <tr><th>차종</th><td>${esc(v.model)}</td><th>자동차등록번호</th><td><b>${esc(v.plate)}</b></td></tr>
  </tbody></table></div>
  <div class="tbl-wrap"><table><thead><tr><th>사용일자</th><th>부서</th><th>성명</th><th>주행 전<br>계기판거리(km)</th><th>주행 후<br>계기판거리(km)</th><th>주행거리<br>(km)</th><th>업무용<br>사용거리(km)</th><th>비고</th></tr></thead><tbody>
  ${rows.map(t=>`<tr class="${t.offday?"off":""}"><td>${esc(t.date)}</td><td>${esc(t.dept)}</td><td>${esc(t.user)}</td><td>${fmt(t.startKm)}</td><td>${fmt(t.endKm)}</td><td>${fmt(t.dist)}</td><td>${fmt(t.dist)}</td><td>${esc(t.purpose||"")}${t.offday?" <span class='tag off'>휴무일</span>":""}</td></tr>`).join("")||"<tr><td colspan=8>해당 기간 완료된 운행기록 없음</td></tr>"}
  <tr style="font-weight:800;background:var(--jhc-row-hover)"><td colspan=5>과세기간 합계</td><td>${fmt(total)}</td><td>${fmt(total)}</td><td>업무사용비율 100%</td></tr>
  </tbody></table></div></div>`;
}
async function dlBook(){
  const from=$("#bF").value,to=$("#bT").value,only=$("#bV").value;
  const trips=(await dbAll("trips")).filter(t=>!isRunningTrip(t)&&(!from||t.date>=from)&&(!to||t.date<=to)).sort((a,b)=>(a.date+(a.startTime||"")).localeCompare(b.date+(b.startTime||"")));
  const vlist=only?VEHICLES.filter(v=>v.plate===only):VEHICLES;
  const wb=XLSX.utils.book_new();
  let made=0;
  for(const v of vlist){
    const rows=trips.filter(t=>t.vehicle===v.plate);
    if(!rows.length&&!only) continue;
    const total=rows.reduce((s,t)=>s+(+t.dist||0),0);
    const aoa=[
      ["업무용승용차 운행기록부"],
      ["과세기간:",from+" ~ "+to,"","법인명:",COMPANY],
      ["차종:",v.model,"","자동차등록번호:",v.plate],
      [],
      ["사용일자","부서","성명","주행 전 계기판거리(km)","주행 후 계기판거리(km)","주행거리(km)","업무용 사용거리(km)","비고"],
      ...rows.map(t=>[t.date,t.dept,t.user,t.startKm,t.endKm,t.dist,t.dist,(t.purpose||"")+(t.offday?" [휴무일 운행]":"")]),
      [],
      ["과세기간 합계","","","","",total,total,""],
      ["업무사용비율","100%"]
    ];
    const ws=XLSX.utils.aoa_to_sheet(aoa);
    ws["!cols"]=[{wch:12},{wch:14},{wch:9},{wch:18},{wch:18},{wch:12},{wch:15},{wch:22}];
    XLSX.utils.book_append_sheet(wb,ws,v.plate.replace(/[\\\/\?\*\[\]:]/g,""));
    made++;
  }
  if(!made) return toast("해당 기간 완료된 운행기록이 없습니다");
  XLSX.writeFile(wb,`운행기록부_${from.replace(/-/g,"")}-${to.replace(/-/g,"")}.xlsx`);
}
async function aVeh(){
  $("#aBody").innerHTML=`<div class="card"><button class="btn sm grn" onclick="vehForm()">＋ 차량 추가</button></div>
  <div class="card"><div class="tbl-wrap"><table><thead><tr><th>차량번호</th><th>차종</th><th>유형</th><th>부서</th><th>지정 사용자</th><th></th><th></th></tr></thead><tbody>
  ${VEHICLES.map(v=>{const owners=vehicleOwnerNames(v.plate);return `<tr><td><b>${esc(v.plate)}</b></td><td>${esc(v.model)}</td><td><span class="tag ${v.type==="공용"?"pub":"prv"}">${esc(v.type)}</span></td><td>${esc(v.dept)}</td><td>${owners?esc(owners):"-"}</td>
  <td><button class="btn sm sec" onclick="vehForm('${v.id}')">수정</button></td>
  <td><button class="btn sm red" onclick="vehicleDeleteForm('${v.id}')">삭제</button></td></tr>`}).join("")}
  </tbody></table></div><p class="sub" style="margin-top:6px">개인별 차량 지정은 [계정] 탭에서 설정합니다.</p></div>`;
}
function vehForm(id){
  const v=id?VEHICLES.find(x=>x.id===id):{plate:"",model:"",dept:"",type:"전용",cat:"법인"};
  modal(`<h3>${id?"차량 수정":"차량 추가"}</h3>
  <label>차량번호</label><input id="vP" value="${esc(v.plate)}" ${id?"readonly":""}>
  <label>차종</label><input id="vM" value="${esc(v.model)}">
  <label>구분</label><select id="vC"><option ${v.cat==="법인"?"selected":""}>법인</option><option ${v.cat==="렌트"?"selected":""}>렌트</option></select>
  <label>유형</label><select id="vT"><option ${v.type==="전용"?"selected":""}>전용</option><option ${v.type==="공용"?"selected":""}>공용</option></select>
  <label>부서(소속)</label><input id="vD" value="${esc(v.dept)}" list="deptListV">
  <datalist id="deptListV">${[...new Set(VEHICLES.map(x=>x.dept).concat(Object.keys(SEED_ORG)))].map(d=>`<option value="${esc(d)}">`).join("")}</datalist>
  ${id?`<label>변경 사유 <span class="required">필수</span></label><textarea id="vReason" rows="2"></textarea>`:""}
  <button class="btn" onclick="saveVeh('${id||""}')">저장</button><button class="btn sec" onclick="closeModal()">취소</button>`);
}
async function saveVeh(id){
  const o={plate:$("#vP").value.trim(),model:$("#vM").value.trim(),cat:$("#vC").value,type:$("#vT").value,dept:$("#vD").value.trim(),active:true};
  if(!o.plate||!o.model||!o.dept) return toast("차량번호/차종/부서는 필수입니다");
  const before=id?VEHICLES.find(v=>v.id===id):null,reason=id?$("#vReason").value.trim():"신규 차량 등록";
  if(id&&!reason) return toast("변경 사유를 입력하세요");
  await auditedMutation({operation:id?"update":"create",collection:"vehicles",id:id||undefined,before,after:o,reason,label:o.plate});
  closeModal(); toast("저장됨"); nav("admin");
}
function vehicleDeleteForm(id){
  const v=VEHICLES.find(x=>x.id===id); if(!v) return toast("차량을 찾을 수 없습니다");
  modal(`<h3>차량 삭제(비활성)</h3><div class="banner warn">${esc(v.plate)} 차량을 비활성 처리합니다. 기존 운행·정비 기록은 유지됩니다.</div><label>삭제 사유 <span class="required">필수</span></label><textarea id="dvReason" rows="3"></textarea><button class="btn red" onclick="delVeh('${id}')">삭제 실행</button><button class="btn sec" onclick="closeModal()">취소</button>`);
}
async function delVeh(id){
  const before=VEHICLES.find(v=>v.id===id),reason=$("#dvReason")?.value.trim(); if(!before) return toast("차량을 찾을 수 없습니다"); if(!reason) return toast("삭제 사유를 입력하세요");
  await auditedMutation({operation:"update",collection:"vehicles",id,before,after:{active:false},reason,label:before.plate});
  closeModal(); toast("차량 삭제(비활성) 처리됨"); nav("admin");
}
/* 2026-12-17 보안 PW-05(승인): 옛 평문 비밀번호 칸이 남은 계정 수(개수만) */
async function countLegacyPw(){
  try{ const r=await callFn("adminLegacyPwCount",{},{auth:true}); toast(`옛 평문 비밀번호 칸이 남은 계정: ${r.count}명 / 전체 ${r.total}명${r.count?" — 그 직원이 한 번 로그인하면 자동으로 암호화됩니다":" — 평문 처리 경로를 지워도 됩니다"}`); }
  catch(e){ toast(e.message||"개수를 세지 못했습니다"); }
}
async function aAcc(){
  const changedCount=ACCOUNTS.filter(a=>accountPasswordState(a)==="changed").length;
  $("#aBody").innerHTML=`<div class="card"><div class="btn-row"><button class="btn sm grn" onclick="accForm()">＋ 계정 추가</button>${useFB?`<button class="btn sm sec" onclick="countLegacyPw()">옛 평문 비밀번호 남은 계정 수</button>`:""}</div>
  <p class="sub" style="margin-top:6px">초기 계정: ID=이름 · 비밀번호는 서버에 암호화 저장되며 관리자도 볼 수 없습니다 · 비밀번호 변경 완료 ${changedCount}명 · 지정 차량은 계정별 최대 ${MAX_ASSIGNED_VEHICLES}대 · 공용차량은 계정별 이용 권한을 별도로 설정</p></div>
  <div class="card"><div class="tbl-wrap"><table><thead><tr><th>이름</th><th>ID</th><th>부서</th><th>PW 상태</th><th>지정차량</th><th>공용차량</th><th></th><th></th><th></th></tr></thead><tbody>
  ${ACCOUNTS.map(a=>`<tr><td><b>${esc(a.name)}</b></td><td>${esc(a.userId)}</td><td>${esc(a.dept)}</td><td>${accountPasswordState(a)==="changed"?`<span class="tag prv">변경완료</span>`:`<span class="tag pub">초기 PW</span>`}</td><td>${accountVehiclePlates(a).length?accountVehiclePlates(a).map(esc).join("<br>"):"-"}</td><td>${canUseSharedVehicles(a)?`<span class="tag pub">이용 가능</span>`:"-"}</td>
  <td><button class="btn sm sec" onclick="accForm('${a.id}')">수정</button></td>
  <td><button class="btn sm sec" onclick="resetPwForm('${a.id}')">PW초기화</button></td>
  <td><button class="btn sm red" onclick="accountDeleteForm('${a.id}')">삭제</button></td></tr>`).join("")}
  </tbody></table></div></div>`;
}
function accForm(id){
  if(!isAdmin()) return toast("Google 로그인 관리자만 차량 지정을 변경할 수 있습니다");
  const a=id?ACCOUNTS.find(x=>x.id===id):{name:"",userId:"",dept:"",vehicle:"",vehicles:[],sharedVehicleAccess:false};
  const current=new Set(accountVehiclePlates(a).filter(plate=>VEHICLES.find(v=>v.plate===plate)?.type!=="공용"));
  const opts=VEHICLES.slice().sort((x,y)=>(x.type==="공용")-(y.type==="공용")||x.plate.localeCompare(y.plate,"ko",{numeric:true}));
  const publicCount=opts.filter(v=>v.type==="공용").length;
  modal(`<h3>${id?"계정 수정 (부서이동·차량지정)":"계정 추가"}</h3>
  <p class="sub">차량 지정 변경은 Google로 로그인한 관리자만 저장할 수 있으며 모든 변경은 변경 이력에 기록됩니다.</p>
  <label>이름</label><input id="aN" value="${esc(a.name)}">
  <label>ID</label><input id="aI" value="${esc(a.userId)}" placeholder="비우면 이름과 동일">
  ${id?"":`<label>초기 PW</label><input id="aP" value="${INITIAL_EMPLOYEE_PASSWORD}" placeholder="비우면 ${INITIAL_EMPLOYEE_PASSWORD}">`}
  <label>부서</label><input id="aD" value="${esc(a.dept)}" list="deptListA">
  <datalist id="deptListA">${[...new Set(ACCOUNTS.map(x=>x.dept).concat(Object.keys(SEED_ORG)))].map(d=>`<option value="${esc(d)}">`).join("")}</datalist>
  <div class="assignment-count"><label style="margin:0">차량 검색·지정</label><strong id="aVCount">${current.size}/${MAX_ASSIGNED_VEHICLES}대 선택</strong></div>
  <input class="vehicle-search" id="aVehicleSearch" placeholder="차량번호·차종·부서·지정 사용자 검색" oninput="filterAccountVehicleOptions(this.value)">
  <div class="vehicle-result-count" id="aVehicleResultCount">전체 ${opts.length}대 · 전용 ${opts.length-publicCount}대 · 공용 ${publicCount}대</div>
  <div class="assignment-list" id="aVehicleList">${opts.map(v=>{
    const owners=vehicleOwners(v.plate),otherOwners=owners.filter(owner=>owner.id!==id),ownerNames=owners.map(owner=>owner.name);
    const search=[v.plate,v.model,v.type,v.dept,...ownerNames,ownerNames.length?"지정":"미지정"].join(" ").toLowerCase();
    if(v.type==="공용") return `<label class="assignment-item is-public" data-vehicle-search="${esc(search)}"><input type="checkbox" disabled><span><strong>${esc(v.plate)} · ${esc(v.model)}</strong><small>${esc(v.type)} · ${esc(v.dept)}</small><span class="vehicle-assignment-status">공용차량 · 개별 지정 없음</span></span></label>`;
    const status=ownerNames.length?`${ownerNames.join(", ")} 지정`:"미지정",statusClass=otherOwners.length?"transfer":ownerNames.length?"":"free";
    return `<label class="assignment-item" data-vehicle-search="${esc(search)}"><input type="checkbox" name="aVehicle" value="${esc(v.plate)}" data-owner-ids="${esc(otherOwners.map(owner=>owner.id).join(","))}" data-owner-names="${esc(otherOwners.map(owner=>owner.name).join(", "))}" ${current.has(v.plate)?"checked":""} onchange="onAccountVehicleChange(this)"><span><strong>${esc(v.plate)} · ${esc(v.model)}</strong><small>${esc(v.type)} · ${esc(v.dept)}</small><span class="vehicle-assignment-status ${statusClass}">${esc(status)}</span></span></label>`;
  }).join("")}</div>
  <div class="banner warn" id="aTransferSummary" style="display:none;margin-top:8px"></div>
  <p class="field-help">전용차량은 최대 ${MAX_ASSIGNED_VEHICLES}대까지 선택할 수 있습니다. 다른 사용자에게 지정된 차량을 선택하면 이전 확인 후 저장 시 기존 지정 해제와 신규 지정이 동시에 처리됩니다.</p>
  <label class="assignment-item" style="margin-top:12px"><input type="checkbox" id="aSharedAccess" ${canUseSharedVehicles(a)?"checked":""}><span><strong>공용차량 이용 권한</strong><small>허용 시 지정 전용차량과 모든 공용차량을 조회·운행할 수 있습니다.</small></span></label>
  ${id?`<label>변경 사유 <span class="required">필수</span></label><textarea id="aReason" rows="2"></textarea>`:""}
  <button class="btn" onclick="saveAcc('${id||""}')">저장</button><button class="btn sec" onclick="closeModal()">취소</button>`);
}
function filterAccountVehicleOptions(value){
  const terms=String(value||"").trim().toLowerCase().split(/\s+/).filter(Boolean),items=[...document.querySelectorAll("#aVehicleList [data-vehicle-search]")];
  let visible=0;
  items.forEach(item=>{ const text=item.dataset.vehicleSearch||"",show=terms.every(term=>text.includes(term)); item.hidden=!show; if(show) visible++; });
  const out=$("#aVehicleResultCount"); if(out) out.textContent=terms.length?`검색 결과 ${visible}대 / 전체 ${items.length}대`:`전체 ${items.length}대`;
}
function updateVehicleTransferSummary(){
  const selected=[...document.querySelectorAll('input[name="aVehicle"]:checked[data-owner-ids]:not([data-owner-ids=""])')],out=$("#aTransferSummary");
  if(!out) return;
  if(!selected.length){ out.style.display="none"; out.textContent=""; return; }
  out.style.display="block";
  out.textContent=`저장 시 ${selected.map(el=>`${el.value} (${el.dataset.ownerNames} → ${$("#aN")?.value.trim()||"새 사용자"})`).join(", ")} 차량이 이전됩니다.`;
}
function onAccountVehicleChange(el){
  if(!isAdmin()){ el.checked=false; toast("Google 로그인 관리자만 차량 지정을 변경할 수 있습니다"); return; }
  if(!limitVehicleChecks(el)){ updateVehicleTransferSummary(); return; }
  if(el.checked&&el.dataset.ownerIds){
    const target=$("#aN")?.value.trim()||"선택한 사용자";
    if(!confirm(`${el.value} 차량은 현재 ${el.dataset.ownerNames}에게 지정되어 있습니다.\n기존 지정을 해제하고 ${target}에게 이전하시겠습니까?`)){
      el.checked=false; delete el.dataset.transferConfirmed; limitVehicleChecks(el); updateVehicleTransferSummary(); return;
    }
    el.dataset.transferConfirmed=el.dataset.ownerIds;
  }
  updateVehicleTransferSummary();
}
function limitVehicleChecks(el){
  const checked=[...document.querySelectorAll('input[name="aVehicle"]:checked')];
  if(checked.length>MAX_ASSIGNED_VEHICLES){ el.checked=false; toast(`지정 차량은 최대 ${MAX_ASSIGNED_VEHICLES}대입니다`); return false; }
  const count=document.querySelectorAll('input[name="aVehicle"]:checked').length, out=$("#aVCount");
  if(out) out.textContent=`${count}/${MAX_ASSIGNED_VEHICLES}대 선택`;
  return true;
}
async function saveAcc(id){
  if(!isAdmin()) return toast("Google 로그인 관리자만 계정과 차량 지정을 저장할 수 있습니다");
  const name=$("#aN").value.trim(); if(!name) return toast("이름을 입력하세요");
  const vehicles=[...document.querySelectorAll('input[name="aVehicle"]:checked')].map(el=>el.value);
  if(vehicles.length>MAX_ASSIGNED_VEHICLES) return toast(`지정 차량은 최대 ${MAX_ASSIGNED_VEHICLES}대입니다`);
  if(vehicles.some(plate=>VEHICLES.find(v=>v.plate===plate)?.type==="공용")) return toast("공용차량은 개별 지정할 수 없습니다");
  const o={name,userId:($("#aI").value.trim()||name),dept:$("#aD").value.trim(),vehicle:vehicles[0]||"",vehicles,sharedVehicleAccess:$("#aSharedAccess").checked};
  if(!o.dept) return toast("부서를 입력하세요");
  const liveAccounts=await dbAll("accounts"),dup=liveAccounts.find(a=>a.userId===o.userId&&a.id!==id); if(dup) return toast("이미 존재하는 ID입니다");
  const before=id?liveAccounts.find(a=>a.id===id):null,reason=id?$("#aReason").value.trim():"신규 계정 등록";
  if(id&&!before) return toast("계정을 찾을 수 없습니다");
  if(id&&!reason) return toast("변경 사유를 입력하세요");
  const initialPw=id?"":($("#aP")?.value||INITIAL_EMPLOYEE_PASSWORD);
  if(!id){ if(!useFB) o.pw=initialPw; o.pwCaseInsensitive=false; o.passwordStatus="initial"; o.initialPasswordVersion=2; }
  const ownerUpdates=liveAccounts.filter(owner=>owner.id!==id&&accountVehiclePlates(owner).some(plate=>vehicles.includes(plate))).map(owner=>{
    const moved=accountVehiclePlates(owner).filter(plate=>vehicles.includes(plate)),remaining=accountVehiclePlates(owner).filter(plate=>!vehicles.includes(plate));
    return {owner,moved,patch:{vehicle:remaining[0]||"",vehicles:remaining}};
  });
  const unconfirmed=ownerUpdates.flatMap(x=>x.moved).filter(plate=>{
    const input=[...document.querySelectorAll('input[name="aVehicle"]:checked')].find(el=>el.value===plate);
    const liveOwnerIds=ownerUpdates.filter(x=>x.moved.includes(plate)).map(x=>x.owner.id).sort().join(",");
    return !input||String(input.dataset.transferConfirmed||"").split(",").filter(Boolean).sort().join(",")!==liveOwnerIds;
  });
  if(unconfirmed.length&&!confirm(`${unconfirmed.join(", ")} 차량의 기존 지정 정보가 변경되었습니다. 현재 기존 지정을 해제하고 ${name}에게 이전하시겠습니까?`)) return;
  if(useFB){
    const targetRef=id?fdb.collection("accounts").doc(id):fdb.collection("accounts").doc(),batch=fdb.batch();
    if(id) batch.set(targetRef,o,{merge:true}); else batch.set(targetRef,o);
    for(const item of ownerUpdates){
      batch.set(fdb.collection("accounts").doc(item.owner.id),item.patch,{merge:true});
      const ownerAfter={...item.owner,...item.patch},logRef=fdb.collection("auditLogs").doc(),transferReason=`${reason} · ${item.moved.join(", ")} 차량을 ${name}에게 이전`;
      batch.set(logRef,{...auditRecord({operation:"update",collection:"accounts",targetId:item.owner.id,label:item.owner.name,before:item.owner,after:ownerAfter,reason:transferReason}),serverAt:firebase.firestore.FieldValue.serverTimestamp()});
    }
    const targetAfter=id?{...before,...o}:o,targetLogRef=fdb.collection("auditLogs").doc();
    batch.set(targetLogRef,{...auditRecord({operation:id?"update":"create",collection:"accounts",targetId:targetRef.id,label:name,before,after:targetAfter,reason}),serverAt:firebase.firestore.FieldValue.serverTimestamp()});
    await batch.commit();
    invalidateDataCache("accounts","auditLogs"); CORE_LOADED_AT=0;
    if(!id){
      try{ await callFn("adminSetPassword",{aids:[targetRef.id],password:initialPw,reason:"신규 계정 초기 비밀번호 설정",operatorName:SESSION.operatorName||""},{auth:true}); }
      catch(e){ toast("계정은 저장됐지만 초기 비밀번호 설정에 실패했습니다: "+e.message); }
    }
  }else{
    for(const item of ownerUpdates) await auditedMutation({operation:"update",collection:"accounts",id:item.owner.id,before:item.owner,after:item.patch,reason:`${reason} · ${item.moved.join(", ")} 차량을 ${name}에게 이전`,label:item.owner.name});
    await auditedMutation({operation:id?"update":"create",collection:"accounts",id:id||undefined,before,after:o,reason,label:name});
  }
  await loadCore(true); closeModal(); toast(ownerUpdates.length?"차량 이전 및 계정 저장 완료":"저장됨"); nav("admin");
}
function resetPwForm(id){
  const a=ACCOUNTS.find(x=>x.id===id); if(!a) return toast("계정을 찾을 수 없습니다");
  modal(`<h3>비밀번호 초기화</h3><div class="banner warn">${esc(a.name)} 계정의 비밀번호를 초기 비밀번호(${INITIAL_EMPLOYEE_PASSWORD})로 초기화합니다. 다음 로그인 시 비밀번호를 다시 변경해야 합니다.</div><label>초기화 사유 <span class="required">필수</span></label><textarea id="rpReason" rows="3"></textarea><button class="btn" onclick="resetPw('${id}')">초기화 실행</button><button class="btn sec" onclick="closeModal()">취소</button>`);
}
async function resetPw(id){
  const before=ACCOUNTS.find(a=>a.id===id),reason=$("#rpReason")?.value.trim(); if(!before) return toast("계정을 찾을 수 없습니다"); if(!reason) return toast("초기화 사유를 입력하세요");
  if(useFB){
    try{ await callFn("adminSetPassword",{aids:[id],reason,operatorName:SESSION.operatorName||""},{auth:true}); }
    catch(e){ return toast(e.message||"비밀번호를 초기화하지 못했습니다"); }
    invalidateDataCache("accounts","auditLogs"); CORE_LOADED_AT=0;
  }else await auditedMutation({operation:"update",collection:"accounts",id,before,after:{userId:before.name,pw:INITIAL_EMPLOYEE_PASSWORD,pwCaseInsensitive:false,passwordStatus:"initial",initialPasswordVersion:2},reason,label:before.name});
  closeModal(); toast(`${before.name} 비밀번호가 초기화되었습니다`); nav("admin");
}
function bulkInitialPwForm(){
  return toast("보안 강화로 일괄 초기화 기능은 중단되었습니다. 계정별 '비밀번호 초기화'를 사용하세요");
  const targets=ACCOUNTS.filter(isLegacyInitialPassword),excluded=ACCOUNTS.length-targets.length;
  if(!targets.length) return toast("이름 비밀번호를 유지하는 계정이 없습니다");
  modal(`<h3>초기 비밀번호 1234 일괄 적용</h3><div class="banner warn">현재 PW가 본인 이름과 동일한 <b>${targets.length}명</b>만 ID=이름, PW=${INITIAL_EMPLOYEE_PASSWORD}로 변경합니다.<br>이미 비밀번호를 변경한 ${excluded}명은 제외됩니다.</div><label>변경 사유 <span class="required">필수</span></label><textarea id="bpReason" rows="3">초기 비밀번호 정책 변경 (이름 → ${INITIAL_EMPLOYEE_PASSWORD})</textarea><button class="btn" onclick="bulkInitialPw1234()">${targets.length}명 변경 실행</button><button class="btn sec" onclick="closeModal()">취소</button>`);
}
async function bulkInitialPw1234(){
  return toast("보안 강화로 일괄 초기화 기능은 중단되었습니다");
  if(!isAdmin()) return toast("관리자만 실행할 수 있습니다");
  const reason=$("#bpReason")?.value.trim(); if(!reason) return toast("변경 사유를 입력하세요");
  const current=await dbAll("accounts"),targets=current.filter(isLegacyInitialPassword);
  if(!targets.length){ closeModal(); return toast("변경 대상 계정이 없습니다"); }
  const patches=targets.map(before=>({before,patch:{userId:before.name,pw:INITIAL_EMPLOYEE_PASSWORD,pwCaseInsensitive:false,passwordStatus:"initial",initialPasswordVersion:2}}));
  if(useFB){
    const batch=fdb.batch();
    for(const {before,patch} of patches){
      batch.set(fdb.collection("accounts").doc(before.id),patch,{merge:true});
      const logRef=fdb.collection("auditLogs").doc();
      batch.set(logRef,{...auditRecord({operation:"update",collection:"accounts",targetId:before.id,label:before.name,before,after:{...before,...patch},reason}),serverAt:firebase.firestore.FieldValue.serverTimestamp()});
    }
    await batch.commit();
  }else{
    for(const {before,patch} of patches) await auditedMutation({operation:"update",collection:"accounts",id:before.id,before,after:patch,reason,label:before.name});
  }
  await loadCore(); closeModal(); toast(`${patches.length}명의 초기 PW를 ${INITIAL_EMPLOYEE_PASSWORD}로 변경했습니다`); nav("admin");
}
function accountDeleteForm(id){
  const a=ACCOUNTS.find(x=>x.id===id); if(!a) return toast("계정을 찾을 수 없습니다");
  modal(`<h3>계정 삭제</h3><div class="banner warn">${esc(a.name)} 계정을 삭제합니다. 기존 운행·정비 기록은 유지됩니다.</div><label>삭제 사유 <span class="required">필수</span></label><textarea id="daReason" rows="3"></textarea><button class="btn red" onclick="delAcc('${id}')">삭제 실행</button><button class="btn sec" onclick="closeModal()">취소</button>`);
}
async function delAcc(id){
  const before=ACCOUNTS.find(a=>a.id===id),reason=$("#daReason")?.value.trim(); if(!before) return toast("계정을 찾을 수 없습니다"); if(!reason) return toast("삭제 사유를 입력하세요");
  await auditedMutation({operation:"delete",collection:"accounts",id,before,after:null,reason,label:before.name});
  closeModal(); toast("계정 삭제됨"); nav("admin");
}
async function aMaint(){
  const recs=(await dbAll("maintenance")).sort((a,b)=>b.date.localeCompare(a.date));
  $("#aBody").innerHTML=`<div class="card"><h2>전체 소모품 교체 이력</h2><div class="tbl-wrap"><table><thead><tr><th>일자</th><th>차량</th><th>항목</th><th>km</th><th>정비소</th><th>비용</th><th>내역</th><th>입력자</th><th></th></tr></thead><tbody>
  ${recs.slice(0,100).map(r=>`<tr><td>${esc(r.date)}</td><td>${esc(r.vehicle)}</td><td>${esc(r.item)}</td><td>${fmt(r.km)}</td><td>${esc(r.shop||"")}</td><td>${r.cost?fmt(r.cost):""}</td><td>${esc(maintDetail(r))}</td><td>${esc(r.by||"")}</td><td><button class="btn sm sec" onclick="maintEditForm('${r.id}')">수정</button><button class="btn sm red" onclick="maintDeleteForm('${r.id}')">삭제</button></td></tr>`).join("")||"<tr><td colspan=9>기록 없음</td></tr>"}
  </tbody></table></div></div>`;
}
async function maintEditForm(id){
  const r=(await dbAll("maintenance")).find(x=>x.id===id); if(!r) return toast("정비 기록을 찾을 수 없습니다");
  modal(`<h3>정비 기록 수정</h3><p class="sub">변경 전·후 값과 접속자명이 감사 로그에 기록됩니다.</p><div class="form-grid">
    <div><label>차량</label><select id="emVehicle">${VEHICLES.map(v=>`<option value="${esc(v.plate)}" ${v.plate===r.vehicle?"selected":""}>${esc(v.plate)} · ${esc(v.model)}</option>`).join("")}</select></div>
    <div><label>정비 항목</label><select id="emItem">${MAINT_ITEMS.map(it=>`<option value="${esc(it.name)}" ${it.name===r.item?"selected":""}>${esc(it.name)}</option>`).join("")}</select></div>
    <div><label>정비일</label><input type="date" id="emDate" value="${esc(r.date)}"></div><div><label>교체 시 km</label><input type="number" min="0" id="emKm" value="${esc(r.km??"")}"></div>
    <div><label>정비소</label><input id="emShop" value="${esc(r.shop||"")}"></div><div><label>비용</label><input type="number" min="0" id="emCost" value="${esc(r.cost??0)}"></div>
    <div><label>앞 타이어 수량</label><select id="emTf">${[0,1,2,3,4].map(n=>`<option ${+r.tireF===n?"selected":""}>${n}</option>`).join("")}</select></div><div><label>뒤 타이어 수량</label><select id="emTr">${[0,1,2,3,4].map(n=>`<option ${+r.tireR===n?"selected":""}>${n}</option>`).join("")}</select></div>
    <div class="span-2"><label>메모</label><textarea id="emMemo" rows="3">${esc(r.memo||"")}</textarea></div><div class="span-2"><label>변경 사유 <span class="required">필수</span></label><textarea id="emReason" rows="2"></textarea></div></div>
    <button class="btn" onclick="saveMaintEdit('${id}')">수정 저장</button><button class="btn sec" onclick="closeModal()">취소</button>`);
}
async function saveMaintEdit(id){
  const before=(await dbAll("maintenance")).find(x=>x.id===id); if(!before) return toast("정비 기록을 찾을 수 없습니다");
  const item=$("#emItem").value,date=$("#emDate").value,km=Number($("#emKm").value),shop=$("#emShop").value.trim(),reason=$("#emReason").value.trim();
  const tireF=Number($("#emTf").value),tireR=Number($("#emTr").value);
  if(!date||!Number.isFinite(km)||km<0) return toast("정비일과 km를 확인하세요");
  if(item==="타이어"&&!shop) return toast("타이어 기록은 정비소를 입력하세요");
  if(item==="타이어"&&!tireF&&!tireR) return toast("교체한 타이어 수량을 입력하세요");
  if(!reason) return toast("변경 사유를 입력하세요");
  const patch={vehicle:$("#emVehicle").value,item,date,km,shop,cost:Number($("#emCost").value||0),memo:$("#emMemo").value.trim()};
  if(item==="타이어"){ patch.tireF=tireF; patch.tireR=tireR; }
  else if(before.item==="타이어"){ patch.tireF=0; patch.tireR=0; }
  await auditedMutation({operation:"update",collection:"maintenance",id,before,after:patch,reason,label:`${before.vehicle} ${before.date} ${before.item}`});
  closeModal(); toast("정비 기록이 수정되었습니다"); nav("admin");
}
async function maintDeleteForm(id){
  const r=(await dbAll("maintenance")).find(x=>x.id===id); if(!r) return toast("정비 기록을 찾을 수 없습니다");
  modal(`<h3>정비 기록 삭제</h3><div class="banner warn">${esc(r.date)} · ${esc(r.vehicle)} · ${esc(r.item)} 기록을 삭제합니다. 삭제 전 내용은 감사 로그에 남습니다.</div><label>삭제 사유 <span class="required">필수</span></label><textarea id="dmReason" rows="3"></textarea><button class="btn red" onclick="delMaintRec('${id}')">삭제 실행</button><button class="btn sec" onclick="closeModal()">취소</button>`);
}
async function delMaintRec(id){
  const before=(await dbAll("maintenance")).find(x=>x.id===id),reason=$("#dmReason")?.value.trim();
  if(!before) return toast("정비 기록을 찾을 수 없습니다"); if(!reason) return toast("삭제 사유를 입력하세요");
  await auditedMutation({operation:"delete",collection:"maintenance",id,before,after:null,reason,label:`${before.vehicle} ${before.date} ${before.item}`});
  closeModal(); toast("정비 기록이 삭제되었습니다"); nav("admin");
}
async function aNotice(){
  const ns=(await dbAll("notices")).sort((a,b)=>(noticeStartKey(b)||b.date||"").localeCompare(noticeStartKey(a)||a.date||""));
  $("#aBody").innerHTML=`
  <div class="card"><h2>📢 공지 등록</h2>
    <p class="sub">설정한 게시 기간에 로그인하면 매번 팝업으로 표시됩니다. 사용자가 닫거나 오늘 하루 숨길 수 있습니다.</p>
    <label>제목</label><input id="ntT" placeholder="예: 2026년 하계 휴가 대비 차량 반납 안내">
    <label>내용</label><textarea id="ntB" rows="6" placeholder="공지 내용"></textarea>
    <div class="form-grid"><div><label>시작 일자 <span class="required">필수</span></label><input type="date" id="ntStartDate"></div><div><label>시작 시간 <span class="required">필수</span></label><input type="time" id="ntStartTime"></div>
    <div><label>종료 일자 <span class="required">필수</span></label><input type="date" id="ntEndDate"></div><div><label>종료 시간 <span class="required">필수</span></label><input type="time" id="ntEndTime"></div></div>
    <button class="btn sm grn" onclick="addNotice()">등록</button></div>
  <div class="card"><h2>공지 목록</h2><div class="tbl-wrap"><table><thead><tr><th>제목</th><th>시작 일시</th><th>종료 일시</th><th>상태</th><th></th><th></th><th></th></tr></thead><tbody>
  ${ns.map(n=>{const state=noticeWindowState(n);return `<tr><td style="text-align:left"><b>${esc(n.title)}</b><div class="sub">등록 ${esc(n.date||"-")}</div></td><td>${n.startDate&&n.startTime?`${esc(n.startDate)}<br>${esc(n.startTime)}`:"기간 미설정"}</td><td>${n.endDate&&n.endTime?`${esc(n.endDate)}<br>${esc(n.endTime)}`:"기간 미설정"}</td><td>${statusBadge(state)}</td>
  <td><button class="btn sm sec" onclick="noticeEditForm('${n.id}')">수정</button></td><td><button class="btn sm sec" onclick="noticeToggleForm('${n.id}')">${n.active!==false?"게시중단":"재게시"}</button></td>
  <td><button class="btn sm red" onclick="noticeDeleteForm('${n.id}')">삭제</button></td></tr>`}).join("")||"<tr><td colspan=7>공지 없음</td></tr>"}
  </tbody></table></div></div>`;
}
async function addNotice(){
  const t=$("#ntT").value.trim(),b=$("#ntB").value.trim(),startDate=$("#ntStartDate").value,startTime=$("#ntStartTime").value,endDate=$("#ntEndDate").value,endTime=$("#ntEndTime").value;
  if(!t||!b) return toast("제목과 내용을 입력하세요");
  if(!startDate||!startTime||!endDate||!endTime) return toast("공지 시작·종료 일시를 모두 입력하세요");
  if(`${startDate}T${startTime}`>=`${endDate}T${endTime}`) return toast("종료 일시는 시작 일시보다 늦어야 합니다");
  const notice={title:t,body:b,date:todayStr(),startDate,startTime,endDate,endTime,active:true};
  await auditedMutation({operation:"create",collection:"notices",before:null,after:notice,reason:"신규 공지 등록",label:t});
  toast("공지 등록됨 — 설정 기간의 로그인 시 팝업 표시"); nav("admin");
}
async function noticeEditForm(id){
  const n=(await dbAll("notices")).find(x=>x.id===id); if(!n) return toast("공지를 찾을 수 없습니다");
  modal(`<h3>공지 수정</h3><label>제목</label><input id="enTitle" value="${esc(n.title)}"><label>내용</label><textarea id="enBody" rows="7">${esc(n.body)}</textarea>
    <div class="form-grid"><div><label>시작 일자 <span class="required">필수</span></label><input type="date" id="enStartDate" value="${esc(n.startDate||"")}"></div><div><label>시작 시간 <span class="required">필수</span></label><input type="time" id="enStartTime" value="${esc(n.startTime||"")}"></div>
    <div><label>종료 일자 <span class="required">필수</span></label><input type="date" id="enEndDate" value="${esc(n.endDate||"")}"></div><div><label>종료 시간 <span class="required">필수</span></label><input type="time" id="enEndTime" value="${esc(n.endTime||"")}"></div></div>
    <label>변경 사유 <span class="required">필수</span></label><textarea id="enReason" rows="2"></textarea><button class="btn" onclick="saveNoticeEdit('${id}')">수정 저장</button><button class="btn sec" onclick="closeModal()">취소</button>`);
}
async function saveNoticeEdit(id){
  const before=(await dbAll("notices")).find(x=>x.id===id),title=$("#enTitle").value.trim(),body=$("#enBody").value.trim(),reason=$("#enReason").value.trim();
  const startDate=$("#enStartDate").value,startTime=$("#enStartTime").value,endDate=$("#enEndDate").value,endTime=$("#enEndTime").value;
  if(!before) return toast("공지를 찾을 수 없습니다"); if(!title||!body) return toast("제목과 내용을 입력하세요");
  if(!startDate||!startTime||!endDate||!endTime) return toast("공지 시작·종료 일시를 모두 입력하세요");
  if(`${startDate}T${startTime}`>=`${endDate}T${endTime}`) return toast("종료 일시는 시작 일시보다 늦어야 합니다");
  if(!reason) return toast("변경 사유를 입력하세요");
  await auditedMutation({operation:"update",collection:"notices",id,before,after:{title,body,startDate,startTime,endDate,endTime},reason,label:before.title});
  closeModal(); toast("공지가 수정되었습니다"); nav("admin");
}
async function noticeToggleForm(id){
  const n=(await dbAll("notices")).find(x=>x.id===id); if(!n) return toast("공지를 찾을 수 없습니다");
  modal(`<h3>${n.active!==false?"공지 게시 중단":"공지 재게시"}</h3><p class="sub">${esc(n.title)}</p><label>변경 사유 <span class="required">필수</span></label><textarea id="tnReason" rows="3"></textarea><button class="btn" onclick="toggleNotice('${id}')">변경 실행</button><button class="btn sec" onclick="closeModal()">취소</button>`);
}
async function toggleNotice(id){
  const before=(await dbAll("notices")).find(x=>x.id===id),reason=$("#tnReason")?.value.trim(); if(!before) return toast("공지를 찾을 수 없습니다"); if(!reason) return toast("변경 사유를 입력하세요");
  await auditedMutation({operation:"update",collection:"notices",id,before,after:{active:before.active===false},reason,label:before.title});
  closeModal(); nav("admin");
}
async function noticeDeleteForm(id){
  const n=(await dbAll("notices")).find(x=>x.id===id); if(!n) return toast("공지를 찾을 수 없습니다");
  modal(`<h3>공지 삭제</h3><div class="banner warn">${esc(n.title)} 공지를 삭제합니다.</div><label>삭제 사유 <span class="required">필수</span></label><textarea id="dnReason" rows="3"></textarea><button class="btn red" onclick="delNotice('${id}')">삭제 실행</button><button class="btn sec" onclick="closeModal()">취소</button>`);
}
async function delNotice(id){
  const before=(await dbAll("notices")).find(x=>x.id===id),reason=$("#dnReason")?.value.trim(); if(!before) return toast("공지를 찾을 수 없습니다"); if(!reason) return toast("삭제 사유를 입력하세요");
  await auditedMutation({operation:"delete",collection:"notices",id,before,after:null,reason,label:before.title});
  closeModal(); toast("삭제됨"); nav("admin");
}
async function aSet(){
  const access=useFB?await dbAll("adminAccess"):[];
  const accessByName=new Map(access.filter(a=>a.active!==false).map(a=>[a.name,a]));
  $("#aBody").innerHTML=`
  <div class="card"><h2>Google 관리자 계정</h2>
    <p class="sub">관리자는 공용 ID/PW가 아닌 등록된 본인 Google 계정으로만 로그인합니다. 가세현은 최초 관리자이며 나머지 5명의 계정을 관리할 수 있습니다.</p>
    ${ADMIN_OPERATORS.map((name,index)=>{
      const root=name===ROOT_ADMIN_NAME,item=root?{email:ROOT_ADMIN_EMAIL}:accessByName.get(name),email=normalizedEmail(item?.email||item?.id||"");
      return `<div class="activity-row"><div><b>${index+1}. ${esc(name)}</b><div class="sub">${root?"최초 관리자 · 고정":"개별 Google 계정"}</div></div><div style="grid-column:span 3">${isRootAdmin()&&!root?`<input id="adminEmail${index}" type="email" value="${esc(email)}" placeholder="name@gmail.com" autocomplete="off">`:`<div class="field-box">${esc(email||"미등록")}</div>`}</div></div>`;
    }).join("")}
    ${isRootAdmin()?`<label>변경 사유 <span class="required">필수</span></label><textarea id="adminAccessReason" rows="2" placeholder="예: 관리자 Google 계정 최초 등록"></textarea><button class="btn sm" onclick="saveAdminAccess()">관리자 계정 저장</button>`:`<div class="banner info">관리자 Google 계정 등록·변경은 최초 관리자 가세현만 할 수 있습니다.</div>`}
  </div>
  <div class="card"><h2>추가 휴무일(공휴일) 등록</h2>
    <p class="sub">기본: 토·일요일 + 법정공휴일(2026~2027 내장). 임시휴무·창립기념일 등을 YYYY-MM-DD 형식으로 추가.</p>
    <textarea id="exh" rows="4" placeholder="2026-08-14">${esc(SETTINGS.extraHolidays||"")}</textarea>
    <label>변경 사유 <span class="required">필수</span></label><textarea id="exhReason" rows="2"></textarea>
    <button class="btn sm" onclick="saveExh()">저장</button></div>
  <div class="card"><h2>운행 종료 푸시 설정</h2><p class="sub">Firebase Cloud Messaging의 Web Push 인증서 공개키(VAPID)를 입력합니다. 앱 실행 중 팝업은 키 없이도 동작합니다.</p>
    <label>VAPID 공개키</label><textarea id="vapidKey" rows="3" placeholder="Firebase 콘솔 > 프로젝트 설정 > 클라우드 메시징 > 웹 푸시 인증서">${esc(SETTINGS.fcmVapidKey||"")}</textarea>
    <label>변경 사유 <span class="required">필수</span></label><textarea id="vapidReason" rows="2"></textarea>
    <button class="btn sm" onclick="savePushSettings()">푸시 설정 저장</button></div>
  <div class="card"><h2>저장 모드</h2><p class="sub">${useFB?"✅ Firebase 서버 연결됨 — 모든 기기의 기록이 실시간 공유됩니다.":"⚠️ 기기저장 모드 — 이 기기에만 저장됩니다. firebase-config.js 를 설정하면 전 직원 기록이 공유됩니다 (가이드 참고)."}</p></div>
  <button class="btn red" onclick="logout()">로그아웃</button>`;
}
async function saveAdminAccess(){
  if(!isRootAdmin()) return toast("최초 관리자 가세현만 변경할 수 있습니다");
  if(!useFB) return toast("Firebase 연결이 필요합니다");
  const reason=$("#adminAccessReason")?.value.trim();
  if(!reason) return toast("변경 사유를 입력하세요");
  const editable=ADMIN_OPERATORS.filter(name=>name!==ROOT_ADMIN_NAME);
  const next=editable.map(name=>{
    const index=ADMIN_OPERATORS.indexOf(name);
    return {name,index,email:normalizedEmail($("#adminEmail"+index)?.value)};
  });
  const invalid=next.find(x=>x.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.email));
  if(invalid) return toast(`${invalid.name}의 이메일 형식을 확인하세요`);
  const emails=next.map(x=>x.email).filter(Boolean);
  if(new Set(emails).size!==emails.length||emails.includes(ROOT_ADMIN_EMAIL)) return toast("관리자별로 서로 다른 Google 계정을 입력하세요");
  const current=await dbAll("adminAccess"),byName=new Map(current.map(x=>[x.name,x]));
  const batch=fdb.batch(); let changes=0;
  function addAudit(operation,targetId,label,before,after){
    const logRef=fdb.collection("auditLogs").doc();
    batch.set(logRef,{...auditRecord({operation,collection:"adminAccess",targetId,label,before,after,reason}),serverAt:firebase.firestore.FieldValue.serverTimestamp()});
  }
  for(const item of next){
    const before=byName.get(item.name),oldEmail=normalizedEmail(before?.email||before?.id||"");
    if(before&&oldEmail!==item.email){
      batch.delete(fdb.collection("adminAccess").doc(before.id));
      addAudit("delete",before.id,`${item.name} · ${oldEmail}`,before,null); changes++;
    }
    if(item.email&&oldEmail!==item.email){
      const after={name:item.name,email:item.email,active:true,order:item.index+1,updatedAt:new Date().toISOString()};
      batch.set(fdb.collection("adminAccess").doc(item.email),after);
      addAudit("create",item.email,`${item.name} · ${item.email}`,null,after); changes++;
    }else if(item.email&&before&&(before.active===false||before.order!==item.index+1||before.email!==item.email)){
      const after={name:item.name,email:item.email,active:true,order:item.index+1,updatedAt:new Date().toISOString()};
      batch.set(fdb.collection("adminAccess").doc(item.email),after,{merge:true});
      addAudit("update",item.email,`${item.name} · ${item.email}`,before,{...before,...after}); changes++;
    }
  }
  if(!changes) return toast("변경된 관리자 계정이 없습니다");
  await batch.commit(); toast("Google 관리자 계정이 저장되었습니다"); nav("admin");
}
async function saveExh(){
  const extraHolidays=$("#exh").value.trim(),reason=$("#exhReason").value.trim(); if(!reason) return toast("변경 사유를 입력하세요");
  await auditedMutation({operation:"update",collection:"settings",id:"main",before:{extraHolidays:SETTINGS.extraHolidays||""},after:{extraHolidays},reason,label:"추가 휴무일"});
  SETTINGS.extraHolidays=extraHolidays; toast("저장됨");
}
async function savePushSettings(){
  const fcmVapidKey=$("#vapidKey").value.trim(),reason=$("#vapidReason").value.trim();if(!reason) return toast("변경 사유를 입력하세요");
  await auditedMutation({operation:"update",collection:"settings",id:"main",before:{fcmVapidKey:SETTINGS.fcmVapidKey||""},after:{fcmVapidKey},reason,label:"운행 종료 푸시 설정"});
  SETTINGS.fcmVapidKey=fcmVapidKey;toast("푸시 설정이 저장되었습니다");
}

/* ═══════════ 관리자 변경 이력 (append-only) ═══════════ */
const AUDIT_COLLECTION_LABELS={trips:"운행 기록",maintenance:"정비 기록",vehicles:"차량",accounts:"직원·계정",notices:"공지",settings:"앱 설정",adminAccess:"관리자 권한"};
const AUDIT_OPERATION_LABELS={create:"등록",update:"수정",delete:"삭제","login.fail":"로그인 실패","login.locked":"로그인 잠김","password.change":"본인 비밀번호 변경"}; // 2026-12-17 보안 PW-03
const AUDIT_FIELD_LABELS={date:"날짜",vehicle:"차량",model:"차종",dept:"부서",user:"사용자",startDate:"시작 일자",startTime:"시작 시간",endDate:"종료 일자",endTime:"종료 시간",startKm:"시작 km",endKm:"종료 km",dist:"운행거리",purpose:"목적·비고",status:"상태",offday:"휴무일",item:"정비 항목",km:"정비 km",shop:"정비소",cost:"비용",tireF:"앞 타이어",tireR:"뒤 타이어",memo:"메모",plate:"차량번호",type:"유형",cat:"구분",active:"활성 상태",name:"이름",email:"Google 계정",order:"표시 순서",userId:"ID",vehicles:"지정 차량",title:"제목",body:"내용",extraHolidays:"추가 휴무일",fcmVapidKey:"푸시 VAPID 공개키"};
function auditDate(log){
  try{ if(log.serverAt?.toDate) return log.serverAt.toDate(); }catch(e){}
  const d=new Date(log.createdAt||0); return Number.isNaN(d.getTime())?new Date(0):d;
}
function auditDateKey(log){ const d=auditDate(log); return localDateValue(d); }
function auditWhen(log){
  const d=auditDate(log); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")+" "+String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")+":"+String(d.getSeconds()).padStart(2,"0");
}
function auditChangedFields(log){
  if(log.operation==="create") return "신규 기록 전체";
  if(log.operation==="delete") return "삭제 전 기록 전체";
  const before=log.before||{},after=log.after||{};
  const keys=[...new Set([...Object.keys(before),...Object.keys(after)])].filter(k=>JSON.stringify(before[k])!==JSON.stringify(after[k]));
  return keys.length?keys.map(k=>AUDIT_FIELD_LABELS[k]||k).join(", "):"변경 필드 확인 필요";
}
let auditFilters={operator:"",collection:"",operation:"",from:"",to:""};
function applyAuditFilters(){
  auditFilters={operator:$("#auditOperator")?.value||"",collection:$("#auditCollection")?.value||"",operation:$("#auditOperation")?.value||"",from:$("#auditFrom")?.value||"",to:$("#auditTo")?.value||""}; nav("admin");
}
function resetAuditFilters(){ auditFilters={operator:"",collection:"",operation:"",from:"",to:""}; nav("admin"); }
async function aAudit(){
  const all=(await dbAll("auditLogs")).sort((a,b)=>auditDate(b)-auditDate(a)),f=auditFilters;
  const operators=[...new Set(all.map(x=>x.operatorName).filter(Boolean))].sort(),collections=[...new Set(all.map(x=>x.collection).filter(Boolean))].sort();
  const rows=all.filter(x=>(!f.operator||x.operatorName===f.operator)&&(!f.collection||x.collection===f.collection)&&(!f.operation||x.operation===f.operation)&&(!f.from||auditDateKey(x)>=f.from)&&(!f.to||auditDateKey(x)<=f.to));
  $("#aBody").innerHTML=`<div class="banner info">감사 로그는 추가만 가능하며 앱에는 수정·삭제 기능이 없습니다. Firestore 규칙에서도 <b>update/delete가 거부</b>됩니다.</div>
  <div class="card"><div class="filter-bar"><div><label>접속자</label><select id="auditOperator"><option value="">전체 접속자</option>${operators.map(n=>`<option value="${esc(n)}" ${f.operator===n?"selected":""}>${esc(n)}</option>`).join("")}</select></div><div><label>관리 영역</label><select id="auditCollection"><option value="">전체 영역</option>${collections.map(c=>`<option value="${esc(c)}" ${f.collection===c?"selected":""}>${esc(AUDIT_COLLECTION_LABELS[c]||c)}</option>`).join("")}</select></div><div><label>작업</label><select id="auditOperation"><option value="">전체 작업</option>${Object.entries(AUDIT_OPERATION_LABELS).map(([k,v])=>`<option value="${k}" ${f.operation===k?"selected":""}>${v}</option>`).join("")}</select></div><div><label>시작일</label><input type="date" id="auditFrom" value="${esc(f.from)}"></div><div><label>종료일</label><input type="date" id="auditTo" value="${esc(f.to)}"></div></div><div class="btn-row"><button class="btn" onclick="applyAuditFilters()">필터 적용</button><button class="btn sec" onclick="resetAuditFilters()">초기화</button></div></div>
  <div class="card table-card"><div class="panel-head" style="padding:20px 20px 0"><div><h2>관리자 변경 이력</h2><p class="sub">검색 결과 ${rows.length}건 · 최근순 최대 200건 표시</p></div></div><div class="tbl-wrap"><table><thead><tr><th>일시</th><th>접속자</th><th>작업</th><th>관리 영역</th><th>대상</th><th>변경 필드</th><th>사유</th><th></th></tr></thead><tbody>${rows.slice(0,200).map(log=>`<tr><td>${esc(auditWhen(log))}</td><td><b>${esc(log.operatorName||"미확인")}</b></td><td><span class="tag ${log.operation==="delete"?"off":log.operation==="create"?"pub":"prv"}">${esc(AUDIT_OPERATION_LABELS[log.operation]||log.operation)}</span></td><td>${esc(AUDIT_COLLECTION_LABELS[log.collection]||log.collection)}</td><td>${esc(log.label||log.targetId||"")}</td><td><span class="audit-change">${esc(auditChangedFields(log))}</span></td><td><span class="audit-change">${esc(log.reason||"")}</span></td><td><button class="btn sm sec" onclick="showAuditDetail('${log.id}')">상세</button></td></tr>`).join("")||"<tr><td colspan=8>변경 이력이 없습니다.</td></tr>"}</tbody></table></div></div>`;
}
async function showAuditDetail(id){
  const log=(await dbAll("auditLogs")).find(x=>x.id===id); if(!log) return toast("감사 로그를 찾을 수 없습니다");
  const detail={일시:auditWhen(log),관리자접속자명:log.operatorName,작업:AUDIT_OPERATION_LABELS[log.operation]||log.operation,관리영역:AUDIT_COLLECTION_LABELS[log.collection]||log.collection,대상:log.label,사유:log.reason,변경전:log.before,변경후:log.after};
  modal(`<h3>변경 이력 상세</h3><p class="sub">이 기록은 수정하거나 삭제할 수 없습니다.</p><pre class="audit-detail">${esc(JSON.stringify(detail,null,2))}</pre><button class="btn sec" onclick="closeModal()">닫기</button>`);
}

/* ═══════════ 시작 ═══════════ */
async function waitForAuthReady(){
  if(!fauth) return;
  await new Promise(resolve=>{
    let settled=false,unsubscribe=()=>{};
    const done=()=>{ if(settled) return; settled=true; unsubscribe(); resolve(); };
    unsubscribe=fauth.onAuthStateChanged(done,done);
    setTimeout(done,5000);
  });
}
(async function(){
  if(useFB){ try{ localStorage.removeItem("jhc2_sess"); }catch(e){} }
  else{ try{ await ensureSeed(); await loadCore(); }catch(e){ console.warn(e); } loadSession(); }
  await waitForAuthReady();
  const user=useFB?fauth.currentUser:null;
  if(useFB&&await jhcShellLogin()){
    /* 재현하늘창 통합앱에서 들어옴 */
  }else if(!useFB){
    if(SESSION) enterApp(true); else renderLogin();
  }else if(user&&user.email){
    if(await restoreAdminSession()){
      try{ await ensureSeed(); await loadCore(true); await ensureRequiredAccounts(); await loadCore(true); }catch(e){ console.warn("필수 사용자 계정 보정 실패",e); }
      try{ await cleanupLegacyAdminCredentials(); }catch(e){ console.warn("기존 관리자 인증정보 정리 실패",e); }
      enterApp(true);
    }else{
      SESSION=null; renderLogin("관리자 인증이 만료되었습니다. Google 계정으로 다시 로그인하세요.");
    }
  }else if(user){
    const restored=await restoreEmployeeSession();
    if(restored===true){
      try{ await loadCore(true); }catch(e){ console.warn(e); }
      if(syncSessionAccount()) enterApp(true);
    }else{
      try{await fauth.signOut();}catch(e){console.warn(e);}
      SESSION=null; renderLogin(restored==="expired"?`보안을 위해 ${SESSION_MAX_DAYS}일마다 비밀번호를 다시 입력해야 합니다.`:"다시 로그인해 주세요.");
    }
  }else{
    renderLogin();
  }
  try{ if(window.JHC) JHC.mountBackBar(); }catch(e){}
  if("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").then(reg=>serviceWorkerRegistration=reg).catch(()=>{});
})();
document.addEventListener("visibilitychange",()=>{
  if(!isDriverAccount()) return;
  if(document.visibilityState==="hidden"){
    if(document.body.classList.contains("push-gated")) pushGateWentBackground=true;
    return;
  }
  if(document.visibilityState!=="visible") return;
  if(pushGateWentBackground&&document.body.classList.contains("push-gated")){
    pushGateWentBackground=false;
    setTimeout(()=>location.reload(),250);
    return;
  }
  if(!("Notification" in window)||Notification.permission!=="granted"){
    pushGatePassed=false;
    renderPushGate("JHC Fleet 알림이 꺼져 있습니다. 아래 안내에 따라 알림 허용을 켜 주세요.");
  }else if(!pushGatePassed){
    retryRequiredPushRegistration();
  }
});
