import test from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { readFile } from "node:fs/promises";
import { database } from "../server/db.mjs";
import { api } from "../server/api.mjs";
import { endOfTerm } from "../server/concierge.mjs";

function portal(t) {
  const env = { DB: database(":memory:"), ADMIN_USER_IDS: "staff", RAZORPAY_KEY_ID:"test", RAZORPAY_KEY_SECRET:"test", RAZORPAY_WEBHOOK_SECRET:"test" };
  const staff = {id:"staff",email:"staff@example.test"}, customer = {id:"customer",email:"couple@example.test"};
  const call = (path, user, data, headers={}) => api(new Request("https://shop.test/api/"+path,{
    method: data === undefined ? "GET" : "POST", headers,
    body: data === undefined ? undefined : JSON.stringify(data),
  }),env,user);
  t.after(()=>env.DB.native.close());
  return {call,staff,customer};
}

test("concierge checkout snapshots the plan, activates on capture and enforces itinerary limits", async t => {
  const {call,staff,customer}=portal(t);
  const store=await (await call("store")).json();
  assert.deepEqual(store.settings.plans.map(p=>[p.price,p.dates,p.surprises]),[[1500,2,0],[4000,5,0],[6000,12,3]]);
  assert.equal(store.settings.connectLive,false);
  const body={requestId:"concierge1",fulfillment:"membership",items:[{id:"plan-monthly",qty:1}],address:{name:"Priya",phone:"9800000000"},brief:{preferences:"Vegetarian dinners for two"}};
  const requests=t.mock.method(globalThis,"fetch",async(url,opts)=>{
    assert.equal(JSON.parse(opts.body).amount,150000);
    return Response.json({id:"order_concierge"});
  });
  const {order}=await (await call("checkout",customer,body)).json();
  assert.equal(order.membership.plan.dates,2);
  assert.equal(order.shipping,0);
  assert.equal(order.membership.starts,undefined);
  assert.equal((await (await call("checkout",customer,body)).json()).order.id,order.id);
  assert.equal(requests.mock.callCount(),1);
  const plans=store.settings.plans.map(p=>({...p,price:2000,dates:3}));
  assert.equal((await call("manage/settings",staff,{plans})).status,200);
  const entry={id:order.id,type:"date",day:new Date().toISOString().slice(0,10),name:"A garden walk"};
  assert.equal((await call("manage/plan-date",staff,entry)).status,409);
  const hook={event:"payment.captured",payload:{payment:{entity:{id:"pay_c",order_id:order.provider,amount:150000,currency:"INR",status:"captured"}}}};
  const signature=createHmac("sha256","test").update(JSON.stringify(hook)).digest("hex");
  assert.equal((await call("webhook",null,hook,{"x-razorpay-signature":signature})).status,200);
  assert.equal((await call("manage/plan-date",customer,entry)).status,403);
  assert.equal((await call("manage/plan-date",staff,entry)).status,200);
  assert.equal((await call("manage/plan-date",staff,{...entry,name:"Anniversary dinner"})).status,200);
  assert.equal((await call("manage/plan-date",staff,entry)).status,409);
  const [paid]=await (await call("orders",customer)).json();
  assert.equal(paid.membership.plan.price,1500);
  assert.equal(paid.membership.itinerary.length,2);
  assert.equal(paid.membership.ends,endOfTerm(paid.membership.starts,1));
  assert.equal(endOfTerm("2028-01-31T12:00:00Z",1),"2028-02-29T12:00:00.000Z");
});

test("staff uploads return image bytes and respect the After Dark audience",async t=>{
  const {call,staff,customer}=portal(t);
  const bytes=await readFile(new URL("../public/images/ncr/cover.webp",import.meta.url));
  const data={audience:"night",base64:bytes.toString("base64")};
  assert.equal((await call("manage/media",customer,data)).status,403);
  const result=await call("manage/media",staff,data);
  assert.equal(result.status,201);
  const {url}=await result.json();
  const path=url.slice("/api/".length);
  assert.equal((await call(path)).status,403);
  const {token}=await (await call("after-dark/access",null,{confirmed:true})).json();
  const asset=await call(path+"?access="+token);
  assert.equal(asset.headers.get("content-type"),"image/webp");
  assert.deepEqual(Buffer.from(await asset.arrayBuffer()),bytes);
  const dark=await (await call("after-dark/catalog",null,undefined,{"x-gw-after-dark":token})).json();
  assert.equal(dark.experiences.length,4);
  assert.ok(dark.experiences.every(p=>p.afterDark));
  assert.equal((await call("manage/settings",staff,{experienceCover:url})).status,400);
});
