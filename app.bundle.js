var Dn="tamafit_staff_calendar_local_first_v1:coverage";function Dt(e){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(e||"")))return null;let t=new Date(`${e}T00:00:00Z`);return Number.isNaN(t.getTime())?null:t}function ct(e){return e.toISOString().slice(0,10)}function Hn(e,t){let n=Dt(e),r=Dt(t);return!n||!r?1/0:Math.round((r.getTime()-n.getTime())/864e5)+1}function Nn(e,t={}){if(String(t?.method||e?.method||"GET").toUpperCase()!=="GET")return null;let r;try{r=new URL(typeof e=="string"||e instanceof URL?String(e):e?.url||"")}catch{return null}if(r.hostname!=="script.google.com"||r.searchParams.get("action")!=="staffCalendarList")return null;let s=r.searchParams.get("startDate")||"",i=r.searchParams.get("endDate")||"",o=Hn(s,i);return!Number.isFinite(o)||o<1||o>70?null:{startDate:s,endDate:i}}function Mn(e){let t=String(e||""),n=t.match(/^#\/month\/(\d{4})-(\d{2})/);if(n)return`${n[1]}-${n[2]}-01`;let r=t.match(/^#\/(?:week|day)\/(\d{4}-\d{2}-\d{2})/);return r?r[1]:""}function me(e){let t=String(e||""),n=t.match(/^#\/month\/(\d{4})-(\d{2})/);if(n){let i=new Date(Date.UTC(Number(n[1]),Number(n[2])-1,1)),o=new Date(Date.UTC(Number(n[1]),Number(n[2]),0));return{startDate:ct(i),endDate:ct(o)}}let r=t.match(/^#\/week\/(\d{4}-\d{2}-\d{2})/);if(r){let i=Dt(r[1]);if(!i)return null;let o=new Date(i.getTime()-i.getUTCDay()*864e5),a=new Date(o.getTime()+6*864e5);return{startDate:ct(o),endDate:ct(a)}}let s=t.match(/^#\/day\/(\d{4}-\d{2}-\d{2})/);return s?{startDate:s[1],endDate:s[1]}:null}function Cn(e){let t=String(e||""),n=t.match(/^#\/month\/(\d{4})-(\d{2})/);return n?`${Number(n[2])}\u6708`:/^#\/week\//.test(t)?"\u3053\u306E\u9031":/^#\/day\//.test(t)?"\u3053\u306E\u65E5":"\u4E88\u5B9A"}function On(e,t){let n=me(t);return!n||!e?.startDate||!e?.endDate?!1:e.startDate<=n.startDate&&e.endDate>=n.endDate}function Ln(e){try{let t=JSON.parse(e?.getItem(Dn)||"[]");return Array.isArray(t)?t:[]}catch{return[]}}function fe(e,t){let n=me(t);return n?Ln(e).some(r=>r?.startDate<=n.startDate&&r?.endDate>=n.endDate&&Number(r?.fetchedAt||0)>0):!1}function Rn(e){if(e.getElementById("calendarFetchStatusStyles"))return;let t=e.createElement("style");t.id="calendarFetchStatusStyles",t.textContent=`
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
  `,e.head.appendChild(t)}function Bn(e){let t=e.getElementById("calendarFetchStatus");return t||(Rn(e),t=e.createElement("div"),t.id="calendarFetchStatus",t.className="calendar-fetch-status",t.setAttribute("role","status"),t.setAttribute("aria-live","polite"),t.innerHTML=`
    <span class="calendar-fetch-status__spinner" aria-hidden="true"></span>
    <span class="calendar-fetch-status__copy">
      <strong class="calendar-fetch-status__title"></strong>
      <span class="calendar-fetch-status__detail"></span>
    </span>
  `,e.body.appendChild(t),t)}function Pn({globalRef:e=globalThis,documentRef:t=globalThis.document,locationRef:n=globalThis.location,storageRef:r=globalThis.localStorage}={}){if(!e?.fetch||!t||!n)return()=>{};if(e.__tamafitCalendarFetchStatusInstalled)return()=>{};e.__tamafitCalendarFetchStatusInstalled=!0;let s=e.fetch.bind(e),i=Bn(t),o=new Map,a=0,c=null,d=null,l=i.querySelector(".calendar-fetch-status__title"),h=i.querySelector(".calendar-fetch-status__detail"),g=()=>{clearTimeout(c),clearTimeout(d),c=null,d=null},b=()=>{g(),i.classList.remove("is-visible","is-large","is-compact")},E=()=>[...o.values()].some(H=>On(H,n.hash)),q=H=>{let O=Cn(n.hash);i.classList.remove("is-large","is-compact"),i.classList.add(H==="initial"?"is-large":"is-compact"),H==="initial"?(l.textContent=`${O}\u306E\u4E88\u5B9A\u3092\u8AAD\u307F\u8FBC\u3093\u3067\u3044\u307E\u3059`,h.textContent="\u30AB\u30EC\u30F3\u30C0\u30FC\u306F\u79FB\u52D5\u6E08\u307F\u3067\u3059\u3002\u305D\u306E\u307E\u307E\u304A\u5F85\u3061\u304F\u3060\u3055\u3044",d=setTimeout(()=>{!i.classList.contains("is-visible")||!E()||(l.textContent="\u4E88\u5B9A\u306E\u8AAD\u307F\u8FBC\u307F\u306B\u6642\u9593\u304C\u304B\u304B\u3063\u3066\u3044\u307E\u3059",h.textContent="\u901A\u4FE1\u72B6\u6CC1\u306B\u3088\u3063\u3066\u6642\u9593\u304C\u304B\u304B\u308B\u5834\u5408\u304C\u3042\u308A\u307E\u3059")},8e3)):(l.textContent="\u6700\u65B0\u306E\u4E88\u5B9A\u3092\u78BA\u8A8D\u4E2D",h.textContent=""),i.classList.add("is-visible")},C=()=>{if(!Mn(n.hash)||!E()){b();return}let O=!fe(r,n.hash),at=O?"is-large":"is-compact";i.classList.contains("is-visible")&&i.classList.contains(at)||(g(),i.classList.remove("is-visible","is-large","is-compact"),c=setTimeout(()=>{if(c=null,!E())return;let Y=!fe(r,n.hash);q(Y?"initial":"refresh")},O?80:350))},xn=(H,O)=>{let at=Nn(H,O);if(!at)return s(H,O);let Y=++a;o.set(Y,at),C();let he;try{he=s(H,O)}catch(Tn){throw o.delete(Y),C(),Tn}return Promise.resolve(he).finally(()=>{o.delete(Y),C()})};return e.fetch=xn,e.addEventListener?.("hashchange",C),()=>{b(),o.clear(),e.fetch=s,e.removeEventListener?.("hashchange",C),delete e.__tamafitCalendarFetchStatusInstalled}}typeof window<"u"&&Pn();var be="tamafit_staff_calendar_local_first_v1",pe=`${be}:history`,ge=`${be}:history-hidden-ids`,Kn="Google\u30AB\u30EC\u30F3\u30C0\u30FC\u76F4\u63A5\u64CD\u4F5C";function ye(e,t,n){try{return JSON.parse(e?.getItem(t)||"null")??n}catch{return n}}function we(e){let t=String(e||"").match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);if(!t)return null;let[,n,r,s,i,o]=t;return{dayNumber:Math.floor(Date.UTC(Number(n),Number(r)-1,Number(s))/864e5),time:`${i}:${o}`}}function Fn(e){return String(e||"").slice(0,16)}function Gn(e){return e?.source===Kn&&e?.action==="\u5909\u66F4"&&e?.historyId&&e?.id&&we(e.startAt)}function Wn(e){if(e.length<3)return!1;let t=e.map(s=>we(s.startAt));if(t.some(s=>!s)||new Set(t.map(s=>s.time)).size!==1)return!1;let r=[...new Set(t.map(s=>s.dayNumber))].sort((s,i)=>s-i);return r.length<3?!1:r.every(s=>(s-r[0])%7===0)}function qn(e){let t=new Map;(Array.isArray(e)?e:[]).forEach(r=>{if(!Gn(r))return;let s=[r.id,r.customerName||"",Fn(r.timestamp)].join("|");t.has(s)||t.set(s,[]),t.get(s).push(r)});let n=new Set;return t.forEach(r=>{Wn(r)&&r.forEach(s=>n.add(String(s.historyId)))}),[...n]}function Yn(e=globalThis.localStorage){if(!e)return[];let t=ye(e,pe,[]),n=qn(t);if(!n.length)return[];let r=new Set(n),s=new Set(ye(e,ge,[]).map(String));n.forEach(i=>s.add(i));try{e.setItem(pe,JSON.stringify(t.filter(i=>!r.has(String(i?.historyId||""))))),e.setItem(ge,JSON.stringify([...s]))}catch{return[]}return n}typeof window<"u"&&Yn(window.localStorage);var Nt="cubic-bezier(0.22, 1, 0.36, 1)",U=".month-calendar, .week-list",dt=0;function Ht(e){return String(e).padStart(2,"0")}function Un(e){return`${e.getFullYear()}-${Ht(e.getMonth()+1)}-${Ht(e.getDate())}`}function zn(e,t){let n=t>=0?1:-1,r=String(e||"").match(/^#\/month\/(\d{4})-(\d{2})/);if(r){let i=new Date(Number(r[1]),Number(r[2])-1+n,1);return`#/month/${i.getFullYear()}-${Ht(i.getMonth()+1)}`}let s=String(e||"").match(/^#\/week\/(\d{4})-(\d{2})-(\d{2})/);if(s){let i=new Date(Number(s[1]),Number(s[2])-1,Number(s[3]));return i.setDate(i.getDate()+n*7),`#/week/${Un(i)}`}return null}function Vn({distance:e,width:t,velocity:n=0}){let r=Math.abs(Number(e)||0),s=Math.max(1,Number(t)||1),i=Math.abs(Number(n)||0),o=Math.max(92,s*.28),a=Math.max(60,s*.16);return r>=o||r>=a&&i>=.85}function jn(){if(document.getElementById("calendarSwipeStyles"))return;let e=document.createElement("style");e.id="calendarSwipeStyles",e.textContent=`
    ${U} {
      touch-action: pan-y;
      overscroll-behavior-x: contain;
      transform: translate3d(0, 0, 0);
    }
    ${U}.is-calendar-swiping {
      will-change: transform;
    }
  `,document.head.appendChild(e)}function Mt(e){e?.isConnected&&(e.classList.remove("is-calendar-swiping"),e.style.transition="",e.style.transform="",e.style.pointerEvents="")}function ve(e){e?.isConnected&&(e.style.transition=`transform 230ms ${Nt}`,e.style.transform="translate3d(0, 0, 0)",setTimeout(()=>Mt(e),260))}function Se(e,t){let n=()=>e.querySelector?.(U),r=n();if(!r){requestAnimationFrame(()=>{n()&&Se(e,t)});return}let s=Math.max(1,r.clientWidth||window.innerWidth||1),i=t>0?s:-s;r.classList.add("is-calendar-swiping"),r.style.transition="none",r.style.transform=`translate3d(${i}px, 0, 0)`,r.style.pointerEvents="none",requestAnimationFrame(()=>{requestAnimationFrame(()=>{r.isConnected&&(r.style.transition=`transform 240ms ${Nt}`,r.style.transform="translate3d(0, 0, 0)",setTimeout(()=>Mt(r),270))})})}function Xn({root:e=document}={}){jn();let t=null,n=0;e.addEventListener("pointerdown",s=>{if(!s.isPrimary||s.pointerType==="mouse")return;let i=s.target.closest?.(U);if(!i)return;let o=performance.now();t={pointerId:s.pointerId,surface:i,startX:s.clientX,startY:s.clientY,lastX:s.clientX,lastTime:o,velocityX:0,horizontal:!1,cancelled:!1}}),e.addEventListener("pointermove",s=>{if(!t||s.pointerId!==t.pointerId||t.cancelled)return;let i=s.clientX-t.startX,o=s.clientY-t.startY,a=Math.abs(i),c=Math.abs(o);if(!t.horizontal){if(a<8&&c<8)return;if(c>=a){t.cancelled=!0;return}t.horizontal=!0,t.surface.classList.add("is-calendar-swiping"),t.surface.setPointerCapture?.(s.pointerId)}s.preventDefault();let d=performance.now(),l=Math.max(1,d-t.lastTime),h=(s.clientX-t.lastX)/l;t.velocityX=t.velocityX*.55+h*.45,t.lastX=s.clientX,t.lastTime=d;let b=Math.max(1,t.surface.clientWidth||window.innerWidth||1)*.96,E=Math.abs(i),q=E<=b?i:Math.sign(i)*(b+(E-b)*.18);t.surface.style.transition="none",t.surface.style.transform=`translate3d(${q}px, 0, 0)`},{passive:!1});function r(s,i=!1){if(!t||s.pointerId!==t.pointerId)return;let o=t;if(t=null,i||o.cancelled||!o.horizontal){Mt(o.surface);return}let a=s.clientX-o.startX,d=performance.now()-o.lastTime>90?0:o.velocityX,l=Math.max(1,o.surface.clientWidth||window.innerWidth||1),h=Vn({distance:a,width:l,velocity:d});if(n=performance.now()+450,!h){ve(o.surface);return}let g=a<0?1:-1,b=zn(window.location.hash,g);if(!b){ve(o.surface);return}let E=g>0?-l:l,q=Math.max(0,Math.min(1,(l-Math.min(l,Math.abs(a)))/l)),C=Math.round(140+q*90);o.surface.style.pointerEvents="none",o.surface.style.transition=`transform ${C}ms ${Nt}`,o.surface.style.transform=`translate3d(${E}px, 0, 0)`,dt=g,setTimeout(()=>{window.location.hash=b},C)}e.addEventListener("pointerup",s=>r(s)),e.addEventListener("pointercancel",s=>r(s,!0)),e.addEventListener("click",s=>{performance.now()>=n||s.target.closest?.(U)&&(s.preventDefault(),s.stopPropagation())},!0),window.addEventListener("hashchange",()=>{if(!dt)return;let s=dt;dt=0,queueMicrotask(()=>Se(e,s))})}typeof document<"u"&&Xn();var Jn="tamafit_staff_calendar_last_view",Ie="tamafit_staff_calendar_operator_v1",z=[{id:"tamai",name:"\u7389\u4E95",trainerId:"tamai"},{id:"obayashi",name:"\u5927\u6797",trainerId:"obayashi"},{id:"store",name:"\u5E97\u8217\u7528\u7AEF\u672B",trainerId:""}];function V(){try{let e=globalThis.localStorage?.getItem(Ie)||"";return z.some(t=>t.id===e)?e:""}catch{return""}}function A(){let e=V();return z.find(t=>t.id===e)||null}function _e(e){if(!z.some(t=>t.id===e))return!1;try{return globalThis.localStorage?.setItem(Ie,e),!0}catch{return!1}}function Ee(e){if(!(e!=="month"&&e!=="week"))try{localStorage.setItem(Jn,e)}catch{}}var $={route:null,isLoading:!1,installPrompt:null,isInstalled:!1};var Qn=60,Zn="blocked",tr="\u30AF\u30A4\u30C3\u30AF\u4E88\u7D04",Ae="\u5E97\u8217\u5171\u7528";function ke(e){let t=String(e||"");return/^#\/booking\/new\?/.test(t)&&/(?:^|[?&])quick=1(?:&|$)/.test(t)}function er(e){let t=String(e||"");return/^\d{4}-\d{2}-\d{2}$/.test(t)?`#/booking/new?date=${t}&quick=1`:""}function nr(e){let t=String(e?.trainerId||"");return{customerName:t?tr:Ae,trainerId:t,duration:Qn,type:Zn,notes:"",operatorLabel:t?String(e?.name||"\u62C5\u5F53\u30C8\u30EC\u30FC\u30CA\u30FC"):Ae}}function rr(e){e?.closest?.(".field")?.setAttribute("hidden","")}function sr({documentRef:e=globalThis.document,locationRef:t=globalThis.location,operator:n=A()}={}){if(!e||!t||!ke(t.hash))return!1;let r=e.getElementById("bookingForm");if(!r)return!1;let s=e.getElementById("customerName"),i=e.getElementById("trainerId"),o=e.getElementById("duration"),a=e.getElementById("bookingType"),c=e.getElementById("notes"),d=nr(n);s&&(s.value=d.customerName),i&&(i.value=d.trainerId),o&&(o.value=String(d.duration)),a&&(a.value=d.type),c&&(c.value=d.notes),[s,i,o,a,c].forEach(rr),r.dataset.quickBooking="true";let l=e.querySelector(".form-heading"),h=l?.querySelector(".eyebrow"),g=l?.querySelector("h1"),b=l?.querySelector("p:last-child"),E=r.querySelector('button[type="submit"]');return h&&(h.textContent="\u6700\u77ED\u5165\u529B"),g&&(g.textContent="\u30AF\u30A4\u30C3\u30AF\u4E88\u7D04"),b&&(b.textContent=`${d.operatorLabel}\u3068\u3057\u306660\u5206\u306E\u4E88\u7D04\u67A0\u3092\u4F5C\u6210\u3057\u307E\u3059\u3002\u5165\u529B\u306F\u4E88\u7D04\u65E5\u3068\u958B\u59CB\u6642\u9593\u3060\u3051\u3067\u3059\u3002`),E&&(E.textContent="\u30AF\u30A4\u30C3\u30AF\u4E88\u7D04\u3092\u767B\u9332"),!0}function Ct(e,t=0){let n=()=>{sr()||t>=8||!ke(e.location?.hash)||Ct(e,t+1)};typeof e.requestAnimationFrame=="function"?e.requestAnimationFrame(n):e.setTimeout?.(n,0)}function ir({globalRef:e=globalThis,documentRef:t=globalThis.document,sessionStorageRef:n=globalThis.sessionStorage}={}){if(!t||!e?.location)return()=>{};if(e.__tamafitQuickBookingInstalled)return()=>{};e.__tamafitQuickBookingInstalled=!0;let r=i=>{let o=i.target.closest?.("[data-quick-booking]");if(!o)return;let a=er(o.dataset.date);if(a){i.preventDefault(),i.stopPropagation();try{n?.setItem("tamafit_calendar_return_hash",e.location.hash)}catch{}e.location.hash=a}},s=()=>Ct(e);return t.addEventListener("click",r,!0),e.addEventListener?.("hashchange",s),Ct(e),()=>{t.removeEventListener("click",r,!0),e.removeEventListener?.("hashchange",s),delete e.__tamafitQuickBookingInstalled}}typeof document<"u"&&ir();var lt=["\u65E5","\u6708","\u706B","\u6C34","\u6728","\u91D1","\u571F"];function j(e){return String(e).padStart(2,"0")}function m(e){return`${e.getFullYear()}-${j(e.getMonth()+1)}-${j(e.getDate())}`}function L(e){let[t,n,r]=String(e).split("-").map(Number);return new Date(t,n-1,r)}function ut(e){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(e)))return!1;let t=L(e);return m(t)===e}function R(e,t){let n=new Date(e.getFullYear(),e.getMonth(),e.getDate());return n.setDate(n.getDate()+t),n}function K(e,t){return new Date(e.getFullYear(),e.getMonth()+t,1)}function $e(e){return R(e,-e.getDay())}function ht(e){let t=new Date(e.getFullYear(),e.getMonth(),1),n=$e(t);return Array.from({length:42},(r,s)=>R(n,s))}function X(e){let t=$e(e);return Array.from({length:7},(n,r)=>R(t,r))}function xe(e){return`${e.getFullYear()}\u5E74${e.getMonth()+1}\u6708`}function Lt(e){return`${e.getMonth()+1}\u6708${e.getDate()}\u65E5\uFF08${lt[e.getDay()]}\uFF09`}function Te(e){return`${e.getMonth()+1}/${e.getDate()}\uFF08${lt[e.getDay()]}\uFF09`}function De(e){let t=X(e),n=t[0],r=t[6];return n.getMonth()===r.getMonth()?`${n.getMonth()+1}/${n.getDate()}\u301C${r.getMonth()+1}/${r.getDate()}`:`${n.getMonth()+1}/${n.getDate()}\u301C${r.getMonth()+1}/${r.getDate()}`}function Rt(e){let[t="",n=""]=String(e).split("T");return{date:t,time:n.slice(0,5)}}function J(e,t){return`${e}T${t}:00`}function Ot(e){let[t,n]=e.split(":").map(Number);return t*60+n}function He(e){return`${j(Math.floor(e/60))}:${j(e%60)}`}function ft(e,t){let{date:n,time:r}=Rt(e);return J(n,He(Ot(r)+t))}function Ne(e,t,n){let r=[];for(let s=Ot(e);s<=Ot(t);s+=n)r.push(He(s));return r}function mt(e){return m(e)===m(new Date)}function I(e){return`${e.getFullYear()}-${j(e.getMonth()+1)}`}function B(e){if(!/^\d{4}-\d{2}$/.test(String(e)))return new Date;let[t,n]=e.split("-").map(Number);return new Date(t,n-1,1)}function x(e=window.location.hash){let t=e.replace(/^#\/?/,""),[n="",r=""]=t.split("?"),s=n.split("/").filter(Boolean),i=new URLSearchParams(r),o=new Date;return s[0]==="month"?{name:"month",month:s[1]||I(o)}:s[0]==="week"?{name:"week",date:s[1]||m(o)}:s[0]==="day"?{name:"day",date:s[1]||m(o)}:s[0]==="booking"&&s[1]==="new"?{name:"booking-new",date:i.get("date")||m(o)}:s[0]==="booking"&&s[1]==="edit"&&s[2]?{name:"booking-edit",id:decodeURIComponent(s[2])}:s[0]==="history"?{name:"history"}:{name:"month",month:I(o)}}function v(e,{replace:t=!1}={}){let n=e.startsWith("#")?e:`#/${e.replace(/^\//,"")}`;if(t){history.replaceState(null,"",n),window.dispatchEvent(new HashChangeEvent("hashchange"));return}window.location.hash=n}var Me="\u305F\u307E\u30D5\u30A3\u30C3\u30C8\u4E88\u7D04",Ce="https://script.google.com/macros/s/AKfycbzQf3thjGYKpV13bH6V0n1ZKQT23Wvvx8K7CQhRNIuH6mAQwih9Cg28r3ETnz9AVB4Etw/exec",_=[{id:"tamai",name:"\u7389\u4E95",shortName:"\u7389\u4E95",color:"pink"},{id:"obayashi",name:"\u5927\u6797",shortName:"\u5927\u6797",color:"aqua"}],Q=[{id:"member",name:"\u901A\u5E38\u4E88\u7D04"},{id:"trial",name:"\u4F53\u9A13"},{id:"consultation",name:"\u898B\u5B66\u30FB\u76F8\u8AC7"},{id:"blocked",name:"\u4E88\u7D04\u30D6\u30ED\u30C3\u30AF"},{id:"tentative",name:"\u4EEE\u4E88\u7D04\u67A0"},{id:"event",name:"\u30A4\u30D9\u30F3\u30C8"}],Oe=[30,60,90],Le="09:00",Re="21:00",Be=15,Pe=5;var T=class{async listEvents(){throw new Error("listEvents must be implemented")}async getEvent(){throw new Error("getEvent must be implemented")}async createEvent(){throw new Error("createEvent must be implemented")}async updateEvent(){throw new Error("updateEvent must be implemented")}async deleteEvent(){throw new Error("deleteEvent must be implemented")}async findConflicts(){throw new Error("findConflicts must be implemented")}async findBufferWarnings(){throw new Error("findBufferWarnings must be implemented")}async listHistory(){throw new Error("listHistory must be implemented")}async deleteHistory(){throw new Error("deleteHistory must be implemented")}};function N(e,t,n=null,r=30){if(!t.trainerId)return[];let s=Date.parse(t.startAt),i=Date.parse(t.endAt),o=r*60*1e3;return!Number.isFinite(s)||!Number.isFinite(i)?[]:e.filter(a=>{if(a.id===n||a.trainerId!==t.trainerId)return!1;let c=Date.parse(a.startAt),d=Date.parse(a.endAt);if(!Number.isFinite(c)||!Number.isFinite(d))return!1;let l=s-d,h=c-i;return l>=0&&l<o||h>=0&&h<o})}var Ke="recurring:";function or(e){return/^https:\/\/script\.google\.com\/macros\/s\//.test(String(e||""))}function Fe(e){if(!or(e))throw new Error("Google\u30AB\u30EC\u30F3\u30C0\u30FC\u9023\u643A\u306EURL\u304C\u672A\u8A2D\u5B9A\u3067\u3059\u3002Apps Script\u3092\u30C7\u30D7\u30ED\u30A4\u3057\u3066\u304B\u3089 src/config.js \u306B /exec URL \u3092\u8A2D\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002")}function ar(e){return/同じ担当トレーナーに重複する予約があります|予約が見つかりませんでした|未対応の操作です|確認してください|入力してください|一致しません|予約IDがありません/.test(String(e||""))}function Ge(e,{mutation:t=!1}={}){if(e?.status==="success")return e;let n=new Error(e?.message||"Google\u30AB\u30EC\u30F3\u30C0\u30FC\u3068\u306E\u901A\u4FE1\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002");throw n.retryable=typeof e?.retryable=="boolean"?e.retryable:t&&!ar(n.message),typeof e?.code=="string"&&(n.code=e.code),n}function Z(e,t,{retryable:n=!0}={}){let r=new Error(e);return r.retryable=n,r.cause=t,r}function Bt(e,t){return t?{...e,mutationId:t}:e}function We(e){if(!e?.isRecurring)return e;let t=String(e.calendarEventId||e.id||"");if(!t||!e.startAt)return{...e,isRecurring:!0,readOnly:!0};let n=String(e.id||""),r=n.startsWith(Ke)?n:`${Ke}${encodeURIComponent(t)}:${e.startAt}`;return{...e,calendarEventId:t,id:r,isRecurring:!0,readOnly:!0}}var F=class extends T{constructor({endpoint:t=Ce,fetchImpl:n=(...r)=>globalThis.fetch(...r)}={}){super(),this.endpoint=t,this.fetchImpl=n}async get(t,n={}){Fe(this.endpoint);let r=new URL(this.endpoint);r.searchParams.set("action",t),Object.entries(n).forEach(([i,o])=>{o!=null&&r.searchParams.set(i,o)});let s;try{s=await this.fetchImpl(r,{method:"GET",redirect:"follow"})}catch(i){throw Z("Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306B\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",i)}if(!s.ok)throw Z("Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306B\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002");return Ge(await s.json())}async post(t,n={},{retryOnce:r=!!n.mutationId}={}){Fe(this.endpoint);let s=JSON.stringify({action:t,operatorId:V(),...n}),i=r?2:1;for(let o=0;o<i;o+=1)try{let a=await this.fetchImpl(this.endpoint,{method:"POST",redirect:"follow",body:s});if(!a.ok)throw Z(`Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306B\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\uFF08HTTP ${a.status}\uFF09`);return Ge(await a.json(),{mutation:!!n.mutationId})}catch(a){if(a?.retryable===!1)throw a;if(o+1<i)continue;throw a?.retryable?a:Z("Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306B\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",a)}throw Z("Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306B\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002")}async listEvents(t,n){return((await this.get("staffCalendarList",{startDate:t,endDate:n})).events||[]).map(We)}async getEvent(t){let n=await this.get("staffCalendarGet",{id:t});return n.event?We(n.event):null}async createEventWithHistory(t,{mutationId:n=""}={}){let r=await this.post("staffCalendarCreate",Bt({event:t},n));return{event:r.event,history:r.history||null}}async createEvent(t,n={}){return(await this.createEventWithHistory(t,n)).event}async updateEventWithHistory(t,n,{mutationId:r=""}={}){let s=await this.post("staffCalendarUpdate",Bt({id:t,event:n},r));return{event:s.event,history:s.history||null}}async updateEvent(t,n,r={}){return(await this.updateEventWithHistory(t,n,r)).event}async deleteEventWithHistory(t,{mutationId:n=""}={}){return{history:(await this.post("staffCalendarDelete",Bt({id:t},n))).history||null}}async deleteEvent(t,n={}){await this.deleteEventWithHistory(t,n)}async findConflicts(t,n=null){if(!t.trainerId)return[];let r=t.startAt.slice(0,10);return(await this.listEvents(r,r)).filter(i=>i.id===n||i.trainerId!==t.trainerId?!1:t.startAt<i.endAt&&t.endAt>i.startAt)}async findBufferWarnings(t,n=null){let r=t.startAt.slice(0,10);return N(await this.listEvents(r,r),t,n)}async listHistory(t=50){return(await this.get("staffCalendarHistory",{limit:t})).entries||[]}async deleteHistoryResult(t){let n=await this.post("staffCalendarHistoryDelete",{historyIds:(Array.isArray(t)?t:[t]).map(String).filter(Boolean)},{retryOnce:!1});return{deleted:n.deleted||[],acknowledged:n.acknowledged||n.deleted||[]}}async deleteHistory(t){return(await this.deleteHistoryResult(t)).deleted}};var qe=["\u5C71\u7530 \u82B1\u5B50","\u4F50\u85E4 \u4E00\u90CE","\u9234\u6728 \u7F8E\u9999","\u9AD8\u6A4B \u5065","\u4F0A\u85E4 \u548C\u5B50","\u4E2D\u6751 \u76F4\u5B50","\u5C0F\u6797 \u535A","\u68EE\u4E95 \u6075","\u91CE\u53E3 \u8AA0","\u897F\u539F \u7531\u7F8E"],Ye=["09:30","10:00","11:30","13:00","14:30","16:00","18:00","19:30"];function Ue({id:e,date:t,time:n,duration:r=60,customerName:s,trainerIndex:i,type:o="member",notes:a=""}){let c=J(t,n);return{id:e,customerName:s,trainerId:_[i%_.length].id,startAt:c,endAt:ft(c,r),duration:r,type:o,notes:a,status:"confirmed",source:"mock",createdAt:`${t}T08:00:00`,updatedAt:`${t}T08:00:00`}}function Pt(e=new Date){let t=new Date(e.getFullYear(),e.getMonth(),1),n=[],r=[1,3,4,5,6,8,10,11,12,14,16,18,19,20,22,25,27,29],s=1;r.forEach((o,a)=>{let c=m(R(t,o-1)),d=o===11?7:a%4+1;for(let l=0;l<d;l+=1)n.push(Ue({id:`mock-${s}`,date:c,time:Ye[(a+l)%Ye.length],duration:l%3===0?30:60,customerName:qe[(a*2+l)%qe.length],trainerIndex:a+l,type:o===11&&l===1?"trial":"member",notes:l===0&&a%3===0?"\u59FF\u52E2\u3068\u80A9\u307E\u308F\u308A\u3092\u78BA\u8A8D":""})),s+=1});let i=m(R(t,20));return n.push(Ue({id:`mock-${s}`,date:i,time:"12:00",duration:90,customerName:"\u30B9\u30BF\u30C3\u30D5\u4E88\u5B9A",trainerIndex:0,type:"blocked"})),n}function ze(e){return Q.find(t=>t.id===e)||Q[0]}var Ve="tamafit_staff_calendar_events_v1",je="tamafit_staff_calendar_history_v1";function cr(){return globalThis.crypto?.randomUUID?globalThis.crypto.randomUUID():`booking-${Date.now()}-${Math.random().toString(16).slice(2)}`}var pt=class extends T{constructor(t=globalThis.localStorage){super(),this.storage=t}readAll(){try{let n=this.storage.getItem(Ve);if(n)return JSON.parse(n)}catch{}let t=Pt();return this.writeAll(t),t}writeAll(t){try{this.storage.setItem(Ve,JSON.stringify(t))}catch{}}readHistory(){try{let t=JSON.parse(this.storage.getItem(je)||"[]");return Array.isArray(t)?t:[]}catch{return[]}}writeHistory(t){try{this.storage.setItem(je,JSON.stringify(t.slice(0,50)))}catch{}}addHistory(t,n,r){let s=r||n;s&&this.writeHistory([{timestamp:new Date().toISOString(),action:t,source:A()?.name||"\u672A\u8A2D\u5B9A\u7AEF\u672B",id:s.id,customerName:s.customerName,trainerName:s.trainerId==="tamai"?"\u7389\u4E95":s.trainerId==="obayashi"?"\u5927\u6797":"\u6307\u5B9A\u306A\u3057",startAt:s.startAt,endAt:s.endAt,typeName:{member:"\u901A\u5E38\u4E88\u7D04",trial:"\u4F53\u9A13",consultation:"\u898B\u5B66\u30FB\u76F8\u8AC7",blocked:"\u4E88\u7D04\u30D6\u30ED\u30C3\u30AF",tentative:"\u4EEE\u4E88\u7D04\u67A0",event:"\u30A4\u30D9\u30F3\u30C8"}[s.type]||s.type,notes:s.notes||"",beforeSummary:n&&r?`${n.startAt}\u301C${n.endAt} / ${n.customerName}`:""},...this.readHistory()])}async listEvents(t,n){return this.readAll().filter(r=>r.startAt.slice(0,10)>=t&&r.startAt.slice(0,10)<=n).sort((r,s)=>r.startAt.localeCompare(s.startAt))}async getEvent(t){return this.readAll().find(n=>n.id===t)||null}async createEvent(t){let n=new Date().toISOString(),r={...t,id:cr(),status:"confirmed",source:"staff-calendar",createdAt:n,updatedAt:n},s=this.readAll();return s.push(r),this.writeAll(s),this.addHistory("\u4F5C\u6210",null,r),r}async updateEvent(t,n){let r=this.readAll(),s=r.findIndex(o=>o.id===t);if(s<0)throw new Error("\u4E88\u7D04\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002");let i={...r[s]};return r[s]={...r[s],...n,id:t,updatedAt:new Date().toISOString()},this.writeAll(r),this.addHistory("\u5909\u66F4",i,r[s]),r[s]}async deleteEvent(t){let n=this.readAll(),r=n.find(i=>i.id===t),s=n.filter(i=>i.id!==t);if(s.length===n.length)throw new Error("\u4E88\u7D04\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002");this.writeAll(s),this.addHistory("\u524A\u9664",r,null)}async findConflicts(t,n=null){return t.trainerId?this.readAll().filter(r=>r.id===n||r.trainerId!==t.trainerId?!1:t.startAt<r.endAt&&t.endAt>r.startAt):[]}async findBufferWarnings(t,n=null){return N(this.readAll(),t,n)}async listHistory(t=50){return this.readHistory().slice(0,t)}async resetDemoData(){let t=Pt();return this.writeAll(t),t}};var dr=2e4,Xe=4;function Kt(e){return e&&typeof e.getItem=="function"&&typeof e.setItem=="function"}function Ft(e,t,n){return e.startDate<=t&&e.endDate>=n}function gt(e){return String(e?.startAt||"").slice(0,10)}function Gt(e,t,n){return e.filter(r=>gt(r)>=t&&gt(r)<=n).sort((r,s)=>r.startAt.localeCompare(s.startAt))}function Wt(e){let t=globalThis.crypto?.randomUUID?.()||`${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;return`${e}-${Date.now()}-${t}`}function Je(e,t,n=null){return t.trainerId?e.filter(r=>r.id===n||r.trainerId!==t.trainerId?!1:t.startAt<r.endAt&&t.endAt>r.startAt):[]}var yt=class extends T{constructor(t,{storage:n=globalThis.localStorage,storageKey:r="tamafit_staff_calendar_cache_v1",now:s=()=>Date.now(),ttlMs:i=dr}={}){super(),this.source=t,this.storage=n,this.storageKey=r,this.now=s,this.ttlMs=i,this.pendingRequests=new Map,this.cacheGeneration=0,this.snapshots=this.readSnapshots()}readSnapshots(){if(!Kt(this.storage))return[];try{let t=JSON.parse(this.storage.getItem(this.storageKey)||"[]");return Array.isArray(t)?t.filter(n=>n&&Array.isArray(n.events)&&n.startDate&&n.endDate&&n.fetchedAt!==void 0).map(n=>({...n,fetchedAt:n.events.some(r=>r.status==="pending")?0:n.fetchedAt})):[]}catch{return[]}}writeSnapshots(){if(Kt(this.storage))try{this.storage.setItem(this.storageKey,JSON.stringify(this.snapshots))}catch{}}getCachedEvents(t,n){let r=this.snapshots.filter(s=>Ft(s,t,n)).sort((s,i)=>i.fetchedAt-s.fetchedAt)[0];return r?{events:Gt(r.events,t,n),fetchedAt:r.fetchedAt,isFresh:this.now()-r.fetchedAt<this.ttlMs}:null}async listEvents(t,n){let r=this.getCachedEvents(t,n);return r?.isFresh?r.events:this.refreshEvents(t,n)}async refreshEvents(t,n){let r=`${t}:${n}`;if(this.pendingRequests.has(r))return this.pendingRequests.get(r);let s=this.cacheGeneration,i=this.source.listEvents(t,n).then(o=>{if(s!==this.cacheGeneration)return this.getCachedEvents(t,n)?.events||Gt(o,t,n);let a={startDate:t,endDate:n,events:[...o].sort((c,d)=>c.startAt.localeCompare(d.startAt)),fetchedAt:this.now()};return this.snapshots=[a,...this.snapshots.filter(c=>c.startDate!==t||c.endDate!==n)].slice(0,Xe),this.writeSnapshots(),Gt(a.events,t,n)}).finally(()=>this.pendingRequests.delete(r));return this.pendingRequests.set(r,i),i}invalidate(){if(this.cacheGeneration+=1,this.snapshots=[],this.pendingRequests.clear(),!!Kt(this.storage))try{this.storage.removeItem(this.storageKey)}catch{}}updateCachedEvents({removeIds:t=[],upsertEvents:n=[]}={}){this.cacheGeneration+=1;let r=new Set(t.filter(Boolean));n.forEach(i=>{i?.id&&r.add(i.id)});let s=this.snapshots.map(i=>{let o=i.events.some(c=>r.has(c.id)),a=i.events.filter(c=>!r.has(c.id));return n.forEach(c=>{let d=gt(c);d&&Ft(i,d,d)&&(a.push(c),o=!0)}),o?{...i,events:a.sort((c,d)=>c.startAt.localeCompare(d.startAt)),fetchedAt:this.now()}:i});n.forEach(i=>{let o=gt(i);!o||s.some(a=>Ft(a,o,o))||s.unshift({startDate:o,endDate:o,events:[i],fetchedAt:this.now()})}),this.snapshots=s.slice(0,Xe),this.writeSnapshots()}async getEvent(t){return this.snapshots.flatMap(r=>r.events).find(r=>r.id===t)||this.source.getEvent(t)}async createEvent(t){let n=await this.source.createEvent(t);return this.updateCachedEvents({upsertEvents:[n]}),n}async updateEvent(t,n){let r=await this.source.updateEvent(t,n);return this.updateCachedEvents({removeIds:[t],upsertEvents:[r]}),r}async deleteEvent(t){await this.source.deleteEvent(t),this.updateCachedEvents({removeIds:[t]})}analyzeCachedBooking(t,n=null){let r=t.startAt.slice(0,10),s=this.getCachedEvents(r,r);return s?{conflicts:Je(s.events,t,n),bufferWarnings:N(s.events,t,n),events:s.events,isFresh:s.isFresh}:null}async analyzeBooking(t,n=null){let r=this.analyzeCachedBooking(t,n);if(r)return r;let s=t.startAt.slice(0,10),i=await this.refreshEvents(s,s);return{conflicts:Je(i,t,n),bufferWarnings:N(i,t,n),events:i,isFresh:!0}}async findConflicts(t,n=null){return(await this.analyzeBooking(t,n)).conflicts}async findBufferWarnings(t,n=null){return(await this.analyzeBooking(t,n)).bufferWarnings}createEventOptimistic(t){let n=Wt("create"),r={id:`pending:${n}`,...t,status:"pending",source:"optimistic",isManaged:!0,lastUpdated:this.now()};this.updateCachedEvents({upsertEvents:[r]});let s=this.source.createEvent(t,{mutationId:n}).then(i=>(this.updateCachedEvents({removeIds:[r.id],upsertEvents:[i]}),i)).catch(i=>{throw this.updateCachedEvents({removeIds:[r.id]}),i});return{event:r,committed:s,mutationId:n}}async updateEventOptimistic(t,n){let r=await this.getEvent(t);if(!r)throw new Error("\u5909\u66F4\u3059\u308B\u4E88\u7D04\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002");let s=Wt("update"),i={...r,...n,id:t,status:"pending",source:"optimistic",lastUpdated:this.now()};this.updateCachedEvents({removeIds:[t],upsertEvents:[i]});let o=this.source.updateEvent(t,n,{mutationId:s}).then(a=>(this.updateCachedEvents({removeIds:[t],upsertEvents:[a]}),a)).catch(a=>{throw this.updateCachedEvents({removeIds:[t],upsertEvents:[r]}),a});return{event:i,previous:r,committed:o,mutationId:s}}async deleteEventOptimistic(t){let n=await this.getEvent(t);if(!n)throw new Error("\u524A\u9664\u3059\u308B\u4E88\u7D04\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002");let r=Wt("delete");this.updateCachedEvents({removeIds:[t]});let s=this.source.deleteEvent(t,{mutationId:r}).then(()=>n).catch(i=>{throw this.updateCachedEvents({upsertEvents:[n]}),i});return{event:n,committed:s,mutationId:r}}async listHistory(t=50){return this.source.listHistory(t)}};function D(e){return[e?.action||"",e?.customerName||"",e?.startAt||"",e?.endAt||"",e?.beforeSummary||""].join("|")}var lr=3e4,Qe=24,G=50,qt=[1500,4e3,1e4,3e4,6e4];function tt(e,t,n){try{return JSON.parse(e?.getItem(t)||"null")??n}catch{return n}}function bt(e,t,n){try{e?.setItem(t,JSON.stringify(n))}catch{}}function Yt(e){let t=globalThis.crypto?.randomUUID?.()||`${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;return`${e}-${Date.now()}-${t}`}function ur(e){return String(e?.startAt||"").slice(0,10)}function Ut(e,t,n){let r=ur(e);return r>=t&&r<=n}function wt(e){return[...e].sort((t,n)=>t.startAt.localeCompare(n.startAt))}function hr(e){return e==="tamai"?"\u7389\u4E95":e==="obayashi"?"\u5927\u6797":"\u6307\u5B9A\u306A\u3057"}function fr(e){return{member:"\u901A\u5E38\u4E88\u7D04",trial:"\u4F53\u9A13",consultation:"\u898B\u5B66\u30FB\u76F8\u8AC7",blocked:"\u4E88\u7D04\u30D6\u30ED\u30C3\u30AF",tentative:"\u4EEE\u4E88\u7D04\u67A0",event:"\u30A4\u30D9\u30F3\u30C8"}[e]||e||"\u4E88\u5B9A"}function mr(e,t,n=null){return t.trainerId?e.filter(r=>r.id===n||r.trainerId!==t.trainerId?!1:t.startAt<r.endAt&&t.endAt>r.startAt):[]}var vt=class extends T{constructor(t,{storage:n=globalThis.localStorage,storageKey:r="tamafit_staff_calendar_local_first_v1",now:s=()=>Date.now(),ttlMs:i=lr}={}){super(),this.source=t,this.storage=n,this.storageKey=r,this.now=s,this.ttlMs=i,this.recordsKey=`${r}:records`,this.coverageKey=`${r}:coverage`,this.outboxKey=`${r}:outbox`,this.historyKey=`${r}:history`,this.records=tt(n,this.recordsKey,[]),this.coverage=tt(n,this.coverageKey,[]),this.outbox=tt(n,this.outboxKey,[]),this.history=tt(n,this.historyKey,[]),this.listeners=new Set,this.syncing=!1,this.retryTimer=null,this.refreshes=new Map,this.migrateLegacyCache(),queueMicrotask(()=>this.syncNow())}migrateLegacyCache(){if(this.records.length)return;let t=tt(this.storage,"tamafit_staff_calendar_google_cache_v1",[]);if(!Array.isArray(t)||!t.length)return;let n=new Map;t.forEach(r=>{(r?.events||[]).forEach(s=>n.set(s.id,s))}),this.records=wt([...n.values()]),this.coverage=t.filter(r=>r?.startDate&&r?.endDate).map(r=>({startDate:r.startDate,endDate:r.endDate,fetchedAt:r.fetchedAt||0})).slice(0,Qe),this.persist()}persist(){bt(this.storage,this.recordsKey,this.records),bt(this.storage,this.coverageKey,this.coverage),bt(this.storage,this.outboxKey,this.outbox),bt(this.storage,this.historyKey,this.history.slice(0,G))}onSyncFailure(t){return this.listeners.add(t),()=>this.listeners.delete(t)}emitFailure(t){this.listeners.forEach(n=>{try{n(t)}catch{}})}getCachedEvents(t,n){let r=this.coverage.filter(s=>s.startDate<=t&&s.endDate>=n).sort((s,i)=>i.fetchedAt-s.fetchedAt)[0];return{events:wt(this.records.filter(s=>Ut(s,t,n))),fetchedAt:r?.fetchedAt||0,isFresh:!!(r&&this.now()-r.fetchedAt<this.ttlMs)}}getEventCached(t){return this.records.find(n=>n.id===t)||null}getCachedHistory(){return this.history.slice(0,G)}async listEvents(t,n){return this.getCachedEvents(t,n).events}async getEvent(t){let n=this.getEventCached(t);if(n)return n;let r=await this.source.getEvent(t);return r&&this.upsertRecord(r),r}async refreshEvents(t,n){let r=`${t}:${n}`;if(this.refreshes.has(r))return this.refreshes.get(r);let s=this.source.listEvents(t,n).then(i=>{let o=new Set(this.outbox.filter(h=>h.kind==="update"||h.kind==="delete").map(h=>h.targetId)),a=this.records.filter(h=>Ut(h,t,n)&&(h.syncState==="pending"||o.has(h.id)||String(h.id).startsWith("local:"))),c=this.records.filter(h=>!Ut(h,t,n)),d=i.filter(h=>!o.has(h.id)),l=new Map;return[...c,...d,...a].forEach(h=>l.set(h.id,h)),this.records=wt([...l.values()]),this.coverage=[{startDate:t,endDate:n,fetchedAt:this.now()},...this.coverage.filter(h=>h.startDate!==t||h.endDate!==n)].slice(0,Qe),this.persist(),this.getCachedEvents(t,n).events}).finally(()=>this.refreshes.delete(r));return this.refreshes.set(r,s),s}refreshHistory(){return this.source.listHistory(G).then(t=>{let n=this.history.filter(s=>s.localOnly),r=new Set;return this.history=[...n,...t].filter(s=>{let i=`${s.timestamp}|${s.action}|${s.id}|${s.customerName}`;return r.has(i)?!1:(r.add(i),!0)}).slice(0,G),this.persist(),this.history})}async listHistory(t=G){return this.history.slice(0,t)}upsertRecord(t,n=""){let r=new Set([n,t?.id].filter(Boolean));this.records=wt([...this.records.filter(s=>!r.has(s.id)),...t?[t]:[]]),this.persist()}removeRecord(t){this.records=this.records.filter(n=>n.id!==t),this.persist()}appendLocalHistory(t,n,r){let s=r||n;if(!s)return;let i=new Date(this.now()).toISOString();this.history=[{timestamp:i,action:t,source:A()?.name||"\u672A\u8A2D\u5B9A\u7AEF\u672B",id:s.id,customerName:s.customerName,trainerName:hr(s.trainerId),startAt:s.startAt,endAt:s.endAt,typeName:fr(s.type),notes:s.notes||"",beforeSummary:n&&r?`${n.startAt}\u301C${n.endAt} / ${n.customerName}`:"",localOnly:!0},...this.history].slice(0,G),this.persist()}analyzeCachedBooking(t,n=null){let r=t.startAt.slice(0,10),s=this.getCachedEvents(r,r).events;return{conflicts:mr(s,t,n),bufferWarnings:N(s,t,n),events:s}}async analyzeBooking(t,n=null){return this.analyzeCachedBooking(t,n)}async findConflicts(t,n=null){return this.analyzeCachedBooking(t,n).conflicts}async findBufferWarnings(t,n=null){return this.analyzeCachedBooking(t,n).bufferWarnings}createEventOptimistic(t){let n=Yt("create"),r=`local:${n}`,s={...t,id:r,status:"confirmed",syncState:"pending",source:"local-first",isManaged:!0,lastUpdated:this.now()};return this.upsertRecord(s),this.appendLocalHistory("\u4F5C\u6210",null,s),this.outbox.push({id:n,kind:"create",targetId:r,input:t,before:null,createdAt:this.now(),attempts:0,notified:!1}),this.persist(),queueMicrotask(()=>this.syncNow()),{event:s,mutationId:n}}updateEventOptimistic(t,n){let r=this.getEventCached(t);if(!r)throw new Error("\u5909\u66F4\u3059\u308B\u4E88\u7D04\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002");let s=Yt("update"),i={...r,...n,id:t,status:"confirmed",syncState:"pending",source:"local-first",lastUpdated:this.now()};return this.upsertRecord(i),this.appendLocalHistory("\u5909\u66F4",r,i),this.outbox.push({id:s,kind:"update",targetId:t,input:n,before:r,createdAt:this.now(),attempts:0,notified:!1}),this.persist(),queueMicrotask(()=>this.syncNow()),{event:i,previous:r,mutationId:s}}deleteEventOptimistic(t){let n=this.getEventCached(t);if(!n)throw new Error("\u524A\u9664\u3059\u308B\u4E88\u7D04\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002");let r=Yt("delete");return this.removeRecord(t),this.appendLocalHistory("\u524A\u9664",n,null),this.outbox.push({id:r,kind:"delete",targetId:t,input:null,before:n,createdAt:this.now(),attempts:0,notified:!1}),this.persist(),queueMicrotask(()=>this.syncNow()),{event:n,mutationId:r}}async createEvent(t){return this.createEventOptimistic(t).event}async updateEvent(t,n){return this.updateEventOptimistic(t,n).event}async deleteEvent(t){this.deleteEventOptimistic(t)}rewriteTargetId(t,n){this.outbox.forEach(r=>{r.targetId===t&&(r.targetId=n),r.before?.id===t&&(r.before={...r.before,id:n})})}rollback(t,n){t.kind==="create"?this.removeRecord(t.targetId):t.before&&this.upsertRecord({...t.before,syncState:void 0}),this.outbox=this.outbox.filter(r=>r.id!==t.id),this.persist(),this.emitFailure({op:t,error:n,rolledBack:!0})}scheduleRetry(t,n){t.attempts=Number(t.attempts||0)+1;let r=Math.min(t.attempts-1,qt.length-1);t.nextAttemptAt=this.now()+qt[r],t.attempts>=3&&!t.notified&&(t.notified=!0,this.emitFailure({op:t,error:n,rolledBack:!1,deferred:!0})),this.persist(),clearTimeout(this.retryTimer),this.retryTimer=setTimeout(()=>this.syncNow(),qt[r])}async syncOperation(t){if(t.kind==="create"){let n=await this.source.createEvent(t.input,{mutationId:t.id}),r=t.targetId,s=this.outbox.filter(o=>o!==t&&o.targetId===r);this.rewriteTargetId(r,n.id);let i=this.getEventCached(r);this.removeRecord(r),s.some(o=>o.kind==="delete")||this.upsertRecord(s.length&&i?{...i,id:n.id,syncState:"pending",source:"local-first"}:{...n,syncState:void 0});return}if(t.kind==="update"){let n=await this.source.updateEvent(t.targetId,t.input,{mutationId:t.id});this.outbox.some(s=>s!==t&&s.targetId===t.targetId)||this.upsertRecord({...n,syncState:void 0});return}t.kind==="delete"&&await this.source.deleteEvent(t.targetId,{mutationId:t.id})}async syncNow(){if(!(this.syncing||!this.outbox.length)&&!(typeof navigator<"u"&&navigator.onLine===!1)){this.syncing=!0,clearTimeout(this.retryTimer);try{for(;this.outbox.length;){let t=this.outbox[0];if(t.nextAttemptAt&&t.nextAttemptAt>this.now()){this.scheduleRetry(t,new Error("\u518D\u8A66\u884C\u5F85\u3061"));break}try{await this.syncOperation(t),this.outbox.shift(),this.persist()}catch(n){if(n?.retryable!==!1){this.scheduleRetry(t,n);break}this.rollback(t,n)}}}finally{this.syncing=!1}}}};var pr=90,gr=41,yr="recurring:",Ze=50;function en(e,t){return Math.round((L(t).getTime()-L(e).getTime())/864e5)}function jt(e){let t=new Date(e.getFullYear(),e.getMonth(),1),n=new Date(e.getFullYear(),e.getMonth()+1,0);return{startDate:m(t),endDate:m(n)}}function tn(e,t){let n=L(e),r=L(t);if(!(en(e,t)===gr&&n.getDay()===0&&r.getDay()===6))return{startDate:e,endDate:t};let i=new Date(n.getFullYear(),n.getMonth(),n.getDate()+7);return jt(i)}function br(e){return`${yr}${encodeURIComponent(e.id)}:${e.startAt}`}function zt(e,t){try{let n=JSON.parse(e?.getItem(t)||"[]");return new Set(Array.isArray(n)?n.map(String):[])}catch{return new Set}}function Vt(e,t,n){try{e?.setItem(t,JSON.stringify([...n]))}catch{}}function wr(e){return String(e||"").startsWith("local:")||String(e||"").startsWith("local-legacy:")}function vr(e,t=new Set){let n=new Map;return e.forEach(r=>n.set(r.id,(n.get(r.id)||0)+1)),n.forEach((r,s)=>{r>1&&t.add(s)}),e.map(r=>t.has(r.id)?{...r,calendarEventId:r.id,id:br(r),isRecurring:!0,readOnly:!0}:r)}function Sr(e,t){return new Proxy(e,{get(n,r,s){if(r==="listEvents")return async(...o)=>vr(await n.listEvents(...o),t);let i=Reflect.get(n,r,s);return typeof i=="function"?i.bind(n):i}})}var St=class extends vt{constructor(t,n={}){let r=new Set;super(Sr(t,r),n),this.knownRecurringSeriesIds=r,this.changeListeners=new Set,this.historyDeleteSyncing=!1,this.historyHiddenIdsKey=`${this.storageKey}:history-hidden-ids`,this.historyHiddenMutationIdsKey=`${this.storageKey}:history-hidden-mutations`,this.historyHiddenSemanticKeysKey=`${this.storageKey}:history-hidden-semantic`,this.hiddenHistoryIds=zt(this.storage,this.historyHiddenIdsKey),this.hiddenHistoryMutationIds=zt(this.storage,this.historyHiddenMutationIdsKey),this.hiddenHistorySemanticKeys=zt(this.storage,this.historyHiddenSemanticKeysKey),this.ensureHistoryIds(),queueMicrotask(()=>this.syncHistoryDeletes())}onChange(t){return this.changeListeners.add(t),()=>this.changeListeners.delete(t)}emitChange(){this.changeListeners.forEach(t=>{try{t()}catch{}})}getCachedEvents(t,n){let r=tn(t,n);return super.getCachedEvents(r.startDate,r.endDate)}ensureHistoryIds(){let t=!1;this.history=this.history.map((n,r)=>{if(n?.historyId)return n;t=!0;let s=encodeURIComponent(D(n)).slice(0,180);return{...n,historyId:`local-legacy:${s}:${r}`}}),t&&this.persist()}persistHistoryDeletionState(){Vt(this.storage,this.historyHiddenIdsKey,this.hiddenHistoryIds),Vt(this.storage,this.historyHiddenMutationIdsKey,this.hiddenHistoryMutationIds),Vt(this.storage,this.historyHiddenSemanticKeysKey,this.hiddenHistorySemanticKeys)}markNewestLocalHistory(t){let n=this.history[0];n?.localOnly&&(this.history[0]={...n,historyId:`local:${t}`,mutationId:t},this.persist())}createEventOptimistic(t){let n=super.createEventOptimistic(t);return this.markNewestLocalHistory(n.mutationId),n}updateEventOptimistic(t,n){let r=super.updateEventOptimistic(t,n);return this.markNewestLocalHistory(r.mutationId),r}deleteEventOptimistic(t){let n=super.deleteEventOptimistic(t);return this.markNewestLocalHistory(n.mutationId),n}async refreshOneRange(t,n){let r=this.getCachedEvents(t,n);if(r.isFresh)return r.events;let s=await super.refreshEvents(t,n);return this.emitChange(),s}async prefetchCurrentAndNextMonth(){let t=new Date(this.now()),n=[jt(t),jt(K(t,1))];for(let r of n)try{await this.refreshOneRange(r.startDate,r.endDate)}catch{}return this.getCachedEvents(n[0].startDate,n[1].endDate).events}async refreshEvents(t,n){if(en(t,n)>pr)return this.prefetchCurrentAndNextMonth();let r=tn(t,n);return this.refreshOneRange(r.startDate,r.endDate)}async refreshHistory(){let t=await this.source.listHistory(Ze);t.forEach(s=>{let i=s.mutationId&&this.hiddenHistoryMutationIds.has(String(s.mutationId)),o=D(s),a=this.hiddenHistorySemanticKeys.has(o);!i&&!a||(s.historyId&&this.hiddenHistoryIds.add(String(s.historyId)),i&&this.hiddenHistoryMutationIds.delete(String(s.mutationId)),a&&this.hiddenHistorySemanticKeys.delete(o))});let n=this.history.filter(s=>!(!s.localOnly||s.historyId&&this.hiddenHistoryIds.has(String(s.historyId))||s.mutationId&&this.hiddenHistoryMutationIds.has(String(s.mutationId))||this.hiddenHistorySemanticKeys.has(D(s)))),r=new Set;return this.history=[...t,...n].filter(s=>{if(s.historyId&&this.hiddenHistoryIds.has(String(s.historyId))||s.mutationId&&this.hiddenHistoryMutationIds.has(String(s.mutationId))||this.hiddenHistorySemanticKeys.has(D(s)))return!1;let i=s.mutationId?`mutation:${s.mutationId}`:`semantic:${D(s)}`;return r.has(i)?!1:(r.add(i),!0)}).slice(0,Ze),this.persist(),this.persistHistoryDeletionState(),this.emitChange(),queueMicrotask(()=>this.syncHistoryDeletes()),this.history}deleteHistoryOptimistic(t){let n=new Set((Array.isArray(t)?t:[t]).map(String).filter(Boolean));if(!n.size)return[];let r=this.history.filter(s=>n.has(String(s.historyId||"")));return r.forEach(s=>{let i=String(s.historyId||"");wr(i)?s.mutationId?this.hiddenHistoryMutationIds.add(String(s.mutationId)):this.hiddenHistorySemanticKeys.add(D(s)):this.hiddenHistoryIds.add(i)}),this.history=this.history.filter(s=>!n.has(String(s.historyId||""))),this.persist(),this.persistHistoryDeletionState(),this.emitChange(),queueMicrotask(()=>this.syncHistoryDeletes()),r}async syncHistoryDeletes(){if(this.historyDeleteSyncing||!this.hiddenHistoryIds.size||typeof navigator<"u"&&navigator.onLine===!1||typeof this.source.deleteHistory!="function")return;this.historyDeleteSyncing=!0;let t=[...this.hiddenHistoryIds];try{await this.source.deleteHistory(t),t.forEach(n=>this.hiddenHistoryIds.delete(n)),this.persistHistoryDeletionState()}catch{}finally{this.historyDeleteSyncing=!1}}rollback(t,n){let r=this.outbox.slice(1).filter(s=>s.targetId===t.targetId);if(t.kind==="create"&&r.length){let s=new Set(r.map(i=>i.id));this.outbox=this.outbox.filter(i=>!s.has(i.id))}if(t.kind==="update"&&r.length){this.outbox=this.outbox.filter(s=>s.id!==t.id),this.persist(),this.emitChange();return}super.rollback(t,n),this.emitChange()}async retryPendingNow(){return this.syncNow({manual:!0})}checkedOperation(t,n){if(this.syncing)throw new Error("\u540C\u671F\u4E2D\u3067\u3059\u3002\u5B8C\u4E86\u5F8C\u306B\u3082\u3046\u4E00\u5EA6\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002");let r=this.outbox.filter(o=>o.id===t),s=r[0];if(!t||r.length!==1||!s.targetId||!["create","update","delete"].includes(s.kind)||this.storage.getItem(this.outboxKey)!==JSON.stringify(this.outbox))throw new Error("\u672A\u540C\u671F\u64CD\u4F5C\u304C\u5909\u308F\u308A\u307E\u3057\u305F\u3002\u753B\u9762\u3092\u66F4\u65B0\u3057\u3066\u304F\u3060\u3055\u3044\u3002");let i=this.outbox.filter(o=>o.targetId===s.targetId);if(n&&i.at(-1)!==s)throw new Error("\u540C\u3058\u4E88\u7D04\u306E\u65B0\u3057\u3044\u64CD\u4F5C\u304B\u3089\u7834\u68C4\u3057\u3066\u304F\u3060\u3055\u3044\u3002");if(!n&&i[0]!==s)throw new Error("\u540C\u3058\u4E88\u7D04\u306E\u53E4\u3044\u64CD\u4F5C\u304B\u3089\u9001\u4FE1\u3057\u3066\u304F\u3060\u3055\u3044\u3002");return s}discardPending(t){let n=this.checkedOperation(t,!0);if(n.kind==="create"?!n.targetId.startsWith("local:"):n.before?.id!==n.targetId)throw new Error("\u5143\u306E\u4E88\u7D04\u3092\u78BA\u8A8D\u3067\u304D\u306A\u3044\u305F\u3081\u7834\u68C4\u3067\u304D\u307E\u305B\u3093\u3002");if(this.storage.getItem(this.recordsKey)!==JSON.stringify(this.records)||this.storage.getItem(this.historyKey)!==JSON.stringify(this.history))throw new Error("\u7AEF\u672B\u306E\u4E88\u7D04\u307E\u305F\u306F\u5C65\u6B74\u304C\u5909\u308F\u308A\u307E\u3057\u305F\u3002\u753B\u9762\u3092\u66F4\u65B0\u3057\u3066\u304F\u3060\u3055\u3044\u3002");let r=this.outbox.filter(c=>c!==n),s=this.records.filter(c=>c.id!==n.targetId);if(n.kind!=="create"){let c=r.some(d=>d.targetId===n.targetId);s.push({...n.before,syncState:c?"pending":void 0}),s.sort((d,l)=>d.startAt.localeCompare(l.startAt))}let i=this.history.filter(c=>!(c.localOnly&&c.mutationId===t)),o=[[this.recordsKey,s],[this.historyKey,i],[this.outboxKey,r]],a=[];try{for(let[c,d]of o){let l=this.storage.getItem(c);this.storage.setItem(c,JSON.stringify(d)),a.push([c,l])}}catch{for(let[c,d]of a.reverse())d===null?this.storage.removeItem(c):this.storage.setItem(c,d);throw new Error("\u7AEF\u672B\u306B\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3002\u7834\u68C4\u3092\u4E2D\u6B62\u3057\u307E\u3057\u305F\u3002")}Object.assign(this,{records:s,history:i,outbox:r}),this.emitChange()}retryPendingOne(t){let n=this.checkedOperation(t,!1);return this.syncNow({manual:!0,selected:n})}async syncNow({manual:t=!1,selected:n=null}={}){if(this.syncing)return{status:"busy",remaining:this.outbox.length};if(!this.outbox.length)return this.syncHistoryDeletes(),{status:"empty",remaining:0};if(typeof navigator<"u"&&navigator.onLine===!1)return{status:"offline",remaining:this.outbox.length};this.syncing=!0,n||clearTimeout(this.retryTimer);let r=0,s="done",i="";try{for(;this.outbox.length;){let o=n||this.outbox[0];if(o.needsReview&&!t){s="review",i=o.lastError||"Google\u5074\u306B\u91CD\u8907\u306E\u53EF\u80FD\u6027\u304C\u3042\u308B\u305F\u3081\u3001\u81EA\u52D5\u518D\u9001\u3092\u505C\u6B62\u3057\u3066\u3044\u307E\u3059\u3002";break}if(!t&&o.nextAttemptAt&&o.nextAttemptAt>this.now()){let a=Math.max(50,o.nextAttemptAt-this.now());clearTimeout(this.retryTimer),this.retryTimer=setTimeout(()=>this.syncNow(),a),s="waiting";break}try{if(o.kind==="create"&&(t||Number(o.attempts||0)>0||o.needsReview)){let a=String(o.input?.startAt||"").slice(0,10);if(!/^\d{4}-\d{2}-\d{2}$/.test(a))throw new Error("\u672A\u540C\u671F\u4E88\u7D04\u306E\u65E5\u4ED8\u3092\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002");if((await this.source.listEvents(a,a)).filter(l=>(String(l.trainerId||"")===String(o.input?.trainerId||"")||!l.trainerId&&String(l.customerName||"").replace(/様+$/,"").trim()===String(o.input?.customerName||"").replace(/様+$/,"").trim())&&String(l.startAt||"")<String(o.input?.endAt||"")&&String(o.input?.startAt||"")<String(l.endAt||"")).length){o.needsReview=!0,o.lastError="Google\u306B\u540C\u3058\u62C5\u5F53\u8005\u30FB\u6642\u9593\u5E2F\u306E\u5225ID\u306E\u4E88\u7D04\u304C\u3042\u308A\u307E\u3059\u3002\u4E8C\u91CD\u767B\u9332\u3092\u907F\u3051\u308B\u305F\u3081\u9001\u4FE1\u3092\u6B62\u3081\u307E\u3057\u305F\u3002",o.lastAttemptAt=this.now(),this.persist(),this.emitChange(),s="review",i=o.lastError;break}o.needsReview=!1}if(t&&(o.nextAttemptAt=0,this.persist()),await this.syncOperation(o),this.outbox=this.outbox.filter(a=>a!==o),r+=1,this.persist(),this.emitChange(),n)break}catch(a){if(o.lastError=String(a?.message||"Google\u3078\u306E\u540C\u671F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002"),o.lastAttemptAt=this.now(),n){o.needsReview=!0,this.persist(),i=o.lastError,s="review";break}if(a?.retryable!==!1){this.scheduleRetry(o,a),this.emitChange(),s="retrying",i=o.lastError;break}this.rollback(o,a),s="rejected",i=String(a?.message||"Google\u3078\u306E\u540C\u671F\u304C\u62D2\u5426\u3055\u308C\u307E\u3057\u305F\u3002")}}}finally{this.syncing=!1,this.emitChange()}return n||this.syncHistoryDeletes(),!this.outbox.length&&(this.hiddenHistoryMutationIds.size||this.hiddenHistorySemanticKeys.size)&&this.refreshHistory().catch(()=>{}),{status:s,succeeded:r,remaining:this.outbox.length,reason:i}}};var Qt=50,Ir="Google\u30AB\u30EC\u30F3\u30C0\u30FC\u76F4\u63A5\u64CD\u4F5C";function nn(e,t){try{let n=JSON.parse(e?.getItem(t)||"[]");return new Set(Array.isArray(n)?n.map(String):[])}catch{return new Set}}function rn(e,t,n){try{e?.setItem(t,JSON.stringify([...n]))}catch{}}function on(e){let t=String(e||"");if(!t)return"";let n=NaN;if(/Z$/.test(t))n=Date.parse(t);else{let r=t.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);r&&(n=Date.parse(`${r[1]}-${r[2]}-${r[3]}T${r[4]}:${r[5]}:00+09:00`))}return Number.isFinite(n)?String(Math.floor(n/6e4)):t.slice(0,16)}function et(e){return[e?.action||"",e?.customerName||"",e?.startAt||"",e?.endAt||"",on(e?.timestamp)].join("|")}function sn(e){let t=on(e?.timestamp);return/^\d+$/.test(t)?Number(t):0}function Xt(e){let t=String(e?.historyId||"");return!!(t&&!t.startsWith("local:")&&!t.startsWith("local-legacy:"))}function Jt(e,t,n=()=>!1){let r=[...Array.isArray(e)?e:[],...Array.isArray(t)?t:[]],s=new Set,i=new Set,o=new Set,a=[];return r.forEach(c=>{if(!c||n(c))return;let d=String(c.mutationId||""),l=String(c.historyId||""),h=et(c);d&&s.has(d)||l&&i.has(l)||h&&o.has(h)||(d&&s.add(d),l&&i.add(l),h&&o.add(h),a.push(c))}),a.sort((c,d)=>sn(d)-sn(c)).slice(0,Qt)}var It=class extends St{constructor(t,n={}){super(t,n),this.historyPendingDeleteIdsKey=`${this.storageKey}:history-pending-delete-ids-v2`,this.historyHiddenLegacyKeysKey=`${this.storageKey}:history-hidden-legacy-ops-v2`,this.historyMigrationKey=`${this.storageKey}:history-migration-v2`,this.pendingHistoryDeleteIds=nn(this.storage,this.historyPendingDeleteIdsKey),this.hiddenHistoryLegacyKeys=nn(this.storage,this.historyHiddenLegacyKeysKey),this.hiddenHistoryIds.forEach(r=>this.pendingHistoryDeleteIds.add(r)),this.migrateHistoryV2(),this.persistHistoryV2State(),queueMicrotask(()=>this.syncHistoryDeletes())}persistHistoryV2State(){this.persistHistoryDeletionState(),rn(this.storage,this.historyPendingDeleteIdsKey,this.pendingHistoryDeleteIds),rn(this.storage,this.historyHiddenLegacyKeysKey,this.hiddenHistoryLegacyKeys)}migrateHistoryV2(){if(this.storage?.getItem(this.historyMigrationKey)==="done")return;let t=this.history.filter(r=>Xt(r)),n=this.history.filter(r=>!Xt(r));this.history=Jt(t,n,r=>this.isHistoryHidden(r)),this.persist();try{this.storage?.setItem(this.historyMigrationKey,"done")}catch{}}isHistoryHidden(t){let n=String(t?.historyId||""),r=String(t?.mutationId||"");return!!(n&&this.hiddenHistoryIds.has(n)||r&&this.hiddenHistoryMutationIds.has(r)||this.hiddenHistorySemanticKeys.has(D(t))||this.hiddenHistoryLegacyKeys.has(et(t)))}hideHistoryEntry(t,{queueServerDelete:n=!0}={}){if(!t)return;let r=String(t.historyId||""),s=String(t.mutationId||""),i=et(t);r&&Xt(t)&&(this.hiddenHistoryIds.add(r),n&&this.pendingHistoryDeleteIds.add(r)),s&&this.hiddenHistoryMutationIds.add(s),i&&this.hiddenHistoryLegacyKeys.add(i),this.hiddenHistorySemanticKeys.add(D(t))}isLegacyRecurringAudit(t){if(t?.source!==Ir||t?.action!=="\u5909\u66F4")return!1;let n=String(t?.id||"");return!!(n&&this.knownRecurringSeriesIds.has(n))}purgeKnownRecurringHistory(){let t=!1;this.history.forEach(n=>{this.isLegacyRecurringAudit(n)&&(this.hideHistoryEntry(n),t=!0)}),t&&(this.history=this.history.filter(n=>!this.isLegacyRecurringAudit(n)),this.persist(),this.persistHistoryV2State(),this.emitChange(),queueMicrotask(()=>this.syncHistoryDeletes()))}async refreshOneRange(t,n){let r=await super.refreshOneRange(t,n),s=!1;return r.forEach(i=>{if(!i?.isRecurring)return;let o=String(i.calendarEventId||i.id||"");!o||this.knownRecurringSeriesIds.has(o)||(this.knownRecurringSeriesIds.add(o),s=!0)}),s&&this.purgeKnownRecurringHistory(),r}async refreshHistory(){let t=await this.source.listHistory(Qt),n=[];t.forEach(s=>{if(this.isLegacyRecurringAudit(s)||this.isHistoryHidden(s)){this.hideHistoryEntry(s);return}n.push(s)});let r=this.history.filter(s=>s.localOnly&&!this.isHistoryHidden(s));return this.history=Jt(n,r,s=>this.isHistoryHidden(s)),this.persist(),this.persistHistoryV2State(),this.emitChange(),queueMicrotask(()=>this.syncHistoryDeletes()),this.history}deleteHistoryOptimistic(t){let n=new Set((Array.isArray(t)?t:[t]).map(String).filter(Boolean));if(!n.size)return[];let r=this.history.filter(s=>n.has(String(s.historyId||"")));return r.forEach(s=>this.hideHistoryEntry(s)),this.history=this.history.filter(s=>!n.has(String(s.historyId||""))),this.persist(),this.persistHistoryV2State(),this.emitChange(),queueMicrotask(()=>this.syncHistoryDeletes()),r}promoteMutationHistory(t,n){let r=String(t||"");if(!r)return;let s=this.history.find(a=>String(a.mutationId||"")===r);if(this.hiddenHistoryMutationIds.has(r)||s&&this.isHistoryHidden(s)){n&&this.hideHistoryEntry({...n,mutationId:n.mutationId||r}),this.history=this.history.filter(a=>String(a.mutationId||"")!==r),this.persist(),this.persistHistoryV2State(),queueMicrotask(()=>this.syncHistoryDeletes());return}if(!n)return;let i={...n,mutationId:n.mutationId||r,localOnly:!1},o=et(i);this.history=this.history.filter(a=>String(a.mutationId||"")!==r&&et(a)!==o),this.history=Jt([i],this.history,a=>this.isHistoryHidden(a)),this.persist()}async syncHistoryDeletes(){if(this.historyDeleteSyncing||!this.pendingHistoryDeleteIds.size||typeof navigator<"u"&&navigator.onLine===!1||typeof this.source.deleteHistory!="function"&&typeof this.source.deleteHistoryResult!="function")return;this.historyDeleteSyncing=!0;let t=[...this.pendingHistoryDeleteIds].slice(0,Qt);try{let n=[];if(typeof this.source.deleteHistoryResult=="function"){let r=await this.source.deleteHistoryResult(t);n=r?.acknowledged||r?.deleted||[]}else n=await this.source.deleteHistory(t);n.map(String).forEach(r=>this.pendingHistoryDeleteIds.delete(r)),this.persistHistoryV2State()}catch{}finally{this.historyDeleteSyncing=!1}}async syncOperation(t){if(t.kind==="create"){let n=typeof this.source.createEventWithHistory=="function"?await this.source.createEventWithHistory(t.input,{mutationId:t.id}):{event:await this.source.createEvent(t.input,{mutationId:t.id}),history:null},r=n.event,s=t.targetId,i=this.outbox.filter(a=>a!==t&&a.targetId===s);this.rewriteTargetId(s,r.id);let o=this.getEventCached(s);this.removeRecord(s),i.some(a=>a.kind==="delete")||this.upsertRecord(i.length&&o?{...o,id:r.id,syncState:"pending",source:"local-first"}:{...r,syncState:void 0}),this.promoteMutationHistory(t.id,n.history);return}if(t.kind==="update"){let n=typeof this.source.updateEventWithHistory=="function"?await this.source.updateEventWithHistory(t.targetId,t.input,{mutationId:t.id}):{event:await this.source.updateEvent(t.targetId,t.input,{mutationId:t.id}),history:null};this.outbox.some(s=>s!==t&&s.targetId===t.targetId)||this.upsertRecord({...n.event,syncState:void 0}),this.promoteMutationHistory(t.id,n.history);return}if(t.kind==="delete"){let n=typeof this.source.deleteEventWithHistory=="function"?await this.source.deleteEventWithHistory(t.targetId,{mutationId:t.id}):(await this.source.deleteEvent(t.targetId,{mutationId:t.id}),{history:null});this.promoteMutationHistory(t.id,n.history)}}};function _r(e,t){let n=Date.parse(`${e}T00:00:00Z`),r=Date.parse(`${t}T00:00:00Z`);return!Number.isFinite(n)||!Number.isFinite(r)?0:Math.round((r-n)/864e5)}function Er(e,{windowRef:t=globalThis.window,timeout:n=1200,fallbackDelay:r=350}={}){if(typeof t?.requestIdleCallback=="function"){let i=t.requestIdleCallback(e,{timeout:n});return()=>t.cancelIdleCallback?.(i)}let s=globalThis.setTimeout(e,r);return()=>globalThis.clearTimeout(s)}function an(e,{windowRef:t=globalThis.window}={}){let n=!1,r=null,s=!1,i=(o,a={})=>Er(o,{windowRef:t,...a});return new Proxy(e,{get(o,a,c){if(a==="refreshEvents")return(l,h)=>_r(l,h)>90?(s||(s=!0,i(()=>{s=!1,o.refreshEvents(l,h).catch(()=>{})},{timeout:900,fallbackDelay:250})),Promise.resolve(o.getCachedEvents(l,h)?.events||[])):o.refreshEvents(l,h);if(a==="refreshHistory")return(...l)=>{let h=/^#\/history(?:$|[/?])/.test(String(t?.location?.hash||""));return!n&&!h?(n=!0,r=i(()=>{r=null,o.refreshHistory(...l).catch(()=>{})},{timeout:1600,fallbackDelay:700}),Promise.resolve(o.getCachedHistory?.()||[])):(r&&(r(),r=null),o.refreshHistory(...l))};let d=Reflect.get(o,a,c);return typeof d=="function"?d.bind(o):d}})}function cn(){return window.location.protocol==="file:"&&!window.TAMAFIT_USE_LIVE_CALENDAR?new yt(new pt,{storageKey:"tamafit_staff_calendar_mock_cache_v1"}):an(new It(new F,{storageKey:"tamafit_staff_calendar_local_first_v1"}))}function u(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}function S(e){return u(e)}var dn="tamafit_staff_calendar_local_first_v1",Ar=36,te={tamai:"\u7389\u4E95",obayashi:"\u5927\u6797"},p={phase:"idle",checkedAt:0,fingerprint:"",results:[],checkedCount:0,error:""},nt=null;function ee(e){let t=String(e?.startAt||"").slice(0,10);return/^\d{4}-\d{2}-\d{2}$/.test(t)?t:""}function kr(e){if(!e)throw new Error("\u3053\u306E\u7AEF\u672B\u306E\u4FDD\u5B58\u9818\u57DF\u3092\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3002");let t=n=>{let r=e.getItem(n);if(r===null)return[];let s=JSON.parse(r);if(!Array.isArray(s))throw new Error("\u7AEF\u672B\u306E\u4E88\u7D04\u30C7\u30FC\u30BF\u5F62\u5F0F\u3092\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002");return s};return{records:t(dn+":records"),outbox:t(dn+":outbox")}}function _t(e){return JSON.stringify([e.records,e.outbox])}function $r(e){let t=[...new Set(e.map(ee).filter(Boolean).map(r=>r.slice(0,7)))].sort();if(t.length>Ar)throw new Error("\u7AEF\u672B\u306E\u4E88\u7D04\u671F\u9593\u304C\u5E83\u3059\u304E\u307E\u3059\u3002\u7167\u5408\u7BC4\u56F2\u306E\u5206\u5272\u304C\u5FC5\u8981\u3067\u3059\u3002");let n=[];for(let r of t){let s=n.at(-1),i=s?new Date(Date.UTC(+s.last.slice(0,4),+s.last.slice(5,7),1)).toISOString().slice(0,7):"";s&&r===i&&s.count<3?(s.last=r,s.count+=1):n.push({first:r,last:r,count:1})}return n.map(({first:r,last:s})=>({startDate:r+"-01",endDate:new Date(Date.UTC(+s.slice(0,4),+s.slice(5,7),0)).toISOString().slice(0,10)}))}function xr(e){return String(e||"").normalize("NFKC").replace(/[\s\u3000]/g,"").replace(/様+$/u,"")}function Tr(e){return[String(e.startAt||""),String(e.endAt||""),String(e.trainerId||"")].join("|")}function ln(e){return[Tr(e),xr(e.customerName),String(e.type||"")].join("|")}function Dr(e,t){let n=new Map(t.map(i=>[String(i.id),i])),r=new Set(e.outbox.map(i=>String(i?.targetId||""))),s=[];for(let i of e.records){if(!ee(i)||!i?.id)continue;let o=n.get(String(i.id)),a=r.has(String(i.id))||i.syncState==="pending"||String(i.id).startsWith("local:");if(o)ln(i)!==ln(o)&&s.push({kind:"different",local:i,remote:o,pending:a});else{let c=t.filter(d=>String(d.id)!==String(i.id)&&String(d.trainerId||"")===String(i.trainerId||"")&&String(d.startAt||"")<String(i.endAt||"")&&String(i.startAt||"")<String(d.endAt||""));s.push({kind:"missing",local:i,remote:null,pending:a,overlaps:c})}}return s.sort((i,o)=>String(i.local.startAt).localeCompare(String(o.local.startAt)))}function Zt(){return kr(globalThis.localStorage)}function Hr(e){return e.map(({kind:t,local:n,remote:r,pending:s,overlaps:i})=>{let o=String(n.startAt||""),a=String(n.endAt||""),c=te[n.trainerId]||"\u62C5\u5F53\u672A\u6307\u5B9A",d=t==="missing"?"Google\u306B\u540C\u3058ID\u306E\u4E88\u7D04\u306A\u3057":"Google\u3068\u5185\u5BB9\u304C\u4E0D\u4E00\u81F4",l=r?`<p class="booking-audit__remote">Google\u5074\uFF1A${u(r.customerName||"\u540D\u524D\u306A\u3057")} / ${u(String(r.startAt||"").slice(11,16))}\u301C${u(String(r.endAt||"").slice(11,16))}</p>`:"",h=t==="missing"&&i?.length?`<p class="booking-audit__warning">Google\u5074\u306E\u540C\u6642\u9593\u5E2F\u306B\u5225ID\u306E\u4E88\u7D04\u3042\u308A\uFF1A${i.slice(0,3).map(g=>`${u(g.customerName||"\u540D\u524D\u306A\u3057")}\uFF08${u(String(g.startAt||"").slice(11,16))}\u301C${u(String(g.endAt||"").slice(11,16))}\uFF09`).join("\u3001")}\u3002\u4E8C\u91CD\u767B\u9332\u306B\u6CE8\u610F\u3057\u3066\u304F\u3060\u3055\u3044\u3002</p>`:"";return`<li class="booking-audit__item">
      <div><strong>${u(o.slice(0,10).replaceAll("-","/"))} ${u(o.slice(11,16))}\u301C${u(a.slice(11,16))}</strong>
      <span class="booking-audit__label">${d}</span></div>
      <div>${u(n.customerName||"\u540D\u524D\u306A\u3057")} / ${u(c)}${s?' <strong class="booking-audit__pending">\uFF3B\u7AEF\u672B\u5185\u306E\u672A\u540C\u671F\u51E6\u7406\u3042\u308A\uFF3D</strong>':""}</div>
      ${l}
      ${h}
    </li>`}).join("")}var Nr=new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",dateStyle:"short",timeStyle:"short"});function un(e){if(!e)return"\u4E88\u7D04\u60C5\u5831\u306A\u3057";let t=String(e.startAt||""),n=String(e.endAt||""),r=ee(e).replaceAll("-","/"),s=r?`${r} ${t.slice(11,16)}`:"\u65E5\u6642\u4E0D\u660E",i=n.slice(11,16)?`\u301C${n.slice(11,16)}`:"",o=te[e.trainerId]||"\u62C5\u5F53\u672A\u6307\u5B9A";return`<strong>${u(s+i)}</strong><br>${u(e.customerName||"\u540D\u524D\u306A\u3057")} / ${u(o)}`}var fn={create:"Google\u306B\u767B\u9332",update:"Google\u306E\u4E88\u7D04\u3092\u5909\u66F4",delete:"Google\u306E\u4E88\u7D04\u3092\u524A\u9664"};function mn(e,t){let n=e.kind==="delete"?e.before:{...e.before,...e.input},r=[n?.customerName||"\u540D\u524D\u306A\u3057",te[n?.trainerId],String(n?.startAt||"").slice(0,16).replace("T"," "),String(n?.endAt||"").slice(11,16)].join(" "),s={create:"\u3053\u306E\u7AEF\u672B\u306E\u4EEE\u4E88\u7D04\u3092\u53D6\u308A\u9664\u304D\u307E\u3059\u3002",update:"\u7AEF\u672B\u306E\u8868\u793A\u3092\u5909\u66F4\u524D\u306B\u623B\u3057\u307E\u3059\u3002",delete:"\u7AEF\u672B\u306E\u8868\u793A\u3092\u524A\u9664\u524D\u306B\u623B\u3057\u307E\u3059\u3002"};return t?r+`

`+s[e.kind]+`Google\u5074\u306E\u4E88\u7D04\u306F\u5909\u66F4\u3057\u307E\u305B\u3093\u3002\u3059\u3067\u306BGoogle\u306B\u53CD\u6620\u3055\u308C\u305F\u5185\u5BB9\u306F\u305D\u306E\u307E\u307E\u3067\u3059\u3002
\u3053\u306E\u672A\u540C\u671F\u64CD\u4F5C\u3060\u3051\u3092\u7834\u68C4\u3057\u307E\u3059\u304B\uFF1F`:r+`

\u3053\u306E1\u4EF6\u3060\u3051\u3092\u9001\u4FE1\u3057\u307E\u3059\u3002
`+fn[e.kind]+"\u3057\u307E\u3059\u304B\uFF1F"}function Mr(e,t){return e.map((n,r)=>{let s=n||{},i={create:"\u65B0\u898F\u4E88\u7D04",update:"\u4E88\u7D04\u5909\u66F4",delete:"\u4E88\u7D04\u524A\u9664"}[s.kind],o=s.kind==="update"&&s.input?{...s.before,...s.input}:s.input,a=s.needsReview?"\u8981\u78BA\u8A8D\uFF08\u81EA\u52D5\u518D\u9001\u505C\u6B62\uFF09":s.attempts>0?"\u518D\u9001\u5F85\u3061":"Google\u53CD\u6620\u672A\u78BA\u8A8D",c=s.lastAttemptAt?new Date(s.lastAttemptAt):null,d=e.slice(0,r).some(g=>g?.targetId===s.targetId),l=e.slice(r+1).some(g=>g?.targetId===s.targetId),h=t||!s.id||!s.targetId||!i;return`<li class="booking-audit__item">
      <strong>${r+1}. ${u(i||"\u64CD\u4F5C\u4E0D\u660E")}</strong>\u3000${a}
      ${s.kind==="update"&&s.before?`<p>\u5909\u66F4\u524D\u3000${un(s.before)}</p>`:""}
      <p>${s.kind==="update"?"\u5909\u66F4\u5F8C\u3000":""}${un(s.kind==="delete"?s.before:o)}</p>
      ${c&&Number.isFinite(c.getTime())?`<p class="booking-audit__muted">\u6700\u7D42\u8A66\u884C\uFF1A${Nr.format(c)}</p>`:""}
      ${s.lastError?`<p class="booking-audit__pending">\u30A8\u30E9\u30FC\uFF1A${u(s.lastError)}</p>`:""}
      <div class="booking-audit__actions">
        <button type="button" class="booking-audit__button" data-action="send-pending" data-op="${u(s.id)}" ${h||d?"disabled":""}>${u(fn[s.kind]||"\u9001\u4FE1")}</button>
        <button type="button" class="booking-audit__button" data-action="discard-pending" data-op="${u(s.id)}" ${h||l?"disabled":""}>\u672A\u540C\u671F\u64CD\u4F5C\u3092\u7834\u68C4</button>
      </div>
      ${d||l?'<p class="booking-audit__muted">\u540C\u3058\u4E88\u7D04\u306F\u53E4\u3044\u64CD\u4F5C\u304B\u3089\u9001\u4FE1\u3001\u65B0\u3057\u3044\u64CD\u4F5C\u304B\u3089\u7834\u68C4\u3067\u304D\u307E\u3059\u3002</p>':""}
    </li>`}).join("")}var hn=`<style>
.booking-audit{margin:24px 0 16px;padding:16px;border:1px solid #d2ded6;border-radius:14px;background:#f7faf8;color:#22352a;font-size:13px;line-height:1.65}
.booking-audit h2{font-size:16px;margin:0 0 5px}
.booking-audit p{margin:5px 0}
.booking-audit__muted{color:#5e6f65}
.booking-audit__button{margin:11px 0 4px;padding:9px 16px;min-height:42px;border:1px solid #17814a;border-radius:8px;background:#fff;color:#086039;font-size:14px;font-weight:750}
.booking-audit__actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.booking-audit__actions button{flex:1 1 145px;min-height:44px;margin:0}
.booking-audit__actions [data-action="discard-pending"]{background:white;border:1px solid #a04032;color:#923124}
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
</style>`;function pn({syncState:e={},expanded:t=!1}={}){let n;try{n=Zt()}catch(o){return`<section class="booking-audit" data-booking-audit>${hn}<h2>\u7AEF\u672B\u3068Google\u306E\u4E88\u7D04\u7167\u5408\uFF08\u8A66\u9A13\u6A5F\u80FD\uFF09</h2><p class="booking-audit__error">${u(o.message||"\u7AEF\u672B\u306E\u4FDD\u5B58\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3002")}</p></section>`}let r=p.checkedAt&&p.fingerprint!==_t(n),s=p.phase==="checking"?'<p role="status">Google\u30AB\u30EC\u30F3\u30C0\u30FC\u3068\u7167\u5408\u3057\u3066\u3044\u307E\u3059\u2026</p>':p.phase==="error"?`<p class="booking-audit__error" role="alert">\u7167\u5408\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF1A${u(p.error)}\u3002\u4E88\u7D04\u304C\u306A\u3044\u3068\u3044\u3046\u610F\u5473\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002</p>`:p.checkedAt&&r?'<p class="booking-audit__warning">\u7167\u5408\u5F8C\u306B\u7AEF\u672B\u306E\u4E88\u7D04\u30C7\u30FC\u30BF\u304C\u5909\u308F\u308A\u307E\u3057\u305F\u3002\u518D\u7167\u5408\u3057\u3066\u304F\u3060\u3055\u3044\u3002</p>':p.checkedAt&&p.results.length?`<p class="booking-audit__warning" role="status">\u8981\u78BA\u8A8D\uFF1A\u30A2\u30D7\u30EA\u5074\u3068Google\u5074\u3067 ${p.results.length} \u4EF6\u306E\u5DEE\u304C\u3042\u308A\u307E\u3059\u3002</p><ul class="booking-audit__list">${Hr(p.results)}</ul>`:p.checkedAt?`<p class="booking-audit__success" role="status">\u7167\u5408\u3057\u305F\u7AEF\u672B\u4FDD\u5B58\u306E\u4E88\u7D04 ${p.checkedCount} \u4EF6\u306B\u5DEE\u5206\u306F\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002</p>`:"<p>\u307E\u3060\u7167\u5408\u3057\u3066\u3044\u307E\u305B\u3093\u3002</p>",i=p.checkedAt?new Date(p.checkedAt).toLocaleString("ja-JP",{timeZone:"Asia/Tokyo"}):"";return`<section class="booking-audit" data-booking-audit aria-label="Google\u3068\u306E\u4E88\u7D04\u7167\u5408">
    ${hn}
    <h2>\u7AEF\u672B\u3068Google\u306E\u4E88\u7D04\u7167\u5408\uFF08\u8A66\u9A13\u6A5F\u80FD\uFF09</h2>
    <p class="booking-audit__muted">\u3053\u306E\u30B9\u30DE\u30DB\u306B\u4FDD\u5B58\u3055\u308C\u3066\u3044\u308B\u4E88\u7D04 ${n.records.length} \u4EF6\u3092Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306E\u5B9F\u30C7\u30FC\u30BF\u3068\u6BD4\u8F03\u3057\u307E\u3059\u3002\u4ED6\u306E\u30B9\u30BF\u30C3\u30D5\u306E\u30B9\u30DE\u30DB\u3082\u3001\u305D\u308C\u305E\u308C\u7167\u5408\u3057\u3066\u304F\u3060\u3055\u3044\u3002</p>
    <button class="booking-audit__button" type="button" data-action="run-booking-audit" ${p.phase==="checking"?"disabled":""}>Google\u3068\u7167\u5408\u3059\u308B</button>
    ${n.outbox.length?`<div class="booking-audit__warning" role="status">
      <details class="booking-audit__operations" ${t?"open":""}>
        <summary><strong>\u3053\u306E\u7AEF\u672B\u306E\u672A\u540C\u671F\u64CD\u4F5C\uFF1A${n.outbox.length}\u4EF6</strong> <span class="show-details">\u8A73\u7D30\u3092\u898B\u308B</span><span class="hide-details">\u9589\u3058\u308B</span></summary>
        <ol class="booking-audit__list">${Mr(n.outbox,e.busy)}</ol>
      </details>
      <p>${u(n.outbox[0]?.lastError||"Google\u3078\u306E\u53CD\u6620\u3092\u78BA\u8A8D\u3067\u304D\u3066\u3044\u306A\u3044\u64CD\u4F5C\u304C\u3042\u308A\u307E\u3059\u3002")}</p>
      <button class="booking-audit__button" type="button" data-action="retry-booking-sync" ${e.busy?"disabled":""}>${e.busy?"\u9001\u4FE1\u3092\u78BA\u8A8D\u4E2D\u2026":"\u672A\u540C\u671F\u64CD\u4F5C\u3092\u307E\u3068\u3081\u3066\u9001\u4FE1"}</button>
      <p class="booking-audit__muted">\u5148\u982D\u304B\u3089\u9806\u756A\u306B\u518D\u9001\u3057\u307E\u3059\u3002Google\u306B\u540C\u3058\u62C5\u5F53\u8005\u30FB\u6642\u9593\u5E2F\u306E\u4E88\u7D04\u304C\u3042\u308B\u5834\u5408\u306F\u5B89\u5168\u306E\u305F\u3081\u505C\u6B62\u3057\u307E\u3059\u3002</p>
    </div>`:'<p class="booking-audit__success">\u3053\u306E\u7AEF\u672B\u306E\u672A\u540C\u671F\u64CD\u4F5C\uFF1A0\u4EF6</p>'}
    ${e.message?`<p class="${e.warning?"booking-audit__warning":"booking-audit__success"}" role="status">${u(e.message)}</p>`:""}
    ${i?`<p class="booking-audit__muted">\u524D\u56DE\u7167\u5408\uFF1A${u(i)}\uFF08Google\u5074\u306F\u6700\u5927\u7D0420\u79D2\u306E\u30AD\u30E3\u30C3\u30B7\u30E5\u304C\u3042\u308A\u5F97\u307E\u3059\uFF09</p>`:""}
    ${s}
    <p class="booking-audit__muted">\u300CGoogle\u3068\u7167\u5408\u3059\u308B\u300D\u306F\u8AAD\u307F\u53D6\u308A\u5C02\u7528\u3067\u3059\u3002\u5404\u30AB\u30FC\u30C9\u304B\u30891\u4EF6\u305A\u3064\u9001\u4FE1\u30FB\u7834\u68C4\u3067\u304D\u307E\u3059\u3002\u7834\u68C4\u3057\u3066\u3082Google\u5074\u306E\u4E88\u7D04\u306F\u5909\u308F\u308A\u307E\u305B\u3093\u3002</p>
    ${p.results.some(o=>o.pending)&&!r&&p.phase!=="error"?'<p class="booking-audit__warning">\u672A\u540C\u671F\u4E88\u7D04\u3092\u5165\u308C\u76F4\u3059\u3068\u3001\u5F8C\u306E\u81EA\u52D5\u518D\u9001\u3067\u4E8C\u91CD\u4E88\u7D04\u306B\u306A\u308B\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002\u518D\u767B\u9332\u3059\u308B\u524D\u306B\u540C\u671F\u72B6\u614B\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002</p>':""}
  </section>`}async function gn(e){if(nt)return nt;let t;try{t=Zt()}catch(n){p={...p,phase:"error",error:n.message||"\u7AEF\u672B\u306E\u4FDD\u5B58\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3002"},e();return}return p={...p,phase:"checking",error:"",results:[]},e(),nt=(async()=>{try{let n=$r(t.records),r=new F,s=await Promise.all(n.map(({startDate:a,endDate:c})=>r.listEvents(a,c))),i=Zt();if(_t(t)!==_t(i))throw new Error("\u7167\u5408\u4E2D\u306B\u7AEF\u672B\u306E\u4E88\u7D04\u5185\u5BB9\u304C\u5909\u308F\u308A\u307E\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u7167\u5408\u3057\u3066\u304F\u3060\u3055\u3044\u3002");let o=s.flat();p={phase:"done",results:Dr(t,o),checkedCount:t.records.length,checkedAt:Date.now(),fingerprint:_t(t),error:""}}catch(n){p={...p,phase:"error",error:n.message||"\u901A\u4FE1\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002"}}finally{nt=null,e()}})(),nt}function k(e,{title:t=Me,subtitle:n="\u30B9\u30BF\u30C3\u30D5\u30AB\u30EC\u30F3\u30C0\u30FC",backAction:r="",showAdd:s=!0,isRefreshing:i=!1}={}){let o=A();return`
    <div class="app-shell">
      <header class="app-header">
        <div class="app-header__inner">
          ${r?`
            <button class="icon-button" type="button" data-action="${r}" aria-label="\u524D\u306E\u753B\u9762\u3078\u623B\u308B">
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
          ${s?`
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
  `}function ne(e){return k(`
    <section class="state-panel">
      <span class="state-panel__icon" aria-hidden="true">!</span>
      <h2>\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F</h2>
      <p>${e}</p>
      <button class="button button--primary" type="button" data-action="reload">\u3082\u3046\u4E00\u5EA6\u8A66\u3059</button>
    </section>
  `)}function re({event:e=null,defaultDate:t,defaultTrainerId:n="tamai"}){let r=!!e,s=e?Rt(e.startAt):{date:t,time:"10:00"},i=e?.type||"member",o=e?e.trainerId:n,a=Ne(Le,Re,Be),c=`
    <section class="booking-form-view">
      <div class="form-heading">
        <p class="eyebrow">${r?"\u4E88\u7D04\u5185\u5BB9\u306E\u5909\u66F4":"\u65B0\u3057\u3044\u4E88\u7D04"}</p>
        <h1>${r?"\u4E88\u7D04\u3092\u7DE8\u96C6":"\u4E88\u7D04\u3092\u8FFD\u52A0"}</h1>
        <p>\u4FDD\u5B58\u3059\u308B\u3068\u3059\u3050\u753B\u9762\u306B\u53CD\u6620\u3055\u308C\u3001Google\u30AB\u30EC\u30F3\u30C0\u30FC\u3068\u306E\u540C\u671F\u306F\u88CF\u5074\u3067\u884C\u308F\u308C\u307E\u3059\u3002</p>
      </div>

      <form class="booking-form" id="bookingForm" data-event-id="${S(e?.id||"")}">
        <div class="field field--full">
          <label for="customerName">\u304A\u5BA2\u69D8\u540D\u30FB\u4E88\u5B9A\u540D</label>
          <input id="customerName" name="customerName" type="text" value="${S(e?.customerName||"")}" placeholder="\u4F8B\uFF1A\u5C71\u7530 \u82B1\u5B50" autocomplete="off" required>
          <small>\u4E88\u7D04\u30D6\u30ED\u30C3\u30AF\u30FB\u4EEE\u4E88\u7D04\u67A0\u30FB\u30A4\u30D9\u30F3\u30C8\u3067\u306F\u3001\u7528\u9014\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002</small>
        </div>

        <div class="field field--full">
          <label for="trainerId">\u62C5\u5F53\u30C8\u30EC\u30FC\u30CA\u30FC</label>
          <div class="select-wrap">
            <select id="trainerId" name="trainerId">
              <option value="" ${o===""?"selected":""}>\u6307\u5B9A\u306A\u3057\uFF08\u5171\u901A\u4E88\u5B9A\uFF09</option>
              ${_.map(d=>`<option value="${d.id}" ${o===d.id?"selected":""}>${u(d.name)}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="field">
          <label for="bookingDate">\u4E88\u7D04\u65E5</label>
          <input id="bookingDate" name="date" type="date" value="${S(s.date)}" required>
        </div>

        <div class="field">
          <label for="bookingTime">\u958B\u59CB\u6642\u9593</label>
          <div class="select-wrap">
            <select id="bookingTime" name="time" required>
              ${a.map(d=>`<option value="${d}" ${s.time===d?"selected":""}>${d}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="field">
          <label for="duration">\u6240\u8981\u6642\u9593</label>
          <div class="select-wrap">
            <select id="duration" name="duration" required>
              ${Oe.map(d=>`<option value="${d}" ${(e?.duration||60)===d?"selected":""}>${d}\u5206</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="field">
          <label for="bookingType">\u4E88\u7D04\u7A2E\u985E</label>
          <div class="select-wrap">
            <select id="bookingType" name="type" required>
              ${Q.map(d=>`<option value="${d.id}" ${i===d.id?"selected":""}>${u(d.name)}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="field field--full">
          <label for="notes">\u30E1\u30E2 <span>\u4EFB\u610F</span></label>
          <textarea id="notes" name="notes" rows="3" placeholder="\u5F53\u65E5\u306E\u6CE8\u610F\u70B9\u3084\u7533\u3057\u9001\u308A">${u(e?.notes||"")}</textarea>
        </div>

        <div class="form-message" id="formMessage" role="alert"></div>

        <div class="form-actions">
          ${r?`<button class="button button--danger" type="button" data-action="delete-booking" data-id="${S(e.id)}">\u4E88\u7D04\u3092\u524A\u9664</button>`:""}
          <button class="button button--primary ${r?"":"button--wide"}" type="submit">${r?"\u5909\u66F4\u3092\u4FDD\u5B58":"\u4E88\u7D04\u3059\u308B"}</button>
        </div>
      </form>
    </section>
  `;return k(c,{title:r?"\u4E88\u7D04\u3092\u7DE8\u96C6":"\u4E88\u7D04\u3092\u8FFD\u52A0",subtitle:"\u30B9\u30BF\u30C3\u30D5\u30AB\u30EC\u30F3\u30C0\u30FC",backAction:"back-from-form",showAdd:!1})}function Cr(e){let t=_.find(a=>a.id===e.trainerId),n=ze(e.type),r=["member","trial","consultation"].includes(e.type),s=e.type==="trial"?"amber":t?.color||"neutral",i=!!e.isRecurring,o=i?'aria-disabled="true" title="\u7E70\u308A\u8FD4\u3057\u4E88\u5B9A\u306FGoogle\u30AB\u30EC\u30F3\u30C0\u30FC\u304B\u3089\u7DE8\u96C6\u3057\u3066\u304F\u3060\u3055\u3044"':`data-action="edit-booking" data-id="${e.id}"`;return`
    <button class="day-event day-event--${s}${i?" is-readonly":""}" type="button" ${o}>
      <span class="day-event__time">
        <strong>${e.startAt.slice(11,16)}</strong>
        <small>${e.endAt.slice(11,16)}</small>
      </span>
      <span class="day-event__line" aria-hidden="true"></span>
      <span class="day-event__content">
        <span class="day-event__badges">
          <small>${u(t?.name||"\u6307\u5B9A\u306A\u3057")}</small>
          <small>${u(n.name)}</small>
          ${i?"<small>\u5B9A\u671F</small>":""}
        </span>
        <strong>${u(r?`${e.customerName} \u69D8`:e.customerName)}</strong>
        <span>${e.duration}\u5206${e.notes?`\u30FB${u(e.notes)}`:""}</span>
      </span>
      ${i?'<span class="sync-badge" aria-label="Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306E\u7E70\u308A\u8FD4\u3057\u4E88\u5B9A">\u5B9A\u671F</span>':`<span class="day-event__manage" aria-label="\u30BF\u30C3\u30D7\u3057\u3066\u5909\u66F4\u307E\u305F\u306F\u524A\u9664">
            <span class="day-event__manage-edit">\u5909\u66F4</span>
            <span class="day-event__manage-separator">\u30FB</span>
            <span class="day-event__manage-delete">\u524A\u9664</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
          </span>`}
    </button>
  `}function yn(e,t){let n=m(e),r=`
    <section class="day-view">
      <div class="day-summary">
        <div>
          <p class="eyebrow">1\u65E5\u306E\u4E88\u7D04</p>
          <h1>${Lt(e)}</h1>
        </div>
        <span class="count-badge">${t.length}\u4EF6</span>
      </div>

      <div class="day-event-list">
        ${t.length?t.map(Cr).join(""):`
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
  `;return k(r,{title:"\u4E88\u7D04\u4E00\u89A7",subtitle:Lt(e),backAction:"back-to-calendar",showAdd:!1})}var bn=10;function Et(e){return{\u4F5C\u6210:"\u65B0\u898F\u4E88\u7D04",\u5909\u66F4:"\u5185\u5BB9\u5909\u66F4",\u524A\u9664:"\u4E88\u7D04\u524A\u9664"}[e]||String(e||"\u64CD\u4F5C")}function se(e){return{\u4F5C\u6210:"create",\u5909\u66F4:"update",\u524A\u9664:"delete"}[e]||"other"}function Or(e){let t=String(e||"").match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);return t?{month:Number(t[2]),day:Number(t[3]),hour:t[4],minute:t[5]}:null}function At(e){let t=String(e||"");if(!t)return"\u65E5\u6642\u4E0D\u660E";if(/Z$/.test(t)){let r=new Date(t);if(!Number.isNaN(r.getTime()))return new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}).format(r)}let n=Or(t);return n?`${n.month}/${n.day} ${n.hour}:${n.minute}`:t.slice(0,16)}function Lr(e){let t=At(e),n=t.match(/(\d{1,2}:\d{2})$/);return n?n[1]:t}function kt(e,t=bn){let n=(Array.isArray(e)?e:[]).slice(0,t),r=n.length?n.map(s=>`
        <div class="recent-history__row">
          <time>${u(Lr(s.timestamp))}</time>
          <strong title="${S(s.customerName||"\u540D\u79F0\u306A\u3057")}">${u(s.customerName||"\u540D\u79F0\u306A\u3057")}</strong>
          <span>${u(Et(s.action))}</span>
        </div>
      `).join(""):'<p class="recent-history__empty">\u64CD\u4F5C\u5C65\u6B74\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093</p>';return`
    <section class="recent-history" aria-label="\u6700\u8FD1\u306E\u64CD\u4F5C\u30ED\u30B0">
      <div class="recent-history__heading">
        <strong>\u6700\u8FD1\u306E\u64CD\u4F5C\u30ED\u30B0</strong>
        <span>${bn}\u4EF6</span>
      </div>
      <div class="recent-history__list">${r}</div>
      <button class="recent-history__more" type="button" data-action="open-history">
        \u5C65\u6B74\u3092\u3059\u3079\u3066\u898B\u308B
        <span aria-hidden="true">\u203A</span>
      </button>
    </section>
  `}function Rr(e){let t=String(e.startAt||"").replace("T"," ").slice(0,16),n=String(e.endAt||"").slice(11,16);return`${t}\u301C${n}`}function Br(e){let t=String(e.historyId||""),n=!!t;return`
    <article class="history-entry history-entry--${se(e.action)} is-organizing-row" data-history-entry="${S(t)}">
      <label class="history-entry__organize-row">
        ${n?`
          <span class="history-entry__select" aria-label="\u3053\u306E\u5C65\u6B74\u3092\u9078\u629E">
            <input type="checkbox" data-history-select value="${S(t)}">
            <span aria-hidden="true"></span>
          </span>
        `:'<span class="history-entry__select-placeholder" aria-hidden="true"></span>'}
        <time>${u(At(e.timestamp))}</time>
        <strong title="${S(e.customerName||"\u540D\u79F0\u306A\u3057")}">${u(e.customerName||"\u540D\u79F0\u306A\u3057")}</strong>
        <span>${u(Et(e.action))}</span>
      </label>
    </article>
  `}function Pr(e,{organizing:t=!1}={}){if(t)return Br(e);let n=String(e.historyId||""),r=!!n;return`
    <details class="history-entry history-entry--${se(e.action)}" data-history-entry="${S(n)}">
      <summary class="history-entry__summary">
        <time>${u(At(e.timestamp))}</time>
        <strong title="${S(e.customerName||"\u540D\u79F0\u306A\u3057")}">${u(e.customerName||"\u540D\u79F0\u306A\u3057")}</strong>
        <span>${u(Et(e.action))}</span>
        <i aria-hidden="true">\u203A</i>
      </summary>
      <div class="history-entry__details">
        <div class="history-entry__details-line">
          <span>\u4E88\u7D04</span>
          <strong>${u(Rr(e))}</strong>
        </div>
        <div class="history-entry__details-line">
          <span>\u64CD\u4F5C</span>
          <strong>${u(e.source||"\u4E0D\u660E")}</strong>
        </div>
        <div class="history-entry__details-line">
          <span>\u62C5\u5F53</span>
          <strong>${u(e.trainerName||"\u6307\u5B9A\u306A\u3057")}</strong>
        </div>
        <div class="history-entry__details-line">
          <span>\u7A2E\u985E</span>
          <strong>${u(e.typeName||"\u4E88\u5B9A")}</strong>
        </div>
        ${e.beforeSummary?`
          <div class="history-entry__details-line history-entry__before">
            <span>\u5909\u66F4\u524D</span>
            <strong>${u(e.beforeSummary)}</strong>
          </div>
        `:""}
        ${r?`
          <button class="history-entry__delete" type="button" data-action="delete-history-one" data-history-id="${S(n)}">\u3053\u306E\u8A18\u9332\u3092\u524A\u9664</button>
        `:""}
      </div>
    </details>
  `}function ie(e,{organizing:t=!1}={}){let n=Array.isArray(e)?e:[],r=`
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
        ${n.length?n.map(s=>Pr(s,{organizing:t})).join(""):`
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
  `;return k(r,{title:"\u64CD\u4F5C\u5C65\u6B74",subtitle:"\u30B9\u30BF\u30C3\u30D5\u30AB\u30EC\u30F3\u30C0\u30FC",backAction:"back-to-calendar",showAdd:!1})}function Kr(e){return e.reduce((t,n)=>{let r=n.startAt.slice(0,10);return t[r]||=[],t[r].push(n),t},{})}function Fr(e){let t=_.find(i=>i.id===e.trainerId),n=e.startAt.slice(11,16),r=Array.from(e.customerName.split(/[ 　]/)[0]).slice(0,2).join("");return`
    <span class="month-event month-event--${e.type==="trial"?"amber":t?.color||"neutral"}" title="${S(`${n} ${e.customerName}`)}">
      <b>${u(n)}</b><span>${u(r)}</span>
    </span>
  `}function wn(e,t,n=[]){let r=ht(e),s=Kr(t),i=e.getMonth(),o=r.map(c=>{let d=m(c),l=s[d]||[],h=l.slice(0,Pe),g=l.length-h.length,b=["month-cell"];return c.getMonth()!==i&&b.push("is-outside"),mt(c)&&b.push("is-today"),c.getDay()===0&&b.push("is-sunday"),c.getDay()===6&&b.push("is-saturday"),`
      <button class="${b.join(" ")}" type="button" data-action="open-day" data-date="${d}" aria-label="${c.getMonth()+1}\u6708${c.getDate()}\u65E5\u3001\u4E88\u7D04${l.length}\u4EF6">
        <span class="month-cell__date">${c.getDate()}</span>
        <span class="month-cell__events">
          ${h.map(Fr).join("")}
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
          <h1 id="calendarTitle">${xe(e)}</h1>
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

      <div class="month-calendar" data-month="${I(e)}">
        <div class="weekday-row" aria-hidden="true">
          ${lt.map((c,d)=>`<span class="${d===0?"is-sunday":d===6?"is-saturday":""}">${c}</span>`).join("")}
        </div>
        <div class="month-grid">${o}</div>
      </div>

      ${kt(n)}

      <div class="calendar-legend" aria-label="\u62C5\u5F53\u30C8\u30EC\u30FC\u30CA\u30FC\u306E\u8272\u5206\u3051">
        ${_.map(c=>`<span><i class="legend-dot legend-dot--${c.color}"></i>${u(c.name)}</span>`).join("")}
        <span><i class="legend-dot legend-dot--amber"></i>\u4F53\u9A13</span>
      </div>
    </section>
  `;return k(a)}function Gr(e){return e.reduce((t,n)=>{let r=n.startAt.slice(0,10);return t[r]||=[],t[r].push(n),t},{})}function Wr(e){let t=_.find(r=>r.id===e.trainerId);return`
    <div class="week-event week-event--${e.type==="trial"?"amber":t?.color||"neutral"}">
      <time>${e.startAt.slice(11,16)}</time>
      <span class="week-event__main">
        <strong>${u(e.customerName)}</strong>
        <small>${u(t?.name||"\u6307\u5B9A\u306A\u3057")}\u30FB${e.duration}\u5206</small>
      </span>
    </div>
  `}function vn(e,t,n=[]){let r=X(e),s=Gr(t),i=r.map(a=>{let c=m(a),d=s[c]||[];return`
      <article class="week-day ${mt(a)?"is-today":""}">
        <button class="week-day__header" type="button" data-action="open-day" data-date="${c}">
          <span>${Te(a)}</span>
          <small>${d.length?`${d.length}\u4EF6`:"\u4E88\u7D04\u306A\u3057"}</small>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
        </button>
        <div class="week-day__events">
          ${d.length?d.map(Wr).join(""):'<p class="week-day__empty">\u4E88\u7D04\u306F\u3042\u308A\u307E\u305B\u3093</p>'}
        </div>
      </article>
    `}).join(""),o=`
    <section class="calendar-view">
      <div class="calendar-toolbar">
        <div class="calendar-toolbar__month-nav">
          <button class="icon-button icon-button--subtle" type="button" data-action="previous-week" aria-label="\u524D\u306E\u9031">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <h1>${De(e)}</h1>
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
      ${kt(n)}
    </section>
  `;return k(o)}var w=document.getElementById("app"),f=cn(),st=document.getElementById("pwaInstallDialog"),xt="",oe=!1,P=!1,ae=!1,y={busy:!1,message:"",warning:!1};function qr(){let e=document.getElementById("operatorDialog");return e||(document.body.insertAdjacentHTML("beforeend",`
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
  `),document.getElementById("operatorDialog"))}function In({required:e=!1}={}){let t=qr(),n=t.querySelector("[data-operator-cancel]");return n.hidden=e,new Promise(r=>{let s=(a="")=>{t.removeEventListener("click",i),t.removeEventListener("cancel",o),a&&_e(a),t.open&&t.close(),r(a?A():null)},i=a=>{let c=a.target.closest("[data-operator-choice]");c&&s(c.dataset.operatorChoice),a.target.closest("[data-operator-cancel]")&&s()},o=a=>{a.preventDefault(),e||s()};t.addEventListener("click",i),t.addEventListener("cancel",o),t.showModal()})}function M(e){return e.name==="month"?B(e.month):(e.name==="week"||e.name==="day"||e.name==="booking-new")&&ut(e.date)?L(e.date):new Date}function _n(e){if(e.name==="month"){let t=B(e.month),n=ht(t);return{startDate:m(n[0]),endDate:m(n.at(-1)),render:(r,s)=>wn(t,r,s),view:"month"}}if(e.name==="week"){let t=M(e),n=X(t);return{startDate:m(n[0]),endDate:m(n.at(-1)),render:(r,s)=>vn(t,r,s),view:"week"}}if(e.name==="day"){let t=M(e),n=m(t);return{startDate:n,endDate:n,render:r=>yn(t,r),view:""}}return null}function ce(){["month","week","day"].includes(x().name)&&sessionStorage.setItem("tamafit_calendar_return_hash",window.location.hash)}function de(e=new Date){return sessionStorage.getItem("tamafit_calendar_return_hash")||xt||`#/month/${I(e)}`}function En(){let e=w.querySelector(".booking-audit__operations")?.open;return pn({syncState:y,expanded:e})}function Yr(e){let t=f.getCachedEvents(e.startDate,e.endDate),n=f.getCachedHistory?.()||[];w.innerHTML=e.render(t.events,n).replace("</main>",()=>`${En()}</main>`),e.view&&Ee(e.view),Tt(),t.isFresh||f.refreshEvents(e.startDate,e.endDate).catch(()=>{})}function rt(){let e=w.querySelector("[data-booking-audit]");e&&(e.outerHTML=En())}function le(){let e=[...w.querySelectorAll("[data-history-select]:checked")],t=w.querySelector("[data-history-selected-count]"),n=w.querySelector('[data-action="delete-history-selected"]');t&&(t.textContent=String(e.length)),n&&(n.disabled=e.length===0)}function W({refresh:e=!1}={}){w.innerHTML=ie(f.getCachedHistory?.()||[],{organizing:P}),le(),!(!e||ae||typeof f.refreshHistory!="function")&&(ae=!0,f.refreshHistory().then(()=>{x().name==="history"&&(w.innerHTML=ie(f.getCachedHistory?.()||[],{organizing:P}),le())}).catch(()=>{}).finally(()=>{ae=!1}))}function it(){let e=x();$.route=e;let t=_n(e);if(t){(e.name==="month"||e.name==="week")&&(xt=window.location.hash),Yr(t);return}if(e.name==="booking-new"){let n=M(e);w.innerHTML=re({defaultDate:m(n),defaultTrainerId:A()?.trainerId??"tamai"}),ue();return}if(e.name==="booking-edit"){let n=f.getEventCached?.(e.id);if(n){w.innerHTML=re({event:n,defaultDate:n.startAt.slice(0,10)}),ue();return}w.innerHTML=ne("\u3053\u306E\u7AEF\u672B\u306B\u4E88\u7D04\u30C7\u30FC\u30BF\u304C\u3042\u308A\u307E\u305B\u3093\u3002\u30AB\u30EC\u30F3\u30C0\u30FC\u3078\u623B\u3063\u3066\u540C\u671F\u5F8C\u306B\u3082\u3046\u4E00\u5EA6\u958B\u3044\u3066\u304F\u3060\u3055\u3044\u3002"),f.getEvent(e.id).then(r=>{r&&x().name==="booking-edit"&&x().id===e.id&&it()}).catch(()=>{});return}e.name==="history"&&W({refresh:!0})}function ot(){oe||(oe=!0,requestAnimationFrame(()=>{oe=!1;let e=x();if(e.name==="history"){W({refresh:!1});return}["month","week","day"].includes(e.name)&&it()}))}function $t(e){let t=document.getElementById("formMessage");t&&(t.textContent=e,t.classList.toggle("is-visible",!!e))}function Ur(){let e=document.getElementById("syncErrorDialog");return e||(document.body.insertAdjacentHTML("beforeend",`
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
  `),e=document.getElementById("syncErrorDialog"),e.addEventListener("click",t=>{t.target.closest("[data-sync-error-close]")&&e.open&&e.close()}),e.addEventListener("cancel",t=>{t.preventDefault(),e.close()}),e)}function zr(e){let t=Ur(),n=e.op?.before||f.getEventCached?.(e.op?.targetId),r=e.deferred?"Google\u30AB\u30EC\u30F3\u30C0\u30FC\u3078\u306E\u540C\u671F\u304C\u9045\u308C\u3066\u3044\u307E\u3059":"Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306B\u53CD\u6620\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",s=e.deferred?"\u7AEF\u672B\u4E0A\u306E\u4E88\u7D04\u306F\u305D\u306E\u307E\u307E\u4FDD\u6301\u3057\u3001\u30CD\u30C3\u30C8\u63A5\u7D9A\u4E2D\u306B\u81EA\u52D5\u3067\u518D\u8A66\u884C\u3057\u307E\u3059\u3002":"Google\u5074\u3067\u4FDD\u5B58\u3067\u304D\u306A\u304B\u3063\u305F\u305F\u3081\u3001\u7AEF\u672B\u4E0A\u306E\u64CD\u4F5C\u3092\u5143\u306E\u72B6\u614B\u3078\u623B\u3057\u307E\u3057\u305F\u3002";t.querySelector("[data-sync-error-title]").textContent=r,t.querySelector("[data-sync-error-summary]").innerHTML=`
    <div class="sync-error-message">
      ${n?.customerName?`<p><strong>${u(n.customerName)}</strong><br>${u(String(n.startAt||"").replace("T"," ").slice(0,16))}</p>`:""}
      <p>${u(s)}</p>
      <p class="sync-error-message__reason">\u7406\u7531\uFF1A${u(e.error?.message||"\u901A\u4FE1\u30A8\u30E9\u30FC")}</p>
    </div>
  `,t.open||t.showModal(),ot()}function Vr(){let e=document.getElementById("historyDeleteDialog");return e||(document.body.insertAdjacentHTML("beforeend",`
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
  `),document.getElementById("historyDeleteDialog"))}function Sn(e){let t=(Array.isArray(e)?e:[e]).map(String).filter(Boolean);if(!t.length)return Promise.resolve(!1);let n=Vr(),r=f.getCachedHistory?.().filter(o=>t.includes(String(o.historyId||"")))||[],s=t.length===1?"\u3053\u306E\u64CD\u4F5C\u5C65\u6B74\u3092\u524A\u9664\u3057\u307E\u3059\u304B\uFF1F":`${t.length}\u4EF6\u306E\u64CD\u4F5C\u5C65\u6B74\u3092\u524A\u9664\u3057\u307E\u3059\u304B\uFF1F`,i=r.map(o=>o.customerName).filter(Boolean).slice(0,3);return n.querySelector("[data-history-delete-title]").textContent=s,n.querySelector("[data-history-delete-summary]").innerHTML=`
    ${i.length?`<p><strong>${u(i.join("\u3001"))}${r.length>3?" \u307B\u304B":""}</strong></p>`:""}
    <p>\u5C65\u6B74\u3060\u3051\u3092\u524A\u9664\u3057\u307E\u3059\u3002Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306E\u4E88\u7D04\u81EA\u4F53\u306F\u524A\u9664\u3055\u308C\u307E\u305B\u3093\u3002</p>
  `,new Promise(o=>{let a=l=>{n.removeEventListener("click",c),n.removeEventListener("cancel",d),n.open&&n.close(),o(l)},c=l=>{l.target.closest("[data-history-delete-confirm]")&&a(!0),l.target.closest("[data-history-delete-cancel]")&&a(!1)},d=l=>{l.preventDefault(),a(!1)};n.addEventListener("click",c),n.addEventListener("cancel",d),n.showModal()})}function ue(){let e=document.getElementById("bookingType"),t=document.getElementById("customerName");if(!e||!t)return;let n=["blocked","tentative","event"].includes(e.value);t.placeholder=n?"\u4F8B\uFF1A\u6E05\u6383\u30FB\u6253\u3061\u5408\u308F\u305B":"\u4F8B\uFF1A\u5C71\u7530 \u82B1\u5B50"}function jr(e){if(e?.dataset.date&&ut(e.dataset.date))return e.dataset.date;let t=x();return(t.name==="day"||t.name==="week")&&ut(t.date)?t.date:t.name==="month"?m(B(t.month)):m(new Date)}async function Xr(e){let t=e.dataset.action,n=x();if(t==="previous-month"||t==="next-month"){v(`month/${I(K(B(n.month),t==="previous-month"?-1:1))}`);return}if(t==="previous-week"||t==="next-week"){v(`week/${m(R(M(n),t==="previous-week"?-7:7))}`);return}if(t==="today"||t==="go-home"){v(`month/${I(new Date)}`);return}if(t==="show-month"){v(`month/${I(M(n))}`);return}if(t==="show-week"){v(`week/${m(M(n))}`);return}if(t==="open-day"){xt=window.location.hash,v(`day/${e.dataset.date}`);return}if(t==="new-booking"){ce(),v(`booking/new?date=${jr(e)}`);return}if(t==="edit-booking"){ce(),v(`booking/edit/${encodeURIComponent(e.dataset.id)}`);return}if(t==="back-to-calendar"){P=!1;let r=n.name==="history"?de(M(n)):xt||`#/month/${I(M(n))}`;v(r.replace(/^#\//,""));return}if(t==="back-from-form"){v(de(M(n)).replace(/^#\//,""));return}if(t==="open-history"){P=!1,ce(),v("history");return}if(t==="run-booking-audit"){await gn(rt);return}if(t==="send-pending"||t==="discard-pending"){if(y.busy)return;let r=e.dataset.op,s=t==="discard-pending";try{let i=f.checkedOperation(r,s);if(!window.confirm(mn(i,s)))return;if(y.busy=!0,y.message=s?"":"\u3053\u306E1\u4EF6\u3092\u78BA\u8A8D\u3057\u3066\u3044\u307E\u3059\u2026",y.warning=!1,rt(),s)f.discardPending(r),y.message="\u3053\u306E\u7AEF\u672B\u306E\u64CD\u4F5C\u30921\u4EF6\u7834\u68C4\u3057\u307E\u3057\u305F\u3002Google\u5074\u306F\u5909\u66F4\u3057\u3066\u3044\u307E\u305B\u3093\u3002";else{let o=await f.retryPendingOne(r);if(o.succeeded!==1)throw new Error(o.reason||(o.status==="offline"?"\u30AA\u30D5\u30E9\u30A4\u30F3\u3067\u3059\u3002\u63A5\u7D9A\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002":"\u9001\u4FE1\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002"));y.message="\u9078\u3093\u30601\u4EF6\u3092Google\u306B\u53CD\u6620\u3057\u307E\u3057\u305F\u3002"}}catch(i){y.message=String(i?.message||"\u51E6\u7406\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002"),y.warning=!0,window.alert(y.message)}finally{y.busy=!1,rt()}return}if(t==="retry-booking-sync"){if(y.busy)return;y.busy=!0,y.message="",rt();try{let r=await f.retryPendingNow(),s=Number(r?.remaining||0);if(r?.status==="done")y.message=s?`Google\u3078${r.succeeded||0}\u4EF6\u9001\u4FE1\u3057\u307E\u3057\u305F\u3002\u672A\u540C\u671F\u304C${s}\u4EF6\u6B8B\u3063\u3066\u3044\u307E\u3059\u3002`:"\u672A\u540C\u671F\u64CD\u4F5C\u3092\u9001\u4FE1\u3067\u304D\u307E\u3057\u305F\u3002Google\u3068\u306E\u7167\u5408\u3092\u3082\u3046\u4E00\u5EA6\u884C\u3063\u3066\u304F\u3060\u3055\u3044\u3002",y.warning=s>0;else{let i={empty:"\u672A\u540C\u671F\u306E\u64CD\u4F5C\u306F\u3042\u308A\u307E\u305B\u3093\u3002",busy:"\u81EA\u52D5\u540C\u671F\u304C\u9032\u884C\u4E2D\u3067\u3059\u3002\u7D42\u4E86\u5F8C\u306B\u3082\u3046\u4E00\u5EA6\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",offline:"\u30A4\u30F3\u30BF\u30FC\u30CD\u30C3\u30C8\u63A5\u7D9A\u304C\u3042\u308A\u307E\u305B\u3093\u3002\u63A5\u7D9A\u3057\u3066\u304B\u3089\u518D\u8A66\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002",review:"Google\u5074\u306B\u540C\u3058\u6642\u9593\u5E2F\u306E\u5225ID\u306E\u4E88\u7D04\u304C\u3042\u308A\u307E\u3059\u3002\u4E8C\u91CD\u767B\u9332\u306E\u5371\u967A\u304C\u3042\u308B\u305F\u3081\u3001\u3053\u306E\u64CD\u4F5C\u3068\u5F8C\u7D9A\u306E\u9001\u4FE1\u3092\u505C\u6B62\u3057\u307E\u3057\u305F\u3002",retrying:"\u9001\u4FE1\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u7AEF\u672B\u5185\u306E\u4E88\u7D04\u3092\u4FDD\u6301\u3057\u3001\u81EA\u52D5\u518D\u8A66\u884C\u3092\u7D99\u7D9A\u3057\u307E\u3059\u3002",rejected:"Google\u5074\u304C\u64CD\u4F5C\u3092\u62D2\u5426\u3057\u307E\u3057\u305F\u3002\u4E88\u7D04\u306E\u72B6\u614B\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"};y.message=(i[r?.status]||"\u540C\u671F\u7D50\u679C\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002")+(r?.reason?` \u8A73\u7D30\uFF1A${r.reason}`:"")+(s?`\uFF08\u672A\u540C\u671F${s}\u4EF6\uFF09`:""),y.warning=!["empty"].includes(r?.status)}}catch(r){y.message="\u540C\u671F\u3092\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF1A"+String(r?.message||"\u901A\u4FE1\u30A8\u30E9\u30FC"),y.warning=!0}finally{y.busy=!1,rt()}return}if(t==="history-organize"){P=!0,W({refresh:!1});return}if(t==="history-organize-cancel"){P=!1,W({refresh:!1});return}if(t==="delete-history-one"){let r=e.dataset.historyId;if(!r||!await Sn([r]))return;f.deleteHistoryOptimistic?.([r]),W({refresh:!1});return}if(t==="delete-history-selected"){let r=[...w.querySelectorAll("[data-history-select]:checked")].map(s=>s.value).filter(Boolean);if(!r.length||!await Sn(r))return;P=!1,f.deleteHistoryOptimistic?.(r),W({refresh:!1});return}if(t==="reload"){v(de().replace(/^#\//,""));return}if(t==="change-operator"){await In()&&it();return}if(t==="install-app"){await ts();return}if(t==="delete-booking"){let r=f.getEventCached?.(e.dataset.id);if(!r)return;f.deleteEventOptimistic(r.id),v(`day/${r.startAt.slice(0,10)}`)}}function Jr(e){$t("");let t=new FormData(e),n=e.dataset.eventId||null,r=String(t.get("date")),s=String(t.get("time")),i=Number(t.get("duration")),o=J(r,s),a={customerName:String(t.get("customerName")||"").trim(),trainerId:String(t.get("trainerId")||""),startAt:o,endAt:ft(o,i),duration:i,type:String(t.get("type")||"member"),notes:String(t.get("notes")||"").trim()};if(!a.customerName){$t("\u304A\u5BA2\u69D8\u540D\u307E\u305F\u306F\u4E88\u5B9A\u540D\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002");return}let c=f.analyzeCachedBooking?.(a,n);if(c?.conflicts?.length){let d=c.conflicts[0];$t(`\u540C\u3058\u62C5\u5F53\u8005\u306B ${d.startAt.slice(11,16)}\u301C${d.endAt.slice(11,16)} \u306E\u4E88\u7D04\u304C\u3042\u308A\u307E\u3059\u3002`);return}n?f.updateEventOptimistic(n,a):f.createEventOptimistic(a),v(`day/${r}`)}function Qr(){return window.matchMedia?.("(display-mode: standalone)").matches||window.navigator.standalone===!0}function An(){let e=navigator.userAgent;return/iPad|iPhone|iPod/.test(e)&&!/CriOS|FxiOS|EdgiOS|OPiOS/.test(e)}function Zr(){return $.isInstalled||Qr()?"":$.installPrompt?"android":An()?"ios":""}function Tt(){w.querySelector(".pwa-install-banner")?.remove();let e=Zr(),t=w.querySelector(".app-main");!e||!t||t.insertAdjacentHTML("afterbegin",`
    <section class="pwa-install-banner" aria-label="\u30A2\u30D7\u30EA\u3068\u3057\u3066\u8FFD\u52A0">
      <div><strong>${e==="android"?"\u30A2\u30D7\u30EA\u3068\u3057\u3066\u8FFD\u52A0":"\u30DB\u30FC\u30E0\u753B\u9762\u306B\u8FFD\u52A0"}</strong><span>\u30DB\u30FC\u30E0\u753B\u9762\u304B\u3089\u3059\u3050\u958B\u3051\u307E\u3059</span></div>
      <button class="pwa-install-banner__button" type="button" data-action="install-app">\u8FFD\u52A0</button>
    </section>
  `)}async function ts(){if($.installPrompt){let e=$.installPrompt;$.installPrompt=null,await e.prompt(),await e.userChoice,Tt();return}An()&&st&&!st.open&&st.showModal()}w.addEventListener("click",e=>{let t=e.target.closest("[data-action]");t&&Xr(t).catch(()=>{})});w.addEventListener("submit",e=>{if(e.target.id==="bookingForm"){e.preventDefault();try{Jr(e.target)}catch(t){$t(t.message||"\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002")}}});w.addEventListener("change",e=>{e.target.id==="bookingType"&&ue(),e.target.matches?.("[data-history-select]")&&le()});window.addEventListener("hashchange",it);window.addEventListener("online",()=>{f.syncNow?.(),f.syncHistoryDeletes?.(),f.refreshHistory?.().then(ot).catch(()=>{});let e=_n(x());e&&f.refreshEvents(e.startDate,e.endDate).catch(()=>{})});document.addEventListener("visibilitychange",()=>{document.hidden||(f.syncNow?.(),ot())});window.addEventListener("focus",()=>{document.hidden||f.syncNow?.()});setInterval(()=>{!document.hidden&&f.outbox?.length&&f.syncNow?.()},6e4);window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),$.installPrompt=e,Tt()});window.addEventListener("appinstalled",()=>{$.installPrompt=null,$.isInstalled=!0,Tt()});st?.addEventListener("click",e=>{e.target.closest("[data-pwa-dialog-close]")&&st.close()});f.onSyncFailure?.(zr);f.onChange?.(ot);"serviceWorker"in navigator&&window.location.protocol!=="file:"&&window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js"));async function es(){V()||await In({required:!0}),window.location.hash?it():v(`month/${I(new Date)}`,{replace:!0});let e=new Date,t=m(K(e,-3)),n=m(K(e,6));f.refreshEvents(t,n).catch(()=>{}),f.refreshHistory?.().then(ot).catch(()=>{}),f.syncHistoryDeletes?.(),f.syncNow?.()}es().catch(e=>{w.innerHTML=ne(u(e.message||"\u30A2\u30D7\u30EA\u3092\u8D77\u52D5\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002"))});function ns(e,t=new Date){let n=B(e);return I(n)===I(t)?new Date(t.getFullYear(),t.getMonth(),t.getDate()):n}function rs(e,t=new Date){let n=String(e||"").match(/^#\/month\/(\d{4}-\d{2})/);return n?`#/week/${m(ns(n[1],t))}`:null}function ss({root:e=document,now:t=()=>new Date}={}){e.addEventListener("click",n=>{if(!n.target.closest?.('[data-action="show-week"]'))return;let s=rs(window.location.hash,t());s&&(n.preventDefault(),n.stopPropagation(),window.location.hash=s)},!0)}typeof document<"u"&&ss();var kn=null;function is(e){return{create:"\u4E88\u7D04\u5B8C\u4E86",update:"\u5909\u66F4\u5B8C\u4E86",delete:"\u524A\u9664\u5B8C\u4E86"}[e]||"\u5B8C\u4E86"}function os(){if(document.getElementById("actionFeedbackStyles"))return;let e=document.createElement("style");e.id="actionFeedbackStyles",e.textContent=`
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
  `,document.head.appendChild(e)}function as(){let e=document.getElementById("actionFeedbackToast");return e||(os(),e=document.createElement("div"),e.id="actionFeedbackToast",e.className="action-feedback",e.setAttribute("role","status"),e.setAttribute("aria-live","polite"),e.setAttribute("aria-atomic","true"),document.body.appendChild(e),e)}function $n(e){let t=as();t.textContent=is(e),clearTimeout(kn),requestAnimationFrame(()=>t.classList.add("is-visible")),kn=setTimeout(()=>t.classList.remove("is-visible"),1100)}function cs({root:e=document}={}){e.addEventListener("submit",t=>{let n=t.target.closest?.("#bookingForm");if(!n)return;let r=n.dataset.eventId?"update":"create";setTimeout(()=>{/^#\/day\//.test(window.location.hash)&&$n(r)},0)}),e.addEventListener("click",t=>{t.target.closest?.('[data-action="delete-booking"]')&&setTimeout(()=>{/^#\/day\//.test(window.location.hash)&&$n("delete")},0)})}typeof document<"u"&&cs();
