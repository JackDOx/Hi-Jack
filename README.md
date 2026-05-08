# Hi-Jack 👋

A tiny "hi, I'm Jack" personal site — built as a static page and hosted on Shopify's internal [Quick](https://quick.shopify.io) platform.

🌐 **Live (Shopify-internal):** https://hi-jack.quick.shopify.io

## What's inside

```
.
├── index.html      # the whole site
├── styles.css      # questionable color choices, on purpose
├── script.js       # vibe-check button + a hidden easter egg
└── images/         # drop your photos here
    ├── hero.jpg    #   → big circle photo at the top
    ├── 1.jpg       #   → photo wall slot 1
    ├── 2.jpg       #   → photo wall slot 2
    ├── 3.jpg       #   → photo wall slot 3
    └── 4.jpg       #   → photo wall slot 4
```

Empty image slots auto-fall back to friendly placeholders, so missing photos won't break the page.

## Sections

- 📜 **The Lore** — origin story + tech stack (Java/Spring, C#/.NET)
- 🤝 **Working With Me** — how I communicate, take feedback, and approach PRs
- ⚡ **Currently** — what I'm learning, cooking, and grinding in League
- 🎯 **Hobbies** · 🍴 **Sacred Foods** · 🥊 **Toronto vs Vancouver scoreboard**
- 📸 **Photo Wall** · 📬 **Contact**

## Local development

```bash
quick serve              # serves on http://localhost:1337
```

## Deploy

```bash
quick deploy . hi-jack -f
```

That uploads to `hi-jack.quick.shopify.io` (Shopify-internal, behind Google auth).

First-time only:

```bash
npm install -g @shopify/quick
quick auth
```

## Easter egg

Type **`pho`** anywhere on the page. 👀

---

Built with ❤️, ☕, and questionable life choices.
