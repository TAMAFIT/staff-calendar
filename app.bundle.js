var xn="tamafit_staff_calendar_local_first_v1:coverage";function Tt(e){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(e||"")))return null;let t=new Date(`${e}T00:00:00Z`);return Number.isNaN(t.getTime())?null:t}function at(e){return e.toISOString().slice(0,10)}function Tn(e,t){let n=Tt(e),s=Tt(t);return!n||!s?1/0:Math.round((s.getTime()-n.getTime())/864e5)+1}function Dn(e,t={}){if(String(t?.method||e?.method||"GET").toUpperCase()!=="GET")return null;let s;try{s=new URL(typeof e=="string"||e instanceof URL?String(e):e?.url||"")}catch{return null}if(s.hostname!=="script.google.com"||s.searchParams.get("action")!=="staffCalendarList")return null;let r=s.searchParams.get("startDate")||"",i=s.searchParams.get("endDate")||"",o=Tn(r,i);return!Number.isFinite(o)||o<1||o>70?null:{startDate:r,endDate:i}}function Hn(e){let t=String(e||""),n=t.match(/^#\/month\/(\d{4})-(\d{2})/);if(n)return`${n[1]}-${n[2]}-01`;let s=t.match(/^#\/(?:week|day)\/(\d{4}-\d{2}-\d{2})/);return s?s[1]:""}function me(e){let t=String(e||""),n=t.match(/^#\/month\/(\d{4})-(\d{2})/);if(n){let i=new Date(Date.UTC(Number(n[1]),Number(n[2])-1,1)),o=new Date(Date.UTC(Number(n[1]),Number(n[2]),0));return{startDate:at(i),endDate:at(o)}}let s=t.match(/^#\/week\/(\d{4}-\d{2}-\d{2})/);if(s){let i=Tt(s[1]);if(!i)return null;let o=new Date(i.getTime()-i.getUTCDay()*864e5),a=new Date(o.getTime()+6*864e5);return{startDate:at(o),endDate:at(a)}}let r=t.match(/^#\/day\/(\d{4}-\d{2}-\d{2})/);return r?{startDate:r[1],endDate:r[1]}:null}function Mn(e){let t=String(e||""),n=t.match(/^#\/month\/(\d{4})-(\d{2})/);return n?`${Number(n[2])}\u6708`:/^#\/week\//.test(t)?"\u3053\u306E\u9031":/^#\/day\//.test(t)?"\u3053\u306E\u65E5":"\u4E88\u5B9A"}function Nn(e,t){let n=me(t);return!n||!e?.startDate||!e?.endDate?!1:e.startDate<=n.startDate&&e.endDate>=n.endDate}function Cn(e){try{let t=JSON.parse(e?.getItem(xn)||"[]");return Array.isArray(t)?t:[]}catch{return[]}}function he(e,t){let n=me(t);return n?Cn(e).some(s=>s?.startDate<=n.startDate&&s?.endDate>=n.endDate&&Number(s?.fetchedAt||0)>0):!1}function On(e){if(e.getElementById("calendarFetchStatusStyles"))return;let t=e.createElement("style");t.id="calendarFetchStatusStyles",t.textContent=`
    .calendar-fetch-status {
      position: fixed;
      z-index: 95;
      opacity: 0;
      pointer-events: none;
      transition: opacity 160ms ease, transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    .calendar-fetch-status.is-visible {
      opacity: 1;
    }

    .calendar-fetch-status.is-large {
      top: calc(var(--safe-top, 0px) + 190px);
      left: 50%;
      display: flex;
      width: min(82vw, 370px);
      min-height: 176px;
      align-items: center;
      justify-content: center;
      padding: 24px 22px;
      border: 1px solid rgba(13, 143, 77, 0.16);
      border-radius: 22px;
      background: rgba(255, 255, 255, 0.94);
      color: var(--green-950, #084d2d);
      box-shadow: 0 14px 38px rgba(20, 64, 38, 0.18);
      backdrop-filter: blur(10px);
      flex-direction: column;
      text-align: center;
      transform: translate(-50%, -8px) scale(0.985);
    }

    .calendar-fetch-status.is-large.is-visible {
      transform: translate(-50%, 0) scale(1);
    }

    .calendar-fetch-status.is-compact {
      top: calc(var(--safe-top, 0px) + 76px);
      right: 14px;
      display: inline-flex;
      min-height: 34px;
      align-items: center;
      padding: 7px 11px;
      gap: 8px;
      border: 1px solid rgba(13, 143, 77, 0.14);
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.96);
      color: var(--green-900, #0d6338);
      box-shadow: 0 5px 16px rgba(20, 64, 38, 0.14);
      font-size: 11px;
      font-weight: 900;
      transform: translateY(-5px);
      white-space: nowrap;
    }

    .calendar-fetch-status.is-compact.is-visible {
      transform: translateY(0);
    }

    .calendar-fetch-status__spinner {
      flex: 0 0 auto;
      border: 3px solid var(--green-100, #d9f0e3);
      border-top-color: var(--green-700, #0d8f4d);
      border-radius: 50%;
      animation: calendar-fetch-spin 0.72s linear infinite;
    }

    .calendar-fetch-status.is-large .calendar-fetch-status__spinner {
      width: 44px;
      height: 44px;
      margin-bottom: 17px;
      border-width: 4px;
    }

    .calendar-fetch-status.is-compact .calendar-fetch-status__spinner {
      width: 14px;
      height: 14px;
    }

    .calendar-fetch-status__copy {
      display: flex;
      flex-direction: column;
    }

    .calendar-fetch-status.is-large .calendar-fetch-status__title {
      font-size: 19px;
      font-weight: 900;
      letter-spacing: -0.02em;
      line-height: 1.35;
    }

    .calendar-fetch-status.is-large .calendar-fetch-status__detail {
      margin-top: 7px;
      color: var(--ink-soft, #627067);
      font-size: 13px;
      font-weight: 700;
      line-height: 1.5;
    }

    .calendar-fetch-status.is-compact .calendar-fetch-status__title {
      font-size: 11px;
      font-weight: 900;
    }

    .calendar-fetch-status.is-compact .calendar-fetch-status__detail {
      display: none;
    }

    @keyframes calendar-fetch-spin {
      to { transform: rotate(360deg); }
    }

    @media (max-height: 650px) {
      .calendar-fetch-status.is-large {
        top: calc(var(--safe-top, 0px) + 150px);
        min-height: 154px;
      }
    }
  `,e.head.appendChild(t)}function Ln(e){let t=e.getElementById("calendarFetchStatus");return t||(On(e),t=e.createElement("div"),t.id="calendarFetchStatus",t.className="calendar-fetch-status",t.setAttribute("role","status"),t.setAttribute("aria-live","polite"),t.innerHTML=`
    <span class="calendar-fetch-status__spinner" aria-hidden="true"></span>
    <span class="calendar-fetch-status__copy">
      <strong class="calendar-fetch-status__title"></strong>
      <span class="calendar-fetch-status__detail"></span>
    </span>
  `,e.body.appendChild(t),t)}function Rn({globalRef:e=globalThis,documentRef:t=globalThis.document,locationRef:n=globalThis.location,storageRef:s=globalThis.localStorage}={}){if(!e?.fetch||!t||!n)return()=>{};if(e.__tamafitCalendarFetchStatusInstalled)return()=>{};e.__tamafitCalendarFetchStatusInstalled=!0;let r=e.fetch.bind(e),i=Ln(t),o=new Map,a=0,d=null,c=null,u=i.querySelector(".calendar-fetch-status__title"),h=i.querySelector(".calendar-fetch-status__detail"),g=()=>{clearTimeout(d),clearTimeout(c),d=null,c=null},y=()=>{g(),i.classList.remove("is-visible","is-large","is-compact")},I=()=>[...o.values()].some(H=>Nn(H,n.hash)),q=H=>{let O=Mn(n.hash);i.classList.remove("is-large","is-compact"),i.classList.add(H==="initial"?"is-large":"is-compact"),H==="initial"?(u.textContent=`${O}\u306E\u4E88\u5B9A\u3092\u8AAD\u307F\u8FBC\u3093\u3067\u3044\u307E\u3059`,h.textContent="\u30AB\u30EC\u30F3\u30C0\u30FC\u306F\u79FB\u52D5\u6E08\u307F\u3067\u3059\u3002\u305D\u306E\u307E\u307E\u304A\u5F85\u3061\u304F\u3060\u3055\u3044",c=setTimeout(()=>{!i.classList.contains("is-visible")||!I()||(u.textContent="\u4E88\u5B9A\u306E\u8AAD\u307F\u8FBC\u307F\u306B\u6642\u9593\u304C\u304B\u304B\u3063\u3066\u3044\u307E\u3059",h.textContent="\u901A\u4FE1\u72B6\u6CC1\u306B\u3088\u3063\u3066\u6642\u9593\u304C\u304B\u304B\u308B\u5834\u5408\u304C\u3042\u308A\u307E\u3059")},8e3)):(u.textContent="\u6700\u65B0\u306E\u4E88\u5B9A\u3092\u78BA\u8A8D\u4E2D",h.textContent=""),i.classList.add("is-visible")},C=()=>{if(!Hn(n.hash)||!I()){y();return}let O=!he(s,n.hash),ot=O?"is-large":"is-compact";i.classList.contains("is-visible")&&i.classList.contains(ot)||(g(),i.classList.remove("is-visible","is-large","is-compact"),d=setTimeout(()=>{if(d=null,!I())return;let Y=!he(s,n.hash);q(Y?"initial":"refresh")},O?80:350))},kn=(H,O)=>{let ot=Dn(H,O);if(!ot)return r(H,O);let Y=++a;o.set(Y,ot),C();let ue;try{ue=r(H,O)}catch($n){throw o.delete(Y),C(),$n}return Promise.resolve(ue).finally(()=>{o.delete(Y),C()})};return e.fetch=kn,e.addEventListener?.("hashchange",C),()=>{y(),o.clear(),e.fetch=r,e.removeEventListener?.("hashchange",C),delete e.__tamafitCalendarFetchStatusInstalled}}typeof window<"u"&&Rn();var ye="tamafit_staff_calendar_local_first_v1",fe=`${ye}:history`,pe=`${ye}:history-hidden-ids`,Bn="Google\u30AB\u30EC\u30F3\u30C0\u30FC\u76F4\u63A5\u64CD\u4F5C";function ge(e,t,n){try{return JSON.parse(e?.getItem(t)||"null")??n}catch{return n}}function be(e){let t=String(e||"").match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);if(!t)return null;let[,n,s,r,i,o]=t;return{dayNumber:Math.floor(Date.UTC(Number(n),Number(s)-1,Number(r))/864e5),time:`${i}:${o}`}}function Pn(e){return String(e||"").slice(0,16)}function Fn(e){return e?.source===Bn&&e?.action==="\u5909\u66F4"&&e?.historyId&&e?.id&&be(e.startAt)}function Kn(e){if(e.length<3)return!1;let t=e.map(r=>be(r.startAt));if(t.some(r=>!r)||new Set(t.map(r=>r.time)).size!==1)return!1;let s=[...new Set(t.map(r=>r.dayNumber))].sort((r,i)=>r-i);return s.length<3?!1:s.every(r=>(r-s[0])%7===0)}function Gn(e){let t=new Map;(Array.isArray(e)?e:[]).forEach(s=>{if(!Fn(s))return;let r=[s.id,s.customerName||"",Pn(s.timestamp)].join("|");t.has(r)||t.set(r,[]),t.get(r).push(s)});let n=new Set;return t.forEach(s=>{Kn(s)&&s.forEach(r=>n.add(String(r.historyId)))}),[...n]}function Wn(e=globalThis.localStorage){if(!e)return[];let t=ge(e,fe,[]),n=Gn(t);if(!n.length)return[];let s=new Set(n),r=new Set(ge(e,pe,[]).map(String));n.forEach(i=>r.add(i));try{e.setItem(fe,JSON.stringify(t.filter(i=>!s.has(String(i?.historyId||""))))),e.setItem(pe,JSON.stringify([...r]))}catch{return[]}return n}typeof window<"u"&&Wn(window.localStorage);var Ht="cubic-bezier(0.22, 1, 0.36, 1)",U=".month-calendar, .week-list",ct=0;function Dt(e){return String(e).padStart(2,"0")}function qn(e){return`${e.getFullYear()}-${Dt(e.getMonth()+1)}-${Dt(e.getDate())}`}function Yn(e,t){let n=t>=0?1:-1,s=String(e||"").match(/^#\/month\/(\d{4})-(\d{2})/);if(s){let i=new Date(Number(s[1]),Number(s[2])-1+n,1);return`#/month/${i.getFullYear()}-${Dt(i.getMonth()+1)}`}let r=String(e||"").match(/^#\/week\/(\d{4})-(\d{2})-(\d{2})/);if(r){let i=new Date(Number(r[1]),Number(r[2])-1,Number(r[3]));return i.setDate(i.getDate()+n*7),`#/week/${qn(i)}`}return null}function Un({distance:e,width:t,velocity:n=0}){let s=Math.abs(Number(e)||0),r=Math.max(1,Number(t)||1),i=Math.abs(Number(n)||0),o=Math.max(92,r*.28),a=Math.max(60,r*.16);return s>=o||s>=a&&i>=.85}function zn(){if(document.getElementById("calendarSwipeStyles"))return;let e=document.createElement("style");e.id="calendarSwipeStyles",e.textContent=`
    ${U} {
      touch-action: pan-y;
      overscroll-behavior-x: contain;
      transform: translate3d(0, 0, 0);
    }
    ${U}.is-calendar-swiping {
      will-change: transform;
    }
  `,document.head.appendChild(e)}function Mt(e){e?.isConnected&&(e.classList.remove("is-calendar-swiping"),e.style.transition="",e.style.transform="",e.style.pointerEvents="")}function ve(e){e?.isConnected&&(e.style.transition=`transform 230ms ${Ht}`,e.style.transform="translate3d(0, 0, 0)",setTimeout(()=>Mt(e),260))}function we(e,t){let n=()=>e.querySelector?.(U),s=n();if(!s){requestAnimationFrame(()=>{n()&&we(e,t)});return}let r=Math.max(1,s.clientWidth||window.innerWidth||1),i=t>0?r:-r;s.classList.add("is-calendar-swiping"),s.style.transition="none",s.style.transform=`translate3d(${i}px, 0, 0)`,s.style.pointerEvents="none",requestAnimationFrame(()=>{requestAnimationFrame(()=>{s.isConnected&&(s.style.transition=`transform 240ms ${Ht}`,s.style.transform="translate3d(0, 0, 0)",setTimeout(()=>Mt(s),270))})})}function Vn({root:e=document}={}){zn();let t=null,n=0;e.addEventListener("pointerdown",r=>{if(!r.isPrimary||r.pointerType==="mouse")return;let i=r.target.closest?.(U);if(!i)return;let o=performance.now();t={pointerId:r.pointerId,surface:i,startX:r.clientX,startY:r.clientY,lastX:r.clientX,lastTime:o,velocityX:0,horizontal:!1,cancelled:!1}}),e.addEventListener("pointermove",r=>{if(!t||r.pointerId!==t.pointerId||t.cancelled)return;let i=r.clientX-t.startX,o=r.clientY-t.startY,a=Math.abs(i),d=Math.abs(o);if(!t.horizontal){if(a<8&&d<8)return;if(d>=a){t.cancelled=!0;return}t.horizontal=!0,t.surface.classList.add("is-calendar-swiping"),t.surface.setPointerCapture?.(r.pointerId)}r.preventDefault();let c=performance.now(),u=Math.max(1,c-t.lastTime),h=(r.clientX-t.lastX)/u;t.velocityX=t.velocityX*.55+h*.45,t.lastX=r.clientX,t.lastTime=c;let y=Math.max(1,t.surface.clientWidth||window.innerWidth||1)*.96,I=Math.abs(i),q=I<=y?i:Math.sign(i)*(y+(I-y)*.18);t.surface.style.transition="none",t.surface.style.transform=`translate3d(${q}px, 0, 0)`},{passive:!1});function s(r,i=!1){if(!t||r.pointerId!==t.pointerId)return;let o=t;if(t=null,i||o.cancelled||!o.horizontal){Mt(o.surface);return}let a=r.clientX-o.startX,c=performance.now()-o.lastTime>90?0:o.velocityX,u=Math.max(1,o.surface.clientWidth||window.innerWidth||1),h=Un({distance:a,width:u,velocity:c});if(n=performance.now()+450,!h){ve(o.surface);return}let g=a<0?1:-1,y=Yn(window.location.hash,g);if(!y){ve(o.surface);return}let I=g>0?-u:u,q=Math.max(0,Math.min(1,(u-Math.min(u,Math.abs(a)))/u)),C=Math.round(140+q*90);o.surface.style.pointerEvents="none",o.surface.style.transition=`transform ${C}ms ${Ht}`,o.surface.style.transform=`translate3d(${I}px, 0, 0)`,ct=g,setTimeout(()=>{window.location.hash=y},C)}e.addEventListener("pointerup",r=>s(r)),e.addEventListener("pointercancel",r=>s(r,!0)),e.addEventListener("click",r=>{performance.now()>=n||r.target.closest?.(U)&&(r.preventDefault(),r.stopPropagation())},!0),window.addEventListener("hashchange",()=>{if(!ct)return;let r=ct;ct=0,queueMicrotask(()=>we(e,r))})}typeof document<"u"&&Vn();var jn="tamafit_staff_calendar_last_view",Se="tamafit_staff_calendar_operator_v1",z=[{id:"tamai",name:"\u7389\u4E95",trainerId:"tamai"},{id:"obayashi",name:"\u5927\u6797",trainerId:"obayashi"},{id:"store",name:"\u5E97\u8217\u7528\u7AEF\u672B",trainerId:""}];function V(){try{let e=globalThis.localStorage?.getItem(Se)||"";return z.some(t=>t.id===e)?e:""}catch{return""}}function E(){let e=V();return z.find(t=>t.id===e)||null}function _e(e){if(!z.some(t=>t.id===e))return!1;try{return globalThis.localStorage?.setItem(Se,e),!0}catch{return!1}}function Ie(e){if(!(e!=="month"&&e!=="week"))try{localStorage.setItem(jn,e)}catch{}}var $={route:null,isLoading:!1,installPrompt:null,isInstalled:!1};var Xn=60,Jn="blocked",Qn="\u30AF\u30A4\u30C3\u30AF\u4E88\u7D04",Ee="\u5E97\u8217\u5171\u7528";function Ae(e){let t=String(e||"");return/^#\/booking\/new\?/.test(t)&&/(?:^|[?&])quick=1(?:&|$)/.test(t)}function Zn(e){let t=String(e||"");return/^\d{4}-\d{2}-\d{2}$/.test(t)?`#/booking/new?date=${t}&quick=1`:""}function ts(e){let t=String(e?.trainerId||"");return{customerName:t?Qn:Ee,trainerId:t,duration:Xn,type:Jn,notes:"",operatorLabel:t?String(e?.name||"\u62C5\u5F53\u30C8\u30EC\u30FC\u30CA\u30FC"):Ee}}function es(e){e?.closest?.(".field")?.setAttribute("hidden","")}function ns({documentRef:e=globalThis.document,locationRef:t=globalThis.location,operator:n=E()}={}){if(!e||!t||!Ae(t.hash))return!1;let s=e.getElementById("bookingForm");if(!s)return!1;let r=e.getElementById("customerName"),i=e.getElementById("trainerId"),o=e.getElementById("duration"),a=e.getElementById("bookingType"),d=e.getElementById("notes"),c=ts(n);r&&(r.value=c.customerName),i&&(i.value=c.trainerId),o&&(o.value=String(c.duration)),a&&(a.value=c.type),d&&(d.value=c.notes),[r,i,o,a,d].forEach(es),s.dataset.quickBooking="true";let u=e.querySelector(".form-heading"),h=u?.querySelector(".eyebrow"),g=u?.querySelector("h1"),y=u?.querySelector("p:last-child"),I=s.querySelector('button[type="submit"]');return h&&(h.textContent="\u6700\u77ED\u5165\u529B"),g&&(g.textContent="\u30AF\u30A4\u30C3\u30AF\u4E88\u7D04"),y&&(y.textContent=`${c.operatorLabel}\u3068\u3057\u306660\u5206\u306E\u4E88\u7D04\u67A0\u3092\u4F5C\u6210\u3057\u307E\u3059\u3002\u5165\u529B\u306F\u4E88\u7D04\u65E5\u3068\u958B\u59CB\u6642\u9593\u3060\u3051\u3067\u3059\u3002`),I&&(I.textContent="\u30AF\u30A4\u30C3\u30AF\u4E88\u7D04\u3092\u767B\u9332"),!0}function Nt(e,t=0){let n=()=>{ns()||t>=8||!Ae(e.location?.hash)||Nt(e,t+1)};typeof e.requestAnimationFrame=="function"?e.requestAnimationFrame(n):e.setTimeout?.(n,0)}function ss({globalRef:e=globalThis,documentRef:t=globalThis.document,sessionStorageRef:n=globalThis.sessionStorage}={}){if(!t||!e?.location)return()=>{};if(e.__tamafitQuickBookingInstalled)return()=>{};e.__tamafitQuickBookingInstalled=!0;let s=i=>{let o=i.target.closest?.("[data-quick-booking]");if(!o)return;let a=Zn(o.dataset.date);if(a){i.preventDefault(),i.stopPropagation();try{n?.setItem("tamafit_calendar_return_hash",e.location.hash)}catch{}e.location.hash=a}},r=()=>Nt(e);return t.addEventListener("click",s,!0),e.addEventListener?.("hashchange",r),Nt(e),()=>{t.removeEventListener("click",s,!0),e.removeEventListener?.("hashchange",r),delete e.__tamafitQuickBookingInstalled}}typeof document<"u"&&ss();var dt=["\u65E5","\u6708","\u706B","\u6C34","\u6728","\u91D1","\u571F"];function j(e){return String(e).padStart(2,"0")}function m(e){return`${e.getFullYear()}-${j(e.getMonth()+1)}-${j(e.getDate())}`}function L(e){let[t,n,s]=String(e).split("-").map(Number);return new Date(t,n-1,s)}function lt(e){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(e)))return!1;let t=L(e);return m(t)===e}function R(e,t){let n=new Date(e.getFullYear(),e.getMonth(),e.getDate());return n.setDate(n.getDate()+t),n}function F(e,t){return new Date(e.getFullYear(),e.getMonth()+t,1)}function ke(e){return R(e,-e.getDay())}function ut(e){let t=new Date(e.getFullYear(),e.getMonth(),1),n=ke(t);return Array.from({length:42},(s,r)=>R(n,r))}function X(e){let t=ke(e);return Array.from({length:7},(n,s)=>R(t,s))}function $e(e){return`${e.getFullYear()}\u5E74${e.getMonth()+1}\u6708`}function Ot(e){return`${e.getMonth()+1}\u6708${e.getDate()}\u65E5\uFF08${dt[e.getDay()]}\uFF09`}function xe(e){return`${e.getMonth()+1}/${e.getDate()}\uFF08${dt[e.getDay()]}\uFF09`}function Te(e){let t=X(e),n=t[0],s=t[6];return n.getMonth()===s.getMonth()?`${n.getMonth()+1}/${n.getDate()}\u301C${s.getMonth()+1}/${s.getDate()}`:`${n.getMonth()+1}/${n.getDate()}\u301C${s.getMonth()+1}/${s.getDate()}`}function Lt(e){let[t="",n=""]=String(e).split("T");return{date:t,time:n.slice(0,5)}}function J(e,t){return`${e}T${t}:00`}function Ct(e){let[t,n]=e.split(":").map(Number);return t*60+n}function De(e){return`${j(Math.floor(e/60))}:${j(e%60)}`}function ht(e,t){let{date:n,time:s}=Lt(e);return J(n,De(Ct(s)+t))}function He(e,t,n){let s=[];for(let r=Ct(e);r<=Ct(t);r+=n)s.push(De(r));return s}function mt(e){return m(e)===m(new Date)}function S(e){return`${e.getFullYear()}-${j(e.getMonth()+1)}`}function B(e){if(!/^\d{4}-\d{2}$/.test(String(e)))return new Date;let[t,n]=e.split("-").map(Number);return new Date(t,n-1,1)}function x(e=window.location.hash){let t=e.replace(/^#\/?/,""),[n="",s=""]=t.split("?"),r=n.split("/").filter(Boolean),i=new URLSearchParams(s),o=new Date;return r[0]==="month"?{name:"month",month:r[1]||S(o)}:r[0]==="week"?{name:"week",date:r[1]||m(o)}:r[0]==="day"?{name:"day",date:r[1]||m(o)}:r[0]==="booking"&&r[1]==="new"?{name:"booking-new",date:i.get("date")||m(o)}:r[0]==="booking"&&r[1]==="edit"&&r[2]?{name:"booking-edit",id:decodeURIComponent(r[2])}:r[0]==="history"?{name:"history"}:{name:"month",month:S(o)}}function v(e,{replace:t=!1}={}){let n=e.startsWith("#")?e:`#/${e.replace(/^\//,"")}`;if(t){history.replaceState(null,"",n),window.dispatchEvent(new HashChangeEvent("hashchange"));return}window.location.hash=n}var Me="\u305F\u307E\u30D5\u30A3\u30C3\u30C8\u4E88\u7D04",Ne="https://script.google.com/macros/s/AKfycbzQf3thjGYKpV13bH6V0n1ZKQT23Wvvx8K7CQhRNIuH6mAQwih9Cg28r3ETnz9AVB4Etw/exec",_=[{id:"tamai",name:"\u7389\u4E95",shortName:"\u7389\u4E95",color:"pink"},{id:"obayashi",name:"\u5927\u6797",shortName:"\u5927\u6797",color:"aqua"}],Q=[{id:"member",name:"\u901A\u5E38\u4E88\u7D04"},{id:"trial",name:"\u4F53\u9A13"},{id:"consultation",name:"\u898B\u5B66\u30FB\u76F8\u8AC7"},{id:"blocked",name:"\u4E88\u7D04\u30D6\u30ED\u30C3\u30AF"},{id:"tentative",name:"\u4EEE\u4E88\u7D04\u67A0"},{id:"event",name:"\u30A4\u30D9\u30F3\u30C8"}],Ce=[30,60,90],Oe="09:00",Le="21:00",Re=15,Be=5;var T=class{async listEvents(){throw new Error("listEvents must be implemented")}async getEvent(){throw new Error("getEvent must be implemented")}async createEvent(){throw new Error("createEvent must be implemented")}async updateEvent(){throw new Error("updateEvent must be implemented")}async deleteEvent(){throw new Error("deleteEvent must be implemented")}async findConflicts(){throw new Error("findConflicts must be implemented")}async findBufferWarnings(){throw new Error("findBufferWarnings must be implemented")}async listHistory(){throw new Error("listHistory must be implemented")}async deleteHistory(){throw new Error("deleteHistory must be implemented")}};function M(e,t,n=null,s=30){if(!t.trainerId)return[];let r=Date.parse(t.startAt),i=Date.parse(t.endAt),o=s*60*1e3;return!Number.isFinite(r)||!Number.isFinite(i)?[]:e.filter(a=>{if(a.id===n||a.trainerId!==t.trainerId)return!1;let d=Date.parse(a.startAt),c=Date.parse(a.endAt);if(!Number.isFinite(d)||!Number.isFinite(c))return!1;let u=r-c,h=d-i;return u>=0&&u<o||h>=0&&h<o})}var Pe="recurring:";function rs(e){return/^https:\/\/script\.google\.com\/macros\/s\//.test(String(e||""))}function Fe(e){if(!rs(e))throw new Error("Google\u30AB\u30EC\u30F3\u30C0\u30FC\u9023\u643A\u306EURL\u304C\u672A\u8A2D\u5B9A\u3067\u3059\u3002Apps Script\u3092\u30C7\u30D7\u30ED\u30A4\u3057\u3066\u304B\u3089 src/config.js \u306B /exec URL \u3092\u8A2D\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002")}function is(e){return/同じ担当トレーナーに重複する予約があります|予約が見つかりませんでした|未対応の操作です|確認してください|入力してください|一致しません|予約IDがありません/.test(String(e||""))}function Ke(e,{mutation:t=!1}={}){if(e?.status==="success")return e;let n=new Error(e?.message||"Google\u30AB\u30EC\u30F3\u30C0\u30FC\u3068\u306E\u901A\u4FE1\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002");throw n.retryable=typeof e?.retryable=="boolean"?e.retryable:t&&!is(n.message),typeof e?.code=="string"&&(n.code=e.code),n}function Z(e,t,{retryable:n=!0}={}){let s=new Error(e);return s.retryable=n,s.cause=t,s}function Rt(e,t){return t?{...e,mutationId:t}:e}function Ge(e){if(!e?.isRecurring)return e;let t=String(e.calendarEventId||e.id||"");if(!t||!e.startAt)return{...e,isRecurring:!0,readOnly:!0};let n=String(e.id||""),s=n.startsWith(Pe)?n:`${Pe}${encodeURIComponent(t)}:${e.startAt}`;return{...e,calendarEventId:t,id:s,isRecurring:!0,readOnly:!0}}var K=class extends T{constructor({endpoint:t=Ne,fetchImpl:n=(...s)=>globalThis.fetch(...s)}={}){super(),this.endpoint=t,this.fetchImpl=n}async get(t,n={}){Fe(this.endpoint);let s=new URL(this.endpoint);s.searchParams.set("action",t),Object.entries(n).forEach(([i,o])=>{o!=null&&s.searchParams.set(i,o)});let r;try{r=await this.fetchImpl(s,{method:"GET",redirect:"follow"})}catch(i){throw Z("Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306B\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",i)}if(!r.ok)throw Z("Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306B\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002");return Ke(await r.json())}async post(t,n={},{retryOnce:s=!!n.mutationId}={}){Fe(this.endpoint);let r=JSON.stringify({action:t,operatorId:V(),...n}),i=s?2:1;for(let o=0;o<i;o+=1)try{let a=await this.fetchImpl(this.endpoint,{method:"POST",redirect:"follow",body:r});if(!a.ok)throw Z(`Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306B\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\uFF08HTTP ${a.status}\uFF09`);return Ke(await a.json(),{mutation:!!n.mutationId})}catch(a){if(a?.retryable===!1)throw a;if(o+1<i)continue;throw a?.retryable?a:Z("Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306B\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",a)}throw Z("Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306B\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002")}async listEvents(t,n){return((await this.get("staffCalendarList",{startDate:t,endDate:n})).events||[]).map(Ge)}async getEvent(t){let n=await this.get("staffCalendarGet",{id:t});return n.event?Ge(n.event):null}async createEventWithHistory(t,{mutationId:n=""}={}){let s=await this.post("staffCalendarCreate",Rt({event:t},n));return{event:s.event,history:s.history||null}}async createEvent(t,n={}){return(await this.createEventWithHistory(t,n)).event}async updateEventWithHistory(t,n,{mutationId:s=""}={}){let r=await this.post("staffCalendarUpdate",Rt({id:t,event:n},s));return{event:r.event,history:r.history||null}}async updateEvent(t,n,s={}){return(await this.updateEventWithHistory(t,n,s)).event}async deleteEventWithHistory(t,{mutationId:n=""}={}){return{history:(await this.post("staffCalendarDelete",Rt({id:t},n))).history||null}}async deleteEvent(t,n={}){await this.deleteEventWithHistory(t,n)}async findConflicts(t,n=null){if(!t.trainerId)return[];let s=t.startAt.slice(0,10);return(await this.listEvents(s,s)).filter(i=>i.id===n||i.trainerId!==t.trainerId?!1:t.startAt<i.endAt&&t.endAt>i.startAt)}async findBufferWarnings(t,n=null){let s=t.startAt.slice(0,10);return M(await this.listEvents(s,s),t,n)}async listHistory(t=50){return(await this.get("staffCalendarHistory",{limit:t})).entries||[]}async deleteHistoryResult(t){let n=await this.post("staffCalendarHistoryDelete",{historyIds:(Array.isArray(t)?t:[t]).map(String).filter(Boolean)},{retryOnce:!1});return{deleted:n.deleted||[],acknowledged:n.acknowledged||n.deleted||[]}}async deleteHistory(t){return(await this.deleteHistoryResult(t)).deleted}};var We=["\u5C71\u7530 \u82B1\u5B50","\u4F50\u85E4 \u4E00\u90CE","\u9234\u6728 \u7F8E\u9999","\u9AD8\u6A4B \u5065","\u4F0A\u85E4 \u548C\u5B50","\u4E2D\u6751 \u76F4\u5B50","\u5C0F\u6797 \u535A","\u68EE\u4E95 \u6075","\u91CE\u53E3 \u8AA0","\u897F\u539F \u7531\u7F8E"],qe=["09:30","10:00","11:30","13:00","14:30","16:00","18:00","19:30"];function Ye({id:e,date:t,time:n,duration:s=60,customerName:r,trainerIndex:i,type:o="member",notes:a=""}){let d=J(t,n);return{id:e,customerName:r,trainerId:_[i%_.length].id,startAt:d,endAt:ht(d,s),duration:s,type:o,notes:a,status:"confirmed",source:"mock",createdAt:`${t}T08:00:00`,updatedAt:`${t}T08:00:00`}}function Bt(e=new Date){let t=new Date(e.getFullYear(),e.getMonth(),1),n=[],s=[1,3,4,5,6,8,10,11,12,14,16,18,19,20,22,25,27,29],r=1;s.forEach((o,a)=>{let d=m(R(t,o-1)),c=o===11?7:a%4+1;for(let u=0;u<c;u+=1)n.push(Ye({id:`mock-${r}`,date:d,time:qe[(a+u)%qe.length],duration:u%3===0?30:60,customerName:We[(a*2+u)%We.length],trainerIndex:a+u,type:o===11&&u===1?"trial":"member",notes:u===0&&a%3===0?"\u59FF\u52E2\u3068\u80A9\u307E\u308F\u308A\u3092\u78BA\u8A8D":""})),r+=1});let i=m(R(t,20));return n.push(Ye({id:`mock-${r}`,date:i,time:"12:00",duration:90,customerName:"\u30B9\u30BF\u30C3\u30D5\u4E88\u5B9A",trainerIndex:0,type:"blocked"})),n}function Ue(e){return Q.find(t=>t.id===e)||Q[0]}var ze="tamafit_staff_calendar_events_v1",Ve="tamafit_staff_calendar_history_v1";function os(){return globalThis.crypto?.randomUUID?globalThis.crypto.randomUUID():`booking-${Date.now()}-${Math.random().toString(16).slice(2)}`}var ft=class extends T{constructor(t=globalThis.localStorage){super(),this.storage=t}readAll(){try{let n=this.storage.getItem(ze);if(n)return JSON.parse(n)}catch{}let t=Bt();return this.writeAll(t),t}writeAll(t){try{this.storage.setItem(ze,JSON.stringify(t))}catch{}}readHistory(){try{let t=JSON.parse(this.storage.getItem(Ve)||"[]");return Array.isArray(t)?t:[]}catch{return[]}}writeHistory(t){try{this.storage.setItem(Ve,JSON.stringify(t.slice(0,50)))}catch{}}addHistory(t,n,s){let r=s||n;r&&this.writeHistory([{timestamp:new Date().toISOString(),action:t,source:E()?.name||"\u672A\u8A2D\u5B9A\u7AEF\u672B",id:r.id,customerName:r.customerName,trainerName:r.trainerId==="tamai"?"\u7389\u4E95":r.trainerId==="obayashi"?"\u5927\u6797":"\u6307\u5B9A\u306A\u3057",startAt:r.startAt,endAt:r.endAt,typeName:{member:"\u901A\u5E38\u4E88\u7D04",trial:"\u4F53\u9A13",consultation:"\u898B\u5B66\u30FB\u76F8\u8AC7",blocked:"\u4E88\u7D04\u30D6\u30ED\u30C3\u30AF",tentative:"\u4EEE\u4E88\u7D04\u67A0",event:"\u30A4\u30D9\u30F3\u30C8"}[r.type]||r.type,notes:r.notes||"",beforeSummary:n&&s?`${n.startAt}\u301C${n.endAt} / ${n.customerName}`:""},...this.readHistory()])}async listEvents(t,n){return this.readAll().filter(s=>s.startAt.slice(0,10)>=t&&s.startAt.slice(0,10)<=n).sort((s,r)=>s.startAt.localeCompare(r.startAt))}async getEvent(t){return this.readAll().find(n=>n.id===t)||null}async createEvent(t){let n=new Date().toISOString(),s={...t,id:os(),status:"confirmed",source:"staff-calendar",createdAt:n,updatedAt:n},r=this.readAll();return r.push(s),this.writeAll(r),this.addHistory("\u4F5C\u6210",null,s),s}async updateEvent(t,n){let s=this.readAll(),r=s.findIndex(o=>o.id===t);if(r<0)throw new Error("\u4E88\u7D04\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002");let i={...s[r]};return s[r]={...s[r],...n,id:t,updatedAt:new Date().toISOString()},this.writeAll(s),this.addHistory("\u5909\u66F4",i,s[r]),s[r]}async deleteEvent(t){let n=this.readAll(),s=n.find(i=>i.id===t),r=n.filter(i=>i.id!==t);if(r.length===n.length)throw new Error("\u4E88\u7D04\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002");this.writeAll(r),this.addHistory("\u524A\u9664",s,null)}async findConflicts(t,n=null){return t.trainerId?this.readAll().filter(s=>s.id===n||s.trainerId!==t.trainerId?!1:t.startAt<s.endAt&&t.endAt>s.startAt):[]}async findBufferWarnings(t,n=null){return M(this.readAll(),t,n)}async listHistory(t=50){return this.readHistory().slice(0,t)}async resetDemoData(){let t=Bt();return this.writeAll(t),t}};var as=2e4,je=4;function Pt(e){return e&&typeof e.getItem=="function"&&typeof e.setItem=="function"}function Ft(e,t,n){return e.startDate<=t&&e.endDate>=n}function pt(e){return String(e?.startAt||"").slice(0,10)}function Kt(e,t,n){return e.filter(s=>pt(s)>=t&&pt(s)<=n).sort((s,r)=>s.startAt.localeCompare(r.startAt))}function Gt(e){let t=globalThis.crypto?.randomUUID?.()||`${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;return`${e}-${Date.now()}-${t}`}function Xe(e,t,n=null){return t.trainerId?e.filter(s=>s.id===n||s.trainerId!==t.trainerId?!1:t.startAt<s.endAt&&t.endAt>s.startAt):[]}var gt=class extends T{constructor(t,{storage:n=globalThis.localStorage,storageKey:s="tamafit_staff_calendar_cache_v1",now:r=()=>Date.now(),ttlMs:i=as}={}){super(),this.source=t,this.storage=n,this.storageKey=s,this.now=r,this.ttlMs=i,this.pendingRequests=new Map,this.cacheGeneration=0,this.snapshots=this.readSnapshots()}readSnapshots(){if(!Pt(this.storage))return[];try{let t=JSON.parse(this.storage.getItem(this.storageKey)||"[]");return Array.isArray(t)?t.filter(n=>n&&Array.isArray(n.events)&&n.startDate&&n.endDate&&n.fetchedAt!==void 0).map(n=>({...n,fetchedAt:n.events.some(s=>s.status==="pending")?0:n.fetchedAt})):[]}catch{return[]}}writeSnapshots(){if(Pt(this.storage))try{this.storage.setItem(this.storageKey,JSON.stringify(this.snapshots))}catch{}}getCachedEvents(t,n){let s=this.snapshots.filter(r=>Ft(r,t,n)).sort((r,i)=>i.fetchedAt-r.fetchedAt)[0];return s?{events:Kt(s.events,t,n),fetchedAt:s.fetchedAt,isFresh:this.now()-s.fetchedAt<this.ttlMs}:null}async listEvents(t,n){let s=this.getCachedEvents(t,n);return s?.isFresh?s.events:this.refreshEvents(t,n)}async refreshEvents(t,n){let s=`${t}:${n}`;if(this.pendingRequests.has(s))return this.pendingRequests.get(s);let r=this.cacheGeneration,i=this.source.listEvents(t,n).then(o=>{if(r!==this.cacheGeneration)return this.getCachedEvents(t,n)?.events||Kt(o,t,n);let a={startDate:t,endDate:n,events:[...o].sort((d,c)=>d.startAt.localeCompare(c.startAt)),fetchedAt:this.now()};return this.snapshots=[a,...this.snapshots.filter(d=>d.startDate!==t||d.endDate!==n)].slice(0,je),this.writeSnapshots(),Kt(a.events,t,n)}).finally(()=>this.pendingRequests.delete(s));return this.pendingRequests.set(s,i),i}invalidate(){if(this.cacheGeneration+=1,this.snapshots=[],this.pendingRequests.clear(),!!Pt(this.storage))try{this.storage.removeItem(this.storageKey)}catch{}}updateCachedEvents({removeIds:t=[],upsertEvents:n=[]}={}){this.cacheGeneration+=1;let s=new Set(t.filter(Boolean));n.forEach(i=>{i?.id&&s.add(i.id)});let r=this.snapshots.map(i=>{let o=i.events.some(d=>s.has(d.id)),a=i.events.filter(d=>!s.has(d.id));return n.forEach(d=>{let c=pt(d);c&&Ft(i,c,c)&&(a.push(d),o=!0)}),o?{...i,events:a.sort((d,c)=>d.startAt.localeCompare(c.startAt)),fetchedAt:this.now()}:i});n.forEach(i=>{let o=pt(i);!o||r.some(a=>Ft(a,o,o))||r.unshift({startDate:o,endDate:o,events:[i],fetchedAt:this.now()})}),this.snapshots=r.slice(0,je),this.writeSnapshots()}async getEvent(t){return this.snapshots.flatMap(s=>s.events).find(s=>s.id===t)||this.source.getEvent(t)}async createEvent(t){let n=await this.source.createEvent(t);return this.updateCachedEvents({upsertEvents:[n]}),n}async updateEvent(t,n){let s=await this.source.updateEvent(t,n);return this.updateCachedEvents({removeIds:[t],upsertEvents:[s]}),s}async deleteEvent(t){await this.source.deleteEvent(t),this.updateCachedEvents({removeIds:[t]})}analyzeCachedBooking(t,n=null){let s=t.startAt.slice(0,10),r=this.getCachedEvents(s,s);return r?{conflicts:Xe(r.events,t,n),bufferWarnings:M(r.events,t,n),events:r.events,isFresh:r.isFresh}:null}async analyzeBooking(t,n=null){let s=this.analyzeCachedBooking(t,n);if(s)return s;let r=t.startAt.slice(0,10),i=await this.refreshEvents(r,r);return{conflicts:Xe(i,t,n),bufferWarnings:M(i,t,n),events:i,isFresh:!0}}async findConflicts(t,n=null){return(await this.analyzeBooking(t,n)).conflicts}async findBufferWarnings(t,n=null){return(await this.analyzeBooking(t,n)).bufferWarnings}createEventOptimistic(t){let n=Gt("create"),s={id:`pending:${n}`,...t,status:"pending",source:"optimistic",isManaged:!0,lastUpdated:this.now()};this.updateCachedEvents({upsertEvents:[s]});let r=this.source.createEvent(t,{mutationId:n}).then(i=>(this.updateCachedEvents({removeIds:[s.id],upsertEvents:[i]}),i)).catch(i=>{throw this.updateCachedEvents({removeIds:[s.id]}),i});return{event:s,committed:r,mutationId:n}}async updateEventOptimistic(t,n){let s=await this.getEvent(t);if(!s)throw new Error("\u5909\u66F4\u3059\u308B\u4E88\u7D04\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002");let r=Gt("update"),i={...s,...n,id:t,status:"pending",source:"optimistic",lastUpdated:this.now()};this.updateCachedEvents({removeIds:[t],upsertEvents:[i]});let o=this.source.updateEvent(t,n,{mutationId:r}).then(a=>(this.updateCachedEvents({removeIds:[t],upsertEvents:[a]}),a)).catch(a=>{throw this.updateCachedEvents({removeIds:[t],upsertEvents:[s]}),a});return{event:i,previous:s,committed:o,mutationId:r}}async deleteEventOptimistic(t){let n=await this.getEvent(t);if(!n)throw new Error("\u524A\u9664\u3059\u308B\u4E88\u7D04\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002");let s=Gt("delete");this.updateCachedEvents({removeIds:[t]});let r=this.source.deleteEvent(t,{mutationId:s}).then(()=>n).catch(i=>{throw this.updateCachedEvents({upsertEvents:[n]}),i});return{event:n,committed:r,mutationId:s}}async listHistory(t=50){return this.source.listHistory(t)}};function D(e){return[e?.action||"",e?.customerName||"",e?.startAt||"",e?.endAt||"",e?.beforeSummary||""].join("|")}var cs=3e4,Je=24,G=50,Wt=[1500,4e3,1e4,3e4,6e4];function tt(e,t,n){try{return JSON.parse(e?.getItem(t)||"null")??n}catch{return n}}function yt(e,t,n){try{e?.setItem(t,JSON.stringify(n))}catch{}}function qt(e){let t=globalThis.crypto?.randomUUID?.()||`${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;return`${e}-${Date.now()}-${t}`}function ds(e){return String(e?.startAt||"").slice(0,10)}function Yt(e,t,n){let s=ds(e);return s>=t&&s<=n}function bt(e){return[...e].sort((t,n)=>t.startAt.localeCompare(n.startAt))}function ls(e){return e==="tamai"?"\u7389\u4E95":e==="obayashi"?"\u5927\u6797":"\u6307\u5B9A\u306A\u3057"}function us(e){return{member:"\u901A\u5E38\u4E88\u7D04",trial:"\u4F53\u9A13",consultation:"\u898B\u5B66\u30FB\u76F8\u8AC7",blocked:"\u4E88\u7D04\u30D6\u30ED\u30C3\u30AF",tentative:"\u4EEE\u4E88\u7D04\u67A0",event:"\u30A4\u30D9\u30F3\u30C8"}[e]||e||"\u4E88\u5B9A"}function hs(e,t,n=null){return t.trainerId?e.filter(s=>s.id===n||s.trainerId!==t.trainerId?!1:t.startAt<s.endAt&&t.endAt>s.startAt):[]}var vt=class extends T{constructor(t,{storage:n=globalThis.localStorage,storageKey:s="tamafit_staff_calendar_local_first_v1",now:r=()=>Date.now(),ttlMs:i=cs}={}){super(),this.source=t,this.storage=n,this.storageKey=s,this.now=r,this.ttlMs=i,this.recordsKey=`${s}:records`,this.coverageKey=`${s}:coverage`,this.outboxKey=`${s}:outbox`,this.historyKey=`${s}:history`,this.records=tt(n,this.recordsKey,[]),this.coverage=tt(n,this.coverageKey,[]),this.outbox=tt(n,this.outboxKey,[]),this.history=tt(n,this.historyKey,[]),this.listeners=new Set,this.syncing=!1,this.retryTimer=null,this.refreshes=new Map,this.migrateLegacyCache(),queueMicrotask(()=>this.syncNow())}migrateLegacyCache(){if(this.records.length)return;let t=tt(this.storage,"tamafit_staff_calendar_google_cache_v1",[]);if(!Array.isArray(t)||!t.length)return;let n=new Map;t.forEach(s=>{(s?.events||[]).forEach(r=>n.set(r.id,r))}),this.records=bt([...n.values()]),this.coverage=t.filter(s=>s?.startDate&&s?.endDate).map(s=>({startDate:s.startDate,endDate:s.endDate,fetchedAt:s.fetchedAt||0})).slice(0,Je),this.persist()}persist(){yt(this.storage,this.recordsKey,this.records),yt(this.storage,this.coverageKey,this.coverage),yt(this.storage,this.outboxKey,this.outbox),yt(this.storage,this.historyKey,this.history.slice(0,G))}onSyncFailure(t){return this.listeners.add(t),()=>this.listeners.delete(t)}emitFailure(t){this.listeners.forEach(n=>{try{n(t)}catch{}})}getCachedEvents(t,n){let s=this.coverage.filter(r=>r.startDate<=t&&r.endDate>=n).sort((r,i)=>i.fetchedAt-r.fetchedAt)[0];return{events:bt(this.records.filter(r=>Yt(r,t,n))),fetchedAt:s?.fetchedAt||0,isFresh:!!(s&&this.now()-s.fetchedAt<this.ttlMs)}}getEventCached(t){return this.records.find(n=>n.id===t)||null}getCachedHistory(){return this.history.slice(0,G)}async listEvents(t,n){return this.getCachedEvents(t,n).events}async getEvent(t){let n=this.getEventCached(t);if(n)return n;let s=await this.source.getEvent(t);return s&&this.upsertRecord(s),s}async refreshEvents(t,n){let s=`${t}:${n}`;if(this.refreshes.has(s))return this.refreshes.get(s);let r=this.source.listEvents(t,n).then(i=>{let o=new Set(this.outbox.filter(h=>h.kind==="update"||h.kind==="delete").map(h=>h.targetId)),a=this.records.filter(h=>Yt(h,t,n)&&(h.syncState==="pending"||o.has(h.id)||String(h.id).startsWith("local:"))),d=this.records.filter(h=>!Yt(h,t,n)),c=i.filter(h=>!o.has(h.id)),u=new Map;return[...d,...c,...a].forEach(h=>u.set(h.id,h)),this.records=bt([...u.values()]),this.coverage=[{startDate:t,endDate:n,fetchedAt:this.now()},...this.coverage.filter(h=>h.startDate!==t||h.endDate!==n)].slice(0,Je),this.persist(),this.getCachedEvents(t,n).events}).finally(()=>this.refreshes.delete(s));return this.refreshes.set(s,r),r}refreshHistory(){return this.source.listHistory(G).then(t=>{let n=this.history.filter(r=>r.localOnly),s=new Set;return this.history=[...n,...t].filter(r=>{let i=`${r.timestamp}|${r.action}|${r.id}|${r.customerName}`;return s.has(i)?!1:(s.add(i),!0)}).slice(0,G),this.persist(),this.history})}async listHistory(t=G){return this.history.slice(0,t)}upsertRecord(t,n=""){let s=new Set([n,t?.id].filter(Boolean));this.records=bt([...this.records.filter(r=>!s.has(r.id)),...t?[t]:[]]),this.persist()}removeRecord(t){this.records=this.records.filter(n=>n.id!==t),this.persist()}appendLocalHistory(t,n,s){let r=s||n;if(!r)return;let i=new Date(this.now()).toISOString();this.history=[{timestamp:i,action:t,source:E()?.name||"\u672A\u8A2D\u5B9A\u7AEF\u672B",id:r.id,customerName:r.customerName,trainerName:ls(r.trainerId),startAt:r.startAt,endAt:r.endAt,typeName:us(r.type),notes:r.notes||"",beforeSummary:n&&s?`${n.startAt}\u301C${n.endAt} / ${n.customerName}`:"",localOnly:!0},...this.history].slice(0,G),this.persist()}analyzeCachedBooking(t,n=null){let s=t.startAt.slice(0,10),r=this.getCachedEvents(s,s).events;return{conflicts:hs(r,t,n),bufferWarnings:M(r,t,n),events:r}}async analyzeBooking(t,n=null){return this.analyzeCachedBooking(t,n)}async findConflicts(t,n=null){return this.analyzeCachedBooking(t,n).conflicts}async findBufferWarnings(t,n=null){return this.analyzeCachedBooking(t,n).bufferWarnings}createEventOptimistic(t){let n=qt("create"),s=`local:${n}`,r={...t,id:s,status:"confirmed",syncState:"pending",source:"local-first",isManaged:!0,lastUpdated:this.now()};return this.upsertRecord(r),this.appendLocalHistory("\u4F5C\u6210",null,r),this.outbox.push({id:n,kind:"create",targetId:s,input:t,before:null,createdAt:this.now(),attempts:0,notified:!1}),this.persist(),queueMicrotask(()=>this.syncNow()),{event:r,mutationId:n}}updateEventOptimistic(t,n){let s=this.getEventCached(t);if(!s)throw new Error("\u5909\u66F4\u3059\u308B\u4E88\u7D04\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002");let r=qt("update"),i={...s,...n,id:t,status:"confirmed",syncState:"pending",source:"local-first",lastUpdated:this.now()};return this.upsertRecord(i),this.appendLocalHistory("\u5909\u66F4",s,i),this.outbox.push({id:r,kind:"update",targetId:t,input:n,before:s,createdAt:this.now(),attempts:0,notified:!1}),this.persist(),queueMicrotask(()=>this.syncNow()),{event:i,previous:s,mutationId:r}}deleteEventOptimistic(t){let n=this.getEventCached(t);if(!n)throw new Error("\u524A\u9664\u3059\u308B\u4E88\u7D04\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002");let s=qt("delete");return this.removeRecord(t),this.appendLocalHistory("\u524A\u9664",n,null),this.outbox.push({id:s,kind:"delete",targetId:t,input:null,before:n,createdAt:this.now(),attempts:0,notified:!1}),this.persist(),queueMicrotask(()=>this.syncNow()),{event:n,mutationId:s}}async createEvent(t){return this.createEventOptimistic(t).event}async updateEvent(t,n){return this.updateEventOptimistic(t,n).event}async deleteEvent(t){this.deleteEventOptimistic(t)}rewriteTargetId(t,n){this.outbox.forEach(s=>{s.targetId===t&&(s.targetId=n),s.before?.id===t&&(s.before={...s.before,id:n})})}rollback(t,n){t.kind==="create"?this.removeRecord(t.targetId):t.before&&this.upsertRecord({...t.before,syncState:void 0}),this.outbox=this.outbox.filter(s=>s.id!==t.id),this.persist(),this.emitFailure({op:t,error:n,rolledBack:!0})}scheduleRetry(t,n){t.attempts=Number(t.attempts||0)+1;let s=Math.min(t.attempts-1,Wt.length-1);t.nextAttemptAt=this.now()+Wt[s],t.attempts>=3&&!t.notified&&(t.notified=!0,this.emitFailure({op:t,error:n,rolledBack:!1,deferred:!0})),this.persist(),clearTimeout(this.retryTimer),this.retryTimer=setTimeout(()=>this.syncNow(),Wt[s])}async syncOperation(t){if(t.kind==="create"){let n=await this.source.createEvent(t.input,{mutationId:t.id}),s=t.targetId,r=this.outbox.slice(1).filter(o=>o.targetId===s);this.rewriteTargetId(s,n.id);let i=this.getEventCached(s);this.removeRecord(s),r.some(o=>o.kind==="delete")||this.upsertRecord(r.length&&i?{...i,id:n.id,syncState:"pending",source:"local-first"}:{...n,syncState:void 0});return}if(t.kind==="update"){let n=await this.source.updateEvent(t.targetId,t.input,{mutationId:t.id});this.outbox.slice(1).some(r=>r.targetId===t.targetId)||this.upsertRecord({...n,syncState:void 0});return}t.kind==="delete"&&await this.source.deleteEvent(t.targetId,{mutationId:t.id})}async syncNow(){if(!(this.syncing||!this.outbox.length)&&!(typeof navigator<"u"&&navigator.onLine===!1)){this.syncing=!0,clearTimeout(this.retryTimer);try{for(;this.outbox.length;){let t=this.outbox[0];if(t.nextAttemptAt&&t.nextAttemptAt>this.now()){this.scheduleRetry(t,new Error("\u518D\u8A66\u884C\u5F85\u3061"));break}try{await this.syncOperation(t),this.outbox.shift(),this.persist()}catch(n){if(n?.retryable!==!1){this.scheduleRetry(t,n);break}this.rollback(t,n)}}}finally{this.syncing=!1}}}};var ms=90,fs=41,ps="recurring:",Qe=50;function tn(e,t){return Math.round((L(t).getTime()-L(e).getTime())/864e5)}function Vt(e){let t=new Date(e.getFullYear(),e.getMonth(),1),n=new Date(e.getFullYear(),e.getMonth()+1,0);return{startDate:m(t),endDate:m(n)}}function Ze(e,t){let n=L(e),s=L(t);if(!(tn(e,t)===fs&&n.getDay()===0&&s.getDay()===6))return{startDate:e,endDate:t};let i=new Date(n.getFullYear(),n.getMonth(),n.getDate()+7);return Vt(i)}function gs(e){return`${ps}${encodeURIComponent(e.id)}:${e.startAt}`}function Ut(e,t){try{let n=JSON.parse(e?.getItem(t)||"[]");return new Set(Array.isArray(n)?n.map(String):[])}catch{return new Set}}function zt(e,t,n){try{e?.setItem(t,JSON.stringify([...n]))}catch{}}function ys(e){return String(e||"").startsWith("local:")||String(e||"").startsWith("local-legacy:")}function bs(e,t=new Set){let n=new Map;return e.forEach(s=>n.set(s.id,(n.get(s.id)||0)+1)),n.forEach((s,r)=>{s>1&&t.add(r)}),e.map(s=>t.has(s.id)?{...s,calendarEventId:s.id,id:gs(s),isRecurring:!0,readOnly:!0}:s)}function vs(e,t){return new Proxy(e,{get(n,s,r){if(s==="listEvents")return async(...o)=>bs(await n.listEvents(...o),t);let i=Reflect.get(n,s,r);return typeof i=="function"?i.bind(n):i}})}var wt=class extends vt{constructor(t,n={}){let s=new Set;super(vs(t,s),n),this.knownRecurringSeriesIds=s,this.changeListeners=new Set,this.historyDeleteSyncing=!1,this.historyHiddenIdsKey=`${this.storageKey}:history-hidden-ids`,this.historyHiddenMutationIdsKey=`${this.storageKey}:history-hidden-mutations`,this.historyHiddenSemanticKeysKey=`${this.storageKey}:history-hidden-semantic`,this.hiddenHistoryIds=Ut(this.storage,this.historyHiddenIdsKey),this.hiddenHistoryMutationIds=Ut(this.storage,this.historyHiddenMutationIdsKey),this.hiddenHistorySemanticKeys=Ut(this.storage,this.historyHiddenSemanticKeysKey),this.ensureHistoryIds(),queueMicrotask(()=>this.syncHistoryDeletes())}onChange(t){return this.changeListeners.add(t),()=>this.changeListeners.delete(t)}emitChange(){this.changeListeners.forEach(t=>{try{t()}catch{}})}getCachedEvents(t,n){let s=Ze(t,n);return super.getCachedEvents(s.startDate,s.endDate)}ensureHistoryIds(){let t=!1;this.history=this.history.map((n,s)=>{if(n?.historyId)return n;t=!0;let r=encodeURIComponent(D(n)).slice(0,180);return{...n,historyId:`local-legacy:${r}:${s}`}}),t&&this.persist()}persistHistoryDeletionState(){zt(this.storage,this.historyHiddenIdsKey,this.hiddenHistoryIds),zt(this.storage,this.historyHiddenMutationIdsKey,this.hiddenHistoryMutationIds),zt(this.storage,this.historyHiddenSemanticKeysKey,this.hiddenHistorySemanticKeys)}markNewestLocalHistory(t){let n=this.history[0];n?.localOnly&&(this.history[0]={...n,historyId:`local:${t}`,mutationId:t},this.persist())}createEventOptimistic(t){let n=super.createEventOptimistic(t);return this.markNewestLocalHistory(n.mutationId),n}updateEventOptimistic(t,n){let s=super.updateEventOptimistic(t,n);return this.markNewestLocalHistory(s.mutationId),s}deleteEventOptimistic(t){let n=super.deleteEventOptimistic(t);return this.markNewestLocalHistory(n.mutationId),n}async refreshOneRange(t,n){let s=this.getCachedEvents(t,n);if(s.isFresh)return s.events;let r=await super.refreshEvents(t,n);return this.emitChange(),r}async prefetchCurrentAndNextMonth(){let t=new Date(this.now()),n=[Vt(t),Vt(F(t,1))];for(let s of n)try{await this.refreshOneRange(s.startDate,s.endDate)}catch{}return this.getCachedEvents(n[0].startDate,n[1].endDate).events}async refreshEvents(t,n){if(tn(t,n)>ms)return this.prefetchCurrentAndNextMonth();let s=Ze(t,n);return this.refreshOneRange(s.startDate,s.endDate)}async refreshHistory(){let t=await this.source.listHistory(Qe);t.forEach(r=>{let i=r.mutationId&&this.hiddenHistoryMutationIds.has(String(r.mutationId)),o=D(r),a=this.hiddenHistorySemanticKeys.has(o);!i&&!a||(r.historyId&&this.hiddenHistoryIds.add(String(r.historyId)),i&&this.hiddenHistoryMutationIds.delete(String(r.mutationId)),a&&this.hiddenHistorySemanticKeys.delete(o))});let n=this.history.filter(r=>!(!r.localOnly||r.historyId&&this.hiddenHistoryIds.has(String(r.historyId))||r.mutationId&&this.hiddenHistoryMutationIds.has(String(r.mutationId))||this.hiddenHistorySemanticKeys.has(D(r)))),s=new Set;return this.history=[...t,...n].filter(r=>{if(r.historyId&&this.hiddenHistoryIds.has(String(r.historyId))||r.mutationId&&this.hiddenHistoryMutationIds.has(String(r.mutationId))||this.hiddenHistorySemanticKeys.has(D(r)))return!1;let i=r.mutationId?`mutation:${r.mutationId}`:`semantic:${D(r)}`;return s.has(i)?!1:(s.add(i),!0)}).slice(0,Qe),this.persist(),this.persistHistoryDeletionState(),this.emitChange(),queueMicrotask(()=>this.syncHistoryDeletes()),this.history}deleteHistoryOptimistic(t){let n=new Set((Array.isArray(t)?t:[t]).map(String).filter(Boolean));if(!n.size)return[];let s=this.history.filter(r=>n.has(String(r.historyId||"")));return s.forEach(r=>{let i=String(r.historyId||"");ys(i)?r.mutationId?this.hiddenHistoryMutationIds.add(String(r.mutationId)):this.hiddenHistorySemanticKeys.add(D(r)):this.hiddenHistoryIds.add(i)}),this.history=this.history.filter(r=>!n.has(String(r.historyId||""))),this.persist(),this.persistHistoryDeletionState(),this.emitChange(),queueMicrotask(()=>this.syncHistoryDeletes()),s}async syncHistoryDeletes(){if(this.historyDeleteSyncing||!this.hiddenHistoryIds.size||typeof navigator<"u"&&navigator.onLine===!1||typeof this.source.deleteHistory!="function")return;this.historyDeleteSyncing=!0;let t=[...this.hiddenHistoryIds];try{await this.source.deleteHistory(t),t.forEach(n=>this.hiddenHistoryIds.delete(n)),this.persistHistoryDeletionState()}catch{}finally{this.historyDeleteSyncing=!1}}rollback(t,n){let s=this.outbox.slice(1).filter(r=>r.targetId===t.targetId);if(t.kind==="create"&&s.length){let r=new Set(s.map(i=>i.id));this.outbox=this.outbox.filter(i=>!r.has(i.id))}if(t.kind==="update"&&s.length){this.outbox=this.outbox.filter(r=>r.id!==t.id),this.persist(),this.emitChange();return}super.rollback(t,n),this.emitChange()}async retryPendingNow(){return this.syncNow({manual:!0})}async syncNow({manual:t=!1}={}){if(this.syncing)return{status:"busy",remaining:this.outbox.length};if(!this.outbox.length)return this.syncHistoryDeletes(),{status:"empty",remaining:0};if(typeof navigator<"u"&&navigator.onLine===!1)return{status:"offline",remaining:this.outbox.length};this.syncing=!0,clearTimeout(this.retryTimer);let n=0,s="done",r="";try{for(;this.outbox.length;){let i=this.outbox[0];if(i.needsReview&&!t){s="review",r=i.lastError||"Google\u5074\u306B\u91CD\u8907\u306E\u53EF\u80FD\u6027\u304C\u3042\u308B\u305F\u3081\u3001\u81EA\u52D5\u518D\u9001\u3092\u505C\u6B62\u3057\u3066\u3044\u307E\u3059\u3002";break}if(!t&&i.nextAttemptAt&&i.nextAttemptAt>this.now()){let o=Math.max(50,i.nextAttemptAt-this.now());clearTimeout(this.retryTimer),this.retryTimer=setTimeout(()=>this.syncNow(),o),s="waiting";break}try{if(i.kind==="create"&&(t||Number(i.attempts||0)>0||i.needsReview)){let o=String(i.input?.startAt||"").slice(0,10);if(!/^\d{4}-\d{2}-\d{2}$/.test(o))throw new Error("\u672A\u540C\u671F\u4E88\u7D04\u306E\u65E5\u4ED8\u3092\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002");if((await this.source.listEvents(o,o)).filter(c=>(String(c.trainerId||"")===String(i.input?.trainerId||"")||!c.trainerId&&String(c.customerName||"").replace(/様+$/,"").trim()===String(i.input?.customerName||"").replace(/様+$/,"").trim())&&String(c.startAt||"")<String(i.input?.endAt||"")&&String(i.input?.startAt||"")<String(c.endAt||"")).length){i.needsReview=!0,i.lastError="Google\u306B\u540C\u3058\u62C5\u5F53\u8005\u30FB\u6642\u9593\u5E2F\u306E\u5225ID\u306E\u4E88\u7D04\u304C\u3042\u308A\u307E\u3059\u3002\u4E8C\u91CD\u767B\u9332\u3092\u907F\u3051\u308B\u305F\u3081\u9001\u4FE1\u3092\u6B62\u3081\u307E\u3057\u305F\u3002",i.lastAttemptAt=this.now(),this.persist(),this.emitChange(),s="review",r=i.lastError;break}i.needsReview=!1}t&&(i.nextAttemptAt=0,this.persist()),await this.syncOperation(i),this.outbox.shift(),n+=1,this.persist(),this.emitChange()}catch(o){if(i.lastError=String(o?.message||"Google\u3078\u306E\u540C\u671F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002"),i.lastAttemptAt=this.now(),o?.retryable!==!1){this.scheduleRetry(i,o),this.emitChange(),s="retrying",r=i.lastError;break}this.rollback(i,o),s="rejected",r=String(o?.message||"Google\u3078\u306E\u540C\u671F\u304C\u62D2\u5426\u3055\u308C\u307E\u3057\u305F\u3002")}}}finally{this.syncing=!1,this.emitChange()}return this.syncHistoryDeletes(),!this.outbox.length&&(this.hiddenHistoryMutationIds.size||this.hiddenHistorySemanticKeys.size)&&this.refreshHistory().catch(()=>{}),{status:s,succeeded:n,remaining:this.outbox.length,reason:r}}};var Jt=50,ws="Google\u30AB\u30EC\u30F3\u30C0\u30FC\u76F4\u63A5\u64CD\u4F5C";function en(e,t){try{let n=JSON.parse(e?.getItem(t)||"[]");return new Set(Array.isArray(n)?n.map(String):[])}catch{return new Set}}function nn(e,t,n){try{e?.setItem(t,JSON.stringify([...n]))}catch{}}function rn(e){let t=String(e||"");if(!t)return"";let n=NaN;if(/Z$/.test(t))n=Date.parse(t);else{let s=t.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);s&&(n=Date.parse(`${s[1]}-${s[2]}-${s[3]}T${s[4]}:${s[5]}:00+09:00`))}return Number.isFinite(n)?String(Math.floor(n/6e4)):t.slice(0,16)}function et(e){return[e?.action||"",e?.customerName||"",e?.startAt||"",e?.endAt||"",rn(e?.timestamp)].join("|")}function sn(e){let t=rn(e?.timestamp);return/^\d+$/.test(t)?Number(t):0}function jt(e){let t=String(e?.historyId||"");return!!(t&&!t.startsWith("local:")&&!t.startsWith("local-legacy:"))}function Xt(e,t,n=()=>!1){let s=[...Array.isArray(e)?e:[],...Array.isArray(t)?t:[]],r=new Set,i=new Set,o=new Set,a=[];return s.forEach(d=>{if(!d||n(d))return;let c=String(d.mutationId||""),u=String(d.historyId||""),h=et(d);c&&r.has(c)||u&&i.has(u)||h&&o.has(h)||(c&&r.add(c),u&&i.add(u),h&&o.add(h),a.push(d))}),a.sort((d,c)=>sn(c)-sn(d)).slice(0,Jt)}var St=class extends wt{constructor(t,n={}){super(t,n),this.historyPendingDeleteIdsKey=`${this.storageKey}:history-pending-delete-ids-v2`,this.historyHiddenLegacyKeysKey=`${this.storageKey}:history-hidden-legacy-ops-v2`,this.historyMigrationKey=`${this.storageKey}:history-migration-v2`,this.pendingHistoryDeleteIds=en(this.storage,this.historyPendingDeleteIdsKey),this.hiddenHistoryLegacyKeys=en(this.storage,this.historyHiddenLegacyKeysKey),this.hiddenHistoryIds.forEach(s=>this.pendingHistoryDeleteIds.add(s)),this.migrateHistoryV2(),this.persistHistoryV2State(),queueMicrotask(()=>this.syncHistoryDeletes())}persistHistoryV2State(){this.persistHistoryDeletionState(),nn(this.storage,this.historyPendingDeleteIdsKey,this.pendingHistoryDeleteIds),nn(this.storage,this.historyHiddenLegacyKeysKey,this.hiddenHistoryLegacyKeys)}migrateHistoryV2(){if(this.storage?.getItem(this.historyMigrationKey)==="done")return;let t=this.history.filter(s=>jt(s)),n=this.history.filter(s=>!jt(s));this.history=Xt(t,n,s=>this.isHistoryHidden(s)),this.persist();try{this.storage?.setItem(this.historyMigrationKey,"done")}catch{}}isHistoryHidden(t){let n=String(t?.historyId||""),s=String(t?.mutationId||"");return!!(n&&this.hiddenHistoryIds.has(n)||s&&this.hiddenHistoryMutationIds.has(s)||this.hiddenHistorySemanticKeys.has(D(t))||this.hiddenHistoryLegacyKeys.has(et(t)))}hideHistoryEntry(t,{queueServerDelete:n=!0}={}){if(!t)return;let s=String(t.historyId||""),r=String(t.mutationId||""),i=et(t);s&&jt(t)&&(this.hiddenHistoryIds.add(s),n&&this.pendingHistoryDeleteIds.add(s)),r&&this.hiddenHistoryMutationIds.add(r),i&&this.hiddenHistoryLegacyKeys.add(i),this.hiddenHistorySemanticKeys.add(D(t))}isLegacyRecurringAudit(t){if(t?.source!==ws||t?.action!=="\u5909\u66F4")return!1;let n=String(t?.id||"");return!!(n&&this.knownRecurringSeriesIds.has(n))}purgeKnownRecurringHistory(){let t=!1;this.history.forEach(n=>{this.isLegacyRecurringAudit(n)&&(this.hideHistoryEntry(n),t=!0)}),t&&(this.history=this.history.filter(n=>!this.isLegacyRecurringAudit(n)),this.persist(),this.persistHistoryV2State(),this.emitChange(),queueMicrotask(()=>this.syncHistoryDeletes()))}async refreshOneRange(t,n){let s=await super.refreshOneRange(t,n),r=!1;return s.forEach(i=>{if(!i?.isRecurring)return;let o=String(i.calendarEventId||i.id||"");!o||this.knownRecurringSeriesIds.has(o)||(this.knownRecurringSeriesIds.add(o),r=!0)}),r&&this.purgeKnownRecurringHistory(),s}async refreshHistory(){let t=await this.source.listHistory(Jt),n=[];t.forEach(r=>{if(this.isLegacyRecurringAudit(r)||this.isHistoryHidden(r)){this.hideHistoryEntry(r);return}n.push(r)});let s=this.history.filter(r=>r.localOnly&&!this.isHistoryHidden(r));return this.history=Xt(n,s,r=>this.isHistoryHidden(r)),this.persist(),this.persistHistoryV2State(),this.emitChange(),queueMicrotask(()=>this.syncHistoryDeletes()),this.history}deleteHistoryOptimistic(t){let n=new Set((Array.isArray(t)?t:[t]).map(String).filter(Boolean));if(!n.size)return[];let s=this.history.filter(r=>n.has(String(r.historyId||"")));return s.forEach(r=>this.hideHistoryEntry(r)),this.history=this.history.filter(r=>!n.has(String(r.historyId||""))),this.persist(),this.persistHistoryV2State(),this.emitChange(),queueMicrotask(()=>this.syncHistoryDeletes()),s}promoteMutationHistory(t,n){let s=String(t||"");if(!s)return;let r=this.history.find(a=>String(a.mutationId||"")===s);if(this.hiddenHistoryMutationIds.has(s)||r&&this.isHistoryHidden(r)){n&&this.hideHistoryEntry({...n,mutationId:n.mutationId||s}),this.history=this.history.filter(a=>String(a.mutationId||"")!==s),this.persist(),this.persistHistoryV2State(),queueMicrotask(()=>this.syncHistoryDeletes());return}if(!n)return;let i={...n,mutationId:n.mutationId||s,localOnly:!1},o=et(i);this.history=this.history.filter(a=>String(a.mutationId||"")!==s&&et(a)!==o),this.history=Xt([i],this.history,a=>this.isHistoryHidden(a)),this.persist()}async syncHistoryDeletes(){if(this.historyDeleteSyncing||!this.pendingHistoryDeleteIds.size||typeof navigator<"u"&&navigator.onLine===!1||typeof this.source.deleteHistory!="function"&&typeof this.source.deleteHistoryResult!="function")return;this.historyDeleteSyncing=!0;let t=[...this.pendingHistoryDeleteIds].slice(0,Jt);try{let n=[];if(typeof this.source.deleteHistoryResult=="function"){let s=await this.source.deleteHistoryResult(t);n=s?.acknowledged||s?.deleted||[]}else n=await this.source.deleteHistory(t);n.map(String).forEach(s=>this.pendingHistoryDeleteIds.delete(s)),this.persistHistoryV2State()}catch{}finally{this.historyDeleteSyncing=!1}}async syncOperation(t){if(t.kind==="create"){let n=typeof this.source.createEventWithHistory=="function"?await this.source.createEventWithHistory(t.input,{mutationId:t.id}):{event:await this.source.createEvent(t.input,{mutationId:t.id}),history:null},s=n.event,r=t.targetId,i=this.outbox.slice(1).filter(a=>a.targetId===r);this.rewriteTargetId(r,s.id);let o=this.getEventCached(r);this.removeRecord(r),i.some(a=>a.kind==="delete")||this.upsertRecord(i.length&&o?{...o,id:s.id,syncState:"pending",source:"local-first"}:{...s,syncState:void 0}),this.promoteMutationHistory(t.id,n.history);return}if(t.kind==="update"){let n=typeof this.source.updateEventWithHistory=="function"?await this.source.updateEventWithHistory(t.targetId,t.input,{mutationId:t.id}):{event:await this.source.updateEvent(t.targetId,t.input,{mutationId:t.id}),history:null};this.outbox.slice(1).some(r=>r.targetId===t.targetId)||this.upsertRecord({...n.event,syncState:void 0}),this.promoteMutationHistory(t.id,n.history);return}if(t.kind==="delete"){let n=typeof this.source.deleteEventWithHistory=="function"?await this.source.deleteEventWithHistory(t.targetId,{mutationId:t.id}):(await this.source.deleteEvent(t.targetId,{mutationId:t.id}),{history:null});this.promoteMutationHistory(t.id,n.history)}}};function Ss(e,t){let n=Date.parse(`${e}T00:00:00Z`),s=Date.parse(`${t}T00:00:00Z`);return!Number.isFinite(n)||!Number.isFinite(s)?0:Math.round((s-n)/864e5)}function _s(e,{windowRef:t=globalThis.window,timeout:n=1200,fallbackDelay:s=350}={}){if(typeof t?.requestIdleCallback=="function"){let i=t.requestIdleCallback(e,{timeout:n});return()=>t.cancelIdleCallback?.(i)}let r=globalThis.setTimeout(e,s);return()=>globalThis.clearTimeout(r)}function on(e,{windowRef:t=globalThis.window}={}){let n=!1,s=null,r=!1,i=(o,a={})=>_s(o,{windowRef:t,...a});return new Proxy(e,{get(o,a,d){if(a==="refreshEvents")return(u,h)=>Ss(u,h)>90?(r||(r=!0,i(()=>{r=!1,o.refreshEvents(u,h).catch(()=>{})},{timeout:900,fallbackDelay:250})),Promise.resolve(o.getCachedEvents(u,h)?.events||[])):o.refreshEvents(u,h);if(a==="refreshHistory")return(...u)=>{let h=/^#\/history(?:$|[/?])/.test(String(t?.location?.hash||""));return!n&&!h?(n=!0,s=i(()=>{s=null,o.refreshHistory(...u).catch(()=>{})},{timeout:1600,fallbackDelay:700}),Promise.resolve(o.getCachedHistory?.()||[])):(s&&(s(),s=null),o.refreshHistory(...u))};let c=Reflect.get(o,a,d);return typeof c=="function"?c.bind(o):c}})}function an(){return window.location.protocol==="file:"&&!window.TAMAFIT_USE_LIVE_CALENDAR?new gt(new ft,{storageKey:"tamafit_staff_calendar_mock_cache_v1"}):on(new St(new K,{storageKey:"tamafit_staff_calendar_local_first_v1"}))}function l(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}function w(e){return l(e)}var cn="tamafit_staff_calendar_local_first_v1",Is=36,hn={tamai:"\u7389\u4E95",obayashi:"\u5927\u6797"},p={phase:"idle",checkedAt:0,fingerprint:"",results:[],checkedCount:0,error:""},nt=null;function Zt(e){let t=String(e?.startAt||"").slice(0,10);return/^\d{4}-\d{2}-\d{2}$/.test(t)?t:""}function Es(e){if(!e)throw new Error("\u3053\u306E\u7AEF\u672B\u306E\u4FDD\u5B58\u9818\u57DF\u3092\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3002");let t=n=>{let s=e.getItem(n);if(s===null)return[];let r=JSON.parse(s);if(!Array.isArray(r))throw new Error("\u7AEF\u672B\u306E\u4E88\u7D04\u30C7\u30FC\u30BF\u5F62\u5F0F\u3092\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002");return r};return{records:t(cn+":records"),outbox:t(cn+":outbox")}}function _t(e){return JSON.stringify([e.records,e.outbox])}function As(e){let t=[...new Set(e.map(Zt).filter(Boolean).map(s=>s.slice(0,7)))].sort();if(t.length>Is)throw new Error("\u7AEF\u672B\u306E\u4E88\u7D04\u671F\u9593\u304C\u5E83\u3059\u304E\u307E\u3059\u3002\u7167\u5408\u7BC4\u56F2\u306E\u5206\u5272\u304C\u5FC5\u8981\u3067\u3059\u3002");let n=[];for(let s of t){let r=n.at(-1),i=r?new Date(Date.UTC(+r.last.slice(0,4),+r.last.slice(5,7),1)).toISOString().slice(0,7):"";r&&s===i&&r.count<3?(r.last=s,r.count+=1):n.push({first:s,last:s,count:1})}return n.map(({first:s,last:r})=>({startDate:s+"-01",endDate:new Date(Date.UTC(+r.slice(0,4),+r.slice(5,7),0)).toISOString().slice(0,10)}))}function ks(e){return String(e||"").normalize("NFKC").replace(/[\s\u3000]/g,"").replace(/様+$/u,"")}function $s(e){return[String(e.startAt||""),String(e.endAt||""),String(e.trainerId||"")].join("|")}function dn(e){return[$s(e),ks(e.customerName),String(e.type||"")].join("|")}function xs(e,t){let n=new Map(t.map(i=>[String(i.id),i])),s=new Set(e.outbox.map(i=>String(i?.targetId||""))),r=[];for(let i of e.records){if(!Zt(i)||!i?.id)continue;let o=n.get(String(i.id)),a=s.has(String(i.id))||i.syncState==="pending"||String(i.id).startsWith("local:");if(o)dn(i)!==dn(o)&&r.push({kind:"different",local:i,remote:o,pending:a});else{let d=t.filter(c=>String(c.id)!==String(i.id)&&String(c.trainerId||"")===String(i.trainerId||"")&&String(c.startAt||"")<String(i.endAt||"")&&String(i.startAt||"")<String(c.endAt||""));r.push({kind:"missing",local:i,remote:null,pending:a,overlaps:d})}}return r.sort((i,o)=>String(i.local.startAt).localeCompare(String(o.local.startAt)))}function Qt(){return Es(globalThis.localStorage)}function Ts(e){return e.map(({kind:t,local:n,remote:s,pending:r,overlaps:i})=>{let o=String(n.startAt||""),a=String(n.endAt||""),d=hn[n.trainerId]||"\u62C5\u5F53\u672A\u6307\u5B9A",c=t==="missing"?"Google\u306B\u540C\u3058ID\u306E\u4E88\u7D04\u306A\u3057":"Google\u3068\u5185\u5BB9\u304C\u4E0D\u4E00\u81F4",u=s?`<p class="booking-audit__remote">Google\u5074\uFF1A${l(s.customerName||"\u540D\u524D\u306A\u3057")} / ${l(String(s.startAt||"").slice(11,16))}\u301C${l(String(s.endAt||"").slice(11,16))}</p>`:"",h=t==="missing"&&i?.length?`<p class="booking-audit__warning">Google\u5074\u306E\u540C\u6642\u9593\u5E2F\u306B\u5225ID\u306E\u4E88\u7D04\u3042\u308A\uFF1A${i.slice(0,3).map(g=>`${l(g.customerName||"\u540D\u524D\u306A\u3057")}\uFF08${l(String(g.startAt||"").slice(11,16))}\u301C${l(String(g.endAt||"").slice(11,16))}\uFF09`).join("\u3001")}\u3002\u4E8C\u91CD\u767B\u9332\u306B\u6CE8\u610F\u3057\u3066\u304F\u3060\u3055\u3044\u3002</p>`:"";return`<li class="booking-audit__item">
      <div><strong>${l(o.slice(0,10).replaceAll("-","/"))} ${l(o.slice(11,16))}\u301C${l(a.slice(11,16))}</strong>
      <span class="booking-audit__label">${c}</span></div>
      <div>${l(n.customerName||"\u540D\u524D\u306A\u3057")} / ${l(d)}${r?' <strong class="booking-audit__pending">\uFF3B\u7AEF\u672B\u5185\u306E\u672A\u540C\u671F\u51E6\u7406\u3042\u308A\uFF3D</strong>':""}</div>
      ${u}
      ${h}
    </li>`}).join("")}var Ds=new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",dateStyle:"short",timeStyle:"short"});function ln(e){if(!e)return"\u4E88\u7D04\u60C5\u5831\u306A\u3057";let t=String(e.startAt||""),n=String(e.endAt||""),s=Zt(e).replaceAll("-","/"),r=s?`${s} ${t.slice(11,16)}`:"\u65E5\u6642\u4E0D\u660E",i=n.slice(11,16)?`\u301C${n.slice(11,16)}`:"",o=hn[e.trainerId]||"\u62C5\u5F53\u672A\u6307\u5B9A";return`<strong>${l(r+i)}</strong><br>${l(e.customerName||"\u540D\u524D\u306A\u3057")} / ${l(o)}`}function Hs(e){return e.map((t,n)=>{let s=t||{},r={create:"\u65B0\u898F\u4E88\u7D04",update:"\u4E88\u7D04\u5909\u66F4",delete:"\u4E88\u7D04\u524A\u9664"}[s.kind],i=s.kind==="update"&&s.input?{...s.before,...s.input}:s.input,o=s.needsReview?"\u8981\u78BA\u8A8D\uFF08\u81EA\u52D5\u518D\u9001\u505C\u6B62\uFF09":s.attempts>0?"\u518D\u9001\u5F85\u3061":"Google\u53CD\u6620\u672A\u78BA\u8A8D",a=s.lastAttemptAt?new Date(s.lastAttemptAt):null;return`<li class="booking-audit__item">
      <strong>${n+1}. ${l(r||"\u64CD\u4F5C\u4E0D\u660E")}</strong>\u3000${o}
      ${s.kind==="update"&&s.before?`<p>\u5909\u66F4\u524D\u3000${ln(s.before)}</p>`:""}
      <p>${s.kind==="update"?"\u5909\u66F4\u5F8C\u3000":""}${ln(s.kind==="delete"?s.before:i)}</p>
      ${a&&Number.isFinite(a.getTime())?`<p class="booking-audit__muted">\u6700\u7D42\u8A66\u884C\uFF1A${Ds.format(a)}</p>`:""}
      ${s.lastError?`<p class="booking-audit__pending">\u30A8\u30E9\u30FC\uFF1A${l(s.lastError)}</p>`:""}
    </li>`}).join("")}var un=`<style>
.booking-audit{margin:24px 0 16px;padding:16px;border:1px solid #d2ded6;border-radius:14px;background:#f7faf8;color:#22352a;font-size:13px;line-height:1.65}
.booking-audit h2{font-size:16px;margin:0 0 5px}
.booking-audit p{margin:5px 0}
.booking-audit__muted{color:#5e6f65}
.booking-audit__button{margin:11px 0 4px;padding:9px 16px;min-height:42px;border:1px solid #17814a;border-radius:8px;background:#fff;color:#086039;font-size:14px;font-weight:750}
.booking-audit__button:disabled{opacity:.6}
.booking-audit__operations summary{cursor:pointer;padding:12px 0;min-height:44px;box-sizing:border-box}
.booking-audit__operations summary span{font-size:13px;text-decoration:underline}
.booking-audit__operations[open] .show-details,.booking-audit__operations:not([open]) .hide-details{display:none}
.booking-audit__list{list-style:none;margin:10px 0;padding:0;display:grid;gap:8px}
.booking-audit__item{padding:10px;background:white;border:1px solid #e3d4ad;border-left:4px solid #ca8d2c;border-radius:8px;overflow-wrap:anywhere}
.booking-audit__item strong{font-weight:750}
.booking-audit__label{margin-left:8px;color:#926315;font-weight:800}
.booking-audit__pending{color:#9c3c2f;font-size:12px}
.booking-audit__remote{color:#7e4b13}
.booking-audit__warning{padding:9px 11px;border-radius:8px;background:#fff1df;color:#7b391c}
.booking-audit__error{padding:9px 11px;border-radius:8px;background:#fff0f0;color:#8b2525}
.booking-audit__success{font-weight:750;color:#0e6e41}
</style>`;function mn({syncState:e={},expanded:t=!1}={}){let n;try{n=Qt()}catch(o){return`<section class="booking-audit" data-booking-audit>${un}<h2>\u7AEF\u672B\u3068Google\u306E\u4E88\u7D04\u7167\u5408\uFF08\u8A66\u9A13\u6A5F\u80FD\uFF09</h2><p class="booking-audit__error">${l(o.message||"\u7AEF\u672B\u306E\u4FDD\u5B58\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3002")}</p></section>`}let s=p.checkedAt&&p.fingerprint!==_t(n),r=p.phase==="checking"?'<p role="status">Google\u30AB\u30EC\u30F3\u30C0\u30FC\u3068\u7167\u5408\u3057\u3066\u3044\u307E\u3059\u2026</p>':p.phase==="error"?`<p class="booking-audit__error" role="alert">\u7167\u5408\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF1A${l(p.error)}\u3002\u4E88\u7D04\u304C\u306A\u3044\u3068\u3044\u3046\u610F\u5473\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002</p>`:p.checkedAt&&s?'<p class="booking-audit__warning">\u7167\u5408\u5F8C\u306B\u7AEF\u672B\u306E\u4E88\u7D04\u30C7\u30FC\u30BF\u304C\u5909\u308F\u308A\u307E\u3057\u305F\u3002\u518D\u7167\u5408\u3057\u3066\u304F\u3060\u3055\u3044\u3002</p>':p.checkedAt&&p.results.length?`<p class="booking-audit__warning" role="status">\u8981\u78BA\u8A8D\uFF1A\u30A2\u30D7\u30EA\u5074\u3068Google\u5074\u3067 ${p.results.length} \u4EF6\u306E\u5DEE\u304C\u3042\u308A\u307E\u3059\u3002</p><ul class="booking-audit__list">${Ts(p.results)}</ul>`:p.checkedAt?`<p class="booking-audit__success" role="status">\u7167\u5408\u3057\u305F\u7AEF\u672B\u4FDD\u5B58\u306E\u4E88\u7D04 ${p.checkedCount} \u4EF6\u306B\u5DEE\u5206\u306F\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002</p>`:"<p>\u307E\u3060\u7167\u5408\u3057\u3066\u3044\u307E\u305B\u3093\u3002</p>",i=p.checkedAt?new Date(p.checkedAt).toLocaleString("ja-JP",{timeZone:"Asia/Tokyo"}):"";return`<section class="booking-audit" data-booking-audit aria-label="Google\u3068\u306E\u4E88\u7D04\u7167\u5408">
    ${un}
    <h2>\u7AEF\u672B\u3068Google\u306E\u4E88\u7D04\u7167\u5408\uFF08\u8A66\u9A13\u6A5F\u80FD\uFF09</h2>
    <p class="booking-audit__muted">\u3053\u306E\u30B9\u30DE\u30DB\u306B\u4FDD\u5B58\u3055\u308C\u3066\u3044\u308B\u4E88\u7D04 ${n.records.length} \u4EF6\u3092Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306E\u5B9F\u30C7\u30FC\u30BF\u3068\u6BD4\u8F03\u3057\u307E\u3059\u3002\u4ED6\u306E\u30B9\u30BF\u30C3\u30D5\u306E\u30B9\u30DE\u30DB\u3082\u3001\u305D\u308C\u305E\u308C\u7167\u5408\u3057\u3066\u304F\u3060\u3055\u3044\u3002</p>
    <button class="booking-audit__button" type="button" data-action="run-booking-audit" ${p.phase==="checking"?"disabled":""}>Google\u3068\u7167\u5408\u3059\u308B</button>
    ${n.outbox.length?`<div class="booking-audit__warning" role="status">
      <details class="booking-audit__operations" ${t?"open":""}>
        <summary><strong>\u3053\u306E\u7AEF\u672B\u306E\u672A\u540C\u671F\u64CD\u4F5C\uFF1A${n.outbox.length}\u4EF6</strong> <span class="show-details">\u8A73\u7D30\u3092\u898B\u308B</span><span class="hide-details">\u9589\u3058\u308B</span></summary>
        <ol class="booking-audit__list">${Hs(n.outbox)}</ol>
      </details>
      <p>${l(n.outbox[0]?.lastError||"Google\u3078\u306E\u53CD\u6620\u3092\u78BA\u8A8D\u3067\u304D\u3066\u3044\u306A\u3044\u64CD\u4F5C\u304C\u3042\u308A\u307E\u3059\u3002")}</p>
      <button class="booking-audit__button" type="button" data-action="retry-booking-sync" ${e.busy?"disabled":""}>${e.busy?"\u9001\u4FE1\u3092\u78BA\u8A8D\u4E2D\u2026":"\u672A\u540C\u671F\u4E88\u7D04\u3092Google\u3078\u540C\u671F"}</button>
      <p class="booking-audit__muted">\u5148\u982D\u304B\u3089\u9806\u756A\u306B\u518D\u9001\u3057\u307E\u3059\u3002Google\u306B\u540C\u3058\u62C5\u5F53\u8005\u30FB\u6642\u9593\u5E2F\u306E\u4E88\u7D04\u304C\u3042\u308B\u5834\u5408\u306F\u5B89\u5168\u306E\u305F\u3081\u505C\u6B62\u3057\u307E\u3059\u3002</p>
    </div>`:'<p class="booking-audit__success">\u3053\u306E\u7AEF\u672B\u306E\u672A\u540C\u671F\u64CD\u4F5C\uFF1A0\u4EF6</p>'}
    ${e.message?`<p class="${e.warning?"booking-audit__warning":"booking-audit__success"}" role="status">${l(e.message)}</p>`:""}
    ${i?`<p class="booking-audit__muted">\u524D\u56DE\u7167\u5408\uFF1A${l(i)}\uFF08Google\u5074\u306F\u6700\u5927\u7D0420\u79D2\u306E\u30AD\u30E3\u30C3\u30B7\u30E5\u304C\u3042\u308A\u5F97\u307E\u3059\uFF09</p>`:""}
    ${r}
    <p class="booking-audit__muted">\u300CGoogle\u3068\u7167\u5408\u3059\u308B\u300D\u306F\u8AAD\u307F\u53D6\u308A\u5C02\u7528\u3067\u3059\u3002\u300C\u672A\u540C\u671F\u4E88\u7D04\u3092Google\u3078\u540C\u671F\u300D\u3060\u3051\u304C\u4E88\u7D04\u3092\u518D\u9001\u3057\u307E\u3059\u3002</p>
    ${p.results.some(o=>o.pending)&&!s&&p.phase!=="error"?'<p class="booking-audit__warning">\u672A\u540C\u671F\u4E88\u7D04\u3092\u5165\u308C\u76F4\u3059\u3068\u3001\u5F8C\u306E\u81EA\u52D5\u518D\u9001\u3067\u4E8C\u91CD\u4E88\u7D04\u306B\u306A\u308B\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002\u518D\u767B\u9332\u3059\u308B\u524D\u306B\u540C\u671F\u72B6\u614B\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002</p>':""}
  </section>`}async function fn(e){if(nt)return nt;let t;try{t=Qt()}catch(n){p={...p,phase:"error",error:n.message||"\u7AEF\u672B\u306E\u4FDD\u5B58\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3002"},e();return}return p={...p,phase:"checking",error:"",results:[]},e(),nt=(async()=>{try{let n=As(t.records),s=new K,r=await Promise.all(n.map(({startDate:a,endDate:d})=>s.listEvents(a,d))),i=Qt();if(_t(t)!==_t(i))throw new Error("\u7167\u5408\u4E2D\u306B\u7AEF\u672B\u306E\u4E88\u7D04\u5185\u5BB9\u304C\u5909\u308F\u308A\u307E\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u7167\u5408\u3057\u3066\u304F\u3060\u3055\u3044\u3002");let o=r.flat();p={phase:"done",results:xs(t,o),checkedCount:t.records.length,checkedAt:Date.now(),fingerprint:_t(t),error:""}}catch(n){p={...p,phase:"error",error:n.message||"\u901A\u4FE1\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002"}}finally{nt=null,e()}})(),nt}function A(e,{title:t=Me,subtitle:n="\u30B9\u30BF\u30C3\u30D5\u30AB\u30EC\u30F3\u30C0\u30FC",backAction:s="",showAdd:r=!0,isRefreshing:i=!1}={}){let o=E();return`
    <div class="app-shell">
      <header class="app-header">
        <div class="app-header__inner">
          ${s?`
            <button class="icon-button" type="button" data-action="${s}" aria-label="\u524D\u306E\u753B\u9762\u3078\u623B\u308B">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <div class="app-header__copy">
              <span>${n}</span>
              <strong>${t}</strong>
            </div>
          `:`
            <button class="header-home" type="button" data-action="go-home" aria-label="\u30DB\u30FC\u30E0\u306B\u623B\u308B">
              <span class="brand-mark" aria-hidden="true">T</span>
              <span class="app-header__copy">
                <span>${n}</span>
                <strong>${t}</strong>
              </span>
            </button>
          `}
          ${i?'<span class="refresh-status" role="status"><i aria-hidden="true"></i>\u66F4\u65B0\u4E2D</span>':""}
          ${r?`
            <button class="header-add-button" type="button" data-action="new-booking" aria-label="\u4E88\u7D04\u3092\u8FFD\u52A0">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
            </button>
          `:'<span class="app-header__spacer" aria-hidden="true"></span>'}
        </div>
      </header>
      <main class="app-main">${e}</main>
      <footer class="app-footer">
        <button class="operator-setting" type="button" data-action="change-operator">
          <span>\u3053\u306E\u7AEF\u672B\u306E\u64CD\u4F5C\u8005</span>
          <strong>${o?.name||"\u672A\u8A2D\u5B9A"}</strong>
          <small>\u5909\u66F4</small>
        </button>
      </footer>
    </div>
  `}function te(e){return A(`
    <section class="state-panel">
      <span class="state-panel__icon" aria-hidden="true">!</span>
      <h2>\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F</h2>
      <p>${e}</p>
      <button class="button button--primary" type="button" data-action="reload">\u3082\u3046\u4E00\u5EA6\u8A66\u3059</button>
    </section>
  `)}function ee({event:e=null,defaultDate:t,defaultTrainerId:n="tamai"}){let s=!!e,r=e?Lt(e.startAt):{date:t,time:"10:00"},i=e?.type||"member",o=e?e.trainerId:n,a=He(Oe,Le,Re),d=`
    <section class="booking-form-view">
      <div class="form-heading">
        <p class="eyebrow">${s?"\u4E88\u7D04\u5185\u5BB9\u306E\u5909\u66F4":"\u65B0\u3057\u3044\u4E88\u7D04"}</p>
        <h1>${s?"\u4E88\u7D04\u3092\u7DE8\u96C6":"\u4E88\u7D04\u3092\u8FFD\u52A0"}</h1>
        <p>\u4FDD\u5B58\u3059\u308B\u3068\u3059\u3050\u753B\u9762\u306B\u53CD\u6620\u3055\u308C\u3001Google\u30AB\u30EC\u30F3\u30C0\u30FC\u3068\u306E\u540C\u671F\u306F\u88CF\u5074\u3067\u884C\u308F\u308C\u307E\u3059\u3002</p>
      </div>

      <form class="booking-form" id="bookingForm" data-event-id="${w(e?.id||"")}">
        <div class="field field--full">
          <label for="customerName">\u304A\u5BA2\u69D8\u540D\u30FB\u4E88\u5B9A\u540D</label>
          <input id="customerName" name="customerName" type="text" value="${w(e?.customerName||"")}" placeholder="\u4F8B\uFF1A\u5C71\u7530 \u82B1\u5B50" autocomplete="off" required>
          <small>\u4E88\u7D04\u30D6\u30ED\u30C3\u30AF\u30FB\u4EEE\u4E88\u7D04\u67A0\u30FB\u30A4\u30D9\u30F3\u30C8\u3067\u306F\u3001\u7528\u9014\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002</small>
        </div>

        <div class="field field--full">
          <label for="trainerId">\u62C5\u5F53\u30C8\u30EC\u30FC\u30CA\u30FC</label>
          <div class="select-wrap">
            <select id="trainerId" name="trainerId">
              <option value="" ${o===""?"selected":""}>\u6307\u5B9A\u306A\u3057\uFF08\u5171\u901A\u4E88\u5B9A\uFF09</option>
              ${_.map(c=>`<option value="${c.id}" ${o===c.id?"selected":""}>${l(c.name)}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="field">
          <label for="bookingDate">\u4E88\u7D04\u65E5</label>
          <input id="bookingDate" name="date" type="date" value="${w(r.date)}" required>
        </div>

        <div class="field">
          <label for="bookingTime">\u958B\u59CB\u6642\u9593</label>
          <div class="select-wrap">
            <select id="bookingTime" name="time" required>
              ${a.map(c=>`<option value="${c}" ${r.time===c?"selected":""}>${c}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="field">
          <label for="duration">\u6240\u8981\u6642\u9593</label>
          <div class="select-wrap">
            <select id="duration" name="duration" required>
              ${Ce.map(c=>`<option value="${c}" ${(e?.duration||60)===c?"selected":""}>${c}\u5206</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="field">
          <label for="bookingType">\u4E88\u7D04\u7A2E\u985E</label>
          <div class="select-wrap">
            <select id="bookingType" name="type" required>
              ${Q.map(c=>`<option value="${c.id}" ${i===c.id?"selected":""}>${l(c.name)}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="field field--full">
          <label for="notes">\u30E1\u30E2 <span>\u4EFB\u610F</span></label>
          <textarea id="notes" name="notes" rows="3" placeholder="\u5F53\u65E5\u306E\u6CE8\u610F\u70B9\u3084\u7533\u3057\u9001\u308A">${l(e?.notes||"")}</textarea>
        </div>

        <div class="form-message" id="formMessage" role="alert"></div>

        <div class="form-actions">
          ${s?`<button class="button button--danger" type="button" data-action="delete-booking" data-id="${w(e.id)}">\u4E88\u7D04\u3092\u524A\u9664</button>`:""}
          <button class="button button--primary ${s?"":"button--wide"}" type="submit">${s?"\u5909\u66F4\u3092\u4FDD\u5B58":"\u4E88\u7D04\u3059\u308B"}</button>
        </div>
      </form>
    </section>
  `;return A(d,{title:s?"\u4E88\u7D04\u3092\u7DE8\u96C6":"\u4E88\u7D04\u3092\u8FFD\u52A0",subtitle:"\u30B9\u30BF\u30C3\u30D5\u30AB\u30EC\u30F3\u30C0\u30FC",backAction:"back-from-form",showAdd:!1})}function Ms(e){let t=_.find(a=>a.id===e.trainerId),n=Ue(e.type),s=["member","trial","consultation"].includes(e.type),r=e.type==="trial"?"amber":t?.color||"neutral",i=!!e.isRecurring,o=i?'aria-disabled="true" title="\u7E70\u308A\u8FD4\u3057\u4E88\u5B9A\u306FGoogle\u30AB\u30EC\u30F3\u30C0\u30FC\u304B\u3089\u7DE8\u96C6\u3057\u3066\u304F\u3060\u3055\u3044"':`data-action="edit-booking" data-id="${e.id}"`;return`
    <button class="day-event day-event--${r}${i?" is-readonly":""}" type="button" ${o}>
      <span class="day-event__time">
        <strong>${e.startAt.slice(11,16)}</strong>
        <small>${e.endAt.slice(11,16)}</small>
      </span>
      <span class="day-event__line" aria-hidden="true"></span>
      <span class="day-event__content">
        <span class="day-event__badges">
          <small>${l(t?.name||"\u6307\u5B9A\u306A\u3057")}</small>
          <small>${l(n.name)}</small>
          ${i?"<small>\u5B9A\u671F</small>":""}
        </span>
        <strong>${l(s?`${e.customerName} \u69D8`:e.customerName)}</strong>
        <span>${e.duration}\u5206${e.notes?`\u30FB${l(e.notes)}`:""}</span>
      </span>
      ${i?'<span class="sync-badge" aria-label="Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306E\u7E70\u308A\u8FD4\u3057\u4E88\u5B9A">\u5B9A\u671F</span>':`<span class="day-event__manage" aria-label="\u30BF\u30C3\u30D7\u3057\u3066\u5909\u66F4\u307E\u305F\u306F\u524A\u9664">
            <span class="day-event__manage-edit">\u5909\u66F4</span>
            <span class="day-event__manage-separator">\u30FB</span>
            <span class="day-event__manage-delete">\u524A\u9664</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
          </span>`}
    </button>
  `}function pn(e,t){let n=m(e),s=`
    <section class="day-view">
      <div class="day-summary">
        <div>
          <p class="eyebrow">1\u65E5\u306E\u4E88\u7D04</p>
          <h1>${Ot(e)}</h1>
        </div>
        <span class="count-badge">${t.length}\u4EF6</span>
      </div>

      <div class="day-event-list">
        ${t.length?t.map(Ms).join(""):`
          <div class="empty-day">
            <span aria-hidden="true">\u2713</span>
            <h2>\u4E88\u7D04\u306F\u3042\u308A\u307E\u305B\u3093</h2>
            <p>\u3053\u306E\u65E5\u306F\u307E\u3060\u3059\u3079\u3066\u306E\u6642\u9593\u3092\u8ABF\u6574\u3067\u304D\u307E\u3059\u3002</p>
          </div>
        `}
      </div>

      <button class="button button--wide day-add-button day-standard-booking-button" type="button" data-action="new-booking" data-date="${n}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
        \u3053\u306E\u65E5\u306B\u4E88\u7D04\u3092\u8FFD\u52A0
      </button>
      <button class="button button--wide day-quick-booking-button" type="button" data-quick-booking data-date="${n}">
        <span class="day-quick-booking-button__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M13 2 5 14h7l-1 8 8-12h-7l1-8Z"/></svg>
        </span>
        <span class="day-quick-booking-button__copy">
          <strong>\u30AF\u30A4\u30C3\u30AF\u4E88\u7D04</strong>
          <small>\u65E5\u4ED8\u3068\u6642\u9593\u3060\u3051\u3067\u767B\u9332</small>
        </span>
        <svg class="day-quick-booking-button__arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
      </button>
    </section>
  `;return A(s,{title:"\u4E88\u7D04\u4E00\u89A7",subtitle:Ot(e),backAction:"back-to-calendar",showAdd:!1})}var gn=10;function It(e){return{\u4F5C\u6210:"\u65B0\u898F\u4E88\u7D04",\u5909\u66F4:"\u5185\u5BB9\u5909\u66F4",\u524A\u9664:"\u4E88\u7D04\u524A\u9664"}[e]||String(e||"\u64CD\u4F5C")}function ne(e){return{\u4F5C\u6210:"create",\u5909\u66F4:"update",\u524A\u9664:"delete"}[e]||"other"}function Ns(e){let t=String(e||"").match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);return t?{month:Number(t[2]),day:Number(t[3]),hour:t[4],minute:t[5]}:null}function Et(e){let t=String(e||"");if(!t)return"\u65E5\u6642\u4E0D\u660E";if(/Z$/.test(t)){let s=new Date(t);if(!Number.isNaN(s.getTime()))return new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}).format(s)}let n=Ns(t);return n?`${n.month}/${n.day} ${n.hour}:${n.minute}`:t.slice(0,16)}function Cs(e){let t=Et(e),n=t.match(/(\d{1,2}:\d{2})$/);return n?n[1]:t}function At(e,t=gn){let n=(Array.isArray(e)?e:[]).slice(0,t),s=n.length?n.map(r=>`
        <div class="recent-history__row">
          <time>${l(Cs(r.timestamp))}</time>
          <strong title="${w(r.customerName||"\u540D\u79F0\u306A\u3057")}">${l(r.customerName||"\u540D\u79F0\u306A\u3057")}</strong>
          <span>${l(It(r.action))}</span>
        </div>
      `).join(""):'<p class="recent-history__empty">\u64CD\u4F5C\u5C65\u6B74\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093</p>';return`
    <section class="recent-history" aria-label="\u6700\u8FD1\u306E\u64CD\u4F5C\u30ED\u30B0">
      <div class="recent-history__heading">
        <strong>\u6700\u8FD1\u306E\u64CD\u4F5C\u30ED\u30B0</strong>
        <span>${gn}\u4EF6</span>
      </div>
      <div class="recent-history__list">${s}</div>
      <button class="recent-history__more" type="button" data-action="open-history">
        \u5C65\u6B74\u3092\u3059\u3079\u3066\u898B\u308B
        <span aria-hidden="true">\u203A</span>
      </button>
    </section>
  `}function Os(e){let t=String(e.startAt||"").replace("T"," ").slice(0,16),n=String(e.endAt||"").slice(11,16);return`${t}\u301C${n}`}function Ls(e){let t=String(e.historyId||""),n=!!t;return`
    <article class="history-entry history-entry--${ne(e.action)} is-organizing-row" data-history-entry="${w(t)}">
      <label class="history-entry__organize-row">
        ${n?`
          <span class="history-entry__select" aria-label="\u3053\u306E\u5C65\u6B74\u3092\u9078\u629E">
            <input type="checkbox" data-history-select value="${w(t)}">
            <span aria-hidden="true"></span>
          </span>
        `:'<span class="history-entry__select-placeholder" aria-hidden="true"></span>'}
        <time>${l(Et(e.timestamp))}</time>
        <strong title="${w(e.customerName||"\u540D\u79F0\u306A\u3057")}">${l(e.customerName||"\u540D\u79F0\u306A\u3057")}</strong>
        <span>${l(It(e.action))}</span>
      </label>
    </article>
  `}function Rs(e,{organizing:t=!1}={}){if(t)return Ls(e);let n=String(e.historyId||""),s=!!n;return`
    <details class="history-entry history-entry--${ne(e.action)}" data-history-entry="${w(n)}">
      <summary class="history-entry__summary">
        <time>${l(Et(e.timestamp))}</time>
        <strong title="${w(e.customerName||"\u540D\u79F0\u306A\u3057")}">${l(e.customerName||"\u540D\u79F0\u306A\u3057")}</strong>
        <span>${l(It(e.action))}</span>
        <i aria-hidden="true">\u203A</i>
      </summary>
      <div class="history-entry__details">
        <div class="history-entry__details-line">
          <span>\u4E88\u7D04</span>
          <strong>${l(Os(e))}</strong>
        </div>
        <div class="history-entry__details-line">
          <span>\u64CD\u4F5C</span>
          <strong>${l(e.source||"\u4E0D\u660E")}</strong>
        </div>
        <div class="history-entry__details-line">
          <span>\u62C5\u5F53</span>
          <strong>${l(e.trainerName||"\u6307\u5B9A\u306A\u3057")}</strong>
        </div>
        <div class="history-entry__details-line">
          <span>\u7A2E\u985E</span>
          <strong>${l(e.typeName||"\u4E88\u5B9A")}</strong>
        </div>
        ${e.beforeSummary?`
          <div class="history-entry__details-line history-entry__before">
            <span>\u5909\u66F4\u524D</span>
            <strong>${l(e.beforeSummary)}</strong>
          </div>
        `:""}
        ${s?`
          <button class="history-entry__delete" type="button" data-action="delete-history-one" data-history-id="${w(n)}">\u3053\u306E\u8A18\u9332\u3092\u524A\u9664</button>
        `:""}
      </div>
    </details>
  `}function se(e,{organizing:t=!1}={}){let n=Array.isArray(e)?e:[],s=`
    <section class="history-view ${t?"is-organizing":""}">
      <div class="history-heading">
        <div class="history-heading__copy">
          <p class="eyebrow">\u4E88\u7D04\u64CD\u4F5C\u306E\u8A18\u9332</p>
          <h1>\u64CD\u4F5C\u5C65\u6B74</h1>
          <p>\u6700\u65B050\u4EF6\u3092\u65B0\u3057\u3044\u9806\u306B\u8868\u793A\u3057\u307E\u3059\u3002\u5C65\u6B74\u3092\u6D88\u3057\u3066\u3082\u4E88\u7D04\u81EA\u4F53\u306B\u306F\u5F71\u97FF\u3057\u307E\u305B\u3093\u3002</p>
        </div>
        ${n.length?`
          <button class="history-organize-button" type="button" data-action="${t?"history-organize-cancel":"history-organize"}">
            ${t?"\u5B8C\u4E86":"\u5C65\u6B74\u3092\u6574\u7406"}
          </button>
        `:""}
      </div>
      <div class="history-list">
        ${n.length?n.map(r=>Rs(r,{organizing:t})).join(""):`
          <div class="empty-day">
            <span aria-hidden="true">i</span>
            <h2>\u64CD\u4F5C\u5C65\u6B74\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093</h2>
            <p>\u4E88\u7D04\u3092\u8FFD\u52A0\u30FB\u5909\u66F4\u30FB\u524A\u9664\u3059\u308B\u3068\u3001\u3053\u3053\u306B\u8A18\u9332\u3055\u308C\u307E\u3059\u3002</p>
          </div>
        `}
      </div>
      ${t&&n.length?`
        <div class="history-selection-bar">
          <span><strong data-history-selected-count>0</strong>\u4EF6\u3092\u9078\u629E</span>
          <button type="button" data-action="delete-history-selected" disabled>\u9078\u629E\u3057\u305F\u5C65\u6B74\u3092\u524A\u9664</button>
        </div>
      `:""}
    </section>
  `;return A(s,{title:"\u64CD\u4F5C\u5C65\u6B74",subtitle:"\u30B9\u30BF\u30C3\u30D5\u30AB\u30EC\u30F3\u30C0\u30FC",backAction:"back-to-calendar",showAdd:!1})}function Bs(e){return e.reduce((t,n)=>{let s=n.startAt.slice(0,10);return t[s]||=[],t[s].push(n),t},{})}function Ps(e){let t=_.find(i=>i.id===e.trainerId),n=e.startAt.slice(11,16),s=Array.from(e.customerName.split(/[ 　]/)[0]).slice(0,2).join("");return`
    <span class="month-event month-event--${e.type==="trial"?"amber":t?.color||"neutral"}" title="${w(`${n} ${e.customerName}`)}">
      <b>${l(n)}</b><span>${l(s)}</span>
    </span>
  `}function yn(e,t,n=[]){let s=ut(e),r=Bs(t),i=e.getMonth(),o=s.map(d=>{let c=m(d),u=r[c]||[],h=u.slice(0,Be),g=u.length-h.length,y=["month-cell"];return d.getMonth()!==i&&y.push("is-outside"),mt(d)&&y.push("is-today"),d.getDay()===0&&y.push("is-sunday"),d.getDay()===6&&y.push("is-saturday"),`
      <button class="${y.join(" ")}" type="button" data-action="open-day" data-date="${c}" aria-label="${d.getMonth()+1}\u6708${d.getDate()}\u65E5\u3001\u4E88\u7D04${u.length}\u4EF6">
        <span class="month-cell__date">${d.getDate()}</span>
        <span class="month-cell__events">
          ${h.map(Ps).join("")}
          ${g>0?`<span class="month-event-more">\u307B\u304B${g}\u4EF6</span>`:""}
        </span>
      </button>
    `}).join(""),a=`
    <section class="calendar-view" aria-labelledby="calendarTitle">
      <div class="calendar-toolbar">
        <div class="calendar-toolbar__month-nav">
          <button class="icon-button icon-button--subtle" type="button" data-action="previous-month" aria-label="\u524D\u306E\u6708">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <h1 id="calendarTitle">${$e(e)}</h1>
          <button class="icon-button icon-button--subtle" type="button" data-action="next-month" aria-label="\u6B21\u306E\u6708">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>
        <button class="today-button" type="button" data-action="today">\u4ECA\u6708\u3078\u623B\u308B</button>
      </div>

      <div class="view-switch" aria-label="\u30AB\u30EC\u30F3\u30C0\u30FC\u8868\u793A">
        <button class="is-active" type="button" data-action="show-month" aria-pressed="true">\u6708\u9593</button>
        <button type="button" data-action="show-week" aria-pressed="false">\u9031\u9593</button>
      </div>

      <div class="month-calendar" data-month="${S(e)}">
        <div class="weekday-row" aria-hidden="true">
          ${dt.map((d,c)=>`<span class="${c===0?"is-sunday":c===6?"is-saturday":""}">${d}</span>`).join("")}
        </div>
        <div class="month-grid">${o}</div>
      </div>

      ${At(n)}

      <div class="calendar-legend" aria-label="\u62C5\u5F53\u30C8\u30EC\u30FC\u30CA\u30FC\u306E\u8272\u5206\u3051">
        ${_.map(d=>`<span><i class="legend-dot legend-dot--${d.color}"></i>${l(d.name)}</span>`).join("")}
        <span><i class="legend-dot legend-dot--amber"></i>\u4F53\u9A13</span>
      </div>
    </section>
  `;return A(a)}function Fs(e){return e.reduce((t,n)=>{let s=n.startAt.slice(0,10);return t[s]||=[],t[s].push(n),t},{})}function Ks(e){let t=_.find(s=>s.id===e.trainerId);return`
    <div class="week-event week-event--${e.type==="trial"?"amber":t?.color||"neutral"}">
      <time>${e.startAt.slice(11,16)}</time>
      <span class="week-event__main">
        <strong>${l(e.customerName)}</strong>
        <small>${l(t?.name||"\u6307\u5B9A\u306A\u3057")}\u30FB${e.duration}\u5206</small>
      </span>
    </div>
  `}function bn(e,t,n=[]){let s=X(e),r=Fs(t),i=s.map(a=>{let d=m(a),c=r[d]||[];return`
      <article class="week-day ${mt(a)?"is-today":""}">
        <button class="week-day__header" type="button" data-action="open-day" data-date="${d}">
          <span>${xe(a)}</span>
          <small>${c.length?`${c.length}\u4EF6`:"\u4E88\u7D04\u306A\u3057"}</small>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
        </button>
        <div class="week-day__events">
          ${c.length?c.map(Ks).join(""):'<p class="week-day__empty">\u4E88\u7D04\u306F\u3042\u308A\u307E\u305B\u3093</p>'}
        </div>
      </article>
    `}).join(""),o=`
    <section class="calendar-view">
      <div class="calendar-toolbar">
        <div class="calendar-toolbar__month-nav">
          <button class="icon-button icon-button--subtle" type="button" data-action="previous-week" aria-label="\u524D\u306E\u9031">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <h1>${Te(e)}</h1>
          <button class="icon-button icon-button--subtle" type="button" data-action="next-week" aria-label="\u6B21\u306E\u9031">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>
        <button class="today-button" type="button" data-action="go-home">\u4ECA\u6708\u3078\u623B\u308B</button>
      </div>

      <div class="view-switch" aria-label="\u30AB\u30EC\u30F3\u30C0\u30FC\u8868\u793A">
        <button type="button" data-action="show-month" aria-pressed="false">\u6708\u9593</button>
        <button class="is-active" type="button" data-action="show-week" aria-pressed="true">\u9031\u9593</button>
      </div>

      <div class="week-list">${i}</div>
      ${At(n)}
    </section>
  `;return A(o)}var b=document.getElementById("app"),f=an(),st=document.getElementById("pwaInstallDialog"),$t="",re=!1,P=!1,ie=!1,k={busy:!1,message:"",warning:!1};function Gs(){let e=document.getElementById("operatorDialog");return e||(document.body.insertAdjacentHTML("beforeend",`
    <dialog class="operator-dialog" id="operatorDialog">
      <div class="operator-dialog__body">
        <p class="eyebrow">\u3053\u306E\u7AEF\u672B\u3092\u8A2D\u5B9A</p>
        <h2>\u64CD\u4F5C\u8005\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044</h2>
        <p>\u4E88\u7D04\u306E\u62C5\u5F53\u521D\u671F\u5024\u3068\u64CD\u4F5C\u5C65\u6B74\u306B\u4F7F\u7528\u3057\u307E\u3059\u3002</p>
        <div class="operator-dialog__choices">
          ${z.map(t=>`
            <button type="button" data-operator-choice="${t.id}">
              <strong>${t.name}</strong>
              <span>${t.trainerId?`\u65B0\u898F\u4E88\u7D04\u306E\u62C5\u5F53\uFF1A${t.name}`:"\u65B0\u898F\u4E88\u7D04\u306E\u62C5\u5F53\uFF1A\u6307\u5B9A\u306A\u3057"}</span>
            </button>
          `).join("")}
        </div>
        <button class="operator-dialog__cancel" type="button" data-operator-cancel>\u5909\u66F4\u3057\u306A\u3044</button>
      </div>
    </dialog>
  `),document.getElementById("operatorDialog"))}function wn({required:e=!1}={}){let t=Gs(),n=t.querySelector("[data-operator-cancel]");return n.hidden=e,new Promise(s=>{let r=(a="")=>{t.removeEventListener("click",i),t.removeEventListener("cancel",o),a&&_e(a),t.open&&t.close(),s(a?E():null)},i=a=>{let d=a.target.closest("[data-operator-choice]");d&&r(d.dataset.operatorChoice),a.target.closest("[data-operator-cancel]")&&r()},o=a=>{a.preventDefault(),e||r()};t.addEventListener("click",i),t.addEventListener("cancel",o),t.showModal()})}function N(e){return e.name==="month"?B(e.month):(e.name==="week"||e.name==="day"||e.name==="booking-new")&&lt(e.date)?L(e.date):new Date}function Sn(e){if(e.name==="month"){let t=B(e.month),n=ut(t);return{startDate:m(n[0]),endDate:m(n.at(-1)),render:(s,r)=>yn(t,s,r),view:"month"}}if(e.name==="week"){let t=N(e),n=X(t);return{startDate:m(n[0]),endDate:m(n.at(-1)),render:(s,r)=>bn(t,s,r),view:"week"}}if(e.name==="day"){let t=N(e),n=m(t);return{startDate:n,endDate:n,render:s=>pn(t,s),view:""}}return null}function oe(){["month","week","day"].includes(x().name)&&sessionStorage.setItem("tamafit_calendar_return_hash",window.location.hash)}function ae(e=new Date){return sessionStorage.getItem("tamafit_calendar_return_hash")||$t||`#/month/${S(e)}`}function _n(){let e=b.querySelector(".booking-audit__operations")?.open;return mn({syncState:k,expanded:e})}function Ws(e){let t=f.getCachedEvents(e.startDate,e.endDate),n=f.getCachedHistory?.()||[];b.innerHTML=e.render(t.events,n).replace("</main>",()=>`${_n()}</main>`),e.view&&Ie(e.view),xt(),t.isFresh||f.refreshEvents(e.startDate,e.endDate).catch(()=>{})}function ce(){let e=b.querySelector("[data-booking-audit]");e&&(e.outerHTML=_n())}function de(){let e=[...b.querySelectorAll("[data-history-select]:checked")],t=b.querySelector("[data-history-selected-count]"),n=b.querySelector('[data-action="delete-history-selected"]');t&&(t.textContent=String(e.length)),n&&(n.disabled=e.length===0)}function W({refresh:e=!1}={}){b.innerHTML=se(f.getCachedHistory?.()||[],{organizing:P}),de(),!(!e||ie||typeof f.refreshHistory!="function")&&(ie=!0,f.refreshHistory().then(()=>{x().name==="history"&&(b.innerHTML=se(f.getCachedHistory?.()||[],{organizing:P}),de())}).catch(()=>{}).finally(()=>{ie=!1}))}function rt(){let e=x();$.route=e;let t=Sn(e);if(t){(e.name==="month"||e.name==="week")&&($t=window.location.hash),Ws(t);return}if(e.name==="booking-new"){let n=N(e);b.innerHTML=ee({defaultDate:m(n),defaultTrainerId:E()?.trainerId??"tamai"}),le();return}if(e.name==="booking-edit"){let n=f.getEventCached?.(e.id);if(n){b.innerHTML=ee({event:n,defaultDate:n.startAt.slice(0,10)}),le();return}b.innerHTML=te("\u3053\u306E\u7AEF\u672B\u306B\u4E88\u7D04\u30C7\u30FC\u30BF\u304C\u3042\u308A\u307E\u305B\u3093\u3002\u30AB\u30EC\u30F3\u30C0\u30FC\u3078\u623B\u3063\u3066\u540C\u671F\u5F8C\u306B\u3082\u3046\u4E00\u5EA6\u958B\u3044\u3066\u304F\u3060\u3055\u3044\u3002"),f.getEvent(e.id).then(s=>{s&&x().name==="booking-edit"&&x().id===e.id&&rt()}).catch(()=>{});return}e.name==="history"&&W({refresh:!0})}function it(){re||(re=!0,requestAnimationFrame(()=>{re=!1;let e=x();if(e.name==="history"){W({refresh:!1});return}["month","week","day"].includes(e.name)&&rt()}))}function kt(e){let t=document.getElementById("formMessage");t&&(t.textContent=e,t.classList.toggle("is-visible",!!e))}function qs(){let e=document.getElementById("syncErrorDialog");return e||(document.body.insertAdjacentHTML("beforeend",`
    <dialog class="confirm-dialog sync-error-dialog" id="syncErrorDialog">
      <div class="confirm-dialog__body">
        <p class="eyebrow">Google\u540C\u671F</p>
        <h2 data-sync-error-title>Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306B\u53CD\u6620\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F</h2>
        <div class="confirm-dialog__summary" data-sync-error-summary></div>
        <div class="confirm-dialog__actions is-single">
          <button class="button button--danger-solid button--wide" type="button" data-sync-error-close>\u78BA\u8A8D\u3057\u307E\u3057\u305F</button>
        </div>
      </div>
    </dialog>
  `),e=document.getElementById("syncErrorDialog"),e.addEventListener("click",t=>{t.target.closest("[data-sync-error-close]")&&e.open&&e.close()}),e.addEventListener("cancel",t=>{t.preventDefault(),e.close()}),e)}function Ys(e){let t=qs(),n=e.op?.before||f.getEventCached?.(e.op?.targetId),s=e.deferred?"Google\u30AB\u30EC\u30F3\u30C0\u30FC\u3078\u306E\u540C\u671F\u304C\u9045\u308C\u3066\u3044\u307E\u3059":"Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306B\u53CD\u6620\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",r=e.deferred?"\u7AEF\u672B\u4E0A\u306E\u4E88\u7D04\u306F\u305D\u306E\u307E\u307E\u4FDD\u6301\u3057\u3001\u30CD\u30C3\u30C8\u63A5\u7D9A\u4E2D\u306B\u81EA\u52D5\u3067\u518D\u8A66\u884C\u3057\u307E\u3059\u3002":"Google\u5074\u3067\u4FDD\u5B58\u3067\u304D\u306A\u304B\u3063\u305F\u305F\u3081\u3001\u7AEF\u672B\u4E0A\u306E\u64CD\u4F5C\u3092\u5143\u306E\u72B6\u614B\u3078\u623B\u3057\u307E\u3057\u305F\u3002";t.querySelector("[data-sync-error-title]").textContent=s,t.querySelector("[data-sync-error-summary]").innerHTML=`
    <div class="sync-error-message">
      ${n?.customerName?`<p><strong>${l(n.customerName)}</strong><br>${l(String(n.startAt||"").replace("T"," ").slice(0,16))}</p>`:""}
      <p>${l(r)}</p>
      <p class="sync-error-message__reason">\u7406\u7531\uFF1A${l(e.error?.message||"\u901A\u4FE1\u30A8\u30E9\u30FC")}</p>
    </div>
  `,t.open||t.showModal(),it()}function Us(){let e=document.getElementById("historyDeleteDialog");return e||(document.body.insertAdjacentHTML("beforeend",`
    <dialog class="confirm-dialog" id="historyDeleteDialog">
      <div class="confirm-dialog__body">
        <p class="eyebrow">\u64CD\u4F5C\u5C65\u6B74\u306E\u6574\u7406</p>
        <h2 data-history-delete-title>\u5C65\u6B74\u3092\u524A\u9664\u3057\u307E\u3059\u304B\uFF1F</h2>
        <div class="confirm-dialog__summary" data-history-delete-summary></div>
        <div class="confirm-dialog__actions">
          <button class="button button--secondary" type="button" data-history-delete-cancel>\u30AD\u30E3\u30F3\u30BB\u30EB</button>
          <button class="button button--danger-solid" type="button" data-history-delete-confirm>\u5C65\u6B74\u3092\u524A\u9664</button>
        </div>
      </div>
    </dialog>
  `),document.getElementById("historyDeleteDialog"))}function vn(e){let t=(Array.isArray(e)?e:[e]).map(String).filter(Boolean);if(!t.length)return Promise.resolve(!1);let n=Us(),s=f.getCachedHistory?.().filter(o=>t.includes(String(o.historyId||"")))||[],r=t.length===1?"\u3053\u306E\u64CD\u4F5C\u5C65\u6B74\u3092\u524A\u9664\u3057\u307E\u3059\u304B\uFF1F":`${t.length}\u4EF6\u306E\u64CD\u4F5C\u5C65\u6B74\u3092\u524A\u9664\u3057\u307E\u3059\u304B\uFF1F`,i=s.map(o=>o.customerName).filter(Boolean).slice(0,3);return n.querySelector("[data-history-delete-title]").textContent=r,n.querySelector("[data-history-delete-summary]").innerHTML=`
    ${i.length?`<p><strong>${l(i.join("\u3001"))}${s.length>3?" \u307B\u304B":""}</strong></p>`:""}
    <p>\u5C65\u6B74\u3060\u3051\u3092\u524A\u9664\u3057\u307E\u3059\u3002Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306E\u4E88\u7D04\u81EA\u4F53\u306F\u524A\u9664\u3055\u308C\u307E\u305B\u3093\u3002</p>
  `,new Promise(o=>{let a=u=>{n.removeEventListener("click",d),n.removeEventListener("cancel",c),n.open&&n.close(),o(u)},d=u=>{u.target.closest("[data-history-delete-confirm]")&&a(!0),u.target.closest("[data-history-delete-cancel]")&&a(!1)},c=u=>{u.preventDefault(),a(!1)};n.addEventListener("click",d),n.addEventListener("cancel",c),n.showModal()})}function le(){let e=document.getElementById("bookingType"),t=document.getElementById("customerName");if(!e||!t)return;let n=["blocked","tentative","event"].includes(e.value);t.placeholder=n?"\u4F8B\uFF1A\u6E05\u6383\u30FB\u6253\u3061\u5408\u308F\u305B":"\u4F8B\uFF1A\u5C71\u7530 \u82B1\u5B50"}function zs(e){if(e?.dataset.date&&lt(e.dataset.date))return e.dataset.date;let t=x();return(t.name==="day"||t.name==="week")&&lt(t.date)?t.date:t.name==="month"?m(B(t.month)):m(new Date)}async function Vs(e){let t=e.dataset.action,n=x();if(t==="previous-month"||t==="next-month"){v(`month/${S(F(B(n.month),t==="previous-month"?-1:1))}`);return}if(t==="previous-week"||t==="next-week"){v(`week/${m(R(N(n),t==="previous-week"?-7:7))}`);return}if(t==="today"||t==="go-home"){v(`month/${S(new Date)}`);return}if(t==="show-month"){v(`month/${S(N(n))}`);return}if(t==="show-week"){v(`week/${m(N(n))}`);return}if(t==="open-day"){$t=window.location.hash,v(`day/${e.dataset.date}`);return}if(t==="new-booking"){oe(),v(`booking/new?date=${zs(e)}`);return}if(t==="edit-booking"){oe(),v(`booking/edit/${encodeURIComponent(e.dataset.id)}`);return}if(t==="back-to-calendar"){P=!1;let s=n.name==="history"?ae(N(n)):$t||`#/month/${S(N(n))}`;v(s.replace(/^#\//,""));return}if(t==="back-from-form"){v(ae(N(n)).replace(/^#\//,""));return}if(t==="open-history"){P=!1,oe(),v("history");return}if(t==="run-booking-audit"){await fn(ce);return}if(t==="retry-booking-sync"){if(k.busy)return;k.busy=!0,k.message="",ce();try{let s=await f.retryPendingNow(),r=Number(s?.remaining||0);if(s?.status==="done")k.message=r?`Google\u3078${s.succeeded||0}\u4EF6\u9001\u4FE1\u3057\u307E\u3057\u305F\u3002\u672A\u540C\u671F\u304C${r}\u4EF6\u6B8B\u3063\u3066\u3044\u307E\u3059\u3002`:"\u672A\u540C\u671F\u64CD\u4F5C\u3092\u9001\u4FE1\u3067\u304D\u307E\u3057\u305F\u3002Google\u3068\u306E\u7167\u5408\u3092\u3082\u3046\u4E00\u5EA6\u884C\u3063\u3066\u304F\u3060\u3055\u3044\u3002",k.warning=r>0;else{let i={empty:"\u672A\u540C\u671F\u306E\u64CD\u4F5C\u306F\u3042\u308A\u307E\u305B\u3093\u3002",busy:"\u81EA\u52D5\u540C\u671F\u304C\u9032\u884C\u4E2D\u3067\u3059\u3002\u7D42\u4E86\u5F8C\u306B\u3082\u3046\u4E00\u5EA6\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",offline:"\u30A4\u30F3\u30BF\u30FC\u30CD\u30C3\u30C8\u63A5\u7D9A\u304C\u3042\u308A\u307E\u305B\u3093\u3002\u63A5\u7D9A\u3057\u3066\u304B\u3089\u518D\u8A66\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002",review:"Google\u5074\u306B\u540C\u3058\u6642\u9593\u5E2F\u306E\u5225ID\u306E\u4E88\u7D04\u304C\u3042\u308A\u307E\u3059\u3002\u4E8C\u91CD\u767B\u9332\u306E\u5371\u967A\u304C\u3042\u308B\u305F\u3081\u3001\u3053\u306E\u64CD\u4F5C\u3068\u5F8C\u7D9A\u306E\u9001\u4FE1\u3092\u505C\u6B62\u3057\u307E\u3057\u305F\u3002",retrying:"\u9001\u4FE1\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u7AEF\u672B\u5185\u306E\u4E88\u7D04\u3092\u4FDD\u6301\u3057\u3001\u81EA\u52D5\u518D\u8A66\u884C\u3092\u7D99\u7D9A\u3057\u307E\u3059\u3002",rejected:"Google\u5074\u304C\u64CD\u4F5C\u3092\u62D2\u5426\u3057\u307E\u3057\u305F\u3002\u4E88\u7D04\u306E\u72B6\u614B\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"};k.message=(i[s?.status]||"\u540C\u671F\u7D50\u679C\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002")+(s?.reason?` \u8A73\u7D30\uFF1A${s.reason}`:"")+(r?`\uFF08\u672A\u540C\u671F${r}\u4EF6\uFF09`:""),k.warning=!["empty"].includes(s?.status)}}catch(s){k.message="\u540C\u671F\u3092\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF1A"+String(s?.message||"\u901A\u4FE1\u30A8\u30E9\u30FC"),k.warning=!0}finally{k.busy=!1,ce()}return}if(t==="history-organize"){P=!0,W({refresh:!1});return}if(t==="history-organize-cancel"){P=!1,W({refresh:!1});return}if(t==="delete-history-one"){let s=e.dataset.historyId;if(!s||!await vn([s]))return;f.deleteHistoryOptimistic?.([s]),W({refresh:!1});return}if(t==="delete-history-selected"){let s=[...b.querySelectorAll("[data-history-select]:checked")].map(r=>r.value).filter(Boolean);if(!s.length||!await vn(s))return;P=!1,f.deleteHistoryOptimistic?.(s),W({refresh:!1});return}if(t==="reload"){v(ae().replace(/^#\//,""));return}if(t==="change-operator"){await wn()&&rt();return}if(t==="install-app"){await Qs();return}if(t==="delete-booking"){let s=f.getEventCached?.(e.dataset.id);if(!s)return;f.deleteEventOptimistic(s.id),v(`day/${s.startAt.slice(0,10)}`)}}function js(e){kt("");let t=new FormData(e),n=e.dataset.eventId||null,s=String(t.get("date")),r=String(t.get("time")),i=Number(t.get("duration")),o=J(s,r),a={customerName:String(t.get("customerName")||"").trim(),trainerId:String(t.get("trainerId")||""),startAt:o,endAt:ht(o,i),duration:i,type:String(t.get("type")||"member"),notes:String(t.get("notes")||"").trim()};if(!a.customerName){kt("\u304A\u5BA2\u69D8\u540D\u307E\u305F\u306F\u4E88\u5B9A\u540D\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002");return}let d=f.analyzeCachedBooking?.(a,n);if(d?.conflicts?.length){let c=d.conflicts[0];kt(`\u540C\u3058\u62C5\u5F53\u8005\u306B ${c.startAt.slice(11,16)}\u301C${c.endAt.slice(11,16)} \u306E\u4E88\u7D04\u304C\u3042\u308A\u307E\u3059\u3002`);return}n?f.updateEventOptimistic(n,a):f.createEventOptimistic(a),v(`day/${s}`)}function Xs(){return window.matchMedia?.("(display-mode: standalone)").matches||window.navigator.standalone===!0}function In(){let e=navigator.userAgent;return/iPad|iPhone|iPod/.test(e)&&!/CriOS|FxiOS|EdgiOS|OPiOS/.test(e)}function Js(){return $.isInstalled||Xs()?"":$.installPrompt?"android":In()?"ios":""}function xt(){b.querySelector(".pwa-install-banner")?.remove();let e=Js(),t=b.querySelector(".app-main");!e||!t||t.insertAdjacentHTML("afterbegin",`
    <section class="pwa-install-banner" aria-label="\u30A2\u30D7\u30EA\u3068\u3057\u3066\u8FFD\u52A0">
      <div><strong>${e==="android"?"\u30A2\u30D7\u30EA\u3068\u3057\u3066\u8FFD\u52A0":"\u30DB\u30FC\u30E0\u753B\u9762\u306B\u8FFD\u52A0"}</strong><span>\u30DB\u30FC\u30E0\u753B\u9762\u304B\u3089\u3059\u3050\u958B\u3051\u307E\u3059</span></div>
      <button class="pwa-install-banner__button" type="button" data-action="install-app">\u8FFD\u52A0</button>
    </section>
  `)}async function Qs(){if($.installPrompt){let e=$.installPrompt;$.installPrompt=null,await e.prompt(),await e.userChoice,xt();return}In()&&st&&!st.open&&st.showModal()}b.addEventListener("click",e=>{let t=e.target.closest("[data-action]");t&&Vs(t).catch(()=>{})});b.addEventListener("submit",e=>{if(e.target.id==="bookingForm"){e.preventDefault();try{js(e.target)}catch(t){kt(t.message||"\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002")}}});b.addEventListener("change",e=>{e.target.id==="bookingType"&&le(),e.target.matches?.("[data-history-select]")&&de()});window.addEventListener("hashchange",rt);window.addEventListener("online",()=>{f.syncNow?.(),f.syncHistoryDeletes?.(),f.refreshHistory?.().then(it).catch(()=>{});let e=Sn(x());e&&f.refreshEvents(e.startDate,e.endDate).catch(()=>{})});document.addEventListener("visibilitychange",()=>{document.hidden||(f.syncNow?.(),it())});window.addEventListener("focus",()=>{document.hidden||f.syncNow?.()});setInterval(()=>{!document.hidden&&f.outbox?.length&&f.syncNow?.()},6e4);window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),$.installPrompt=e,xt()});window.addEventListener("appinstalled",()=>{$.installPrompt=null,$.isInstalled=!0,xt()});st?.addEventListener("click",e=>{e.target.closest("[data-pwa-dialog-close]")&&st.close()});f.onSyncFailure?.(Ys);f.onChange?.(it);"serviceWorker"in navigator&&window.location.protocol!=="file:"&&window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js"));async function Zs(){V()||await wn({required:!0}),window.location.hash?rt():v(`month/${S(new Date)}`,{replace:!0});let e=new Date,t=m(F(e,-3)),n=m(F(e,6));f.refreshEvents(t,n).catch(()=>{}),f.refreshHistory?.().then(it).catch(()=>{}),f.syncHistoryDeletes?.(),f.syncNow?.()}Zs().catch(e=>{b.innerHTML=te(l(e.message||"\u30A2\u30D7\u30EA\u3092\u8D77\u52D5\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002"))});function tr(e,t=new Date){let n=B(e);return S(n)===S(t)?new Date(t.getFullYear(),t.getMonth(),t.getDate()):n}function er(e,t=new Date){let n=String(e||"").match(/^#\/month\/(\d{4}-\d{2})/);return n?`#/week/${m(tr(n[1],t))}`:null}function nr({root:e=document,now:t=()=>new Date}={}){e.addEventListener("click",n=>{if(!n.target.closest?.('[data-action="show-week"]'))return;let r=er(window.location.hash,t());r&&(n.preventDefault(),n.stopPropagation(),window.location.hash=r)},!0)}typeof document<"u"&&nr();var En=null;function sr(e){return{create:"\u4E88\u7D04\u5B8C\u4E86",update:"\u5909\u66F4\u5B8C\u4E86",delete:"\u524A\u9664\u5B8C\u4E86"}[e]||"\u5B8C\u4E86"}function rr(){if(document.getElementById("actionFeedbackStyles"))return;let e=document.createElement("style");e.id="actionFeedbackStyles",e.textContent=`
    .action-feedback {
      position: fixed;
      left: 50%;
      top: calc(82px + env(safe-area-inset-top));
      z-index: 3000;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: min(78vw, 360px);
      min-width: 240px;
      min-height: 68px;
      padding: 16px 24px;
      border: 1px solid rgba(255, 255, 255, 0.24);
      border-radius: 20px;
      background: rgba(13, 143, 77, 0.97);
      color: #fff;
      box-shadow: 0 14px 38px rgba(8, 73, 40, 0.3);
      font-size: 21px;
      font-weight: 900;
      letter-spacing: 0.04em;
      line-height: 1.1;
      pointer-events: none;
      opacity: 0;
      transform: translate3d(-50%, -14px, 0) scale(0.96);
      transition: opacity 140ms ease-out, transform 190ms cubic-bezier(0.22, 1, 0.36, 1);
      will-change: opacity, transform;
    }

    .action-feedback::before {
      content: "\u2713";
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      margin-right: 12px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.18);
      font-size: 22px;
      font-weight: 900;
      line-height: 1;
      flex: 0 0 auto;
    }

    .action-feedback.is-visible {
      opacity: 1;
      transform: translate3d(-50%, 0, 0) scale(1);
    }

    @media (prefers-reduced-motion: reduce) {
      .action-feedback {
        transition: opacity 80ms linear;
        transform: translate3d(-50%, 0, 0);
      }
    }
  `,document.head.appendChild(e)}function ir(){let e=document.getElementById("actionFeedbackToast");return e||(rr(),e=document.createElement("div"),e.id="actionFeedbackToast",e.className="action-feedback",e.setAttribute("role","status"),e.setAttribute("aria-live","polite"),e.setAttribute("aria-atomic","true"),document.body.appendChild(e),e)}function An(e){let t=ir();t.textContent=sr(e),clearTimeout(En),requestAnimationFrame(()=>t.classList.add("is-visible")),En=setTimeout(()=>t.classList.remove("is-visible"),1100)}function or({root:e=document}={}){e.addEventListener("submit",t=>{let n=t.target.closest?.("#bookingForm");if(!n)return;let s=n.dataset.eventId?"update":"create";setTimeout(()=>{/^#\/day\//.test(window.location.hash)&&An(s)},0)}),e.addEventListener("click",t=>{t.target.closest?.('[data-action="delete-booking"]')&&setTimeout(()=>{/^#\/day\//.test(window.location.hash)&&An("delete")},0)})}typeof document<"u"&&or();
