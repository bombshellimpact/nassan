# Nassan's Place website

Static HTML/CSS, nine pages, one stylesheet. No build step. One small script (main.js) adds scroll-in effects; the site works without it.

## Deploy to Vercel
1. Push this folder to a GitHub repo with index.html at the root.
2. In Vercel: Add New > Project > import the repo. Framework preset: Other. Leave build command and output directory empty.
3. Deploy, then add the domain under Project > Settings > Domains.

## Before launch
- Photos: replace each `.photo` placeholder div with an `<img>`.
- Logo: images/logo.png is only 190px wide. Swap in a larger file (same name) if the client has one.
- Impact stats on the homepage read TBD. Use confirmed figures only.
- Testimonial, Nadine's story, sponsor tier benefits and resource guides are placeholders.
- Forms (newsletter, volunteer, contact) have `action="#"`. Point them at GoHighLevel.
- Donate buttons go to donate.html, which links to the organisation's PayPal donate button (taken from nassansplace.org/donate). Confirm the PayPal link with the client.
- Event dates marked TBA, the program list, and the EIN in the footer need confirming with the client.
