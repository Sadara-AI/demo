# Sadara Studio — demo site

A static preview of two things, with no backend of any kind:

- `/` — the SEO landing page (a single self-contained HTML file).
- `/app/` — the Sadara Studio app screens, running on sample data: overview, new session (generation),
  products, my images, store identity, plan and credits, settings. Opening the app drops you straight in;
  there is no sign-in, no session check and no network call.

Every number, product, session and user in the app is made up. Nothing here talks to Supabase, and no
API key is included. The demo badge in the corner marks it as a preview.

The app is built from the studio source (`Sadara-AI/Sadara-AI.github.io`) with `public/cloud.js` replaced by
a static stand-in, the sign-in screens routed to the overview, and the media paths rebased for this
subfolder. Build: `VITE_BASE=/demo/ npx vite build`, then the demo postbuild script.

Published with GitHub Pages from this repository.
