# 29th Media website (React)

React + Vite version of the 29th Media site. Six pages, one component and one CSS file each.

## 1. What you need installed

| Tool | Version | Check |
|---|---|---|
| Node.js | 18.18 or newer (20 LTS recommended) | `node -v` |
| npm | comes with Node | `npm -v` |

Download Node from https://nodejs.org if you don't have it.

## 2. Install

```bash
npm install
```

That installs everything below from `package.json`. To install them one by one instead:

```bash
# runtime
npm install react@18 react-dom@18 react-router-dom@6

# build tooling (dev only)
npm install -D vite@5 @vitejs/plugin-react@4
```

| Package | Type | Used for |
|---|---|---|
| react, react-dom | dependency | UI |
| react-router-dom | dependency | Pages and navigation (/about, /blog, ...) |
| vite | devDependency | Dev server and production build |
| @vitejs/plugin-react | devDependency | JSX support and fast refresh |

No UI library, no CSS framework, no icon package. Fonts load from Google Fonts via `index.html`.

## 3. Run

```bash
npm run dev       # http://localhost:5173
npm run build     # outputs dist/
npm run preview   # serve the built site locally
```

## 4. Structure

```
src/
  main.jsx, App.jsx          router + scroll handling
  components/                Navbar, Footer, Reveal, CountUp (+ css)
  hooks/                     useInView, usePageTitle
  pages/
    Home.jsx / Home.css      (sections in pages/home/)
    About.jsx / About.css
    Expertise.jsx / .css
    Faq.jsx / .css
    Blog.jsx / .css
    Contact.jsx / .css
  data/                      editable content: posts.js, faqs.jsx, expertise.js, testimonials.js
  styles/global.css          colours (--accent orange), base styles, buttons
public/                      logo.png, favicon.png, _redirects
```

Brand colour is `--accent` in `src/styles/global.css`.

## 5. Deploying

It's a single-page app, so the host must send every URL to `index.html`.
`public/_redirects` handles this on Netlify. On other hosts add the equivalent rewrite
(Vercel: `{"rewrites":[{"source":"/(.*)","destination":"/"}]}` in `vercel.json`).
Upload the `dist/` folder after `npm run build`.

## 6. Things to replace before launch

- `hello@29thmedia.com` is the contact email published on the existing site.
- Contact form: `sendMessage()` in `src/pages/Contact.jsx` only logs to the console. Wire it to your backend, Formspree or EmailJS.
- Newsletter form in `Footer.jsx` shows a thank-you but doesn't save anything.
- Blog posts in `src/data/posts.js` are sample content. Review generated copy and verify package prices against the current published offer before launch.
- Blog and home images load from Unsplash. Swap for your own.
- The footer credit line comes from the footer template.
"# 29th-Mediaa" 
