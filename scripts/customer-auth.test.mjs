import test from "node:test";
import assert from "node:assert/strict";
import { api } from "../server/api.mjs";
import { customerAuthConfig } from "../server/customer-auth.mjs";
import { database } from "../server/db.mjs";
import { normalizeMobile } from "../public/customer-auth.js";

const enabled = { SUPABASE_URL: "https://auth.example.test", SUPABASE_PUBLISHABLE_KEY: "sb_publishable_test", GOWINKS_GOOGLE_AUTH:"1", GOWINKS_PHONE_AUTH:"1" };
const subject = "69efca5e-4bb6-4eaa-a7e4-4df963aedb00";

test("customer methods require explicit opt-in and a publishable key", () => {
  assert.equal(customerAuthConfig({}), null);
  for (const key of ["sb_secret_test","some-service-role-jwt",""]) {
    assert.equal(customerAuthConfig({...enabled, SUPABASE_PUBLISHABLE_KEY:key}), null);
  }
  assert.equal(customerAuthConfig({...enabled, SUPABASE_URL:"http://auth.example.test"}), null);
  assert.equal(customerAuthConfig({...enabled, GOWINKS_PHONE_AUTH:"0"}).phone, false);
  assert.equal(normalizeMobile("98765 43210"), "+919876543210");
  assert.equal(normalizeMobile("+44 7700 900123"), "+447700900123");
  assert.throws(() => normalizeMobile("1234"));
});

test("verified provider identity creates one isolated customer profile and preserves platform sign-in", async t => {
  const db = database(":memory:");
  const env = {...enabled, DB:db, HOSTED:true, HOSTED_ADMIN_EMAIL:"owner@example.test"};
  const call = (path, method="GET", existing=null) => api(new Request("https://store.test/api/"+path,{
    method, headers:{"x-gw-customer-token":"provider-access-token"},
    ...(method==="POST" ? {body:"{}"} : {}),
  }),env,existing);
  let identity = {id:subject, email:"owner@example.test", email_confirmed_at:"verified",
    app_metadata:{providers:["google"]}, user_metadata:{role:"admin",full_name:"Customer"}};
  let status = 200;
  const check = t.mock.method(globalThis,"fetch", async (url,opts) => {
    assert.equal(url,"https://auth.example.test/auth/v1/user");
    assert.equal(opts.headers.authorization,"Bearer provider-access-token");
    assert.equal(opts.headers.apikey, enabled.SUPABASE_PUBLISHABLE_KEY);
    return Response.json(identity,{status});
  });
  for (let i=0;i<2;i++) assert.equal((await call("customer-auth/complete","POST")).status,200);
  assert.equal(db.native.prepare("SELECT COUNT(*) AS n FROM profiles").get().n,1);
  const store = await (await call("store")).json();
  assert.equal(store.user.id,"sb-"+subject);
  assert.equal(store.user.role,"customer");
  assert.equal(store.customerSession,true);
  assert.equal((await call("manage")).status,403);
  const before=check.mock.callCount();
  const platform = await (await call("store","GET",{id:"original-owner",email:env.HOSTED_ADMIN_EMAIL})).json();
  assert.equal(platform.user.role,"admin");
  assert.equal(platform.customerSession,false);
  assert.equal(check.mock.callCount(),before);
  identity = {id:subject,phone:"919876543210",phone_confirmed_at:"verified",email:"",app_metadata:{providers:["phone"]}};
  const mobile = await (await call("store")).json();
  assert.equal(mobile.user.id,store.user.id);
  assert.equal(mobile.user.email,"");
  identity.phone_confirmed_at=null;
  assert.equal((await call("store")).status,403);
  status=401;
  assert.equal((await call("store")).status,401);
  status=503;
  assert.equal((await call("store")).status,503);
});
