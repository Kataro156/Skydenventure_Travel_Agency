# Skydenventures Travel website

A travel agency site with a public page (offers, discounts, packages, vlog) and a moderator dashboard
where moderators manage everything guests see.

## How to run

Open `index.html` in a browser. No install or server is needed.

To make a single-file copy for sharing or quick hosting:

```
python3 tools/build.py      # creates dist/skydenventures.html
```

## Folder structure

```
skydenventures/
├── index.html              Page structure (HTML only)
├── assets/
│   └── images/logo.png
├── ui/                     Everything the visitor sees and uses
│   ├── css/
│   │   ├── tokens.css      Brand colors, light and dark themes
│   │   ├── base.css        Reset, typography, motion preferences
│   │   ├── components.css  Buttons, forms, dialogs, toast
│   │   ├── header.css      Header and menu
│   │   ├── hero.css        Hero slider
│   │   ├── sections.css    Offers, discounts, packages, vlog, footer
│   │   ├── auth.css        Sign-in and sign-up screens
│   │   └── admin.css       Moderator dashboard
│   └── js/
│       ├── dom.js          Element shortcuts
│       ├── helpers.js      Formatting, toasts, image resizing
│       ├── theme.js        Light and dark mode
│       ├── art.js          Placeholder artwork
│       ├── site.js         Public page sections
│       ├── hero.js         Hero slider
│       ├── navigation.js   Menu and screen switching
│       ├── inquiry.js      Inquiry form
│       ├── auth.js         Sign-in and sign-up screens
│       ├── admin.js        Moderator dashboard
│       └── main.js         Starts the app
├── backend/                Data and accounts (no screens)
│   ├── storage.js          Saving and loading
│   ├── seed.js             Sample content
│   ├── content.service.js  Offers, discounts, packages, vlog, hero slides
│   └── auth.service.js     Accounts, passwords, sessions
└── tools/build.py          Builds the single-file copy in dist/
```

Scripts are loaded in the order listed at the bottom of `index.html`. Backend files come first because the UI depends on them.

## About the backend

The backend currently runs inside the browser and saves to `localStorage`, so data stays on one device and passwords
are only scrambled, not secure. It is a stand-in for a real server. To go live, replace `backend/storage.js`,
`backend/content.service.js` and `backend/auth.service.js` with calls to a real service (for example Supabase) and keep
the `ui/` files as they are.

## Test account

Moderator: `mod@skydenventures.com` / `Sky2026!`. Remove it before going live.
