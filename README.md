# About Shayan

A personal portfolio website for Shayan, built with React, Vite, Three.js, and Framer Motion.

Live site: https://aboutshayan.pages.dev

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy to Cloudflare Workers Static Assets

```bash
npm install --global cf
cf auth login
npm run build
cf deploy ./dist
```

## License

This project is released under the MIT License. See [LICENSE](LICENSE).
