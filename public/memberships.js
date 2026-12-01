const occasions = {birthday:"Your birthday", partnerBirthday:"Partner’s birthday", anniversary:"Anniversary"};
export function planOrderInfo(order, esc) {
  const m = order.membership;
  if (!m) return "";
  return `<div class="plan-summary"><strong>${esc(m.plan.name)} date concierge</strong>
    <p>${m.plan.dates} planned dates${m.plan.surprises ? " · "+m.plan.surprises+" surprises" : ""}</p>
    ${m.ends ? `<p>${Date.now() > Date.parse(m.ends) ? "Term ended" : "Valid until"} ${esc(new Date(m.ends).toLocaleDateString("en-IN"))}</p>` : ""}
    <p>Preferences · ${esc(m.preferences)}</p>
    ${Object.entries(m.occasions).map(([k,v])=> '<p>'+esc(occasions[k])+' · '+esc(v)+'</p>').join("")}
    ${m.itinerary.map(i=>'<p>'+esc(i.day)+' · '+esc(i.name)+' ('+esc(i.type)+')</p>').join("")}</div>`;
}
export function plansPage(main,id,{state,fmt,esc,field,api,login,launchPayment}) {
  const plans = (state.settings.plans || []).filter(p=>p.active);
  const selected = plans.find(p=>p.id===id);
  const benefits = p => `${p.dates} dates planned for two${p.surprises ? ' + '+p.surprises+' occasion surprises' : ''}`;
  const returnLink = '<a class="text-link" href="#/experiences">Winks Experience</a>';
  main.innerHTML = `<section class="xp-shell concierge-page">${returnLink}<p class="garden-label">Delhi NCR · Date concierge</p>
    <h1>Dates, planned for you.</h1><p>Tell us what the two of you love. Our team finds the spots and helps organise each date. The fee covers planning for one term. Venue bills and tickets are confirmed separately.</p>
    <div class="plan-grid">${plans.map(p=>`<article class="plan-card"><h2>${esc(p.name)}</h2><strong>${fmt(p.price)}</strong><p>${benefits(p)}</p>${p.surprises ? '<p>For your birthday, your partner’s birthday and your anniversary.</p>' : ''}<a class="btn" href="#/plans/${esc(p.id)}">${p.id===id?"Selected":"Choose "+esc(p.name.toLowerCase())}</a></article>`).join("") || "<p>Memberships are currently unavailable.</p>"}</div><div data-enrol></div></section>`;
  if (!selected) return;
  const box = main.querySelector("[data-enrol]");
  if (!state.user) {
    box.innerHTML = '<p>Sign in to save your preferences and join the '+esc(selected.name.toLowerCase())+' plan.</p><button class="btn">Sign in</button>';
    box.querySelector("button").onclick=login;
  } else {
    box.innerHTML = `<form class="stack plan-form"><h2>Your ${esc(selected.name.toLowerCase())} plan</h2>
      ${field("name","Your name",state.user.name,"required maxlength=85")}${field("phone","10-digit mobile",state.user.phone,'type=tel required pattern="[0-9]{10}" maxlength=10')}
      <label>What would you enjoy together?<textarea name="preferences" required maxlength="600" placeholder="Your area, favourite activities, budget and dates that work"></textarea></label>
      ${selected.surprises ? '<fieldset><legend>Special dates (optional)</legend><p>Enter month and day, for example 02-14.</p>'+Object.entries(occasions).map(([k,label])=>field(k,label,"",'placeholder="MM-DD" pattern="[0-1][0-9]-[0-3][0-9]" maxlength=5')).join("")+'</fieldset>' : ""}
      <p>One payment for ${selected.months} month${selected.months===1?"":"s"}. You choose whether to renew.</p>
      ${state.paymentsReady?"":'<p>Online payments are awaiting activation. Send your preferences to the planning team for follow-up.</p>'}
      <button class="btn">${state.paymentsReady?"Pay "+fmt(selected.price):"Request a callback"}</button><p class="feedback" role="status"></p></form>`;
    const form=box.querySelector("form");
    form.onsubmit=async event=>{
      event.preventDefault();
      const data=Object.fromEntries(new FormData(form)), button=form.querySelector("button"), feedback=form.querySelector(".feedback");
      button.disabled=true;
      try {
        if (!state.paymentsReady) {
          await api("/api/contact",{message:[selected.name+" concierge enquiry",data.name,data.phone,data.preferences,...Object.entries(occasions).filter(([k])=>data[k]).map(([k,name])=>name+" "+data[k])].join(" · ").slice(0,2000)});
          feedback.textContent="Your preferences have been sent. The team will contact you before any payment."; return;
        }
        const payload={fulfillment:"membership",items:[{id:"plan-"+id,qty:1}],address:{name:data.name,phone:data.phone},brief:data};
        const signature=JSON.stringify([state.user.id,payload]);
        let previous=JSON.parse(sessionStorage.getItem("gw.conciergeCheckout")||"null");
        if (!previous || previous.signature!==signature) {previous={signature,id:crypto.randomUUID()};sessionStorage.setItem("gw.conciergeCheckout",JSON.stringify(previous));}
        const result=await api("/api/checkout",{...payload,requestId:previous.id});
        await launchPayment(result.order,result.key);
      } catch(err){feedback.textContent=err.message;}
      finally {if(state.paymentsReady || !feedback.textContent.startsWith("Your preferences")) button.disabled=false;}
    };
  }
  box.scrollIntoView({block:"nearest"});
}
