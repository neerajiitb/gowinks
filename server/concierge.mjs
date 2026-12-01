export const defaultPlans = [
  { id: "monthly", name: "Monthly", months: 1, price: 1500, dates: 2, surprises: 0, active: true },
  { id: "quarterly", name: "Quarterly", months: 3, price: 4000, dates: 5, surprises: 0, active: true },
  { id: "yearly", name: "Yearly", months: 12, price: 6000, dates: 12, surprises: 3, active: true },
];
export function validatePlans(plans) {
  const invalid = () => { throw Object.assign(new Error("Check the three plans, prices and included dates."), {status:400}); };
  if (!Array.isArray(plans) || plans.length !== defaultPlans.length) invalid();
  return defaultPlans.map(base => {
    const p = plans.find(item => item?.id === base.id);
    if (!p || !Number.isInteger(p.price) || p.price < 1 || p.price > 1000000 ||
        !Number.isInteger(p.dates) || p.dates < 1 || p.dates > 100 ||
        !Number.isInteger(p.surprises) || p.surprises < 0 || p.surprises > 3 ||
        typeof p.active !== "boolean") invalid();
    return {...base, price:p.price, dates:p.dates, surprises:p.surprises, active:p.active};
  });
}
export function membershipBrief(plan, form) {
  const clean = (v, max) => String(v || "").trim().slice(0,max);
  const preferences = clean(form?.preferences,600);
  if (!preferences) throw Object.assign(new Error("Tell us a little about the dates you enjoy."),{status:400});
  const occasions = {};
  if (plan.surprises) for (const key of ["birthday","partnerBirthday","anniversary"]) {
    const date = form?.[key];
    if (!date) continue;
    if (!/^\d{2}-\d{2}$/.test(date) || new Date("2000-"+date+"T12:00Z").toJSON()?.slice(5,10) !== date)
      throw Object.assign(new Error("Choose a valid month and day for each occasion."),{status:400});
    occasions[key] = date;
  }
  return {plan: {...plan}, preferences, occasions, itinerary: []};
}
export function endOfTerm(start, months) {
  const end = new Date(start), day = end.getUTCDate();
  end.setUTCDate(1); end.setUTCMonth(end.getUTCMonth()+months+1,0);
  end.setUTCDate(Math.min(day,end.getUTCDate()));
  return end.toISOString();
}
