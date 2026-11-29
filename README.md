# CLOFEAR STUDIO — recovered frontend package

This package reconstructs the frontend entry point using the recovered Emergent webpack bundle, stylesheet, font files, and original image assets.

## Deploy
Upload the contents of this folder to a static host (Netlify supports `_redirects`; Vercel supports `vercel.json`). The site needs SPA fallback routing because it uses client-side routes.

## Important recovery limits
- This is a recovered compiled frontend bundle, not the original editable source repository.
- No backend/API source, database, environment variables, or original build configuration were supplied.
- The browser bundle was produced by a development webpack build. Its development-server startup calls were removed for static hosting; this has not yet been verified in a live browser deployment.
- The bundle references original image path `/assets/portfolio/gallery-tee.jpg`, but that file was not present in the uploaded ZIP. Add that original image to `assets/portfolio/` when recovered.
- External Unsplash image URLs already embedded in the original bundle are retained unchanged.
- Local font files supplied by the user are included. The stylesheet's original Google Fonts import is retained as a fallback.

## Main files
- `index.html` — page entry point
- `bundle.js` — recovered compiled React application
- `assets/main.css` — original compiled stylesheet
- `assets/` — recovered logos, portfolio images, and fonts


## Enquiries, SEO and analytics
See `SETUP-NEXT-STEPS.md` for Vercel environment variables, Resend domain verification, Google Analytics 4 setup, and Search Console steps. The enquiry endpoint is `api/enquiries.js`.
