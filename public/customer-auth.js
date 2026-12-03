// The provider SDK owns PKCE, token persistence and refresh. Load it only for customer sign-in.
let loading;
let authClient;
const returnKey = "gw.customer-return";

function storageKey(config) {
  return "gw.customer." + new URL(config.url).host;
}

async function client(config) {
  if (authClient) return authClient;
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "/vendor/supabase-2.120.0.js";
      script.onload = resolve;
      script.onerror = () => {
        script.remove();
        loading = null;
        reject(new Error("Sign-in could not load. Please try again."));
      };
      document.head.append(script);
    });
  }
  await loading;
  if (!authClient) {
    authClient = window.supabase.createClient(config.url, config.key, {
      auth: { flowType: "pkce", detectSessionInUrl: false, storageKey: storageKey(config) },
    }).auth;
  }
  return authClient;
}

function checked(result) {
  if (result.error) throw result.error;
  return result.data;
}

export async function customerToken() {
  if (!authClient) return "";
  const {session} = checked(await authClient.getSession());
  return session?.access_token || "";
}

export async function startGoogle(config, route) {
  const auth = await client(config);
  sessionStorage.setItem(returnKey, route || "/account");
  const redirect = new URL("/", location.origin);
  redirect.searchParams.set("gw_auth", "google");
  const {url} = checked(await auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: redirect.href, skipBrowserRedirect: true },
  }));
  window.top.location.href = url;
}

export async function restoreCustomer(config) {
  const url = new URL(location.href);
  if (url.searchParams.get("gw_auth") === "google") {
    const route = sessionStorage.getItem(returnKey);
    sessionStorage.removeItem(returnKey);
    history.replaceState(null, "", url.pathname + "#/account");
    if (!config?.google || !url.searchParams.get("code")) throw new Error("Google sign-in was cancelled or expired.");
    const auth = await client(config);
    checked(await auth.exchangeCodeForSession(url.searchParams.get("code")));
    return { signedIn: true, route: route?.startsWith("/") && !route.startsWith("//") ? route : "/account" };
  }
  if (!config || !localStorage.getItem(storageKey(config))) return null;
  await client(config);
  return await customerToken() ? { signedIn: true } : null;
}

export function normalizeMobile(value) {
  const number = value.trim().replace(/[\s()-]/g, "");
  if (/^[6-9]\d{9}$/.test(number)) return "+91" + number;
  if (/^\+[1-9]\d{7,14}$/.test(number)) return number;
  throw new Error("Enter a 10-digit Indian mobile number, or include your country code.");
}

export async function sendMobileCode(config, phone) {
  const auth = await client(config);
  checked(await auth.signInWithOtp({phone, options:{shouldCreateUser:true, channel:"sms"}}));
}

export async function verifyMobileCode(config, phone, token) {
  const auth = await client(config);
  checked(await auth.verifyOtp({phone, token, type:"sms"}));
}

export async function signOutCustomer() {
  if (authClient) checked(await authClient.signOut({scope:"local"}));
}
