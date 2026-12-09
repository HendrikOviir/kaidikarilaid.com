/* Event funnel tracking (09.12): ?e=<event code> on the pitch link.
   ViewContent + PostHog pageview on load; InitiateCheckout + PostHog checkout_click on Stripe buttons;
   client_reference_id=e<code> on every Stripe link so purchases carry the event. */
(function(){
  var q=new URLSearchParams(location.search), e=q.get("e");
  try{ if(e){sessionStorage.setItem("evt_e",e)} else {e=sessionStorage.getItem("evt_e")} }catch(_){}
  var page=location.pathname.split("/").filter(Boolean)[0]||"root";
  var ref=(e?"e"+e:"p-"+page).replace(/[^A-Za-z0-9_-]/g,"");
  var h=location.hostname, local=(h==="localhost"||h==="127.0.0.1"||/\.local$/.test(h)||/^192\.168\./.test(h));
  var px=window.px||function(){try{window.fbq&&fbq.apply(null,arguments)}catch(_){}};
  /* PostHog (EU) */
  if(!local&&!window.posthog){
    !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once unregister identify reset get_distinct_id people.set people.set_once".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
    posthog.init("phc_nYeFET3DW6aNxjxe8SU9pGXSGdHgKDZSk2PjH43KQELD",{api_host:"https://eu.i.posthog.com",autocapture:false,capture_pageview:false,persistence:"localStorage"});
  }
  var ph=function(n,p){try{window.posthog&&posthog.capture(n,p)}catch(_){}};
  var props={e:e||"",page:page,ref:ref};
  try{window.posthog&&posthog.register(props)}catch(_){}
  ph("$pageview",props);
  px("track","ViewContent",{content_name:page,content_category:ref});
  function tag(a){
    try{var u=new URL(a.href); if(u.searchParams.get("client_reference_id")!==ref){u.searchParams.set("client_reference_id",ref); a.href=u.toString()}}catch(_){}
  }
  function all(){document.querySelectorAll('a[href*="buy.stripe.com"]').forEach(tag)}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",all);else all();
  setTimeout(all,1500);
  document.addEventListener("click",function(ev){
    var a=ev.target.closest&&ev.target.closest('a[href*="buy.stripe.com"]'); if(!a)return;
    tag(a);
    var offer=a.href.split("/").pop().split("?")[0], label=(a.textContent||"").trim().slice(0,60);
    px("track","InitiateCheckout",{content_name:page,content_ids:[offer],content_category:ref});
    ph("checkout_click",{e:e||"",page:page,ref:ref,offer:offer,label:label});
  },true);
  window.__evt={e:e,ref:ref,page:page};
})();
