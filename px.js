/* GetSkyReady Meta pixel. Sends page and payment steps only: no names, phone numbers, emails or interview links. Not used in the interview room. */
(()=>{const ID='1201683582301027';let off;
try{if(/[?&]team\b/.test(location.search))localStorage.setItem('gsteam','1');off=localStorage.getItem('gsteam')}catch(_){}
if(off||navigator.globalPrivacyControl||/interview|student/.test(location.pathname))return;
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('set','autoConfig',false,ID);fbq('init',ID);fbq('track','PageView');
window.gspx=(name,value,order)=>{try{fbq('track',name,{value,currency:'INR',content_name:'Cabin crew interview practice',content_type:'product',content_ids:['interview-kit']},order?{eventID:order}:undefined)}catch(_){}};
const p=location.pathname.split('/').pop().replace(/\.html$/,'');
if(p==='checkout')gspx('InitiateCheckout',499);else if(p!=='guide')gspx('ViewContent',499);
})();
