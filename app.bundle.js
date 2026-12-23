var qn="tamafit_staff_calendar_local_first_v1:coverage";function Ft(e){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(e||"")))return null;let t=new Date(`${e}T00:00:00Z`);return Number.isNaN(t.getTime())?null:t}function pt(e){return e.toISOString().slice(0,10)}function Wn(e,t){let n=Ft(e),s=Ft(t);return!n||!s?1/0:Math.round((s.getTime()-n.getTime())/864e5)+1}function Un(e,t={}){if(String(t?.method||e?.method||"GET").toUpperCase()!=="GET")return null;let s;try{s=new URL(typeof e=="string"||e instanceof URL?String(e):e?.url||"")}catch{return null}if(s.hostname!=="script.google.com"||s.searchParams.get("action")!=="staffCalendarList")return null;let r=s.searchParams.get("startDate")||"",i=s.searchParams.get("endDate")||"",o=Wn(r,i);return!Number.isFinite(o)||o<1||o>70?null:{startDate:r,endDate:i}}function Yn(e){let t=String(e||""),n=t.match(/^#\/month\/(\d{4})-(\d{2})/);if(n)return`${n[1]}-${n[2]}-01`;let s=t.match(/^#\/(?:week|day)\/(\d{4}-\d{2}-\d{2})/);return s?s[1]:""}function De(e){let t=String(e||""),n=t.match(/^#\/month\/(\d{4})-(\d{2})/);if(n){let i=new Date(Date.UTC(Number(n[1]),Number(n[2])-1,1)),o=new Date(Date.UTC(Number(n[1]),Number(n[2]),0));return{startDate:pt(i),endDate:pt(o)}}let s=t.match(/^#\/week\/(\d{4}-\d{2}-\d{2})/);if(s){let i=Ft(s[1]);if(!i)return null;let o=new Date(i.getTime()-i.getUTCDay()*864e5),a=new Date(o.getTime()+6*864e5);return{startDate:pt(o),endDate:pt(a)}}let r=t.match(/^#\/day\/(\d{4}-\d{2}-\d{2})/);return r?{startDate:r[1],endDate:r[1]}:null}function Vn(e){let t=String(e||""),n=t.match(/^#\/month\/(\d{4})-(\d{2})/);return n?`${Number(n[2])}\u6708`:/^#\/week\//.test(t)?"\u3053\u306E\u9031":/^#\/day\//.test(t)?"\u3053\u306E\u65E5":"\u4E88\u5B9A"}function jn(e,t){let n=De(t);return!n||!e?.startDate||!e?.endDate?!1:e.startDate<=n.startDate&&e.endDate>=n.endDate}function zn(e){try{let t=JSON.parse(e?.getItem(qn)||"[]");return Array.isArray(t)?t:[]}catch{return[]}}function Te(e,t){let n=De(t);return n?zn(e).some(s=>s?.startDate<=n.startDate&&s?.endDate>=n.endDate&&Number(s?.fetchedAt||0)>0):!1}function Jn(e){if(e.getElementById("calendarFetchStatusStyles"))return;let t=e.createElement("style");t.id="calendarFetchStatusStyles",t.textContent=`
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
  `,e.head.appendChild(t)}function Xn(e){let t=e.getElementById("calendarFetchStatus");return t||(Jn(e),t=e.createElement("div"),t.id="calendarFetchStatus",t.className="calendar-fetch-status",t.setAttribute("role","status"),t.setAttribute("aria-live","polite"),t.innerHTML=`
    <span class="calendar-fetch-status__spinner" aria-hidden="true"></span>
    <span class="calendar-fetch-status__copy">
      <strong class="calendar-fetch-status__title"></strong>
      <span class="calendar-fetch-status__detail"></span>
    </span>
  `,e.body.appendChild(t),t)}function Qn({globalRef:e=globalThis,documentRef:t=globalThis.document,locationRef:n=globalThis.location,storageRef:s=globalThis.localStorage}={}){if(!e?.fetch||!t||!n)return()=>{};if(e.__tamafitCalendarFetchStatusInstalled)return()=>{};e.__tamafitCalendarFetchStatusInstalled=!0;let r=e.fetch.bind(e),i=Xn(t),o=new Map,a=0,c=null,d=null,l=i.querySelector(".calendar-fetch-status__title"),f=i.querySelector(".calendar-fetch-status__detail"),y=()=>{clearTimeout(c),clearTimeout(d),c=null,d=null},g=()=>{y(),i.classList.remove("is-visible","is-large","is-compact")},m=()=>[...o.values()].some(x=>jn(x,n.hash)),E=x=>{let N=Vn(n.hash);i.classList.remove("is-large","is-compact"),i.classList.add(x==="initial"?"is-large":"is-compact"),x==="initial"?(l.textContent=`${N}\u306E\u4E88\u5B9A\u3092\u8AAD\u307F\u8FBC\u3093\u3067\u3044\u307E\u3059`,f.textContent="\u30AB\u30EC\u30F3\u30C0\u30FC\u306F\u79FB\u52D5\u6E08\u307F\u3067\u3059\u3002\u305D\u306E\u307E\u307E\u304A\u5F85\u3061\u304F\u3060\u3055\u3044",d=setTimeout(()=>{!i.classList.contains("is-visible")||!m()||(l.textContent="\u4E88\u5B9A\u306E\u8AAD\u307F\u8FBC\u307F\u306B\u6642\u9593\u304C\u304B\u304B\u3063\u3066\u3044\u307E\u3059",f.textContent="\u901A\u4FE1\u72B6\u6CC1\u306B\u3088\u3063\u3066\u6642\u9593\u304C\u304B\u304B\u308B\u5834\u5408\u304C\u3042\u308A\u307E\u3059")},8e3)):(l.textContent="\u6700\u65B0\u306E\u4E88\u5B9A\u3092\u78BA\u8A8D\u4E2D",f.textContent=""),i.classList.add("is-visible")},k=()=>{if(!Yn(n.hash)||!m()){g();return}let N=!Te(s,n.hash),Y=N?"is-large":"is-compact";i.classList.contains("is-visible")&&i.classList.contains(Y)||(y(),i.classList.remove("is-visible","is-large","is-compact"),c=setTimeout(()=>{if(c=null,!m())return;let F=!Te(s,n.hash);E(F?"initial":"refresh")},N?80:350))},U=(x,N)=>{let Y=Un(x,N);if(!Y)return r(x,N);let F=++a;o.set(F,Y),k();let gt;try{gt=r(x,N)}catch(H){throw o.delete(F),k(),H}return Promise.resolve(gt).finally(()=>{o.delete(F),k()})};return e.fetch=U,e.addEventListener?.("hashchange",k),()=>{g(),o.clear(),e.fetch=r,e.removeEventListener?.("hashchange",k),delete e.__tamafitCalendarFetchStatusInstalled}}typeof window<"u"&&Qn();var Ce="tamafit_staff_calendar_local_first_v1",Ne=`${Ce}:history`,He=`${Ce}:history-hidden-ids`,Zn="Google\u30AB\u30EC\u30F3\u30C0\u30FC\u76F4\u63A5\u64CD\u4F5C";function Me(e,t,n){try{return JSON.parse(e?.getItem(t)||"null")??n}catch{return n}}function Oe(e){let t=String(e||"").match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);if(!t)return null;let[,n,s,r,i,o]=t;return{dayNumber:Math.floor(Date.UTC(Number(n),Number(s)-1,Number(r))/864e5),time:`${i}:${o}`}}function ts(e){return String(e||"").slice(0,16)}function es(e){return e?.source===Zn&&e?.action==="\u5909\u66F4"&&e?.historyId&&e?.id&&Oe(e.startAt)}function ns(e){if(e.length<3)return!1;let t=e.map(r=>Oe(r.startAt));if(t.some(r=>!r)||new Set(t.map(r=>r.time)).size!==1)return!1;let s=[...new Set(t.map(r=>r.dayNumber))].sort((r,i)=>r-i);return s.length<3?!1:s.every(r=>(r-s[0])%7===0)}function ss(e){let t=new Map;(Array.isArray(e)?e:[]).forEach(s=>{if(!es(s))return;let r=[s.id,s.customerName||"",ts(s.timestamp)].join("|");t.has(r)||t.set(r,[]),t.get(r).push(s)});let n=new Set;return t.forEach(s=>{ns(s)&&s.forEach(r=>n.add(String(r.historyId)))}),[...n]}function rs(e=globalThis.localStorage){if(!e)return[];let t=Me(e,Ne,[]),n=ss(t);if(!n.length)return[];let s=new Set(n),r=new Set(Me(e,He,[]).map(String));n.forEach(i=>r.add(i));try{e.setItem(Ne,JSON.stringify(t.filter(i=>!s.has(String(i?.historyId||""))))),e.setItem(He,JSON.stringify([...r]))}catch{return[]}return n}typeof window<"u"&&rs(window.localStorage);var qt="cubic-bezier(0.22, 1, 0.36, 1)",et=".month-calendar, .week-list",yt=0;function Kt(e){return String(e).padStart(2,"0")}function is(e){return`${e.getFullYear()}-${Kt(e.getMonth()+1)}-${Kt(e.getDate())}`}function os(e,t){let n=t>=0?1:-1,s=String(e||"").match(/^#\/month\/(\d{4})-(\d{2})/);if(s){let i=new Date(Number(s[1]),Number(s[2])-1+n,1);return`#/month/${i.getFullYear()}-${Kt(i.getMonth()+1)}`}let r=String(e||"").match(/^#\/week\/(\d{4})-(\d{2})-(\d{2})/);if(r){let i=new Date(Number(r[1]),Number(r[2])-1,Number(r[3]));return i.setDate(i.getDate()+n*7),`#/week/${is(i)}`}return null}function as({distance:e,width:t,velocity:n=0}){let s=Math.abs(Number(e)||0),r=Math.max(1,Number(t)||1),i=Math.abs(Number(n)||0),o=Math.max(92,r*.28),a=Math.max(60,r*.16);return s>=o||s>=a&&i>=.85}function cs(){if(document.getElementById("calendarSwipeStyles"))return;let e=document.createElement("style");e.id="calendarSwipeStyles",e.textContent=`
    ${et} {
      touch-action: pan-y;
      overscroll-behavior-x: contain;
      transform: translate3d(0, 0, 0);
    }
    ${et}.is-calendar-swiping {
      will-change: transform;
    }
  `,document.head.appendChild(e)}function Wt(e){e?.isConnected&&(e.classList.remove("is-calendar-swiping"),e.style.transition="",e.style.transform="",e.style.pointerEvents="")}function Re(e){e?.isConnected&&(e.style.transition=`transform 230ms ${qt}`,e.style.transform="translate3d(0, 0, 0)",setTimeout(()=>Wt(e),260))}function Le(e,t){let n=()=>e.querySelector?.(et),s=n();if(!s){requestAnimationFrame(()=>{n()&&Le(e,t)});return}let r=Math.max(1,s.clientWidth||window.innerWidth||1),i=t>0?r:-r;s.classList.add("is-calendar-swiping"),s.style.transition="none",s.style.transform=`translate3d(${i}px, 0, 0)`,s.style.pointerEvents="none",requestAnimationFrame(()=>{requestAnimationFrame(()=>{s.isConnected&&(s.style.transition=`transform 240ms ${qt}`,s.style.transform="translate3d(0, 0, 0)",setTimeout(()=>Wt(s),270))})})}function ds({root:e=document}={}){cs();let t=null,n=0;e.addEventListener("pointerdown",r=>{if(!r.isPrimary||r.pointerType==="mouse")return;let i=r.target.closest?.(et);if(!i)return;let o=performance.now();t={pointerId:r.pointerId,surface:i,startX:r.clientX,startY:r.clientY,lastX:r.clientX,lastTime:o,velocityX:0,horizontal:!1,cancelled:!1}}),e.addEventListener("pointermove",r=>{if(!t||r.pointerId!==t.pointerId||t.cancelled)return;let i=r.clientX-t.startX,o=r.clientY-t.startY,a=Math.abs(i),c=Math.abs(o);if(!t.horizontal){if(a<8&&c<8)return;if(c>=a){t.cancelled=!0;return}t.horizontal=!0,t.surface.classList.add("is-calendar-swiping"),t.surface.setPointerCapture?.(r.pointerId)}r.preventDefault();let d=performance.now(),l=Math.max(1,d-t.lastTime),f=(r.clientX-t.lastX)/l;t.velocityX=t.velocityX*.55+f*.45,t.lastX=r.clientX,t.lastTime=d;let g=Math.max(1,t.surface.clientWidth||window.innerWidth||1)*.96,m=Math.abs(i),E=m<=g?i:Math.sign(i)*(g+(m-g)*.18);t.surface.style.transition="none",t.surface.style.transform=`translate3d(${E}px, 0, 0)`},{passive:!1});function s(r,i=!1){if(!t||r.pointerId!==t.pointerId)return;let o=t;if(t=null,i||o.cancelled||!o.horizontal){Wt(o.surface);return}let a=r.clientX-o.startX,d=performance.now()-o.lastTime>90?0:o.velocityX,l=Math.max(1,o.surface.clientWidth||window.innerWidth||1),f=as({distance:a,width:l,velocity:d});if(n=performance.now()+450,!f){Re(o.surface);return}let y=a<0?1:-1,g=os(window.location.hash,y);if(!g){Re(o.surface);return}let m=y>0?-l:l,E=Math.max(0,Math.min(1,(l-Math.min(l,Math.abs(a)))/l)),k=Math.round(140+E*90);o.surface.style.pointerEvents="none",o.surface.style.transition=`transform ${k}ms ${qt}`,o.surface.style.transform=`translate3d(${m}px, 0, 0)`,yt=y,setTimeout(()=>{window.location.hash=g},k)}e.addEventListener("pointerup",r=>s(r)),e.addEventListener("pointercancel",r=>s(r,!0)),e.addEventListener("click",r=>{performance.now()>=n||r.target.closest?.(et)&&(r.preventDefault(),r.stopPropagation())},!0),window.addEventListener("hashchange",()=>{if(!yt)return;let r=yt;yt=0,queueMicrotask(()=>Le(e,r))})}typeof document<"u"&&ds();var ls="tamafit_staff_calendar_last_view",Be="tamafit_staff_calendar_operator_v1",nt=[{id:"tamai",name:"\u7389\u4E95",trainerId:"tamai"},{id:"obayashi",name:"\u5927\u6797",trainerId:"obayashi"},{id:"store",name:"\u5E97\u8217\u7528\u7AEF\u672B",trainerId:""}];function st(){try{let e=globalThis.localStorage?.getItem(Be)||"";return nt.some(t=>t.id===e)?e:""}catch{return""}}function T(){let e=st();return nt.find(t=>t.id===e)||null}function Pe(e){if(!nt.some(t=>t.id===e))return!1;try{return globalThis.localStorage?.setItem(Be,e),!0}catch{return!1}}function Ge(e){if(!(e!=="month"&&e!=="week"))try{localStorage.setItem(ls,e)}catch{}}var M={route:null,isLoading:!1,installPrompt:null,isInstalled:!1};var us=60,hs="blocked",fs="\u30AF\u30A4\u30C3\u30AF\u4E88\u7D04",Fe="\u5E97\u8217\u5171\u7528";function Ke(e){let t=String(e||"");return/^#\/booking\/new\?/.test(t)&&/(?:^|[?&])quick=1(?:&|$)/.test(t)}function ms(e){let t=String(e||"");return/^\d{4}-\d{2}-\d{2}$/.test(t)?`#/booking/new?date=${t}&quick=1`:""}function gs(e){let t=String(e?.trainerId||"");return{customerName:t?fs:Fe,trainerId:t,duration:us,type:hs,notes:"",operatorLabel:t?String(e?.name||"\u62C5\u5F53\u30C8\u30EC\u30FC\u30CA\u30FC"):Fe}}function ps(e){e?.closest?.(".field")?.setAttribute("hidden","")}function ys({documentRef:e=globalThis.document,locationRef:t=globalThis.location,operator:n=T()}={}){if(!e||!t||!Ke(t.hash))return!1;let s=e.getElementById("bookingForm");if(!s)return!1;let r=e.getElementById("customerName"),i=e.getElementById("trainerId"),o=e.getElementById("duration"),a=e.getElementById("bookingType"),c=e.getElementById("notes"),d=gs(n);r&&(r.value=d.customerName),i&&(i.value=d.trainerId),o&&(o.value=String(d.duration)),a&&(a.value=d.type),c&&(c.value=d.notes),[r,i,o,a,c].forEach(ps),s.dataset.quickBooking="true";let l=e.querySelector(".form-heading"),f=l?.querySelector(".eyebrow"),y=l?.querySelector("h1"),g=l?.querySelector("p:last-child"),m=s.querySelector('button[type="submit"]');return f&&(f.textContent="\u6700\u77ED\u5165\u529B"),y&&(y.textContent="\u30AF\u30A4\u30C3\u30AF\u4E88\u7D04"),g&&(g.textContent=`${d.operatorLabel}\u3068\u3057\u306660\u5206\u306E\u4E88\u7D04\u67A0\u3092\u4F5C\u6210\u3057\u307E\u3059\u3002\u5165\u529B\u306F\u4E88\u7D04\u65E5\u3068\u958B\u59CB\u6642\u9593\u3060\u3051\u3067\u3059\u3002`),m&&(m.textContent="\u30AF\u30A4\u30C3\u30AF\u4E88\u7D04\u3092\u767B\u9332"),!0}function Ut(e,t=0){let n=()=>{ys()||t>=8||!Ke(e.location?.hash)||Ut(e,t+1)};typeof e.requestAnimationFrame=="function"?e.requestAnimationFrame(n):e.setTimeout?.(n,0)}function bs({globalRef:e=globalThis,documentRef:t=globalThis.document,sessionStorageRef:n=globalThis.sessionStorage}={}){if(!t||!e?.location)return()=>{};if(e.__tamafitQuickBookingInstalled)return()=>{};e.__tamafitQuickBookingInstalled=!0;let s=i=>{let o=i.target.closest?.("[data-quick-booking]");if(!o)return;let a=ms(o.dataset.date);if(a){i.preventDefault(),i.stopPropagation();try{n?.setItem("tamafit_calendar_return_hash",e.location.hash)}catch{}e.location.hash=a}},r=()=>Ut(e);return t.addEventListener("click",s,!0),e.addEventListener?.("hashchange",r),Ut(e),()=>{t.removeEventListener("click",s,!0),e.removeEventListener?.("hashchange",r),delete e.__tamafitQuickBookingInstalled}}typeof document<"u"&&bs();var bt=class{constructor(t,n,s,r){this.source=t,this.storage=n,this.key=s,this.onChange=r,this.items=new Map;try{let i=JSON.parse(n.getItem(s)||"[]");for(let o of i)o?.id&&this.items.set(o.id,o)}catch{}}save(){try{this.storage.setItem(this.key,JSON.stringify([...this.items.values()])),this.failed=!1}catch{this.failed=!0}this.onChange()}track(t,n){let s=n||t.before;if(!s?.id)return;let{id:r,startAt:i,endAt:o,trainerId:a,customerName:c,type:d}=s;this.items.set(r,{id:r,startAt:i,endAt:o,trainerId:a,customerName:c,type:d,kind:t.kind}),this.save()}dismiss(t){this.items.delete(t),this.save()}async check(t=!1){if(!this.busy){this.busy=!0;try{for(let n of[...this.items.values()]){if(!t&&n.issue&&!n.offline||this.items.get(n.id)!==n)continue;let s;try{s=await this.source.getEvent(n.id)}catch(i){if(i.message!=="\u4E88\u7D04\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002"){this.items.get(n.id)===n&&(n.issue="\u901A\u4FE1\u30A8\u30E9\u30FC\u3067\u53CD\u6620\u3092\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002",n.offline=!0,this.save());break}s=null}if(this.items.get(n.id)!==n)continue;let r=s&&["id","startAt","endAt","trainerId","customerName","type"].every(i=>(s[i]||"")===(n[i]||""));(n.kind==="delete"?!s:r)?this.items.delete(n.id):(n.issue=n.kind==="delete"?"Google\u306B\u524A\u9664\u5BFE\u8C61\u304C\u6B8B\u3063\u3066\u3044\u307E\u3059\u3002":s?"Google\u5074\u306E\u4E88\u7D04\u5185\u5BB9\u304C\u5909\u308F\u3063\u3066\u3044\u307E\u3059\u3002":"Google\u306B\u540C\u3058ID\u306E\u4E88\u7D04\u304C\u3042\u308A\u307E\u305B\u3093\u3002",n.offline=!1),this.save()}}finally{this.busy=!1}}}};function u(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}function S(e){return u(e)}function ws({queue:e=[],checks:t=[],online:n,storageError:s,fetchedAt:r,error:i,reading:o,sending:a,sentAt:c,now:d=Date.now()}){let l=e.filter(H=>H.needsReview).length,f=e.length?d-(e[0]?.createdAt||d):0,y=e.some(H=>H.attempts||H.lastError)||f>=15e3,g=r?Math.max(0,d-r):1/0,m=o&&d-o>=5e3,E=[],k=t.filter(H=>H.issue).length,U="normal";if(s&&E.push("\u7AEF\u672B\u4FDD\u5B58\u306B\u5931\u6557\u30FB\u753B\u9762\u3092\u9589\u3058\u306A\u3044\u3067\u304F\u3060\u3055\u3044"),n||E.push("\u30AA\u30D5\u30E9\u30A4\u30F3"),e.length){let H=a&&!y&&!l?"\u9001\u4FE1\u4E2D":"\u672A\u540C\u671F";E.push(`${H} ${e.length}\u4EF6${l?"\uFF08\u3046\u3061\u8981\u78BA\u8A8D "+l+"\u4EF6\uFF09":""}`)}k&&E.push(`\u53CD\u6620\u8981\u78BA\u8A8D ${k}\u4EF6`),s||!n||k||l||f>=3e4?U="danger":y||f>=5e3||m||i||r&&g>=3e5?U="warn":(t.length||o||e.length||!r)&&(U="info"),n&&i&&!o?E.push("\u4E88\u7D04\u306E\u53D6\u5F97\u306B\u5931\u6557"):n&&m?E.push("Google\u306E\u5FDC\u7B54\u5F85\u3061"):n&&r&&g>=3e5&&E.push("\u6700\u65B0\u60C5\u5831\u3092\u78BA\u8A8D\u3067\u304D\u3066\u3044\u307E\u305B\u3093");let x=r?new Date(r).toLocaleTimeString("ja-JP",{timeZone:"Asia/Tokyo",hour:"2-digit",minute:"2-digit"}):"",N=g>=864e5?"1\u65E5\u4EE5\u4E0A\u524D":g>=3e5?`${Math.floor(g/6e4)}\u5206\u524D`:x,Y=r?`\u4E88\u7D04\u53D6\u5F97 ${N}`:"\u4E88\u7D04\u53D6\u5F97\u672A\u78BA\u8A8D",F=E.join(" \u30FB ")||(t.length?"\u9001\u4FE1\u6E08\u307F\u30FBGoogle\u53CD\u6620\u3092\u78BA\u8A8D\u4E2D":o||!r?"\u4E88\u7D04\u3092\u53D6\u5F97\u4E2D":c&&d-c<8e3?"Google\u306B\u53CD\u6620\u3057\u307E\u3057\u305F":"\u672A\u540C\u671F\u306A\u3057"),gt=s?"\u4FDD\u5B58\u5BB9\u91CF\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044":e.length&&(y||!n)?"\u518D\u5165\u529B\u305B\u305A\u8A73\u7D30\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044":i||!n||g>=3e5&&r?"\u4ED6\u306E\u7AEF\u672B\u306E\u5909\u66F4\u304C\u672A\u53D6\u5F97\u306E\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059":"";return{level:U,message:F,received:Y,hint:gt}}function qe(e){let{level:t,message:n,received:s,hint:r}=ws(e);return`<div class="sync-strip" data-level="${t}">
    <div role="status"><strong>${u(n)}</strong>
      <small>${u(s)}${r?"\u3000"+u(r):""}</small>
    </div>
    ${e.queue.length||e.checks?.some(i=>i.issue)?'<button data-action="sync-details">\u8A73\u7D30\u3092\u898B\u308B</button>':""}
    ${e.online&&!e.reading&&(e.error||!e.fetchedAt||Date.now()-e.fetchedAt>=3e5)?'<button data-action="refresh-visible">\u518D\u53D6\u5F97</button>':""}
  </div>`}function We(e,t,n=new Map){let s=new Map;for(let r of t)(!s.has(r.targetId)||r.needsReview)&&s.set(r.targetId,r.needsReview?/二重|重複/.test(r.lastError||"")?"\u91CD\u8907\u306E\u53EF\u80FD\u6027":"\u8981\u78BA\u8A8D":"\u672A\u540C\u671F");return e.map(r=>{let i=s.get(r.id)||(n.get(r.id)?.issue?"\u53CD\u6620\u8981\u78BA\u8A8D":"")||(r.syncState==="pending"?"\u8981\u78BA\u8A8D":"");return i?{...r,syncLabel:i}:r})}function V(e){return e.syncLabel?`data-sync-flag="${u(e.syncLabel)}"`:""}function wt(e){return e.syncLabel?`<em class="sync-label">! ${u(e.syncLabel)}</em>`:""}var C=class{async listEvents(){throw new Error("listEvents must be implemented")}async getEvent(){throw new Error("getEvent must be implemented")}async createEvent(){throw new Error("createEvent must be implemented")}async updateEvent(){throw new Error("updateEvent must be implemented")}async deleteEvent(){throw new Error("deleteEvent must be implemented")}async findConflicts(){throw new Error("findConflicts must be implemented")}async findBufferWarnings(){throw new Error("findBufferWarnings must be implemented")}async listHistory(){throw new Error("listHistory must be implemented")}async deleteHistory(){throw new Error("deleteHistory must be implemented")}};function L(e,t,n=null,s=30){if(!t.trainerId)return[];let r=Date.parse(t.startAt),i=Date.parse(t.endAt),o=s*60*1e3;return!Number.isFinite(r)||!Number.isFinite(i)?[]:e.filter(a=>{if(a.id===n||a.trainerId!==t.trainerId)return!1;let c=Date.parse(a.startAt),d=Date.parse(a.endAt);if(!Number.isFinite(c)||!Number.isFinite(d))return!1;let l=r-d,f=c-i;return l>=0&&l<o||f>=0&&f<o})}var vs=3e4,Yt=24,j=50,Vt=[1500,4e3,1e4,3e4,6e4];function rt(e,t,n){try{let s=JSON.parse(e?.getItem(t)||"null");return Array.isArray(s)?s:n}catch{return n}}function vt(e,t,n){try{return e.setItem(t,JSON.stringify(n)),!0}catch{return!1}}function jt(e){let t=globalThis.crypto?.randomUUID?.()||`${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;return`${e}-${Date.now()}-${t}`}function Ss(e){return String(e?.startAt||"").slice(0,10)}function zt(e,t,n){let s=Ss(e);return s>=t&&s<=n}function St(e){return[...e].sort((t,n)=>t.startAt.localeCompare(n.startAt))}function Is(e){return e==="tamai"?"\u7389\u4E95":e==="obayashi"?"\u5927\u6797":"\u6307\u5B9A\u306A\u3057"}function _s(e){return{member:"\u901A\u5E38\u4E88\u7D04",trial:"\u4F53\u9A13",consultation:"\u898B\u5B66\u30FB\u76F8\u8AC7",blocked:"\u4E88\u7D04\u30D6\u30ED\u30C3\u30AF",tentative:"\u4EEE\u4E88\u7D04\u67A0",event:"\u30A4\u30D9\u30F3\u30C8"}[e]||e||"\u4E88\u5B9A"}function Es(e,t,n=null){return t.trainerId?e.filter(s=>s.id===n||s.trainerId!==t.trainerId?!1:t.startAt<s.endAt&&t.endAt>s.startAt):[]}var It=class extends C{constructor(t,{storage:n=globalThis.localStorage,storageKey:s="tamafit_staff_calendar_local_first_v1",now:r=()=>Date.now(),ttlMs:i=vs}={}){super(),this.source=t,this.storage=n,this.storageKey=s,this.now=r,this.ttlMs=i,this.recordsKey=`${s}:records`,this.coverageKey=`${s}:coverage`,this.outboxKey=`${s}:outbox`,this.historyKey=`${s}:history`,this.records=rt(n,this.recordsKey,[]),this.coverage=rt(n,this.coverageKey,[]),this.outbox=rt(n,this.outboxKey,[]),this.history=rt(n,this.historyKey,[]),this.queueSnapshot=JSON.stringify(this.outbox),this.listeners=new Set,this.syncing=!1,this.retryTimer=null,this.refreshes=new Map,this.requestNumber=0,this.writeRevision=0,this.migrateLegacyCache(),queueMicrotask(()=>this.syncNow())}migrateLegacyCache(){if(this.records.length)return;let t=rt(this.storage,"tamafit_staff_calendar_google_cache_v1",[]);if(!Array.isArray(t)||!t.length)return;let n=new Map;t.forEach(s=>{(s?.events||[]).forEach(r=>n.set(r.id,r))}),this.records=St([...n.values()]),this.coverage=t.filter(s=>s?.startDate&&s?.endDate).map(s=>({startDate:s.startDate,endDate:s.endDate,fetchedAt:s.fetchedAt||0})).slice(0,Yt),this.persist()}queueUnchanged(){try{let t=this.storage.getItem(this.outboxKey),n=t===null?[]:JSON.parse(t);return Array.isArray(n)&&JSON.stringify(n)===this.queueSnapshot}catch{return!1}}persist(){if(this.staging)return;if(this.storage&&!this.queueUnchanged()){this.storageError=!0;return}let t=[vt(this.storage,this.outboxKey,this.outbox),vt(this.storage,this.recordsKey,this.records),vt(this.storage,this.coverageKey,this.coverage),vt(this.storage,this.historyKey,this.history.slice(0,j))];t[0]&&(this.queueSnapshot=JSON.stringify(this.outbox)),this.storageError=t.includes(!1)}onSyncFailure(t){return this.listeners.add(t),()=>this.listeners.delete(t)}emitFailure(t){this.listeners.forEach(n=>{try{n(t)}catch{}})}lastFetch(t,n){return this.coverage.filter(r=>r.startDate<=t&&r.endDate>=n).sort((r,i)=>i.fetchedAt-r.fetchedAt)[0]?.fetchedAt||0}getCachedEvents(t,n){let s=this.lastFetch(t,n);return{events:St(this.records.filter(r=>zt(r,t,n))),fetchedAt:s,isFresh:!!(s&&this.now()-s<this.ttlMs)}}getEventCached(t){return this.records.find(n=>n.id===t)||null}getCachedHistory(){return this.history.slice(0,j)}async listEvents(t,n){return this.getCachedEvents(t,n).events}async getEvent(t){let n=this.getEventCached(t);if(n)return n;let s=await this.source.getEvent(t);return s&&this.upsertRecord(s),s}async refreshEvents(t,n){let s=`${t}:${n}`;if(this.refreshes.has(s))return this.refreshes.get(s);let r=this.writeRevision,i=++this.requestNumber,o=this.source.listEvents(t,n).then(a=>{let c=this.receivedRanges?.some(m=>m.number>i&&m.startDate<=n&&m.endDate>=t);if(r!==this.writeRevision||c)return this.getCachedEvents(t,n).events;this.receivedRanges=[{startDate:t,endDate:n,number:i},...(this.receivedRanges||[]).slice(0,Yt-1)];let d=new Set(this.outbox.filter(m=>m.kind==="update"||m.kind==="delete").map(m=>m.targetId)),l=this.records.filter(m=>zt(m,t,n)&&(m.syncState==="pending"||d.has(m.id)||String(m.id).startsWith("local:"))),f=this.records.filter(m=>!zt(m,t,n)),y=a.filter(m=>!d.has(m.id)),g=new Map;return[...f,...y,...l].forEach(m=>g.set(m.id,m)),this.records=St([...g.values()]),this.coverage=[{startDate:t,endDate:n,fetchedAt:this.now()},...this.coverage.filter(m=>m.startDate!==t||m.endDate!==n)].slice(0,Yt),this.persist(),this.getCachedEvents(t,n).events}).finally(()=>this.refreshes.delete(s));return this.refreshes.set(s,o),o}refreshHistory(){return this.source.listHistory(j).then(t=>{let n=this.history.filter(r=>r.localOnly),s=new Set;return this.history=[...n,...t].filter(r=>{let i=`${r.timestamp}|${r.action}|${r.id}|${r.customerName}`;return s.has(i)?!1:(s.add(i),!0)}).slice(0,j),this.persist(),this.history})}async listHistory(t=j){return this.history.slice(0,t)}upsertRecord(t,n=""){let s=new Set([n,t?.id].filter(Boolean));this.records=St([...this.records.filter(r=>!s.has(r.id)),...t?[t]:[]]),this.persist()}removeRecord(t){this.records=this.records.filter(n=>n.id!==t),this.persist()}appendLocalHistory(t,n,s){let r=s||n;if(!r)return;let i=new Date(this.now()).toISOString();this.history=[{timestamp:i,action:t,source:T()?.name||"\u672A\u8A2D\u5B9A\u7AEF\u672B",id:r.id,customerName:r.customerName,trainerId:r.trainerId,type:r.type,duration:r.duration,trainerName:Is(r.trainerId),startAt:r.startAt,endAt:r.endAt,typeName:_s(r.type),notes:r.notes||"",beforeSummary:n&&s?`${n.startAt}\u301C${n.endAt} / ${n.customerName}`:"",localOnly:!0},...this.history].slice(0,j),this.persist()}analyzeCachedBooking(t,n=null){let s=t.startAt.slice(0,10),r=this.getCachedEvents(s,s).events;return{conflicts:Es(r,t,n),bufferWarnings:L(r,t,n),events:r}}async analyzeBooking(t,n=null){return this.analyzeCachedBooking(t,n)}async findConflicts(t,n=null){return this.analyzeCachedBooking(t,n).conflicts}async findBufferWarnings(t,n=null){return this.analyzeCachedBooking(t,n).bufferWarnings}createEventOptimistic(t){let n=jt("create"),s=`local:${n}`,r={...t,id:s,status:"confirmed",syncState:"pending",source:"local-first",isManaged:!0,lastUpdated:this.now()};return this.upsertRecord(r),this.appendLocalHistory("\u4F5C\u6210",null,r),this.outbox.push({id:n,kind:"create",targetId:s,input:t,before:null,createdAt:this.now(),attempts:0,notified:!1}),this.persist(),queueMicrotask(()=>this.syncNow()),{event:r,mutationId:n}}updateEventOptimistic(t,n){let s=this.getEventCached(t);if(!s)throw new Error("\u5909\u66F4\u3059\u308B\u4E88\u7D04\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002");let r=jt("update"),i={...s,...n,id:t,status:"confirmed",syncState:"pending",source:"local-first",lastUpdated:this.now()};return this.upsertRecord(i),this.appendLocalHistory("\u5909\u66F4",s,i),this.outbox.push({id:r,kind:"update",targetId:t,input:n,before:s,createdAt:this.now(),attempts:0,notified:!1}),this.persist(),queueMicrotask(()=>this.syncNow()),{event:i,previous:s,mutationId:r}}deleteEventOptimistic(t){let n=this.getEventCached(t);if(!n)throw new Error("\u524A\u9664\u3059\u308B\u4E88\u7D04\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002");let s=jt("delete");return this.removeRecord(t),this.appendLocalHistory("\u524A\u9664",n,null),this.outbox.push({id:s,kind:"delete",targetId:t,input:null,before:n,createdAt:this.now(),attempts:0,notified:!1}),this.persist(),queueMicrotask(()=>this.syncNow()),{event:n,mutationId:s}}async createEvent(t){return this.createEventOptimistic(t).event}async updateEvent(t,n){return this.updateEventOptimistic(t,n).event}async deleteEvent(t){this.deleteEventOptimistic(t)}rewriteTargetId(t,n){this.outbox.forEach(s=>{s.targetId===t&&(s.targetId=n),s.before?.id===t&&(s.before={...s.before,id:n})})}rollback(t,n){t.kind==="create"?this.removeRecord(t.targetId):t.before&&this.upsertRecord({...t.before,syncState:void 0}),this.outbox=this.outbox.filter(s=>s.id!==t.id),this.persist(),this.emitFailure({op:t,error:n,rolledBack:!0})}scheduleRetry(t,n){t.attempts=Number(t.attempts||0)+1;let s=Math.min(t.attempts-1,Vt.length-1);t.nextAttemptAt=this.now()+Vt[s],t.attempts>=3&&!t.notified&&(t.notified=!0,this.emitFailure({op:t,error:n,rolledBack:!1,deferred:!0})),this.persist(),clearTimeout(this.retryTimer),this.retryTimer=setTimeout(()=>this.syncNow(),Vt[s])}async syncOperation(t,n=null){if(t.kind==="create"){let s=n||await this.source.createEvent(t.input,{mutationId:t.id}),r=t.targetId,i=this.outbox.filter(a=>a!==t&&a.targetId===r);this.rewriteTargetId(r,s.id);let o=this.getEventCached(r);this.removeRecord(r),i.some(a=>a.kind==="delete")||this.upsertRecord(i.length&&o?{...o,id:s.id,syncState:"pending",source:"local-first"}:{...s,syncState:void 0});return}if(t.kind==="update"){let s=await this.source.updateEvent(t.targetId,t.input,{mutationId:t.id});this.outbox.some(i=>i!==t&&i.targetId===t.targetId)||this.upsertRecord({...s,syncState:void 0});return}t.kind==="delete"&&await this.source.deleteEvent(t.targetId,{mutationId:t.id})}async syncNow(){if(!(this.syncing||!this.outbox.length)&&!(typeof navigator<"u"&&navigator.onLine===!1)){this.syncing=!0,clearTimeout(this.retryTimer);try{for(;this.outbox.length;){let t=this.outbox[0];if(t.nextAttemptAt&&t.nextAttemptAt>this.now()){this.scheduleRetry(t,new Error("\u518D\u8A66\u884C\u5F85\u3061"));break}try{await this.syncOperation(t),this.outbox.shift(),this.persist()}catch(n){if(n?.retryable!==!1){this.scheduleRetry(t,n);break}this.rollback(t,n)}}}finally{this.syncing=!1}}}};var _t=["\u65E5","\u6708","\u706B","\u6C34","\u6728","\u91D1","\u571F"];function it(e){return String(e).padStart(2,"0")}function p(e){return`${e.getFullYear()}-${it(e.getMonth()+1)}-${it(e.getDate())}`}function P(e){let[t,n,s]=String(e).split("-").map(Number);return new Date(t,n-1,s)}function Et(e){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(e)))return!1;let t=P(e);return p(t)===e}function G(e,t){let n=new Date(e.getFullYear(),e.getMonth(),e.getDate());return n.setDate(n.getDate()+t),n}function z(e,t){return new Date(e.getFullYear(),e.getMonth()+t,1)}function Ue(e){return G(e,-e.getDay())}function kt(e){let t=new Date(e.getFullYear(),e.getMonth(),1),n=Ue(t);return Array.from({length:42},(s,r)=>G(n,r))}function ot(e){let t=Ue(e);return Array.from({length:7},(n,s)=>G(t,s))}function Ye(e){return`${e.getFullYear()}\u5E74${e.getMonth()+1}\u6708`}function Xt(e){return`${e.getMonth()+1}\u6708${e.getDate()}\u65E5\uFF08${_t[e.getDay()]}\uFF09`}function Ve(e){return`${e.getMonth()+1}/${e.getDate()}\uFF08${_t[e.getDay()]}\uFF09`}function je(e){let t=ot(e),n=t[0],s=t[6];return n.getMonth()===s.getMonth()?`${n.getMonth()+1}/${n.getDate()}\u301C${s.getMonth()+1}/${s.getDate()}`:`${n.getMonth()+1}/${n.getDate()}\u301C${s.getMonth()+1}/${s.getDate()}`}function Qt(e){let[t="",n=""]=String(e).split("T");return{date:t,time:n.slice(0,5)}}function at(e,t){return`${e}T${t}:00`}function Jt(e){let[t,n]=e.split(":").map(Number);return t*60+n}function ze(e){return`${it(Math.floor(e/60))}:${it(e%60)}`}function At(e,t){let{date:n,time:s}=Qt(e);return at(n,ze(Jt(s)+t))}function Je(e,t,n){let s=[];for(let r=Jt(e);r<=Jt(t);r+=n)s.push(ze(r));return s}function $t(e){return p(e)===p(new Date)}function _(e){return`${e.getFullYear()}-${it(e.getMonth()+1)}`}function K(e){if(!/^\d{4}-\d{2}$/.test(String(e)))return new Date;let[t,n]=e.split("-").map(Number);return new Date(t,n-1,1)}function O(e){return[e?.action||"",e?.customerName||"",e?.startAt||"",e?.endAt||"",e?.beforeSummary||""].join("|")}var ks=90,As=41,$s="recurring:",Xe=50;function Qe(e,t){return Math.round((P(t).getTime()-P(e).getTime())/864e5)}function ee(e){let t=new Date(e.getFullYear(),e.getMonth(),1),n=new Date(e.getFullYear(),e.getMonth()+1,0);return{startDate:p(t),endDate:p(n)}}function xt(e,t){let n=P(e),s=P(t);if(!(Qe(e,t)===As&&n.getDay()===0&&s.getDay()===6))return{startDate:e,endDate:t};let i=new Date(n.getFullYear(),n.getMonth(),n.getDate()+7);return ee(i)}function xs(e){return`${$s}${encodeURIComponent(e.id)}:${e.startAt}`}function Zt(e,t){try{let n=JSON.parse(e?.getItem(t)||"[]");return new Set(Array.isArray(n)?n.map(String):[])}catch{return new Set}}function te(e,t,n){try{e?.setItem(t,JSON.stringify([...n]))}catch{}}function Ts(e){return String(e||"").startsWith("local:")||String(e||"").startsWith("local-legacy:")}function Ds(e,t=new Set){let n=new Map;return e.forEach(s=>n.set(s.id,(n.get(s.id)||0)+1)),n.forEach((s,r)=>{s>1&&t.add(r)}),e.map(s=>t.has(s.id)?{...s,calendarEventId:s.id,id:xs(s),isRecurring:!0,readOnly:!0}:s)}function Ns(e,t){return new Proxy(e,{get(n,s,r){if(s==="listEvents")return async(...o)=>Ds(await n.listEvents(...o),t);let i=Reflect.get(n,s,r);return typeof i=="function"?i.bind(n):i}})}var Tt=class extends It{constructor(t,n={}){let s=new Set;super(Ns(t,s),n),this.knownRecurringSeriesIds=s,this.changeListeners=new Set,this.historyDeleteSyncing=!1,this.historyHiddenIdsKey=`${this.storageKey}:history-hidden-ids`,this.historyHiddenMutationIdsKey=`${this.storageKey}:history-hidden-mutations`,this.historyHiddenSemanticKeysKey=`${this.storageKey}:history-hidden-semantic`,this.hiddenHistoryIds=Zt(this.storage,this.historyHiddenIdsKey),this.hiddenHistoryMutationIds=Zt(this.storage,this.historyHiddenMutationIdsKey),this.hiddenHistorySemanticKeys=Zt(this.storage,this.historyHiddenSemanticKeysKey),this.readStatus=new Map,this.ensureHistoryIds(),queueMicrotask(()=>this.syncHistoryDeletes())}onChange(t){return this.changeListeners.add(t),()=>this.changeListeners.delete(t)}emitChange(){this.changeListeners.forEach(t=>{try{t()}catch{}})}getCachedEvents(t,n){let s=xt(t,n);return super.getCachedEvents(s.startDate,s.endDate)}ensureHistoryIds(){let t=!1;this.history=this.history.map((n,s)=>{if(n?.historyId)return n;t=!0;let r=encodeURIComponent(O(n)).slice(0,180);return{...n,historyId:`local-legacy:${r}:${s}`}}),t&&this.persist()}persistHistoryDeletionState(){te(this.storage,this.historyHiddenIdsKey,this.hiddenHistoryIds),te(this.storage,this.historyHiddenMutationIdsKey,this.hiddenHistoryMutationIds),te(this.storage,this.historyHiddenSemanticKeysKey,this.hiddenHistorySemanticKeys)}markNewestLocalHistory(t){let n=this.history[0];n?.localOnly&&(this.history[0]={...n,historyId:`local:${t}`,mutationId:t},this.persist())}saveBookingState({records:t,history:n,outbox:s}){let r=[[this.recordsKey,t],[this.historyKey,n],[this.outboxKey,s]],i=[];try{for(let[o,a]of r){let c=this.storage.getItem(o);this.storage.setItem(o,JSON.stringify(a)),i.push([o,c])}}catch{this.storageError=!0;for(let[o,a]of i.reverse())a===null?this.storage.removeItem(o):this.storage.setItem(o,a);throw new Error("\u7AEF\u672B\u306B\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3002\u64CD\u4F5C\u3092\u4E2D\u6B62\u3057\u307E\u3057\u305F\u3002\u7A7A\u304D\u5BB9\u91CF\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002")}this.queueSnapshot=JSON.stringify(s),this.storageError=!1}stageBooking(t){let n={records:this.records,history:this.history,outbox:this.outbox};if(!this.queueUnchanged()||this.queueSnapshot!==JSON.stringify(this.outbox))throw new Error("\u5225\u306E\u753B\u9762\u3067\u672A\u540C\u671F\u64CD\u4F5C\u304C\u5909\u308F\u308A\u307E\u3057\u305F\u3002\u753B\u9762\u3092\u66F4\u65B0\u3057\u3066\u304F\u3060\u3055\u3044\u3002");this.outbox=[...this.outbox],this.staging=!0;try{let s=t();return this.markNewestLocalHistory(s.mutationId),this.saveBookingState(this),s}catch(s){throw Object.assign(this,n),s}finally{this.staging=!1}}createEventOptimistic(t){return this.stageBooking(()=>super.createEventOptimistic(t))}updateEventOptimistic(t,n){return this.stageBooking(()=>super.updateEventOptimistic(t,n))}deleteEventOptimistic(t){return this.stageBooking(()=>super.deleteEventOptimistic(t))}async refreshOneRange(t,n){let s=this.getCachedEvents(t,n);if(s.isFresh)return s.events;let r=t+":"+n;for(let[c,d]of this.readStatus){if(this.readStatus.size<32)break;c!==r&&!d.reading&&this.readStatus.delete(c)}let i=this.readStatus.get(r);if(i?.reading)return i.request;let o=this.now(),a={reading:o,error:!1};return this.readStatus.set(r,a),a.request=super.refreshEvents(t,n).then(c=>(this.emitChange(),c)).catch(c=>{throw a.error=!0,c}).finally(()=>{a.duration=this.now()-o,a.reading=0,delete a.request}),a.request}async prefetchCurrentAndNextMonth(){let t=new Date(this.now()),n=[ee(t),ee(z(t,1))];for(let s of n)try{await this.refreshOneRange(s.startDate,s.endDate)}catch{}return this.getCachedEvents(n[0].startDate,n[1].endDate).events}async refreshEvents(t,n){if(Qe(t,n)>ks)return this.prefetchCurrentAndNextMonth();let s=xt(t,n);return this.refreshOneRange(s.startDate,s.endDate)}async refreshHistory(){let t=await this.source.listHistory(Xe);t.forEach(r=>{let i=r.mutationId&&this.hiddenHistoryMutationIds.has(String(r.mutationId)),o=O(r),a=this.hiddenHistorySemanticKeys.has(o);!i&&!a||(r.historyId&&this.hiddenHistoryIds.add(String(r.historyId)),i&&this.hiddenHistoryMutationIds.delete(String(r.mutationId)),a&&this.hiddenHistorySemanticKeys.delete(o))});let n=this.history.filter(r=>!(!r.localOnly||r.historyId&&this.hiddenHistoryIds.has(String(r.historyId))||r.mutationId&&this.hiddenHistoryMutationIds.has(String(r.mutationId))||this.hiddenHistorySemanticKeys.has(O(r)))),s=new Set;return this.history=[...t,...n].filter(r=>{if(r.historyId&&this.hiddenHistoryIds.has(String(r.historyId))||r.mutationId&&this.hiddenHistoryMutationIds.has(String(r.mutationId))||this.hiddenHistorySemanticKeys.has(O(r)))return!1;let i=r.mutationId?`mutation:${r.mutationId}`:`semantic:${O(r)}`;return s.has(i)?!1:(s.add(i),!0)}).slice(0,Xe),this.persist(),this.persistHistoryDeletionState(),this.emitChange(),queueMicrotask(()=>this.syncHistoryDeletes()),this.history}deleteHistoryOptimistic(t){let n=new Set((Array.isArray(t)?t:[t]).map(String).filter(Boolean));if(!n.size)return[];let s=this.history.filter(r=>n.has(String(r.historyId||"")));return s.forEach(r=>{let i=String(r.historyId||"");Ts(i)?r.mutationId?this.hiddenHistoryMutationIds.add(String(r.mutationId)):this.hiddenHistorySemanticKeys.add(O(r)):this.hiddenHistoryIds.add(i)}),this.history=this.history.filter(r=>!n.has(String(r.historyId||""))),this.persist(),this.persistHistoryDeletionState(),this.emitChange(),queueMicrotask(()=>this.syncHistoryDeletes()),s}async syncHistoryDeletes(){if(this.historyDeleteSyncing||!this.hiddenHistoryIds.size||typeof navigator<"u"&&navigator.onLine===!1||typeof this.source.deleteHistory!="function")return;this.historyDeleteSyncing=!0;let t=[...this.hiddenHistoryIds];try{await this.source.deleteHistory(t),t.forEach(n=>this.hiddenHistoryIds.delete(n)),this.persistHistoryDeletionState()}catch{}finally{this.historyDeleteSyncing=!1}}rollback(t,n){let s=this.outbox.slice(1).filter(r=>r.targetId===t.targetId);if(t.kind==="create"&&s.length){let r=new Set(s.map(i=>i.id));this.outbox=this.outbox.filter(i=>!r.has(i.id))}if(t.kind==="update"&&s.length){this.outbox=this.outbox.filter(r=>r.id!==t.id),this.persist(),this.emitChange();return}super.rollback(t,n),this.emitChange()}async retryPendingNow(){return this.syncNow({manual:!0})}checkedOperation(t,n){if(this.syncing)throw new Error("\u540C\u671F\u4E2D\u3067\u3059\u3002\u5B8C\u4E86\u5F8C\u306B\u3082\u3046\u4E00\u5EA6\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002");let s=this.outbox.filter(o=>o.id===t),r=s[0];if(!t||s.length!==1||!r.targetId||!["create","update","delete"].includes(r.kind)||this.storage.getItem(this.outboxKey)!==JSON.stringify(this.outbox))throw new Error("\u672A\u540C\u671F\u64CD\u4F5C\u304C\u5909\u308F\u308A\u307E\u3057\u305F\u3002\u753B\u9762\u3092\u66F4\u65B0\u3057\u3066\u304F\u3060\u3055\u3044\u3002");let i=this.outbox.filter(o=>o.targetId===r.targetId);if(n&&i.at(-1)!==r)throw new Error("\u540C\u3058\u4E88\u7D04\u306E\u65B0\u3057\u3044\u64CD\u4F5C\u304B\u3089\u7834\u68C4\u3057\u3066\u304F\u3060\u3055\u3044\u3002");if(!n&&i[0]!==r)throw new Error("\u540C\u3058\u4E88\u7D04\u306E\u53E4\u3044\u64CD\u4F5C\u304B\u3089\u9001\u4FE1\u3057\u3066\u304F\u3060\u3055\u3044\u3002");return r}discardPending(t){let n=this.checkedOperation(t,!0);if(n.kind==="create"?!n.targetId.startsWith("local:"):n.before?.id!==n.targetId)throw new Error("\u5143\u306E\u4E88\u7D04\u3092\u78BA\u8A8D\u3067\u304D\u306A\u3044\u305F\u3081\u7834\u68C4\u3067\u304D\u307E\u305B\u3093\u3002");if(this.storage.getItem(this.recordsKey)!==JSON.stringify(this.records)||this.storage.getItem(this.historyKey)!==JSON.stringify(this.history))throw new Error("\u7AEF\u672B\u306E\u4E88\u7D04\u307E\u305F\u306F\u5C65\u6B74\u304C\u5909\u308F\u308A\u307E\u3057\u305F\u3002\u753B\u9762\u3092\u66F4\u65B0\u3057\u3066\u304F\u3060\u3055\u3044\u3002");let s=this.outbox.filter(o=>o!==n),r=this.records.filter(o=>o.id!==n.targetId);if(n.kind!=="create"){let o=s.some(a=>a.targetId===n.targetId);r.push({...n.before,syncState:o?"pending":void 0}),r.sort((a,c)=>a.startAt.localeCompare(c.startAt))}let i=this.history.filter(o=>!(o.localOnly&&o.mutationId===t));this.saveBookingState({records:r,history:i,outbox:s}),Object.assign(this,{records:r,history:i,outbox:s}),this.emitChange()}retryPendingOne(t){let n=this.checkedOperation(t,!1);return this.syncNow({manual:!0,selected:n})}async syncNow({manual:t=!1,selected:n=null}={}){if(this.syncing)return{status:"busy",remaining:this.outbox.length};if(this.storage&&!this.queueUnchanged())return this.storageError=!0,{status:"review",reason:"\u7AEF\u672B\u306E\u4FDD\u5B58\u5185\u5BB9\u304C\u5909\u308F\u308A\u307E\u3057\u305F\u3002\u5225\u306E\u753B\u9762\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",remaining:this.outbox.length};if(!this.outbox.length)return this.syncHistoryDeletes(),{status:"empty",remaining:0};if(typeof navigator<"u"&&navigator.onLine===!1)return{status:"offline",remaining:this.outbox.length};this.syncing=!0,n||clearTimeout(this.retryTimer);let s=0,r="done",i="";try{for(;this.outbox.length;){let o=n||this.outbox[0];if(o.needsReview&&!t){r="review",i=o.lastError||"Google\u5074\u306B\u91CD\u8907\u306E\u53EF\u80FD\u6027\u304C\u3042\u308B\u305F\u3081\u3001\u81EA\u52D5\u518D\u9001\u3092\u505C\u6B62\u3057\u3066\u3044\u307E\u3059\u3002";break}if(!t&&o.nextAttemptAt&&o.nextAttemptAt>this.now()){let a=Math.max(50,o.nextAttemptAt-this.now());clearTimeout(this.retryTimer),this.retryTimer=setTimeout(()=>this.syncNow(),a),r="waiting";break}try{let a=null;if(o.kind==="create"&&(t||Number(o.attempts||0)>0||o.needsReview)){let d=String(o.input?.startAt||"").slice(0,10);if(!/^\d{4}-\d{2}-\d{2}$/.test(d))throw new Error("\u672A\u540C\u671F\u4E88\u7D04\u306E\u65E5\u4ED8\u3092\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002");let l=await this.source.listEvents(d,d,{fresh:!0}),f=l.filter(g=>o.id&&g.creationId===o.id);f.length===1&&f[0].id&&!f[0].isRecurring&&(a=f[0]);let y=l.filter(g=>(String(g.trainerId||"")===String(o.input?.trainerId||"")||!g.trainerId&&String(g.customerName||"").replace(/様+$/,"").trim()===String(o.input?.customerName||"").replace(/様+$/,"").trim())&&String(g.startAt||"")<String(o.input?.endAt||"")&&String(o.input?.startAt||"")<String(g.endAt||""));if(!a&&(y.length||f.length)){o.needsReview=!0,o.lastError="Google\u306B\u540C\u3058\u62C5\u5F53\u8005\u30FB\u6642\u9593\u5E2F\u306E\u5225ID\u306E\u4E88\u7D04\u304C\u3042\u308A\u307E\u3059\u3002\u4E8C\u91CD\u767B\u9332\u3092\u907F\u3051\u308B\u305F\u3081\u9001\u4FE1\u3092\u6B62\u3081\u307E\u3057\u305F\u3002",o.lastAttemptAt=this.now(),this.persist(),this.emitChange(),r="review",i=o.lastError;break}o.needsReview=!1}if(t&&(o.nextAttemptAt=0,this.persist()),!this.queueUnchanged()){this.storageError=!0,r="review",i="\u7AEF\u672B\u306E\u4FDD\u5B58\u5185\u5BB9\u304C\u5909\u308F\u3063\u305F\u305F\u3081\u3001\u9001\u4FE1\u3092\u6B62\u3081\u307E\u3057\u305F\u3002";break}let c=await this.syncOperation(o,a);if(this.outbox=this.outbox.filter(d=>d!==o),this.writeRevision++,this.sentAt=this.now(),this.verification?.track(o,c),s+=1,this.persist(),this.emitChange(),n)break}catch(a){if(o.lastError=String(a?.message||"Google\u3078\u306E\u540C\u671F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002"),o.lastAttemptAt=this.now(),n||a?.code==="VERSION_CONFLICT"||a?.code==="REVIEW_REQUIRED"){o.needsReview=!0,this.persist(),i=o.lastError,r="review";break}if(a?.retryable!==!1){this.scheduleRetry(o,a),this.emitChange(),r="retrying",i=o.lastError;break}this.rollback(o,a),r="rejected",i=String(a?.message||"Google\u3078\u306E\u540C\u671F\u304C\u62D2\u5426\u3055\u308C\u307E\u3057\u305F\u3002")}}}finally{this.syncing=!1,this.emitChange()}return n||this.syncHistoryDeletes(),!this.outbox.length&&(this.hiddenHistoryMutationIds.size||this.hiddenHistorySemanticKeys.size)&&this.refreshHistory().catch(()=>{}),{status:r,succeeded:s,remaining:this.outbox.length,reason:i}}};function A(e=window.location.hash){let t=e.replace(/^#\/?/,""),[n="",s=""]=t.split("?"),r=n.split("/").filter(Boolean),i=new URLSearchParams(s),o=new Date;return r[0]==="month"?{name:"month",month:r[1]||_(o)}:r[0]==="week"?{name:"week",date:r[1]||p(o)}:r[0]==="day"?{name:"day",date:r[1]||p(o)}:r[0]==="booking"&&r[1]==="new"?{name:"booking-new",date:i.get("date")||p(o)}:r[0]==="booking"&&r[1]==="edit"&&r[2]?{name:"booking-edit",id:decodeURIComponent(r[2])}:r[0]==="history"?{name:"history"}:{name:"month",month:_(o)}}function I(e,{replace:t=!1}={}){let n=e.startsWith("#")?e:`#/${e.replace(/^\//,"")}`;if(t){history.replaceState(null,"",n),window.dispatchEvent(new HashChangeEvent("hashchange"));return}window.location.hash=n}var Ze="\u305F\u307E\u30D5\u30A3\u30C3\u30C8\u4E88\u7D04",tn="https://script.google.com/macros/s/AKfycbzQf3thjGYKpV13bH6V0n1ZKQT23Wvvx8K7CQhRNIuH6mAQwih9Cg28r3ETnz9AVB4Etw/exec",$=[{id:"tamai",name:"\u7389\u4E95",shortName:"\u7389\u4E95",color:"pink"},{id:"obayashi",name:"\u5927\u6797",shortName:"\u5927\u6797",color:"aqua"}],ct=[{id:"member",name:"\u901A\u5E38\u4E88\u7D04"},{id:"trial",name:"\u4F53\u9A13"},{id:"consultation",name:"\u898B\u5B66\u30FB\u76F8\u8AC7"},{id:"blocked",name:"\u4E88\u7D04\u30D6\u30ED\u30C3\u30AF"},{id:"tentative",name:"\u4EEE\u4E88\u7D04\u67A0"},{id:"event",name:"\u30A4\u30D9\u30F3\u30C8"}],en=[30,60,90],nn="09:00",sn="21:00",rn=15,on=5;var an="recurring:";function Hs(e){return/^https:\/\/script\.google\.com\/macros\/s\//.test(String(e||""))}function cn(e){if(!Hs(e))throw new Error("Google\u30AB\u30EC\u30F3\u30C0\u30FC\u9023\u643A\u306EURL\u304C\u672A\u8A2D\u5B9A\u3067\u3059\u3002Apps Script\u3092\u30C7\u30D7\u30ED\u30A4\u3057\u3066\u304B\u3089 src/config.js \u306B /exec URL \u3092\u8A2D\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002")}function Ms(e){return/同じ担当トレーナーに重複する予約があります|予約が見つかりませんでした|未対応の操作です|確認してください|入力してください|一致しません|予約IDがありません/.test(String(e||""))}function dn(e,{mutation:t=!1}={}){if(e?.status==="success")return e;let n=new Error(e?.message||"Google\u30AB\u30EC\u30F3\u30C0\u30FC\u3068\u306E\u901A\u4FE1\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002");throw n.retryable=typeof e?.retryable=="boolean"?e.retryable:t&&!Ms(n.message),typeof e?.code=="string"&&(n.code=e.code),n}function q(e,t,{retryable:n=!0}={}){let s=new Error(e);return s.retryable=n,s.cause=t,s}function ne(e,t){return t?{...e,mutationId:t}:e}function ln(e){if(!e?.isRecurring)return e;let t=String(e.calendarEventId||e.id||"");if(!t||!e.startAt)return{...e,isRecurring:!0,readOnly:!0};let n=String(e.id||""),s=n.startsWith(an)?n:`${an}${encodeURIComponent(t)}:${e.startAt}`;return{...e,calendarEventId:t,id:s,isRecurring:!0,readOnly:!0}}var J=class extends C{constructor({endpoint:t=tn,fetchImpl:n=(...s)=>globalThis.fetch(...s)}={}){super(),this.endpoint=t,this.metrics=[],this.fetchImpl=async(s,r)=>{let i=new AbortController,o=Date.now(),a=setTimeout(()=>i.abort(),3e4),c={method:r.method,started:o,ok:!1};try{let d=await n(s,{...r,signal:i.signal});if(c.status=d.status,!d.ok)return d;let l=await d.json();return c.ok=l?.status==="success",{ok:!0,json:async()=>l}}finally{clearTimeout(a),c.ms=Date.now()-o,this.metrics=[...this.metrics.slice(-49),c]}}}async get(t,n={}){cn(this.endpoint);let s=new URL(this.endpoint);s.searchParams.set("action",t),Object.entries(n).forEach(([i,o])=>{o!=null&&s.searchParams.set(i,o)});let r;try{r=await this.fetchImpl(s,{method:"GET",redirect:"follow"})}catch(i){throw q("Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306B\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",i)}if(!r.ok)throw q("Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306B\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002");return dn(await r.json())}async post(t,n={},{retryOnce:s=!!n.mutationId}={}){cn(this.endpoint);let r=JSON.stringify({action:t,operatorId:st(),...n}),i=s?2:1;for(let o=0;o<i;o+=1)try{let a=await this.fetchImpl(this.endpoint,{method:"POST",redirect:"follow",body:r});if(!a.ok)throw q(`Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306B\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\uFF08HTTP ${a.status}\uFF09`);return dn(await a.json(),{mutation:!!n.mutationId})}catch(a){if(a?.name==="AbortError")throw q("Google\u306E\u5FDC\u7B54\u304C30\u79D2\u4EE5\u5185\u306B\u5C4A\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",a);if(a?.retryable===!1||a?.code==="VERSION_CONFLICT"||a?.code==="REVIEW_REQUIRED")throw a;if(o+1<i)continue;throw a?.retryable?a:q("Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306B\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",a)}throw q("Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306B\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002")}async listEvents(t,n,{fresh:s=!1}={}){let r=await this.get("staffCalendarList",{startDate:t,endDate:n,fresh:s?1:void 0});if(!Array.isArray(r.events))throw q("\u4E88\u7D04\u4E00\u89A7\u3092\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002");return r.events.map(ln)}async getEvent(t){let n=await this.get("staffCalendarGet",{id:t});return n.event?ln(n.event):null}async createEventWithHistory(t,{mutationId:n=""}={}){let s=await this.post("staffCalendarCreate",ne({event:t},n));return{event:s.event,history:s.history||null}}async createEvent(t,n={}){return(await this.createEventWithHistory(t,n)).event}async updateEventWithHistory(t,n,{mutationId:s="",expectedUpdated:r}={}){let i=await this.post("staffCalendarUpdate",ne({id:t,event:n,expectedUpdated:r},s));return{event:i.event,history:i.history||null}}async updateEvent(t,n,s={}){return(await this.updateEventWithHistory(t,n,s)).event}async deleteEventWithHistory(t,{mutationId:n="",expectedUpdated:s}={}){return{history:(await this.post("staffCalendarDelete",ne({id:t,expectedUpdated:s},n))).history||null}}async deleteEvent(t,n={}){await this.deleteEventWithHistory(t,n)}async findConflicts(t,n=null){if(!t.trainerId)return[];let s=t.startAt.slice(0,10);return(await this.listEvents(s,s)).filter(i=>i.id===n||i.trainerId!==t.trainerId?!1:t.startAt<i.endAt&&t.endAt>i.startAt)}async findBufferWarnings(t,n=null){let s=t.startAt.slice(0,10);return L(await this.listEvents(s,s),t,n)}async listHistory(t=50){return(await this.get("staffCalendarHistory",{limit:t})).entries||[]}async deleteHistoryResult(t){let n=await this.post("staffCalendarHistoryDelete",{historyIds:(Array.isArray(t)?t:[t]).map(String).filter(Boolean)},{retryOnce:!1});return{deleted:n.deleted||[],acknowledged:n.acknowledged||n.deleted||[]}}async deleteHistory(t){return(await this.deleteHistoryResult(t)).deleted}};var un=["\u5C71\u7530 \u82B1\u5B50","\u4F50\u85E4 \u4E00\u90CE","\u9234\u6728 \u7F8E\u9999","\u9AD8\u6A4B \u5065","\u4F0A\u85E4 \u548C\u5B50","\u4E2D\u6751 \u76F4\u5B50","\u5C0F\u6797 \u535A","\u68EE\u4E95 \u6075","\u91CE\u53E3 \u8AA0","\u897F\u539F \u7531\u7F8E"],hn=["09:30","10:00","11:30","13:00","14:30","16:00","18:00","19:30"];function fn({id:e,date:t,time:n,duration:s=60,customerName:r,trainerIndex:i,type:o="member",notes:a=""}){let c=at(t,n);return{id:e,customerName:r,trainerId:$[i%$.length].id,startAt:c,endAt:At(c,s),duration:s,type:o,notes:a,status:"confirmed",source:"mock",createdAt:`${t}T08:00:00`,updatedAt:`${t}T08:00:00`}}function se(e=new Date){let t=new Date(e.getFullYear(),e.getMonth(),1),n=[],s=[1,3,4,5,6,8,10,11,12,14,16,18,19,20,22,25,27,29],r=1;s.forEach((o,a)=>{let c=p(G(t,o-1)),d=o===11?7:a%4+1;for(let l=0;l<d;l+=1)n.push(fn({id:`mock-${r}`,date:c,time:hn[(a+l)%hn.length],duration:l%3===0?30:60,customerName:un[(a*2+l)%un.length],trainerIndex:a+l,type:o===11&&l===1?"trial":"member",notes:l===0&&a%3===0?"\u59FF\u52E2\u3068\u80A9\u307E\u308F\u308A\u3092\u78BA\u8A8D":""})),r+=1});let i=p(G(t,20));return n.push(fn({id:`mock-${r}`,date:i,time:"12:00",duration:90,customerName:"\u30B9\u30BF\u30C3\u30D5\u4E88\u5B9A",trainerIndex:0,type:"blocked"})),n}function mn(e){return ct.find(t=>t.id===e)||ct[0]}var gn="tamafit_staff_calendar_events_v1",pn="tamafit_staff_calendar_history_v1";function Cs(){return globalThis.crypto?.randomUUID?globalThis.crypto.randomUUID():`booking-${Date.now()}-${Math.random().toString(16).slice(2)}`}var Dt=class extends C{constructor(t=globalThis.localStorage){super(),this.storage=t}readAll(){try{let n=this.storage.getItem(gn);if(n)return JSON.parse(n)}catch{}let t=se();return this.writeAll(t),t}writeAll(t){try{this.storage.setItem(gn,JSON.stringify(t))}catch{}}readHistory(){try{let t=JSON.parse(this.storage.getItem(pn)||"[]");return Array.isArray(t)?t:[]}catch{return[]}}writeHistory(t){try{this.storage.setItem(pn,JSON.stringify(t.slice(0,50)))}catch{}}addHistory(t,n,s){let r=s||n;r&&this.writeHistory([{timestamp:new Date().toISOString(),action:t,source:T()?.name||"\u672A\u8A2D\u5B9A\u7AEF\u672B",id:r.id,customerName:r.customerName,trainerName:r.trainerId==="tamai"?"\u7389\u4E95":r.trainerId==="obayashi"?"\u5927\u6797":"\u6307\u5B9A\u306A\u3057",startAt:r.startAt,endAt:r.endAt,typeName:{member:"\u901A\u5E38\u4E88\u7D04",trial:"\u4F53\u9A13",consultation:"\u898B\u5B66\u30FB\u76F8\u8AC7",blocked:"\u4E88\u7D04\u30D6\u30ED\u30C3\u30AF",tentative:"\u4EEE\u4E88\u7D04\u67A0",event:"\u30A4\u30D9\u30F3\u30C8"}[r.type]||r.type,notes:r.notes||"",beforeSummary:n&&s?`${n.startAt}\u301C${n.endAt} / ${n.customerName}`:""},...this.readHistory()])}async listEvents(t,n){return this.readAll().filter(s=>s.startAt.slice(0,10)>=t&&s.startAt.slice(0,10)<=n).sort((s,r)=>s.startAt.localeCompare(r.startAt))}async getEvent(t){return this.readAll().find(n=>n.id===t)||null}async createEvent(t){let n=new Date().toISOString(),s={...t,id:Cs(),status:"confirmed",source:"staff-calendar",createdAt:n,updatedAt:n},r=this.readAll();return r.push(s),this.writeAll(r),this.addHistory("\u4F5C\u6210",null,s),s}async updateEvent(t,n){let s=this.readAll(),r=s.findIndex(o=>o.id===t);if(r<0)throw new Error("\u4E88\u7D04\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002");let i={...s[r]};return s[r]={...s[r],...n,id:t,updatedAt:new Date().toISOString()},this.writeAll(s),this.addHistory("\u5909\u66F4",i,s[r]),s[r]}async deleteEvent(t){let n=this.readAll(),s=n.find(i=>i.id===t),r=n.filter(i=>i.id!==t);if(r.length===n.length)throw new Error("\u4E88\u7D04\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002");this.writeAll(r),this.addHistory("\u524A\u9664",s,null)}async findConflicts(t,n=null){return t.trainerId?this.readAll().filter(s=>s.id===n||s.trainerId!==t.trainerId?!1:t.startAt<s.endAt&&t.endAt>s.startAt):[]}async findBufferWarnings(t,n=null){return L(this.readAll(),t,n)}async listHistory(t=50){return this.readHistory().slice(0,t)}async resetDemoData(){let t=se();return this.writeAll(t),t}};var Os=2e4,yn=4;function re(e){return e&&typeof e.getItem=="function"&&typeof e.setItem=="function"}function ie(e,t,n){return e.startDate<=t&&e.endDate>=n}function Nt(e){return String(e?.startAt||"").slice(0,10)}function oe(e,t,n){return e.filter(s=>Nt(s)>=t&&Nt(s)<=n).sort((s,r)=>s.startAt.localeCompare(r.startAt))}function ae(e){let t=globalThis.crypto?.randomUUID?.()||`${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;return`${e}-${Date.now()}-${t}`}function bn(e,t,n=null){return t.trainerId?e.filter(s=>s.id===n||s.trainerId!==t.trainerId?!1:t.startAt<s.endAt&&t.endAt>s.startAt):[]}var Ht=class extends C{constructor(t,{storage:n=globalThis.localStorage,storageKey:s="tamafit_staff_calendar_cache_v1",now:r=()=>Date.now(),ttlMs:i=Os}={}){super(),this.source=t,this.storage=n,this.storageKey=s,this.now=r,this.ttlMs=i,this.pendingRequests=new Map,this.cacheGeneration=0,this.snapshots=this.readSnapshots()}readSnapshots(){if(!re(this.storage))return[];try{let t=JSON.parse(this.storage.getItem(this.storageKey)||"[]");return Array.isArray(t)?t.filter(n=>n&&Array.isArray(n.events)&&n.startDate&&n.endDate&&n.fetchedAt!==void 0).map(n=>({...n,fetchedAt:n.events.some(s=>s.status==="pending")?0:n.fetchedAt})):[]}catch{return[]}}writeSnapshots(){if(re(this.storage))try{this.storage.setItem(this.storageKey,JSON.stringify(this.snapshots))}catch{}}getCachedEvents(t,n){let s=this.snapshots.filter(r=>ie(r,t,n)).sort((r,i)=>i.fetchedAt-r.fetchedAt)[0];return s?{events:oe(s.events,t,n),fetchedAt:s.fetchedAt,isFresh:this.now()-s.fetchedAt<this.ttlMs}:null}async listEvents(t,n){let s=this.getCachedEvents(t,n);return s?.isFresh?s.events:this.refreshEvents(t,n)}async refreshEvents(t,n){let s=`${t}:${n}`;if(this.pendingRequests.has(s))return this.pendingRequests.get(s);let r=this.cacheGeneration,i=this.source.listEvents(t,n).then(o=>{if(r!==this.cacheGeneration)return this.getCachedEvents(t,n)?.events||oe(o,t,n);let a={startDate:t,endDate:n,events:[...o].sort((c,d)=>c.startAt.localeCompare(d.startAt)),fetchedAt:this.now()};return this.snapshots=[a,...this.snapshots.filter(c=>c.startDate!==t||c.endDate!==n)].slice(0,yn),this.writeSnapshots(),oe(a.events,t,n)}).finally(()=>this.pendingRequests.delete(s));return this.pendingRequests.set(s,i),i}invalidate(){if(this.cacheGeneration+=1,this.snapshots=[],this.pendingRequests.clear(),!!re(this.storage))try{this.storage.removeItem(this.storageKey)}catch{}}updateCachedEvents({removeIds:t=[],upsertEvents:n=[]}={}){this.cacheGeneration+=1;let s=new Set(t.filter(Boolean));n.forEach(i=>{i?.id&&s.add(i.id)});let r=this.snapshots.map(i=>{let o=i.events.some(c=>s.has(c.id)),a=i.events.filter(c=>!s.has(c.id));return n.forEach(c=>{let d=Nt(c);d&&ie(i,d,d)&&(a.push(c),o=!0)}),o?{...i,events:a.sort((c,d)=>c.startAt.localeCompare(d.startAt)),fetchedAt:this.now()}:i});n.forEach(i=>{let o=Nt(i);!o||r.some(a=>ie(a,o,o))||r.unshift({startDate:o,endDate:o,events:[i],fetchedAt:this.now()})}),this.snapshots=r.slice(0,yn),this.writeSnapshots()}async getEvent(t){return this.snapshots.flatMap(s=>s.events).find(s=>s.id===t)||this.source.getEvent(t)}async createEvent(t){let n=await this.source.createEvent(t);return this.updateCachedEvents({upsertEvents:[n]}),n}async updateEvent(t,n){let s=await this.source.updateEvent(t,n);return this.updateCachedEvents({removeIds:[t],upsertEvents:[s]}),s}async deleteEvent(t){await this.source.deleteEvent(t),this.updateCachedEvents({removeIds:[t]})}analyzeCachedBooking(t,n=null){let s=t.startAt.slice(0,10),r=this.getCachedEvents(s,s);return r?{conflicts:bn(r.events,t,n),bufferWarnings:L(r.events,t,n),events:r.events,isFresh:r.isFresh}:null}async analyzeBooking(t,n=null){let s=this.analyzeCachedBooking(t,n);if(s)return s;let r=t.startAt.slice(0,10),i=await this.refreshEvents(r,r);return{conflicts:bn(i,t,n),bufferWarnings:L(i,t,n),events:i,isFresh:!0}}async findConflicts(t,n=null){return(await this.analyzeBooking(t,n)).conflicts}async findBufferWarnings(t,n=null){return(await this.analyzeBooking(t,n)).bufferWarnings}createEventOptimistic(t){let n=ae("create"),s={id:`pending:${n}`,...t,status:"pending",source:"optimistic",isManaged:!0,lastUpdated:this.now()};this.updateCachedEvents({upsertEvents:[s]});let r=this.source.createEvent(t,{mutationId:n}).then(i=>(this.updateCachedEvents({removeIds:[s.id],upsertEvents:[i]}),i)).catch(i=>{throw this.updateCachedEvents({removeIds:[s.id]}),i});return{event:s,committed:r,mutationId:n}}async updateEventOptimistic(t,n){let s=await this.getEvent(t);if(!s)throw new Error("\u5909\u66F4\u3059\u308B\u4E88\u7D04\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002");let r=ae("update"),i={...s,...n,id:t,status:"pending",source:"optimistic",lastUpdated:this.now()};this.updateCachedEvents({removeIds:[t],upsertEvents:[i]});let o=this.source.updateEvent(t,n,{mutationId:r}).then(a=>(this.updateCachedEvents({removeIds:[t],upsertEvents:[a]}),a)).catch(a=>{throw this.updateCachedEvents({removeIds:[t],upsertEvents:[s]}),a});return{event:i,previous:s,committed:o,mutationId:r}}async deleteEventOptimistic(t){let n=await this.getEvent(t);if(!n)throw new Error("\u524A\u9664\u3059\u308B\u4E88\u7D04\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002");let s=ae("delete");this.updateCachedEvents({removeIds:[t]});let r=this.source.deleteEvent(t,{mutationId:s}).then(()=>n).catch(i=>{throw this.updateCachedEvents({upsertEvents:[n]}),i});return{event:n,committed:r,mutationId:s}}async listHistory(t=50){return this.source.listHistory(t)}};var le=50,Rs="Google\u30AB\u30EC\u30F3\u30C0\u30FC\u76F4\u63A5\u64CD\u4F5C";function wn(e,t){try{let n=JSON.parse(e?.getItem(t)||"[]");return new Set(Array.isArray(n)?n.map(String):[])}catch{return new Set}}function vn(e,t,n){try{e?.setItem(t,JSON.stringify([...n]))}catch{}}function In(e){let t=String(e||"");if(!t)return"";let n=NaN;if(/Z$/.test(t))n=Date.parse(t);else{let s=t.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);s&&(n=Date.parse(`${s[1]}-${s[2]}-${s[3]}T${s[4]}:${s[5]}:00+09:00`))}return Number.isFinite(n)?String(Math.floor(n/6e4)):t.slice(0,16)}function dt(e){return[e?.action||"",e?.customerName||"",e?.startAt||"",e?.endAt||"",In(e?.timestamp)].join("|")}function Sn(e){let t=In(e?.timestamp);return/^\d+$/.test(t)?Number(t):0}function ce(e){let t=String(e?.historyId||"");return!!(t&&!t.startsWith("local:")&&!t.startsWith("local-legacy:"))}function de(e,t,n=()=>!1){let s=[...Array.isArray(e)?e:[],...Array.isArray(t)?t:[]],r=new Set,i=new Set,o=new Set,a=[];return s.forEach(c=>{if(!c||n(c))return;let d=String(c.mutationId||""),l=String(c.historyId||""),f=dt(c);d&&r.has(d)||l&&i.has(l)||f&&o.has(f)||(d&&r.add(d),l&&i.add(l),f&&o.add(f),a.push(c))}),a.sort((c,d)=>Sn(d)-Sn(c)).slice(0,le)}var Mt=class extends Tt{constructor(t,n={}){super(t,n),this.historyPendingDeleteIdsKey=`${this.storageKey}:history-pending-delete-ids-v2`,this.historyHiddenLegacyKeysKey=`${this.storageKey}:history-hidden-legacy-ops-v2`,this.historyMigrationKey=`${this.storageKey}:history-migration-v2`,this.pendingHistoryDeleteIds=wn(this.storage,this.historyPendingDeleteIdsKey),this.hiddenHistoryLegacyKeys=wn(this.storage,this.historyHiddenLegacyKeysKey),this.hiddenHistoryIds.forEach(s=>this.pendingHistoryDeleteIds.add(s)),this.migrateHistoryV2(),this.persistHistoryV2State(),queueMicrotask(()=>this.syncHistoryDeletes())}persistHistoryV2State(){this.persistHistoryDeletionState(),vn(this.storage,this.historyPendingDeleteIdsKey,this.pendingHistoryDeleteIds),vn(this.storage,this.historyHiddenLegacyKeysKey,this.hiddenHistoryLegacyKeys)}migrateHistoryV2(){if(this.storage?.getItem(this.historyMigrationKey)==="done")return;let t=this.history.filter(s=>ce(s)),n=this.history.filter(s=>!ce(s));this.history=de(t,n,s=>this.isHistoryHidden(s)),this.persist();try{this.storage?.setItem(this.historyMigrationKey,"done")}catch{}}isHistoryHidden(t){let n=String(t?.historyId||""),s=String(t?.mutationId||"");return!!(n&&this.hiddenHistoryIds.has(n)||s&&this.hiddenHistoryMutationIds.has(s)||this.hiddenHistorySemanticKeys.has(O(t))||this.hiddenHistoryLegacyKeys.has(dt(t)))}hideHistoryEntry(t,{queueServerDelete:n=!0}={}){if(!t)return;let s=String(t.historyId||""),r=String(t.mutationId||""),i=dt(t);s&&ce(t)&&(this.hiddenHistoryIds.add(s),n&&this.pendingHistoryDeleteIds.add(s)),r&&this.hiddenHistoryMutationIds.add(r),i&&this.hiddenHistoryLegacyKeys.add(i),this.hiddenHistorySemanticKeys.add(O(t))}isLegacyRecurringAudit(t){if(t?.source!==Rs||t?.action!=="\u5909\u66F4")return!1;let n=String(t?.id||"");return!!(n&&this.knownRecurringSeriesIds.has(n))}purgeKnownRecurringHistory(){let t=!1;this.history.forEach(n=>{this.isLegacyRecurringAudit(n)&&(this.hideHistoryEntry(n),t=!0)}),t&&(this.history=this.history.filter(n=>!this.isLegacyRecurringAudit(n)),this.persist(),this.persistHistoryV2State(),this.emitChange(),queueMicrotask(()=>this.syncHistoryDeletes()))}async refreshOneRange(t,n){let s=await super.refreshOneRange(t,n),r=!1;return s.forEach(i=>{if(!i?.isRecurring)return;let o=String(i.calendarEventId||i.id||"");!o||this.knownRecurringSeriesIds.has(o)||(this.knownRecurringSeriesIds.add(o),r=!0)}),r&&this.purgeKnownRecurringHistory(),s}async refreshHistory(){let t=await this.source.listHistory(le),n=[];t.forEach(r=>{if(this.isLegacyRecurringAudit(r)||this.isHistoryHidden(r)){this.hideHistoryEntry(r);return}n.push(r)});let s=this.history.filter(r=>r.localOnly&&!this.isHistoryHidden(r));return this.history=de(n,s,r=>this.isHistoryHidden(r)),this.persist(),this.persistHistoryV2State(),this.emitChange(),queueMicrotask(()=>this.syncHistoryDeletes()),this.history}deleteHistoryOptimistic(t){let n=new Set((Array.isArray(t)?t:[t]).map(String).filter(Boolean));if(!n.size)return[];let s=this.history.filter(r=>n.has(String(r.historyId||"")));return s.forEach(r=>this.hideHistoryEntry(r)),this.history=this.history.filter(r=>!n.has(String(r.historyId||""))),this.persist(),this.persistHistoryV2State(),this.emitChange(),queueMicrotask(()=>this.syncHistoryDeletes()),s}promoteMutationHistory(t,n){let s=String(t||"");if(!s)return;let r=this.history.find(a=>String(a.mutationId||"")===s);if(this.hiddenHistoryMutationIds.has(s)||r&&this.isHistoryHidden(r)){n&&this.hideHistoryEntry({...n,mutationId:n.mutationId||s}),this.history=this.history.filter(a=>String(a.mutationId||"")!==s),this.persist(),this.persistHistoryV2State(),queueMicrotask(()=>this.syncHistoryDeletes());return}if(!n)return;let i={...n,mutationId:n.mutationId||s,localOnly:!1},o=dt(i);this.history=this.history.filter(a=>String(a.mutationId||"")!==s&&dt(a)!==o),this.history=de([i],this.history,a=>this.isHistoryHidden(a)),this.persist()}async syncHistoryDeletes(){if(this.historyDeleteSyncing||!this.pendingHistoryDeleteIds.size||typeof navigator<"u"&&navigator.onLine===!1||typeof this.source.deleteHistory!="function"&&typeof this.source.deleteHistoryResult!="function")return;this.historyDeleteSyncing=!0;let t=[...this.pendingHistoryDeleteIds].slice(0,le);try{let n=[];if(typeof this.source.deleteHistoryResult=="function"){let s=await this.source.deleteHistoryResult(t);n=s?.acknowledged||s?.deleted||[]}else n=await this.source.deleteHistory(t);n.map(String).forEach(s=>this.pendingHistoryDeleteIds.delete(s)),this.persistHistoryV2State()}catch{}finally{this.historyDeleteSyncing=!1}}bindNext(t,n){let s=this.outbox.find(r=>r!==t&&r.targetId===n.id);s&&(s.before={...n})}async syncOperation(t,n=null){if(t.kind==="create"){let s=n?{event:n}:typeof this.source.createEventWithHistory=="function"?await this.source.createEventWithHistory(t.input,{mutationId:t.id}):{event:await this.source.createEvent(t.input,{mutationId:t.id}),history:null},r=s.event,i=t.targetId,o=this.outbox.filter(c=>c!==t&&c.targetId===i);if(!r?.id)throw new Error("Google\u306E\u4E88\u7D04ID\u3092\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002");this.rewriteTargetId(i,r.id),this.bindNext(t,r);let a=this.getEventCached(i);return this.removeRecord(i),o.some(c=>c.kind==="delete")||this.upsertRecord(o.length&&a?{...a,id:r.id,syncState:"pending",source:"local-first"}:{...r,syncState:void 0}),this.promoteMutationHistory(t.id,s.history),s.event}if(t.kind==="update"){let s=typeof this.source.updateEventWithHistory=="function"?await this.source.updateEventWithHistory(t.targetId,t.input,{mutationId:t.id,expectedUpdated:t.before?.lastUpdated}):{event:await this.source.updateEvent(t.targetId,t.input,{mutationId:t.id}),history:null};if(s.event?.id!==t.targetId)throw new Error("Google\u306E\u5909\u66F4\u7D50\u679C\u3092\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002");return this.bindNext(t,s.event),this.outbox.some(i=>i!==t&&i.targetId===t.targetId)||this.upsertRecord({...s.event,syncState:void 0}),this.promoteMutationHistory(t.id,s.history),s.event}if(t.kind==="delete"){let s=typeof this.source.deleteEventWithHistory=="function"?await this.source.deleteEventWithHistory(t.targetId,{mutationId:t.id,expectedUpdated:t.before?.lastUpdated}):(await this.source.deleteEvent(t.targetId,{mutationId:t.id}),{history:null});this.promoteMutationHistory(t.id,s.history)}}};function Ls(e,t){let n=Date.parse(`${e}T00:00:00Z`),s=Date.parse(`${t}T00:00:00Z`);return!Number.isFinite(n)||!Number.isFinite(s)?0:Math.round((s-n)/864e5)}function Bs(e,{windowRef:t=globalThis.window,timeout:n=1200,fallbackDelay:s=350}={}){if(typeof t?.requestIdleCallback=="function"){let i=t.requestIdleCallback(e,{timeout:n});return()=>t.cancelIdleCallback?.(i)}let r=globalThis.setTimeout(e,s);return()=>globalThis.clearTimeout(r)}function _n(e,{windowRef:t=globalThis.window}={}){let n=!1,s=null,r=!1,i=(o,a={})=>Bs(o,{windowRef:t,...a});return new Proxy(e,{get(o,a,c){if(a==="refreshEvents")return(l,f)=>Ls(l,f)>90?(r||(r=!0,i(()=>{r=!1,o.refreshEvents(l,f).catch(()=>{})},{timeout:900,fallbackDelay:250})),Promise.resolve(o.getCachedEvents(l,f)?.events||[])):o.refreshEvents(l,f);if(a==="refreshHistory")return(...l)=>{let f=/^#\/history(?:$|[/?])/.test(String(t?.location?.hash||""));return!n&&!f?(n=!0,s=i(()=>{s=null,o.refreshHistory(...l).catch(()=>{})},{timeout:1600,fallbackDelay:700}),Promise.resolve(o.getCachedHistory?.()||[])):(s&&(s(),s=null),o.refreshHistory(...l))};let d=Reflect.get(o,a,c);return typeof d=="function"?d.bind(o):d}})}function En(){return window.location.protocol==="file:"&&!window.TAMAFIT_USE_LIVE_CALENDAR?new Ht(new Dt,{storageKey:"tamafit_staff_calendar_mock_cache_v1"}):_n(new Mt(new J,{storageKey:"tamafit_staff_calendar_local_first_v1"}))}var kn="tamafit_staff_calendar_local_first_v1",Ps=36,fe={tamai:"\u7389\u4E95",obayashi:"\u5927\u6797"},b={phase:"idle",checkedAt:0,fingerprint:"",results:[],checkedCount:0,error:""},lt=null;function me(e){let t=String(e?.startAt||"").slice(0,10);return/^\d{4}-\d{2}-\d{2}$/.test(t)?t:""}function Gs(e){if(!e)throw new Error("\u3053\u306E\u7AEF\u672B\u306E\u4FDD\u5B58\u9818\u57DF\u3092\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3002");let t=n=>{let s=e.getItem(n);if(s===null)return[];let r=JSON.parse(s);if(!Array.isArray(r))throw new Error("\u7AEF\u672B\u306E\u4E88\u7D04\u30C7\u30FC\u30BF\u5F62\u5F0F\u3092\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002");return r};return{records:t(kn+":records"),outbox:t(kn+":outbox")}}function Ct(e){return JSON.stringify([e.records,e.outbox])}function Fs(e){let t=[...new Set(e.map(me).filter(Boolean).map(s=>s.slice(0,7)))].sort();if(t.length>Ps)throw new Error("\u7AEF\u672B\u306E\u4E88\u7D04\u671F\u9593\u304C\u5E83\u3059\u304E\u307E\u3059\u3002\u7167\u5408\u7BC4\u56F2\u306E\u5206\u5272\u304C\u5FC5\u8981\u3067\u3059\u3002");let n=[];for(let s of t){let r=n.at(-1),i=r?new Date(Date.UTC(+r.last.slice(0,4),+r.last.slice(5,7),1)).toISOString().slice(0,7):"";r&&s===i&&r.count<3?(r.last=s,r.count+=1):n.push({first:s,last:s,count:1})}return n.map(({first:s,last:r})=>({startDate:s+"-01",endDate:new Date(Date.UTC(+r.slice(0,4),+r.slice(5,7),0)).toISOString().slice(0,10)}))}function Ks(e){return String(e||"").normalize("NFKC").replace(/[\s\u3000]/g,"").replace(/様+$/u,"")}function qs(e){return[String(e.startAt||""),String(e.endAt||""),String(e.trainerId||"")].join("|")}function An(e){return[qs(e),Ks(e.customerName),String(e.type||"")].join("|")}function Ws(e,t){let n=new Map(t.map(i=>[String(i.id),i])),s=new Set(e.outbox.map(i=>String(i?.targetId||""))),r=[];for(let i of e.records){if(!me(i)||!i?.id)continue;let o=n.get(String(i.id)),a=s.has(String(i.id))||i.syncState==="pending"||String(i.id).startsWith("local:");if(o)An(i)!==An(o)&&r.push({kind:"different",local:i,remote:o,pending:a});else{let c=t.filter(d=>String(d.id)!==String(i.id)&&String(d.trainerId||"")===String(i.trainerId||"")&&String(d.startAt||"")<String(i.endAt||"")&&String(i.startAt||"")<String(d.endAt||""));r.push({kind:"missing",local:i,remote:null,pending:a,overlaps:c})}}return r.sort((i,o)=>String(i.local.startAt).localeCompare(String(o.local.startAt)))}function ue(){return Gs(globalThis.localStorage)}function Us(e){return e.map(({kind:t,local:n,remote:s,pending:r,overlaps:i})=>{let o=String(n.startAt||""),a=String(n.endAt||""),c=fe[n.trainerId]||"\u62C5\u5F53\u672A\u6307\u5B9A",d=t==="missing"?"Google\u306B\u540C\u3058ID\u306E\u4E88\u7D04\u306A\u3057":"Google\u3068\u5185\u5BB9\u304C\u4E0D\u4E00\u81F4",l=s?`<p class="booking-audit__remote">Google\u5074\uFF1A${u(s.customerName||"\u540D\u524D\u306A\u3057")} / ${u(String(s.startAt||"").slice(11,16))}\u301C${u(String(s.endAt||"").slice(11,16))}</p>`:"",f=t==="missing"&&i?.length?`<p class="booking-audit__warning">Google\u5074\u306E\u540C\u6642\u9593\u5E2F\u306B\u5225ID\u306E\u4E88\u7D04\u3042\u308A\uFF1A${i.slice(0,3).map(y=>`${u(y.customerName||"\u540D\u524D\u306A\u3057")}\uFF08${u(String(y.startAt||"").slice(11,16))}\u301C${u(String(y.endAt||"").slice(11,16))}\uFF09`).join("\u3001")}\u3002\u4E8C\u91CD\u767B\u9332\u306B\u6CE8\u610F\u3057\u3066\u304F\u3060\u3055\u3044\u3002</p>`:"";return`<li class="booking-audit__item">
      <div><strong>${u(o.slice(0,10).replaceAll("-","/"))} ${u(o.slice(11,16))}\u301C${u(a.slice(11,16))}</strong>
      <span class="booking-audit__label">${d}</span></div>
      <div>${u(n.customerName||"\u540D\u524D\u306A\u3057")} / ${u(c)}${r?' <strong class="booking-audit__pending">\uFF3B\u7AEF\u672B\u5185\u306E\u672A\u540C\u671F\u51E6\u7406\u3042\u308A\uFF3D</strong>':""}</div>
      ${l}
      ${f}
    </li>`}).join("")}var Ys=new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",dateStyle:"short",timeStyle:"short"});function he(e){if(!e)return"\u4E88\u7D04\u60C5\u5831\u306A\u3057";let t=String(e.startAt||""),n=String(e.endAt||""),s=me(e).replaceAll("-","/"),r=s?`${s} ${t.slice(11,16)}`:"\u65E5\u6642\u4E0D\u660E",i=n.slice(11,16)?`\u301C${n.slice(11,16)}`:"",o=fe[e.trainerId]||"\u62C5\u5F53\u672A\u6307\u5B9A";return`<strong>${u(r+i)}</strong><br>${u(e.customerName||"\u540D\u524D\u306A\u3057")} / ${u(o)}`}var xn={create:"Google\u306B\u767B\u9332",update:"Google\u306E\u4E88\u7D04\u3092\u5909\u66F4",delete:"Google\u306E\u4E88\u7D04\u3092\u524A\u9664"};function Tn(e,t){let n=e.kind==="delete"?e.before:{...e.before,...e.input},s=[n?.customerName||"\u540D\u524D\u306A\u3057",fe[n?.trainerId],String(n?.startAt||"").slice(0,16).replace("T"," "),String(n?.endAt||"").slice(11,16)].join(" "),r={create:"\u3053\u306E\u7AEF\u672B\u306E\u4EEE\u4E88\u7D04\u3092\u53D6\u308A\u9664\u304D\u307E\u3059\u3002",update:"\u7AEF\u672B\u306E\u8868\u793A\u3092\u5909\u66F4\u524D\u306B\u623B\u3057\u307E\u3059\u3002",delete:"\u7AEF\u672B\u306E\u8868\u793A\u3092\u524A\u9664\u524D\u306B\u623B\u3057\u307E\u3059\u3002"};return t?s+`

`+r[e.kind]+`Google\u5074\u306E\u4E88\u7D04\u306F\u5909\u66F4\u3057\u307E\u305B\u3093\u3002\u3059\u3067\u306BGoogle\u306B\u53CD\u6620\u3055\u308C\u305F\u5185\u5BB9\u306F\u305D\u306E\u307E\u307E\u3067\u3059\u3002
\u3053\u306E\u672A\u540C\u671F\u64CD\u4F5C\u3060\u3051\u3092\u7834\u68C4\u3057\u307E\u3059\u304B\uFF1F`:s+`

\u3053\u306E1\u4EF6\u3060\u3051\u3092\u9001\u4FE1\u3057\u307E\u3059\u3002
`+xn[e.kind]+"\u3057\u307E\u3059\u304B\uFF1F"}function Vs(e,t){return e.map((n,s)=>{let r=n||{},i={create:"\u65B0\u898F\u4E88\u7D04",update:"\u4E88\u7D04\u5909\u66F4",delete:"\u4E88\u7D04\u524A\u9664"}[r.kind],o=r.kind==="update"&&r.input?{...r.before,...r.input}:r.input,a=r.needsReview?"\u8981\u78BA\u8A8D\uFF08\u81EA\u52D5\u518D\u9001\u505C\u6B62\uFF09":r.attempts>0?"\u518D\u9001\u5F85\u3061":"Google\u53CD\u6620\u672A\u78BA\u8A8D",c=r.lastAttemptAt?new Date(r.lastAttemptAt):null,d=e.slice(0,s).some(y=>y?.targetId===r.targetId),l=e.slice(s+1).some(y=>y?.targetId===r.targetId),f=t||!r.id||!r.targetId||!i;return`<li class="booking-audit__item">
      <strong>${s+1}. ${u(i||"\u64CD\u4F5C\u4E0D\u660E")}</strong>\u3000${a}
      ${r.kind==="update"&&r.before?`<p>\u5909\u66F4\u524D\u3000${he(r.before)}</p>`:""}
      <p>${r.kind==="update"?"\u5909\u66F4\u5F8C\u3000":""}${he(r.kind==="delete"?r.before:o)}</p>
      ${c&&Number.isFinite(c.getTime())?`<p class="booking-audit__muted">\u6700\u7D42\u8A66\u884C\uFF1A${Ys.format(c)}</p>`:""}
      ${r.lastError?`<p class="booking-audit__pending">\u30A8\u30E9\u30FC\uFF1A${u(r.lastError)}</p>`:""}
      <div class="booking-audit__actions">
        <button type="button" class="booking-audit__button" data-action="send-pending" data-op="${u(r.id)}" ${f||d?"disabled":""}>${u(xn[r.kind]||"\u9001\u4FE1")}</button>
        <button type="button" class="booking-audit__button" data-action="discard-pending" data-op="${u(r.id)}" ${f||l?"disabled":""}>\u672A\u540C\u671F\u64CD\u4F5C\u3092\u7834\u68C4</button>
      </div>
      ${d||l?'<p class="booking-audit__muted">\u540C\u3058\u4E88\u7D04\u306F\u53E4\u3044\u64CD\u4F5C\u304B\u3089\u9001\u4FE1\u3001\u65B0\u3057\u3044\u64CD\u4F5C\u304B\u3089\u7834\u68C4\u3067\u304D\u307E\u3059\u3002</p>':""}
    </li>`}).join("")}var $n=`<style>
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
</style>`;function Dn({syncState:e={},expanded:t=!1,checks:n=[]}={}){let s;try{s=ue()}catch(a){return`<section class="booking-audit" data-booking-audit>${$n}<h2>\u7AEF\u672B\u3068Google\u306E\u4E88\u7D04\u7167\u5408\uFF08\u8A66\u9A13\u6A5F\u80FD\uFF09</h2><p class="booking-audit__error">${u(a.message||"\u7AEF\u672B\u306E\u4FDD\u5B58\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3002")}</p></section>`}let r=b.checkedAt&&b.fingerprint!==Ct(s),i=b.phase==="checking"?'<p role="status">Google\u30AB\u30EC\u30F3\u30C0\u30FC\u3068\u7167\u5408\u3057\u3066\u3044\u307E\u3059\u2026</p>':b.phase==="error"?`<p class="booking-audit__error" role="alert">\u7167\u5408\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF1A${u(b.error)}\u3002\u4E88\u7D04\u304C\u306A\u3044\u3068\u3044\u3046\u610F\u5473\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002</p>`:b.checkedAt&&r?'<p class="booking-audit__warning">\u7167\u5408\u5F8C\u306B\u7AEF\u672B\u306E\u4E88\u7D04\u30C7\u30FC\u30BF\u304C\u5909\u308F\u308A\u307E\u3057\u305F\u3002\u518D\u7167\u5408\u3057\u3066\u304F\u3060\u3055\u3044\u3002</p>':b.checkedAt&&b.results.length?`<p class="booking-audit__warning" role="status">\u8981\u78BA\u8A8D\uFF1A\u30A2\u30D7\u30EA\u5074\u3068Google\u5074\u3067 ${b.results.length} \u4EF6\u306E\u5DEE\u304C\u3042\u308A\u307E\u3059\u3002</p><ul class="booking-audit__list">${Us(b.results)}</ul>`:b.checkedAt?`<p class="booking-audit__success" role="status">\u7167\u5408\u3057\u305F\u7AEF\u672B\u4FDD\u5B58\u306E\u4E88\u7D04 ${b.checkedCount} \u4EF6\u306B\u5DEE\u5206\u306F\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002</p>`:"<p>\u307E\u3060\u7167\u5408\u3057\u3066\u3044\u307E\u305B\u3093\u3002</p>",o=b.checkedAt?new Date(b.checkedAt).toLocaleString("ja-JP",{timeZone:"Asia/Tokyo"}):"";return`<section class="booking-audit" data-booking-audit aria-label="Google\u3068\u306E\u4E88\u7D04\u7167\u5408">
    ${$n}
    <h2>\u7AEF\u672B\u3068Google\u306E\u4E88\u7D04\u7167\u5408\uFF08\u8A66\u9A13\u6A5F\u80FD\uFF09</h2>
    ${n.some(a=>a.issue)?`<div class="booking-audit__error" data-readback-issue>
      <strong>\u9001\u4FE1\u5F8C\u306E\u78BA\u8A8D\u304C\u5FC5\u8981\u3067\u3059\u3002\u518D\u5165\u529B\u306E\u524D\u306BGoogle\u5074\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002</strong>
      ${n.filter(a=>a.issue).map(a=>`<div class="booking-audit__item">
        ${he(a)}<p>${u(a.issue)}</p>
        <button type="button" class="booking-audit__button" data-action="acknowledge-write" data-id="${u(a.id)}">\u78BA\u8A8D\u6E08\u307F\u306B\u3059\u308B</button>
      </div>`).join("")}
      <button type="button" class="booking-audit__button" data-action="recheck-write">\u53CD\u6620\u3092\u518D\u78BA\u8A8D</button>
    </div>`:""}
    <p class="booking-audit__muted">\u3053\u306E\u30B9\u30DE\u30DB\u306B\u4FDD\u5B58\u3055\u308C\u3066\u3044\u308B\u4E88\u7D04 ${s.records.length} \u4EF6\u3092Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306E\u5B9F\u30C7\u30FC\u30BF\u3068\u6BD4\u8F03\u3057\u307E\u3059\u3002\u4ED6\u306E\u30B9\u30BF\u30C3\u30D5\u306E\u30B9\u30DE\u30DB\u3082\u3001\u305D\u308C\u305E\u308C\u7167\u5408\u3057\u3066\u304F\u3060\u3055\u3044\u3002</p>
    <button class="booking-audit__button" type="button" data-action="run-booking-audit" ${b.phase==="checking"?"disabled":""}>Google\u3068\u7167\u5408\u3059\u308B</button>
    ${s.outbox.length?`<div class="booking-audit__warning" role="status">
      <details class="booking-audit__operations" ${t?"open":""}>
        <summary><strong>\u3053\u306E\u7AEF\u672B\u306E\u672A\u540C\u671F\u64CD\u4F5C\uFF1A${s.outbox.length}\u4EF6</strong> <span class="show-details">\u8A73\u7D30\u3092\u898B\u308B</span><span class="hide-details">\u9589\u3058\u308B</span></summary>
        <ol class="booking-audit__list">${Vs(s.outbox,e.busy)}</ol>
        <button type="button" class="booking-audit__button" data-action="export-pending">\u672A\u540C\u671F\u64CD\u4F5C\u306E\u63A7\u3048\u3092\u4FDD\u5B58</button>
      </details>
      <p>${u(s.outbox[0]?.lastError||"Google\u3078\u306E\u53CD\u6620\u3092\u78BA\u8A8D\u3067\u304D\u3066\u3044\u306A\u3044\u64CD\u4F5C\u304C\u3042\u308A\u307E\u3059\u3002")}</p>
      <button class="booking-audit__button" type="button" data-action="retry-booking-sync" ${e.busy?"disabled":""}>${e.busy?"\u9001\u4FE1\u3092\u78BA\u8A8D\u4E2D\u2026":"\u672A\u540C\u671F\u64CD\u4F5C\u3092\u307E\u3068\u3081\u3066\u9001\u4FE1"}</button>
      <p class="booking-audit__muted">\u5148\u982D\u304B\u3089\u9806\u756A\u306B\u518D\u9001\u3057\u307E\u3059\u3002Google\u306B\u540C\u3058\u62C5\u5F53\u8005\u30FB\u6642\u9593\u5E2F\u306E\u4E88\u7D04\u304C\u3042\u308B\u5834\u5408\u306F\u5B89\u5168\u306E\u305F\u3081\u505C\u6B62\u3057\u307E\u3059\u3002</p>
    </div>`:'<p class="booking-audit__success">\u3053\u306E\u7AEF\u672B\u306E\u672A\u540C\u671F\u64CD\u4F5C\uFF1A0\u4EF6</p>'}
    ${e.message?`<p class="${e.warning?"booking-audit__warning":"booking-audit__success"}" role="status">${u(e.message)}</p>`:""}
    ${o?`<p class="booking-audit__muted">\u524D\u56DE\u7167\u5408\uFF1A${u(o)}\uFF08Google\u5074\u306F\u6700\u5927\u7D0420\u79D2\u306E\u30AD\u30E3\u30C3\u30B7\u30E5\u304C\u3042\u308A\u5F97\u307E\u3059\uFF09</p>`:""}
    ${i}
    <p class="booking-audit__muted">\u300CGoogle\u3068\u7167\u5408\u3059\u308B\u300D\u306F\u8AAD\u307F\u53D6\u308A\u5C02\u7528\u3067\u3059\u3002\u5404\u30AB\u30FC\u30C9\u304B\u30891\u4EF6\u305A\u3064\u9001\u4FE1\u30FB\u7834\u68C4\u3067\u304D\u307E\u3059\u3002\u7834\u68C4\u3057\u3066\u3082Google\u5074\u306E\u4E88\u7D04\u306F\u5909\u308F\u308A\u307E\u305B\u3093\u3002</p>
    ${b.results.some(a=>a.pending)&&!r&&b.phase!=="error"?'<p class="booking-audit__warning">\u672A\u540C\u671F\u4E88\u7D04\u3092\u5165\u308C\u76F4\u3059\u3068\u3001\u5F8C\u306E\u81EA\u52D5\u518D\u9001\u3067\u4E8C\u91CD\u4E88\u7D04\u306B\u306A\u308B\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002\u518D\u767B\u9332\u3059\u308B\u524D\u306B\u540C\u671F\u72B6\u614B\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002</p>':""}
  </section>`}async function Nn(e){if(lt)return lt;let t;try{t=ue()}catch(n){b={...b,phase:"error",error:n.message||"\u7AEF\u672B\u306E\u4FDD\u5B58\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3002"},e();return}return b={...b,phase:"checking",error:"",results:[]},e(),lt=(async()=>{try{let n=Fs(t.records),s=new J,r=await Promise.all(n.map(({startDate:a,endDate:c})=>s.listEvents(a,c))),i=ue();if(Ct(t)!==Ct(i))throw new Error("\u7167\u5408\u4E2D\u306B\u7AEF\u672B\u306E\u4E88\u7D04\u5185\u5BB9\u304C\u5909\u308F\u308A\u307E\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u7167\u5408\u3057\u3066\u304F\u3060\u3055\u3044\u3002");let o=r.flat();b={phase:"done",results:Ws(t,o),checkedCount:t.records.length,checkedAt:Date.now(),fingerprint:Ct(t),error:""}}catch(n){b={...b,phase:"error",error:n.message||"\u901A\u4FE1\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002"}}finally{lt=null,e()}})(),lt}function D(e,{title:t=Ze,subtitle:n="\u30B9\u30BF\u30C3\u30D5\u30AB\u30EC\u30F3\u30C0\u30FC",backAction:s="",showAdd:r=!0,isRefreshing:i=!1}={}){let o=T();return`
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
  `}function ge(e){return D(`
    <section class="state-panel">
      <span class="state-panel__icon" aria-hidden="true">!</span>
      <h2>\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F</h2>
      <p>${e}</p>
      <button class="button button--primary" type="button" data-action="reload">\u3082\u3046\u4E00\u5EA6\u8A66\u3059</button>
    </section>
  `)}function pe({event:e=null,defaultDate:t,defaultTrainerId:n="tamai"}){let s=!!e?.id,r=e?Qt(e.startAt):{date:t,time:"10:00"},i=e?.type||"member",o=e?e.trainerId:n,a=Je(nn,sn,rn),c=`
    <section class="booking-form-view">
      <div class="form-heading">
        <p class="eyebrow">${s?"\u4E88\u7D04\u5185\u5BB9\u306E\u5909\u66F4":"\u65B0\u3057\u3044\u4E88\u7D04"}</p>
        <h1>${s?"\u4E88\u7D04\u3092\u7DE8\u96C6":"\u4E88\u7D04\u3092\u8FFD\u52A0"}</h1>
        <p>\u4FDD\u5B58\u3059\u308B\u3068\u3059\u3050\u753B\u9762\u306B\u53CD\u6620\u3055\u308C\u3001Google\u30AB\u30EC\u30F3\u30C0\u30FC\u3068\u306E\u540C\u671F\u306F\u88CF\u5074\u3067\u884C\u308F\u308C\u307E\u3059\u3002</p>
      </div>

      <form class="booking-form" id="bookingForm" data-version="${S(e?.lastUpdated||"")}" data-event-id="${S(e?.id||"")}">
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
              ${$.map(d=>`<option value="${d.id}" ${o===d.id?"selected":""}>${u(d.name)}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="field">
          <label for="bookingDate">\u4E88\u7D04\u65E5</label>
          <input id="bookingDate" name="date" type="date" value="${S(r.date)}" required>
        </div>

        <div class="field">
          <label for="bookingTime">\u958B\u59CB\u6642\u9593</label>
          <div class="select-wrap">
            <select id="bookingTime" name="time" required>
              ${a.map(d=>`<option value="${d}" ${r.time===d?"selected":""}>${d}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="field">
          <label for="duration">\u6240\u8981\u6642\u9593</label>
          <div class="select-wrap">
            <select id="duration" name="duration" required>
              ${en.map(d=>`<option value="${d}" ${(e?.duration||60)===d?"selected":""}>${d}\u5206</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="field">
          <label for="bookingType">\u4E88\u7D04\u7A2E\u985E</label>
          <div class="select-wrap">
            <select id="bookingType" name="type" required>
              ${ct.map(d=>`<option value="${d.id}" ${i===d.id?"selected":""}>${u(d.name)}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="field field--full">
          <label for="notes">\u30E1\u30E2 <span>\u4EFB\u610F</span></label>
          <textarea id="notes" name="notes" rows="3" placeholder="\u5F53\u65E5\u306E\u6CE8\u610F\u70B9\u3084\u7533\u3057\u9001\u308A">${u(e?.notes||"")}</textarea>
        </div>

        <div class="form-message" id="formMessage" role="alert"></div>

        <div class="form-actions">
          ${s?`<button class="button button--danger" type="button" data-action="delete-booking" data-id="${S(e.id)}">\u4E88\u7D04\u3092\u524A\u9664</button>`:""}
          <button class="button button--primary ${s?"":"button--wide"}" type="submit">${s?"\u5909\u66F4\u3092\u4FDD\u5B58":"\u4E88\u7D04\u3059\u308B"}</button>
        </div>
      </form>
    </section>
  `;return D(c,{title:s?"\u4E88\u7D04\u3092\u7DE8\u96C6":"\u4E88\u7D04\u3092\u8FFD\u52A0",subtitle:"\u30B9\u30BF\u30C3\u30D5\u30AB\u30EC\u30F3\u30C0\u30FC",backAction:"back-from-form",showAdd:!1})}function js(e){let t=$.find(a=>a.id===e.trainerId),n=mn(e.type),s=["member","trial","consultation"].includes(e.type),r=e.type==="trial"?"amber":t?.color||"neutral",i=!!e.isRecurring,o=i?'aria-disabled="true" title="\u7E70\u308A\u8FD4\u3057\u4E88\u5B9A\u306FGoogle\u30AB\u30EC\u30F3\u30C0\u30FC\u304B\u3089\u7DE8\u96C6\u3057\u3066\u304F\u3060\u3055\u3044"':`data-action="edit-booking" data-id="${e.id}"`;return`
    <button class="day-event day-event--${r}${i?" is-readonly":""}" type="button" ${V(e)} ${o}>
      <span class="day-event__time">
        <strong>${e.startAt.slice(11,16)}</strong>
        <small>${e.endAt.slice(11,16)}</small>
      </span>
      <span class="day-event__line" aria-hidden="true"></span>
      <span class="day-event__content">
        <span class="day-event__badges">${wt(e)}
          <small>${u(t?.name||"\u6307\u5B9A\u306A\u3057")}</small>
          <small>${u(n.name)}</small>
          ${i?"<small>\u5B9A\u671F</small>":""}
        </span>
        <strong>${u(s?`${e.customerName} \u69D8`:e.customerName)}</strong>
        <span>${e.duration}\u5206${e.notes?`\u30FB${u(e.notes)}`:""}</span>
      </span>
      ${i?'<span class="sync-badge" aria-label="Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306E\u7E70\u308A\u8FD4\u3057\u4E88\u5B9A">\u5B9A\u671F</span>':`<span class="day-event__manage" aria-label="\u30BF\u30C3\u30D7\u3057\u3066\u5909\u66F4\u307E\u305F\u306F\u524A\u9664">
            <span class="day-event__manage-edit">\u5909\u66F4</span>
            <span class="day-event__manage-separator">\u30FB</span>
            <span class="day-event__manage-delete">\u524A\u9664</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
          </span>`}
    </button>
  `}function Hn(e,t){let n=p(e),s=`
    <section class="day-view">
      <div class="day-summary">
        <div>
          <p class="eyebrow">1\u65E5\u306E\u4E88\u7D04</p>
          <h1>${Xt(e)}</h1>
        </div>
        <span class="count-badge">${t.length}\u4EF6</span>
      </div>

      <div class="day-event-list">
        ${t.length?t.map(js).join(""):`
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
  `;return D(s,{title:"\u4E88\u7D04\u4E00\u89A7",subtitle:Xt(e),backAction:"back-to-calendar",showAdd:!1})}var Mn=10;function Ot(e){return{\u4F5C\u6210:"\u65B0\u898F\u4E88\u7D04",\u5909\u66F4:"\u5185\u5BB9\u5909\u66F4",\u524A\u9664:"\u4E88\u7D04\u524A\u9664"}[e]||String(e||"\u64CD\u4F5C")}function ye(e){return{\u4F5C\u6210:"create",\u5909\u66F4:"update",\u524A\u9664:"delete"}[e]||"other"}function zs(e){let t=String(e||"").match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);return t?{month:Number(t[2]),day:Number(t[3]),hour:t[4],minute:t[5]}:null}function Rt(e){let t=String(e||"");if(!t)return"\u65E5\u6642\u4E0D\u660E";if(/Z$/.test(t)){let s=new Date(t);if(!Number.isNaN(s.getTime()))return new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}).format(s)}let n=zs(t);return n?`${n.month}/${n.day} ${n.hour}:${n.minute}`:t.slice(0,16)}function Js(e){let t=Rt(e),n=t.match(/(\d{1,2}:\d{2})$/);return n?n[1]:t}function Lt(e,t=Mn){let n=(Array.isArray(e)?e:[]).slice(0,t),s=n.length?n.map(r=>`
        <div class="recent-history__row">
          <time>${u(Js(r.timestamp))}</time>
          <strong title="${S(r.customerName||"\u540D\u79F0\u306A\u3057")}">${u(r.customerName||"\u540D\u79F0\u306A\u3057")}</strong>
          <span>${u(Ot(r.action))}</span>
        </div>
      `).join(""):'<p class="recent-history__empty">\u64CD\u4F5C\u5C65\u6B74\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093</p>';return`
    <section class="recent-history" aria-label="\u6700\u8FD1\u306E\u64CD\u4F5C\u30ED\u30B0">
      <div class="recent-history__heading">
        <strong>\u6700\u8FD1\u306E\u64CD\u4F5C\u30ED\u30B0</strong>
        <span>${Mn}\u4EF6</span>
      </div>
      <div class="recent-history__list">${s}</div>
      <button class="recent-history__more" type="button" data-action="open-history">
        \u5C65\u6B74\u3092\u3059\u3079\u3066\u898B\u308B
        <span aria-hidden="true">\u203A</span>
      </button>
    </section>
  `}function Xs(e){let t=String(e.startAt||"").replace("T"," ").slice(0,16),n=String(e.endAt||"").slice(11,16);return`${t}\u301C${n}`}function Qs(e){let t=String(e.historyId||""),n=!!t;return`
    <article class="history-entry history-entry--${ye(e.action)} is-organizing-row" data-history-entry="${S(t)}">
      <label class="history-entry__organize-row">
        ${n?`
          <span class="history-entry__select" aria-label="\u3053\u306E\u5C65\u6B74\u3092\u9078\u629E">
            <input type="checkbox" data-history-select value="${S(t)}">
            <span aria-hidden="true"></span>
          </span>
        `:'<span class="history-entry__select-placeholder" aria-hidden="true"></span>'}
        <time>${u(Rt(e.timestamp))}</time>
        <strong title="${S(e.customerName||"\u540D\u79F0\u306A\u3057")}">${u(e.customerName||"\u540D\u79F0\u306A\u3057")}</strong>
        <span>${u(Ot(e.action))}</span>
      </label>
    </article>
  `}function Zs(e,{organizing:t=!1}={}){if(t)return Qs(e);let n=String(e.historyId||""),s=!!n;return`
    <details class="history-entry history-entry--${ye(e.action)}" data-history-entry="${S(n)}">
      <summary class="history-entry__summary">
        <time>${u(Rt(e.timestamp))}</time>
        <strong title="${S(e.customerName||"\u540D\u79F0\u306A\u3057")}">${u(e.customerName||"\u540D\u79F0\u306A\u3057")}</strong>
        <span>${u(Ot(e.action))}</span>
        <i aria-hidden="true">\u203A</i>
      </summary>
      <div class="history-entry__details">
        <div class="history-entry__details-line">
          <span>\u4E88\u7D04</span>
          <strong>${u(Xs(e))}</strong>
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
        ${e.action==="\u524A\u9664"&&!e.localOnly&&e.type&&e.duration&&n?`
          <button class="button" type="button" data-action="restore-draft" data-history-id="${S(n)}">\u524A\u9664\u524D\u306E\u5185\u5BB9\u3067\u4E88\u7D04\u3092\u4F5C\u6210</button>
        `:""}
        ${s?`
          <button class="history-entry__delete" type="button" data-action="delete-history-one" data-history-id="${S(n)}">\u3053\u306E\u8A18\u9332\u3092\u524A\u9664</button>
        `:""}
      </div>
    </details>
  `}function be(e,{organizing:t=!1}={}){let n=Array.isArray(e)?e:[],s=`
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
        ${n.length?n.map(r=>Zs(r,{organizing:t})).join(""):`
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
  `;return D(s,{title:"\u64CD\u4F5C\u5C65\u6B74",subtitle:"\u30B9\u30BF\u30C3\u30D5\u30AB\u30EC\u30F3\u30C0\u30FC",backAction:"back-to-calendar",showAdd:!1})}function tr(e){return e.reduce((t,n)=>{let s=n.startAt.slice(0,10);return t[s]||=[],t[s].push(n),t},{})}function er(e){let t=$.find(i=>i.id===e.trainerId),n=e.startAt.slice(11,16),s=Array.from(e.customerName.split(/[ 　]/)[0]).slice(0,2).join("");return`
    <span class="month-event month-event--${e.type==="trial"?"amber":t?.color||"neutral"}" ${V(e)} title="${S(`${n} ${e.customerName}`)}">
      <b>${u(n)}</b><span>${u(s)}</span>
    </span>
  `}function Cn(e,t,n=[]){let s=kt(e),r=tr(t),i=e.getMonth(),o=s.map(c=>{let d=p(c),l=r[d]||[],f=l.slice(0,on),y=l.length-f.length,g=["month-cell"];return c.getMonth()!==i&&g.push("is-outside"),$t(c)&&g.push("is-today"),c.getDay()===0&&g.push("is-sunday"),c.getDay()===6&&g.push("is-saturday"),`
      <button class="${g.join(" ")}" type="button" data-action="open-day" data-date="${d}" aria-label="${c.getMonth()+1}\u6708${c.getDate()}\u65E5\u3001\u4E88\u7D04${l.length}\u4EF6${l.some(m=>m.syncLabel)?"\u3001\u672A\u540C\u671F\u3042\u308A":""}">
        <span class="month-cell__date">${c.getDate()}${l.some(m=>m.syncLabel)?'<i class="sync-dot">!</i>':""}</span>
        <span class="month-cell__events">
          ${f.map(er).join("")}
          ${y>0?`<span class="month-event-more">\u307B\u304B${y}\u4EF6</span>`:""}
        </span>
      </button>
    `}).join(""),a=`
    <section class="calendar-view" aria-labelledby="calendarTitle">
      <div class="calendar-toolbar">
        <div class="calendar-toolbar__month-nav">
          <button class="icon-button icon-button--subtle" type="button" data-action="previous-month" aria-label="\u524D\u306E\u6708">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <h1 id="calendarTitle">${Ye(e)}</h1>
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

      <div class="month-calendar" data-month="${_(e)}">
        <div class="weekday-row" aria-hidden="true">
          ${_t.map((c,d)=>`<span class="${d===0?"is-sunday":d===6?"is-saturday":""}">${c}</span>`).join("")}
        </div>
        <div class="month-grid">${o}</div>
      </div>

      ${Lt(n)}

      <div class="calendar-legend" aria-label="\u62C5\u5F53\u30C8\u30EC\u30FC\u30CA\u30FC\u306E\u8272\u5206\u3051">
        ${$.map(c=>`<span><i class="legend-dot legend-dot--${c.color}"></i>${u(c.name)}</span>`).join("")}
        <span><i class="legend-dot legend-dot--amber"></i>\u4F53\u9A13</span>
      </div>
    </section>
  `;return D(a)}function nr(e){return e.reduce((t,n)=>{let s=n.startAt.slice(0,10);return t[s]||=[],t[s].push(n),t},{})}function sr(e){let t=$.find(s=>s.id===e.trainerId);return`
    <div class="week-event week-event--${e.type==="trial"?"amber":t?.color||"neutral"}" ${V(e)}>
      <time>${e.startAt.slice(11,16)}</time>
      <span class="week-event__main">
        ${wt(e)}<strong>${u(e.customerName)}</strong>
        <small>${u(t?.name||"\u6307\u5B9A\u306A\u3057")}\u30FB${e.duration}\u5206</small>
      </span>
    </div>
  `}function On(e,t,n=[]){let s=ot(e),r=nr(t),i=s.map(a=>{let c=p(a),d=r[c]||[];return`
      <article class="week-day ${$t(a)?"is-today":""}">
        <button class="week-day__header" type="button" data-action="open-day" data-date="${c}">
          <span>${Ve(a)}</span>
          <small>${d.length?`${d.length}\u4EF6`:"\u4E88\u7D04\u306A\u3057"}</small>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
        </button>
        <div class="week-day__events">
          ${d.length?d.map(sr).join(""):'<p class="week-day__empty">\u4E88\u7D04\u306F\u3042\u308A\u307E\u305B\u3093</p>'}
        </div>
      </article>
    `}).join(""),o=`
    <section class="calendar-view">
      <div class="calendar-toolbar">
        <div class="calendar-toolbar__month-nav">
          <button class="icon-button icon-button--subtle" type="button" data-action="previous-week" aria-label="\u524D\u306E\u9031">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <h1>${je(e)}</h1>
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
      ${Lt(n)}
    </section>
  `;return D(o)}var w=document.getElementById("app"),h=En(),R=new bt(h.source,localStorage,"tamafit_staff_calendar_local_first_v1:readback",tt);h.verification=R;var we;function ft(){we||!R.items.size||!navigator.onLine||document.hidden||(we=setTimeout(()=>{we=null,navigator.onLine&&!document.hidden&&R.check()},6e3))}var ut=document.getElementById("pwaInstallDialog"),Pt="",Bt=null,ve=!1,W=!1,Se=!1,v={busy:!1,message:"",warning:!1};function rr(){let e=document.getElementById("operatorDialog");return e||(document.body.insertAdjacentHTML("beforeend",`
    <dialog class="operator-dialog" id="operatorDialog">
      <div class="operator-dialog__body">
        <p class="eyebrow">\u3053\u306E\u7AEF\u672B\u3092\u8A2D\u5B9A</p>
        <h2>\u64CD\u4F5C\u8005\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044</h2>
        <p>\u4E88\u7D04\u306E\u62C5\u5F53\u521D\u671F\u5024\u3068\u64CD\u4F5C\u5C65\u6B74\u306B\u4F7F\u7528\u3057\u307E\u3059\u3002</p>
        <div class="operator-dialog__choices">
          ${nt.map(t=>`
            <button type="button" data-operator-choice="${t.id}">
              <strong>${t.name}</strong>
              <span>${t.trainerId?`\u65B0\u898F\u4E88\u7D04\u306E\u62C5\u5F53\uFF1A${t.name}`:"\u65B0\u898F\u4E88\u7D04\u306E\u62C5\u5F53\uFF1A\u6307\u5B9A\u306A\u3057"}</span>
            </button>
          `).join("")}
        </div>
        <button class="operator-dialog__cancel" type="button" data-operator-cancel>\u5909\u66F4\u3057\u306A\u3044</button>
      </div>
    </dialog>
  `),document.getElementById("operatorDialog"))}function Ln({required:e=!1}={}){let t=rr(),n=t.querySelector("[data-operator-cancel]");return n.hidden=e,new Promise(s=>{let r=(a="")=>{t.removeEventListener("click",i),t.removeEventListener("cancel",o),a&&Pe(a),t.open&&t.close(),s(a?T():null)},i=a=>{let c=a.target.closest("[data-operator-choice]");c&&r(c.dataset.operatorChoice),a.target.closest("[data-operator-cancel]")&&r()},o=a=>{a.preventDefault(),e||r()};t.addEventListener("click",i),t.addEventListener("cancel",o),t.showModal()})}function B(e){return e.name==="month"?K(e.month):(e.name==="week"||e.name==="day"||e.name==="booking-new")&&Et(e.date)?P(e.date):new Date}function Ae(e){if(e.name==="month"){let t=K(e.month),n=kt(t);return{startDate:p(n[0]),endDate:p(n.at(-1)),render:(s,r)=>Cn(t,s,r),view:"month"}}if(e.name==="week"){let t=B(e),n=ot(t);return{startDate:p(n[0]),endDate:p(n.at(-1)),render:(s,r)=>On(t,s,r),view:"week"}}if(e.name==="day"){let t=B(e),n=p(t);return{startDate:n,endDate:n,render:s=>Hn(t,s),view:""}}return null}function Ie(){["month","week","day"].includes(A().name)&&sessionStorage.setItem("tamafit_calendar_return_hash",window.location.hash)}function _e(e=new Date){return sessionStorage.getItem("tamafit_calendar_return_hash")||Pt||`#/month/${_(e)}`}function Bn(){let e=w.querySelector(".booking-audit__operations")?.open;return Dn({syncState:v,expanded:e,checks:[...R.items.values()]})}function $e(){let e=Ae(A());return e&&xt(e.startDate,e.endDate)}function Z(){let e=w.querySelector("[data-health]");if(!e)return;let t=$e();if(!t)return;let{startDate:n,endDate:s}=t,r=h.readStatus?.get(n+":"+s)||{},i=h.lastFetch?.(n,s)||0,o=qe({queue:h.outbox||[],online:navigator.onLine!==!1,storageError:h.storageError||R.failed,checks:[...R.items.values()],fetchedAt:i,reading:r.reading,error:r.error,sending:h.syncing,sentAt:h.sentAt});e.dataset.last!==o&&(e.innerHTML=o,e.dataset.last=o)}function xe(){let e=$e();!e||document.hidden||!navigator.onLine||!w.querySelector("[data-health]")||(h.refreshEvents(e.startDate,e.endDate).catch(()=>{}).finally(Z),Z())}function ir(e){let t=h.getCachedEvents(e.startDate,e.endDate),n=h.getCachedHistory?.()||[];w.innerHTML=e.render(We(t.events,h.outbox||[],R.items),n).replace("</header>","<div data-health></div></header>").replace("</main>",()=>`${Bn()}</main>`),e.view&&Ge(e.view),Gt();let s=$e();s&&!h.getCachedEvents(s.startDate,s.endDate).isFresh&&xe(),Z()}function X(){let e=w.querySelector("[data-booking-audit]");e&&(e.outerHTML=Bn())}function Ee(){let e=[...w.querySelectorAll("[data-history-select]:checked")],t=w.querySelector("[data-history-selected-count]"),n=w.querySelector('[data-action="delete-history-selected"]');t&&(t.textContent=String(e.length)),n&&(n.disabled=e.length===0)}function Q({refresh:e=!1}={}){w.innerHTML=be(h.getCachedHistory?.()||[],{organizing:W}),Ee(),!(!e||Se||typeof h.refreshHistory!="function")&&(Se=!0,h.refreshHistory().then(()=>{A().name==="history"&&(w.innerHTML=be(h.getCachedHistory?.()||[],{organizing:W}),Ee())}).catch(()=>{}).finally(()=>{Se=!1}))}function mt(){let e=A();M.route=e;let t=Ae(e);if(t){(e.name==="month"||e.name==="week")&&(Pt=window.location.hash),ir(t);return}if(e.name==="booking-new"){let n=B(e);w.innerHTML=pe({event:Bt,defaultDate:p(n),defaultTrainerId:T()?.trainerId??"tamai"}),Bt&&(Bt=null,ht("\u5C65\u6B74\u304B\u3089\u4E0B\u66F8\u304D\u3092\u4F5C\u6210\u3057\u307E\u3057\u305F\u3002\u65E5\u6642\u30FB\u62C5\u5F53\u30FB\u91CD\u8907\u306E\u6709\u7121\u3092\u78BA\u8A8D\u3057\u3066\u304B\u3089\u767B\u9332\u3057\u3066\u304F\u3060\u3055\u3044\u3002")),ke();return}if(e.name==="booking-edit"){let n=h.getEventCached?.(e.id);if(n){w.innerHTML=pe({event:n,defaultDate:n.startAt.slice(0,10)}),ke();return}w.innerHTML=ge("\u3053\u306E\u7AEF\u672B\u306B\u4E88\u7D04\u30C7\u30FC\u30BF\u304C\u3042\u308A\u307E\u305B\u3093\u3002\u30AB\u30EC\u30F3\u30C0\u30FC\u3078\u623B\u3063\u3066\u540C\u671F\u5F8C\u306B\u3082\u3046\u4E00\u5EA6\u958B\u3044\u3066\u304F\u3060\u3055\u3044\u3002"),h.getEvent(e.id).then(s=>{s&&A().name==="booking-edit"&&A().id===e.id&&mt()}).catch(()=>{});return}e.name==="history"&&Q({refresh:!0})}function tt(){ve||(ve=!0,requestAnimationFrame(()=>{ve=!1;let e=A();if(e.name==="history"){Q({refresh:!1});return}["month","week","day"].includes(e.name)&&mt()}))}function ht(e){let t=document.getElementById("formMessage");t&&(t.textContent=e,t.classList.toggle("is-visible",!!e))}function or(){let e=document.getElementById("syncErrorDialog");return e||(document.body.insertAdjacentHTML("beforeend",`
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
  `),e=document.getElementById("syncErrorDialog"),e.addEventListener("click",t=>{t.target.closest("[data-sync-error-close]")&&e.open&&e.close()}),e.addEventListener("cancel",t=>{t.preventDefault(),e.close()}),e)}function ar(e){let t=or(),n=e.op?.before||h.getEventCached?.(e.op?.targetId),s=e.deferred?"Google\u30AB\u30EC\u30F3\u30C0\u30FC\u3078\u306E\u540C\u671F\u304C\u9045\u308C\u3066\u3044\u307E\u3059":"Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306B\u53CD\u6620\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",r=e.deferred?"\u7AEF\u672B\u4E0A\u306E\u4E88\u7D04\u306F\u305D\u306E\u307E\u307E\u4FDD\u6301\u3057\u3001\u30CD\u30C3\u30C8\u63A5\u7D9A\u4E2D\u306B\u81EA\u52D5\u3067\u518D\u8A66\u884C\u3057\u307E\u3059\u3002":"Google\u5074\u3067\u4FDD\u5B58\u3067\u304D\u306A\u304B\u3063\u305F\u305F\u3081\u3001\u7AEF\u672B\u4E0A\u306E\u64CD\u4F5C\u3092\u5143\u306E\u72B6\u614B\u3078\u623B\u3057\u307E\u3057\u305F\u3002";t.querySelector("[data-sync-error-title]").textContent=s,t.querySelector("[data-sync-error-summary]").innerHTML=`
    <div class="sync-error-message">
      ${n?.customerName?`<p><strong>${u(n.customerName)}</strong><br>${u(String(n.startAt||"").replace("T"," ").slice(0,16))}</p>`:""}
      <p>${u(r)}</p>
      <p class="sync-error-message__reason">\u7406\u7531\uFF1A${u(e.error?.message||"\u901A\u4FE1\u30A8\u30E9\u30FC")}</p>
    </div>
  `,t.open||t.showModal(),tt()}function cr(){let e=document.getElementById("historyDeleteDialog");return e||(document.body.insertAdjacentHTML("beforeend",`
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
  `),document.getElementById("historyDeleteDialog"))}function Rn(e){let t=(Array.isArray(e)?e:[e]).map(String).filter(Boolean);if(!t.length)return Promise.resolve(!1);let n=cr(),s=h.getCachedHistory?.().filter(o=>t.includes(String(o.historyId||"")))||[],r=t.length===1?"\u3053\u306E\u64CD\u4F5C\u5C65\u6B74\u3092\u524A\u9664\u3057\u307E\u3059\u304B\uFF1F":`${t.length}\u4EF6\u306E\u64CD\u4F5C\u5C65\u6B74\u3092\u524A\u9664\u3057\u307E\u3059\u304B\uFF1F`,i=s.map(o=>o.customerName).filter(Boolean).slice(0,3);return n.querySelector("[data-history-delete-title]").textContent=r,n.querySelector("[data-history-delete-summary]").innerHTML=`
    ${i.length?`<p><strong>${u(i.join("\u3001"))}${s.length>3?" \u307B\u304B":""}</strong></p>`:""}
    <p>\u5C65\u6B74\u3060\u3051\u3092\u524A\u9664\u3057\u307E\u3059\u3002Google\u30AB\u30EC\u30F3\u30C0\u30FC\u306E\u4E88\u7D04\u81EA\u4F53\u306F\u524A\u9664\u3055\u308C\u307E\u305B\u3093\u3002</p>
  `,new Promise(o=>{let a=l=>{n.removeEventListener("click",c),n.removeEventListener("cancel",d),n.open&&n.close(),o(l)},c=l=>{l.target.closest("[data-history-delete-confirm]")&&a(!0),l.target.closest("[data-history-delete-cancel]")&&a(!1)},d=l=>{l.preventDefault(),a(!1)};n.addEventListener("click",c),n.addEventListener("cancel",d),n.showModal()})}function ke(){let e=document.getElementById("bookingType"),t=document.getElementById("customerName");if(!e||!t)return;let n=["blocked","tentative","event"].includes(e.value);t.placeholder=n?"\u4F8B\uFF1A\u6E05\u6383\u30FB\u6253\u3061\u5408\u308F\u305B":"\u4F8B\uFF1A\u5C71\u7530 \u82B1\u5B50"}function dr(e){if(e?.dataset.date&&Et(e.dataset.date))return e.dataset.date;let t=A();return(t.name==="day"||t.name==="week")&&Et(t.date)?t.date:t.name==="month"?p(K(t.month)):p(new Date)}async function lr(e){let t=e.dataset.action,n=A();if(t==="recheck-write"){if(R.busy)return;e.disabled=!0,e.textContent="\u78BA\u8A8D\u4E2D\u2026";try{await R.check(!0)}finally{X()}return}if(t==="acknowledge-write"){window.confirm("Google\u5074\u306E\u4E88\u7D04\u3092\u78BA\u8A8D\u3057\u307E\u3057\u305F\u304B\uFF1F \u3053\u306E\u901A\u77E5\u3060\u3051\u3092\u6D88\u3057\u307E\u3059\u3002\u4E88\u7D04\u306F\u5909\u66F4\u3057\u307E\u305B\u3093\u3002")&&R.dismiss(e.dataset.id);return}if(t==="export-pending"){if(!h.outbox.length||!window.confirm("\u4E88\u7D04\u540D\u3084\u30E1\u30E2\u3092\u542B\u3080\u672A\u540C\u671F\u64CD\u4F5C\u3092\u3053\u306E\u7AEF\u672B\u306B\u4FDD\u5B58\u3057\u307E\u3059\u3002\u30D5\u30A1\u30A4\u30EB\u3092\u5B89\u5168\u306B\u4FDD\u7BA1\u3057\u3066\u304F\u3060\u3055\u3044\u3002"))return;let s={version:1,exportedAt:new Date().toISOString(),operations:h.outbox},r=document.createElement("a");r.href=URL.createObjectURL(new Blob([JSON.stringify(s,null,2)],{type:"application/json"})),r.download="staff-pending-"+Date.now()+".json",r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),3e4);return}if(t==="sync-details"){let s=w.querySelector(".booking-audit__operations");s&&!w.querySelector("[data-readback-issue]")?(s.open=!0,s.querySelector("summary").focus({preventScroll:!0}),s.scrollIntoView({block:"start"})):w.querySelector("[data-booking-audit]")?.scrollIntoView({block:"start"});return}if(t==="refresh-visible")return xe();if(t==="previous-month"||t==="next-month"){I(`month/${_(z(K(n.month),t==="previous-month"?-1:1))}`);return}if(t==="previous-week"||t==="next-week"){I(`week/${p(G(B(n),t==="previous-week"?-7:7))}`);return}if(t==="today"||t==="go-home"){I(`month/${_(new Date)}`);return}if(t==="show-month"){I(`month/${_(B(n))}`);return}if(t==="show-week"){I(`week/${p(B(n))}`);return}if(t==="open-day"){Pt=window.location.hash,I(`day/${e.dataset.date}`);return}if(t==="restore-draft"){let s=h.getCachedHistory().find(f=>f.historyId===e.dataset.historyId);if(!s||s.action!=="\u524A\u9664"||s.localOnly)return;let r=await h.source.getEvent(s.id).catch(f=>{if(f.message==="\u4E88\u7D04\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002")return null;throw f});if(A().name!=="history")return;if(r)return window.alert("Google\u306B\u3053\u306E\u4E88\u7D04\u304C\u6B8B\u3063\u3066\u3044\u307E\u3059\u3002\u767B\u9332\u3092\u4E2D\u6B62\u3057\u307E\u3057\u305F\u3002");let{startAt:i,duration:o,trainerId:a,type:c,customerName:d,notes:l}=s;Bt={startAt:i,duration:o,trainerId:a,type:c,customerName:d,notes:l},I(`booking/new?date=${i.slice(0,10)}`);return}if(t==="new-booking"){Ie(),I(`booking/new?date=${dr(e)}`);return}if(t==="edit-booking"){Ie(),I(`booking/edit/${encodeURIComponent(e.dataset.id)}`);return}if(t==="back-to-calendar"){W=!1;let s=n.name==="history"?_e(B(n)):Pt||`#/month/${_(B(n))}`;I(s.replace(/^#\//,""));return}if(t==="back-from-form"){I(_e(B(n)).replace(/^#\//,""));return}if(t==="open-history"){W=!1,Ie(),I("history");return}if(t==="run-booking-audit"){await Nn(X);return}if(t==="send-pending"||t==="discard-pending"){if(v.busy)return;let s=e.dataset.op,r=t==="discard-pending";try{let i=h.checkedOperation(s,r);if(!window.confirm(Tn(i,r)))return;if(v.busy=!0,v.message=r?"":"\u3053\u306E1\u4EF6\u3092\u78BA\u8A8D\u3057\u3066\u3044\u307E\u3059\u2026",v.warning=!1,X(),r)h.discardPending(s),v.message="\u3053\u306E\u7AEF\u672B\u306E\u64CD\u4F5C\u30921\u4EF6\u7834\u68C4\u3057\u307E\u3057\u305F\u3002Google\u5074\u306F\u5909\u66F4\u3057\u3066\u3044\u307E\u305B\u3093\u3002";else{let o=await h.retryPendingOne(s);if(o.succeeded!==1)throw new Error(o.reason||(o.status==="offline"?"\u30AA\u30D5\u30E9\u30A4\u30F3\u3067\u3059\u3002\u63A5\u7D9A\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002":"\u9001\u4FE1\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002"));v.message="\u9078\u3093\u30601\u4EF6\u3092Google\u306B\u53CD\u6620\u3057\u307E\u3057\u305F\u3002"}}catch(i){v.message=String(i?.message||"\u51E6\u7406\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002"),v.warning=!0,window.alert(v.message)}finally{v.busy=!1,X()}return}if(t==="retry-booking-sync"){if(v.busy)return;v.busy=!0,v.message="",X();try{let s=await h.retryPendingNow(),r=Number(s?.remaining||0);if(s?.status==="done")v.message=r?`Google\u3078${s.succeeded||0}\u4EF6\u9001\u4FE1\u3057\u307E\u3057\u305F\u3002\u672A\u540C\u671F\u304C${r}\u4EF6\u6B8B\u3063\u3066\u3044\u307E\u3059\u3002`:"\u672A\u540C\u671F\u64CD\u4F5C\u3092\u9001\u4FE1\u3067\u304D\u307E\u3057\u305F\u3002Google\u3068\u306E\u7167\u5408\u3092\u3082\u3046\u4E00\u5EA6\u884C\u3063\u3066\u304F\u3060\u3055\u3044\u3002",v.warning=r>0;else{let i={empty:"\u672A\u540C\u671F\u306E\u64CD\u4F5C\u306F\u3042\u308A\u307E\u305B\u3093\u3002",busy:"\u81EA\u52D5\u540C\u671F\u304C\u9032\u884C\u4E2D\u3067\u3059\u3002\u7D42\u4E86\u5F8C\u306B\u3082\u3046\u4E00\u5EA6\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",offline:"\u30A4\u30F3\u30BF\u30FC\u30CD\u30C3\u30C8\u63A5\u7D9A\u304C\u3042\u308A\u307E\u305B\u3093\u3002\u63A5\u7D9A\u3057\u3066\u304B\u3089\u518D\u8A66\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002",review:"Google\u5074\u306B\u540C\u3058\u6642\u9593\u5E2F\u306E\u5225ID\u306E\u4E88\u7D04\u304C\u3042\u308A\u307E\u3059\u3002\u4E8C\u91CD\u767B\u9332\u306E\u5371\u967A\u304C\u3042\u308B\u305F\u3081\u3001\u3053\u306E\u64CD\u4F5C\u3068\u5F8C\u7D9A\u306E\u9001\u4FE1\u3092\u505C\u6B62\u3057\u307E\u3057\u305F\u3002",retrying:"\u9001\u4FE1\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u7AEF\u672B\u5185\u306E\u4E88\u7D04\u3092\u4FDD\u6301\u3057\u3001\u81EA\u52D5\u518D\u8A66\u884C\u3092\u7D99\u7D9A\u3057\u307E\u3059\u3002",rejected:"Google\u5074\u304C\u64CD\u4F5C\u3092\u62D2\u5426\u3057\u307E\u3057\u305F\u3002\u4E88\u7D04\u306E\u72B6\u614B\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"};v.message=(i[s?.status]||"\u540C\u671F\u7D50\u679C\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002")+(s?.reason?` \u8A73\u7D30\uFF1A${s.reason}`:"")+(r?`\uFF08\u672A\u540C\u671F${r}\u4EF6\uFF09`:""),v.warning=!["empty"].includes(s?.status)}}catch(s){v.message="\u540C\u671F\u3092\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF1A"+String(s?.message||"\u901A\u4FE1\u30A8\u30E9\u30FC"),v.warning=!0}finally{v.busy=!1,X()}return}if(t==="history-organize"){W=!0,Q({refresh:!1});return}if(t==="history-organize-cancel"){W=!1,Q({refresh:!1});return}if(t==="delete-history-one"){let s=e.dataset.historyId;if(!s||!await Rn([s]))return;h.deleteHistoryOptimistic?.([s]),Q({refresh:!1});return}if(t==="delete-history-selected"){let s=[...w.querySelectorAll("[data-history-select]:checked")].map(r=>r.value).filter(Boolean);if(!s.length||!await Rn(s))return;W=!1,h.deleteHistoryOptimistic?.(s),Q({refresh:!1});return}if(t==="reload"){I(_e().replace(/^#\//,""));return}if(t==="change-operator"){await Ln()&&mt();return}if(t==="install-app"){await mr();return}if(t==="delete-booking"){let s=h.getEventCached?.(e.dataset.id);if(!s)return;Pn(e.closest("form"),s.id),h.deleteEventOptimistic(s.id),I(`day/${s.startAt.slice(0,10)}`)}}function Pn(e,t){if(e?.dataset.version&&String(h.getEventCached(t)?.lastUpdated)!==e.dataset.version)throw new Error("\u7DE8\u96C6\u4E2D\u306B\u4E88\u7D04\u304C\u5909\u66F4\u3055\u308C\u307E\u3057\u305F\u3002\u6700\u65B0\u306E\u5185\u5BB9\u3092\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002")}function ur(e){ht("");let t=new FormData(e),n=e.dataset.eventId||null,s=String(t.get("date")),r=String(t.get("time")),i=Number(t.get("duration")),o=at(s,r),a={customerName:String(t.get("customerName")||"").trim(),trainerId:String(t.get("trainerId")||""),startAt:o,endAt:At(o,i),duration:i,type:String(t.get("type")||"member"),notes:String(t.get("notes")||"").trim()};if(!a.customerName){ht("\u304A\u5BA2\u69D8\u540D\u307E\u305F\u306F\u4E88\u5B9A\u540D\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002");return}let c=h.analyzeCachedBooking?.(a,n);if(c?.conflicts?.length){let d=c.conflicts[0];ht(`\u540C\u3058\u62C5\u5F53\u8005\u306B ${d.startAt.slice(11,16)}\u301C${d.endAt.slice(11,16)} \u306E\u4E88\u7D04\u304C\u3042\u308A\u307E\u3059\u3002`);return}n?(Pn(e,n),h.updateEventOptimistic(n,a)):h.createEventOptimistic(a),I(`day/${s}`)}function hr(){return window.matchMedia?.("(display-mode: standalone)").matches||window.navigator.standalone===!0}function Gn(){let e=navigator.userAgent;return/iPad|iPhone|iPod/.test(e)&&!/CriOS|FxiOS|EdgiOS|OPiOS/.test(e)}function fr(){return M.isInstalled||hr()?"":M.installPrompt?"android":Gn()?"ios":""}function Gt(){w.querySelector(".pwa-install-banner")?.remove();let e=fr(),t=w.querySelector(".app-main");!e||!t||t.insertAdjacentHTML("afterbegin",`
    <section class="pwa-install-banner" aria-label="\u30A2\u30D7\u30EA\u3068\u3057\u3066\u8FFD\u52A0">
      <div><strong>${e==="android"?"\u30A2\u30D7\u30EA\u3068\u3057\u3066\u8FFD\u52A0":"\u30DB\u30FC\u30E0\u753B\u9762\u306B\u8FFD\u52A0"}</strong><span>\u30DB\u30FC\u30E0\u753B\u9762\u304B\u3089\u3059\u3050\u958B\u3051\u307E\u3059</span></div>
      <button class="pwa-install-banner__button" type="button" data-action="install-app">\u8FFD\u52A0</button>
    </section>
  `)}async function mr(){if(M.installPrompt){let e=M.installPrompt;M.installPrompt=null,await e.prompt(),await e.userChoice,Gt();return}Gn()&&ut&&!ut.open&&ut.showModal()}w.addEventListener("click",e=>{let t=e.target.closest("[data-action]");t&&lr(t).catch(n=>window.alert(n.message||"\u64CD\u4F5C\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002"))});w.addEventListener("submit",e=>{if(e.target.id==="bookingForm"){e.preventDefault();try{ur(e.target)}catch(t){ht(t.message||"\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002")}}});w.addEventListener("change",e=>{e.target.id==="bookingType"&&ke(),e.target.matches?.("[data-history-select]")&&Ee()});window.addEventListener("hashchange",mt);window.addEventListener("offline",Z);setInterval(()=>{document.hidden||Z()},1e3);setInterval(xe,12e4);window.addEventListener("online",()=>{Z(),h.syncNow?.(),h.syncHistoryDeletes?.(),h.refreshHistory?.().then(tt).catch(()=>{});let e=Ae(A());e&&h.refreshEvents(e.startDate,e.endDate).catch(()=>{})});document.addEventListener("visibilitychange",()=>{document.hidden||(h.syncNow?.(),tt())});window.addEventListener("focus",()=>{document.hidden||h.syncNow?.()});setInterval(()=>{!document.hidden&&h.outbox?.length&&h.syncNow?.()},6e4);window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),M.installPrompt=e,Gt()});window.addEventListener("appinstalled",()=>{M.installPrompt=null,M.isInstalled=!0,Gt()});ut?.addEventListener("click",e=>{e.target.closest("[data-pwa-dialog-close]")&&ut.close()});h.onSyncFailure?.(ar);h.onChange?.(()=>{tt(),ft()});window.addEventListener("online",ft);document.addEventListener("visibilitychange",ft);setInterval(ft,12e4);ft();"serviceWorker"in navigator&&window.location.protocol!=="file:"&&window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js"));async function gr(){st()||await Ln({required:!0}),window.location.hash?mt():I(`month/${_(new Date)}`,{replace:!0});let e=new Date,t=p(z(e,-3)),n=p(z(e,6));h.refreshEvents(t,n).catch(()=>{}),h.refreshHistory?.().then(tt).catch(()=>{}),h.syncHistoryDeletes?.(),h.syncNow?.()}gr().catch(e=>{w.innerHTML=ge(u(e.message||"\u30A2\u30D7\u30EA\u3092\u8D77\u52D5\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002"))});function pr(e,t=new Date){let n=K(e);return _(n)===_(t)?new Date(t.getFullYear(),t.getMonth(),t.getDate()):n}function yr(e,t=new Date){let n=String(e||"").match(/^#\/month\/(\d{4}-\d{2})/);return n?`#/week/${p(pr(n[1],t))}`:null}function br({root:e=document,now:t=()=>new Date}={}){e.addEventListener("click",n=>{if(!n.target.closest?.('[data-action="show-week"]'))return;let r=yr(window.location.hash,t());r&&(n.preventDefault(),n.stopPropagation(),window.location.hash=r)},!0)}typeof document<"u"&&br();var Fn=null;function wr(e){return{create:"\u4E88\u7D04\u5B8C\u4E86",update:"\u5909\u66F4\u5B8C\u4E86",delete:"\u524A\u9664\u5B8C\u4E86"}[e]||"\u5B8C\u4E86"}function vr(){if(document.getElementById("actionFeedbackStyles"))return;let e=document.createElement("style");e.id="actionFeedbackStyles",e.textContent=`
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
  `,document.head.appendChild(e)}function Sr(){let e=document.getElementById("actionFeedbackToast");return e||(vr(),e=document.createElement("div"),e.id="actionFeedbackToast",e.className="action-feedback",e.setAttribute("role","status"),e.setAttribute("aria-live","polite"),e.setAttribute("aria-atomic","true"),document.body.appendChild(e),e)}function Kn(e){let t=Sr();t.textContent=document.querySelector("[data-health]")?"\u7AEF\u672B\u306B\u4FDD\u5B58\u3057\u307E\u3057\u305F":wr(e),clearTimeout(Fn),requestAnimationFrame(()=>t.classList.add("is-visible")),Fn=setTimeout(()=>t.classList.remove("is-visible"),1100)}function Ir({root:e=document}={}){e.addEventListener("submit",t=>{let n=t.target.closest?.("#bookingForm");if(!n)return;let s=n.dataset.eventId?"update":"create";setTimeout(()=>{/^#\/day\//.test(window.location.hash)&&Kn(s)},0)}),e.addEventListener("click",t=>{t.target.closest?.('[data-action="delete-booking"]')&&setTimeout(()=>{/^#\/day\//.test(window.location.hash)&&Kn("delete")},0)})}typeof document<"u"&&Ir();
