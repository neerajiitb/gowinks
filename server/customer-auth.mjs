// Only a publishable key can enter the browser configuration.
export function customerAuthConfig(env) {
  const key = env.SUPABASE_PUBLISHABLE_KEY || "";
  const google = env.GOWINKS_GOOGLE_AUTH === "1";
  const phone = env.GOWINKS_PHONE_AUTH === "1";
  if ((!google && !phone) || !/^sb_publishable_[A-Za-z0-9_-]+$/.test(key)) return null;
  try {
    const url = new URL(env.SUPABASE_URL);
    if (url.protocol !== "https:" || url.origin + "/" !== url.href) return null;
    return { url: url.origin, key, google, phone };
  } catch {
    return null;
  }
}

function authError(status, message) {
  return Object.assign(new Error(message), { status });
}

export async function resolveCustomer(req, env, existing) {
  const token = req.headers.get("x-gw-customer-token");
  if (existing || !token) return existing;
  const config = customerAuthConfig(env);
  if (!config || token.length > 8192) throw authError(401, "Please sign in again.");
  let response;
  try {
    response = await fetch(config.url + "/auth/v1/user", {
      headers: { apikey: config.key, authorization: "Bearer " + token },
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    throw authError(503, "Account verification is temporarily unavailable.");
  }
  if (!response.ok) {
    if ([401,403].includes(response.status)) throw authError(401, "Please sign in again.");
    throw authError(503, "Account verification is temporarily unavailable.");
  }
  const user = await response.json();
  const google = config.google && user.email_confirmed_at && user.email &&
    user.app_metadata?.providers?.includes("google");
  const phone = config.phone && user.phone_confirmed_at && /^\+?[1-9]\d{7,14}$/.test(user.phone);
  if (user.is_anonymous || !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(user.id) || !(google || phone))
    throw authError(403, "Sign in with an enabled, verified Google account or mobile number.");
  return {
    id: "sb-" + user.id, customerProvider: true,
    email: user.email_confirmed_at ? String(user.email || "").toLowerCase() : "",
    loginPhone: phone ? "+" + user.phone.replace(/^\+/, "") : "",
    name: String(user.user_metadata?.full_name || "").slice(0,100),
  };
}
