# Personal Journey — GitHub Pages starter

A responsive personal archive website with:
- Light / dark theme toggle (saved in the browser).
- English, Indonesian, and Japanese language switch.
- Responsive layout for desktop, tablet, and mobile.
- Content cards for text, images, external links, embedded websites, and a built-in calculator.
- No build tools, database, or backend required.

## 1. Preview locally

Open `index.html` in a browser. For a more reliable local preview, run a simple static server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## 2. Change your identity and introduction

Open `content.js`:
- Change `SITE.name`.
- Edit the `SITE.hero` translations for `en`, `id`, and `ja`.

## 3. Add new content

Add another object inside the `JOURNEY` array in `content.js`. Keep commas between objects.

### Text entry

```js
{
  type: "text",
  date: "2027",
  category: "CAREER",
  title: {
    en: "A new milestone",
    id: "Pencapaian baru",
    ja: "新しい節目"
  },
  body: {
    en: "Write your story here.",
    id: "Tulis cerita Anda di sini.",
    ja: "ここにストーリーを書きます。"
  }
}
```

### Image entry

Put the image in `assets/`, then use its relative path:

```js
{
  type: "image",
  date: "2027",
  category: "TRAVEL",
  image: "assets/my-trip.jpg",
  alt: { en: "Mountain view", id: "Pemandangan gunung", ja: "山の景色" },
  title: { en: "Somewhere new", id: "Tempat baru", ja: "新しい場所" },
  body: { en: "A short caption.", id: "Keterangan singkat.", ja: "短い説明。" }
}
```

### External website / project link

```js
{
  type: "link",
  date: "PROJECT / 02",
  category: "PROJECT",
  title: { en: "My portfolio", id: "Portofolio saya", ja: "ポートフォリオ" },
  body: { en: "A short description.", id: "Deskripsi singkat.", ja: "短い説明。" },
  url: "https://example.com",
  linkLabel: { en: "VISIT WEBSITE", id: "BUKA WEBSITE", ja: "サイトを見る" }
}
```

### Embed a mini website

```js
{
  type: "embed",
  date: "2027",
  category: "MINI APP",
  title: { en: "My digital tool", id: "Tools digital saya", ja: "デジタルツール" },
  body: { en: "Use the tool below.", id: "Gunakan tools di bawah.", ja: "下のツールを使ってください。" },
  url: "https://your-site.example"
}
```

**Important:** The external website must permit iframe embedding. Many sites (including some banking, social media, and security-sensitive websites) block it. If it does not load, use `type: "link"` to open it in a new tab instead. Only embed websites you trust.

### Calculator

The starter includes a working calculator as an example. Add another item with `type: "calculator"` if you want another calculator card.

## 4. Publish with GitHub Pages

1. Create a new repository on GitHub, for example `my-personal-journey`.
2. Upload all files and folders from this project. Keep `index.html`, `styles.css`, `app.js`, and `content.js` in the repository root.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for deployment. Your site will be available at `https://YOUR-USERNAME.github.io/my-personal-journey/`.

For a user/organization site repository named `YOUR-USERNAME.github.io`, the site is normally served from `https://YOUR-USERNAME.github.io/`.

## 5. Responsive sizing

The layout uses CSS breakpoints:
- Wide desktop: 901px and above — 3-column content grid.
- Tablet: 601px–900px — 2-column content grid.
- Mobile: 600px and below — single-column cards.
- Main container: up to 1440px wide on large screens, fluid margins on smaller screens.
- Hero title: responsive `clamp()` sizing.
- Images: 4:3 aspect ratio with `object-fit: cover`.

## Notes

- This is a static site. New entries are added by editing `content.js` and pushing the changes to GitHub.
- Theme and selected language are stored in each visitor's browser using local storage.
- Avoid putting private information, passwords, API keys, or confidential data in this public repository.
- For rich article formatting or a content-management dashboard, a backend or headless CMS would be a separate next step.
