# CLOFEAR STUDIO — enquiry, SEO and analytics setup

## Included in this package
- Enquiry form now posts to `/api/enquiries` (the old Emergent preview API reference is removed).
- Vercel serverless function sends the enquiry using Resend.
- Email recipient defaults to the environment variable `ENQUIRY_TO_EMAIL`; set it to `clofear@gmail.com`.
- SEO description, canonical URL, Open Graph/Twitter metadata, favicon, `robots.txt` and `sitemap.xml` are included for https://clofear.online.
- GA4 tag is present as a placeholder. Replace `G-XXXXXXXXXX` in `index.html` with your real GA4 Measurement ID before deployment. The form success event is named `generate_lead`.

## Vercel environment variables
In Vercel → Project → Settings → Environment Variables, add these for Production (and Preview if desired):
- `RESEND_API_KEY` = your Resend API key (keep secret; never put it in frontend code)
- `ENQUIRY_TO_EMAIL` = `clofear@gmail.com`
- `ENQUIRY_FROM_EMAIL` = a sender address on a domain verified in Resend, e.g. `CLOFEAR STUDIO <enquiries@clofear.online>`

## Resend domain verification
1. Create/sign in to Resend and add `clofear.online` under Domains.
2. Add the DNS records Resend displays at your domain registrar/DNS host. Copy them exactly; do not guess values.
3. Wait until Resend marks the domain verified.
4. Set `ENQUIRY_FROM_EMAIL` to an address on that verified domain. The inbox does not need to exist if it is only the sending identity; replies go to the client's email via Reply-To.
5. Redeploy after adding/changing Vercel environment variables.

## Google Analytics 4
1. Create a GA4 property and a Web data stream for `https://clofear.online`.
2. Copy the Measurement ID (format `G-XXXXXXXXXX`).
3. Replace both occurrences of `G-XXXXXXXXXX` in `index.html`.
4. Commit and push; Vercel will redeploy. Verify visits and `generate_lead` in GA4 Realtime/DebugView.

## Google Search Console
1. Add the domain property `clofear.online` in Google Search Console.
2. Verify ownership using the DNS TXT record Google provides.
3. Submit `https://clofear.online/sitemap.xml`.

## Important
- The recovered frontend is compiled, not the original editable source. This package makes a targeted string-level change to the existing bundle and adds a Vercel API route without redesigning the site.
- Test the form only after Resend is verified and all three Vercel environment variables are set. Check Vercel Function Logs and the recipient inbox.
- Do not publish `RESEND_API_KEY` in GitHub or any client-side file.
