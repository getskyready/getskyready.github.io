/* the 1,500 coaching payment, one tap: her details come from the order she already paid. The server sets the price. */
window.gscoach=(()=>{const API='https://avdfngxmwvplhxefgaqo.supabase.co/functions/v1/pay',wait=t=>new Promise(r=>setTimeout(r,t));let busy=false;
const box={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(_){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}}};
const call=async b=>{let r;try{r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)})}catch(_){throw Error('No connection. Check your internet and try again.')}const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(Error(j.error||'Something went wrong. Please try again.'),{status:r.status});return j};
const lib=()=>window.Razorpay?Promise.resolve():new Promise((r,j)=>{const e=document.createElement('script');e.src='https://checkout.razorpay.com/v1/checkout.js';e.onload=r;e.onerror=()=>j(Error('The payment window could not load. You have not been charged. Check your internet and try again.'));document.head.append(e)});
const check=async(o,n)=>{for(let i=0;i<n;i++){try{if((await call({action:'check',order:o.order,claim:o.claim})).code)return true}catch(e){if(e.status===404)return false}await wait(i<5?2000:4000)}return false};
const key=c=>'gscoach'+c.slice(-8);
const buy=async(code,btn,say,done)=>{if(busy)return;busy=true;const BT=btn.textContent,hold=t=>{btn.disabled=!!t;btn.textContent=t||BT;if(!t)busy=false},fin=()=>{box.set(key(code),{done:true});hold();done()};say('');hold('Opening payment');
 try{const claim=[...crypto.getRandomValues(new Uint8Array(32))].map(b=>b.toString(16).padStart(2,'0')).join(''),[j]=await Promise.all([call({action:'coach',code,claim}),lib()]);if(j.done)return fin();
  const o={order:j.order,claim,at:Date.now()},me=box.get('gsme')||{};box.set(key(code),o);let paid=false;
  new Razorpay({key:j.key,order_id:j.order,amount:j.amount,currency:'INR',name:'GetSkyReady',description:'30 days of coaching',image:'https://getskyready.com/icon-512.png',prefill:me.code===code.slice(-8)?{name:me.name,email:me.email,contact:'+91'+me.phone}:{},theme:{color:'#1f49e0'},
   handler:async r=>{paid=true;hold('Confirming your payment');say('Payment received. Please keep this page open.');let ok=false;
    for(let i=0;i<3&&!ok;i++){try{ok=!!(await call({action:'confirm',order:j.order,payment:r.razorpay_payment_id,signature:r.razorpay_signature})).code}catch(e){if(e.status===400)break}if(!ok)await wait(1500)}
    if(ok||await check(o,20))return fin();btn.textContent='Payment being confirmed';say('Your bank is still confirming the payment. Please don’t pay again. We’ll email you as soon as it’s done.')},
   modal:{ondismiss:async()=>{if(paid)return;hold('Checking your payment');if(await check(o,2))return fin();hold();say('The payment was not completed. If money left your account, don’t pay again: wait a few minutes and reopen this page.')}}}).open();hold('Waiting for payment')}
 catch(e){hold();say(e.status===500?'We could not open the payment. You have not been charged. Please try again.':e.message)}};
/* she paid in her UPI app and came back to a reloaded page */
const back=async code=>{const o=box.get(key(code));if(!o||o.done||Date.now()-o.at>864e5)return false;if(await check(o,1)){box.set(key(code),{done:true});return true}return false};
return{buy,back}})();
