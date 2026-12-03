# Go Winks

Go Winks is a mobile-first couples’ wellness boutique. The storefront includes category collections, product details, search, price and stock filters, sorting, a wishlist, a shopping bag, gift notes, offer codes, customer profiles, checkout and order history.

## Run on your own server

### Deploy from GitHub on Render

[Deploy Go Winks on Render](https://render.com/deploy?repo=https://github.com/neerajiitb/gowinks). Connect the GitHub account that owns the repository and review the recurring compute and disk charges before applying the Blueprint. It creates one Node.js 24 web service in Singapore with 512 MB of memory and a 1 GB persistent disk. Each push to `main` runs the store tests before Render starts the new version. SQLite lives at `/var/data/store.sqlite` across deploys.

Open the Render service URL and verify the catalogue and customer sign-in. A new service starts with its own database. Before switching the live domains, migrate any existing store records, verify customer and staff access, and configure the merchant credentials described below in Render's Environment settings. Add `gowinks.com` and `www.gowinks.com` under the service's Custom Domains and use the DNS records Render provides for that service.

### Run locally or with Docker

Use Node.js 24 or later. The self-hosted application uses the Node standard library, SQLite and browser-native JavaScript. It requires no npm dependencies.

```sh
cp .env.example .env
npm start
```

Open http://localhost:3000. For a container deployment, copy the environment file and run `docker compose up --build -d`. The compose configuration binds to loopback. Put an HTTPS reverse proxy in front, set `COOKIE_SECURE=1` and keep the database volume backed up. The service reads environment changes on startup. Run `npm test` to exercise authorization, catalogue changes, inventory, checkout, payment verification and fulfillment with simulated providers.

### Google and mobile customer sign-in

Both editions support Google sign-in and verified mobile sign-in through Supabase Auth. The first verified sign-in creates a customer profile. Returning customers should use the same sign-in method. Existing store accounts and staff access keep their original sign-in method and order history.

1. In a Supabase project dedicated to Go Winks, set the Auth Site URL to `https://www.gowinks.com`. Add the exact redirect URL `https://www.gowinks.com/?gw_auth=google` to Auth → URL Configuration. Add the equivalent URL separately for each development or staging origin you use.
2. For Google, create a Web OAuth client in Google Cloud. Register the callback URL displayed by Supabase (typically `https://<project-ref>.supabase.co/auth/v1/callback`). Enter the Google client ID and secret in the Supabase Google provider, enable it, and allow the intended audience in Google's consent settings.
3. For mobile, enable the Phone provider and configure an SMS sender in Supabase. Enable customer signups and set SMS rate limits. For development without delivery charges, use Supabase test phone numbers and fixed test codes in a separate test project. Live delivery depends on the SMS provider and may incur fees. Keep the production phone option disabled until delivery is approved and tested.
4. Set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` (the `sb_publishable_…` key) in the store environment. Enable each ready method individually with `GOWINKS_GOOGLE_AUTH=1` or `GOWINKS_PHONE_AUTH=1`. Use Sites runtime settings and redeploy for the hosted edition, or restart Node for self-hosting. Google and SMS provider secrets belong in Supabase.
5. Test in a signed-out browser from Account and from checkout. Verify that signing out and returning with the same provider restores the same profile. A matching email or editable profile phone never links an existing staff or customer account by itself.

## Run the boutique

Register the intended owner's local customer account. On the server, grant that specific account the administrator role after verifying its owner.

```sh
node --env-file-if-exists=.env scripts/staff.mjs owner@example.com admin
```

With Compose, use `docker compose exec store node scripts/staff.mjs owner@example.com admin`. Open **Store management** in the footer. Administrators can grant or revoke staff access using the ID in a customer's saved profile. Managers can maintain products, inventory, collection images, prices, campaigns, announcements, discounts, shipping thresholds, parcel dimensions, policies, messages and fulfillment. Storefront settings persist in SQLite. Stock is the total inventory allocated to a product, including units already reserved or sold.

The private Sites edition uses the platform's authenticated identity and D1. Its owner account has administration access through a server-side setting. `npm run build` emits a self-contained Worker in `dist/server/index.js` and the database migration in `dist/drizzle/`.

## Experiences and shoppable reels

Open **GoWinks Experience** from the storefront to browse activities, spots and stays. In **Store management → Experiences**, managers and admins can create and archive listings, edit city and mood filters, add photo and video URLs, and link an Instagram reel or a map. The four examples are previews with illustrative photography. For a real activity, set its price per couple, pass quantity and publication status. Stays and spots are discovery listings.

Customers can send a private invitation link through their own WhatsApp app and track responses in **My invitations**. A recipient signs in, unlocks the invitation with the intended phone number, and accepts or declines. For paid gifts, the recipient signs in with the email chosen by the purchaser. Paid activity passes appear in order history for staff redemption and do not enter the shipping workflow.

The homepage's **Watch & Shop** carousel appears after **Shop By Category**. Staff can assign the featured products, posters and videos, reorder them or remove them under **Store management → Reels**.

Open **After Dark · 18+** at the top of the storefront. The catalogue, bundled product films and checkout require an explicit adult self-declaration. Switching to **Normal mode** ends access. A visit expires after four hours. The three starter listings use illustrative product films and start with zero stock. Under **Store management → Products**, choose the shopping mode, set a poster and optional video URL, and update inventory. Place private self-hosted media under `public/images/after-dark/` for server-enforced access. External media URLs retain their provider’s access settings.

## Merchant setup

The catalogue, prices, quantities, food details, product specifications, policies and parcel dimensions are sample merchandising content. Confirm these details against actual stock before accepting payments.

**Razorpay.** Set `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` and `RAZORPAY_WEBHOOK_SECRET` on the server. Configure automatic payment capture and a `payment.captured` webhook at `/api/webhook` on the externally reachable store origin. A private Sites audience can block provider callbacks. Use a publicly reachable production deployment for live merchant webhooks. The checkout signs and verifies provider callbacks, confirms captured amount and currency against the stored order, and handles repeated capture events. Start with Razorpay test keys to validate the merchant configuration.

**Shiprocket.** Set `SHIPROCKET_EMAIL`, `SHIPROCKET_PASSWORD` and `SHIPROCKET_PICKUP` to a Shiprocket API user's credentials and the exact registered pickup location. Staff can book a paid order in **Store management → Orders** and retrieve the carrier status. Configure parcel sizes in **Storefront**. Complete carrier allocation, AWB and pickup scheduling in the Shiprocket merchant dashboard. Tracking appears in customer order history after staff refresh it.

Set Sites runtime values in the hosted environment and redeploy to apply changes. On self-hosting, keep them in an untracked environment file. The client receives only the publishable Razorpay key when checkout is available.

## Order lifecycle

The server calculates totals and reserves stock atomically before opening a provider order. Reusing the same checkout request returns the original order. Customers can resume an awaiting payment from order history. Confirm unresolved abandoned payments against the Razorpay dashboard before making stock adjustments. Paid orders can progress to shipment booked and delivered. Refunds, return labels, accounting and carrier pickup are handled in the respective merchant dashboards.

[Payment integration](https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/integration-steps/) · [Webhook validation](https://razorpay.com/docs/webhooks/validate-test/) · [Shiprocket API](https://apidocs.shiprocket.in/)

The locally bundled Quicksand, DM Sans, Mulish, Cormorant Garamond and Kalnia fonts are distributed with their SIL Open Font License files in public/fonts.

## Live activity and WhatsApp support

In **Store management → Activity**, managers and admins can set the visitor and order windows, enable regional counts, edit badge labels, set the paid-order threshold for hot sellers, and configure the WhatsApp number and prefilled message. Mark editorial favourites in **Products → Edit**.

The shop refreshes activity on entry, on returning to a visible tab and every 45 seconds while browsing. Refreshing the page counts the same browser once. Regional figures use the hosting platform’s coarse region when available and require three other browsers in that region. Normal and After Dark browsing counts are separate. Recent orders count orders placed within the configured window that have a confirmed payment. Hot-selling badges count distinct paid orders containing the product. WhatsApp is enabled after staff enter their international business number.

## Winks Connect

Open **Winks Connect** on the homepage to filter social events by city, date (India time) and intent. The three starter events are illustrative previews. Published free events support immediate reservations of up to four seats per account and event. Paid bookings use the existing Razorpay integration and appear on the guest list after payment is captured. Members can view their booking reference under **My tickets & profile** and cancel an unused free booking before the start time.

Use **Store management → Team** to grant the **Event manager** role to a registered account. In **Winks Connect → Event studio**, event managers create categories and manage their own events. Store managers and administrators can edit the full programme, rename shared categories and assign the organiser by saved account ID. Enter dates in India time, confirm the address, capacity and ticket price, then select **published** to open booking. The organiser’s **Host desk** shows confirmed tickets and check-ins for their assigned events and refreshes every 45 seconds.

Customers choose a Connect display name before booking or commenting. Profile comments are opt-in. Event hosts can moderate their event threads, and members can remove comments from their own public profiles.
