import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');

if (!fs.existsSync(BASE_HTML_PATH)) {
  throw new Error('dist/index.html not found. Run vite build first.');
}

// 1. Strip private AI Studio upload folder (Master Profile .md & raw JPEG) from dist/
const uploadedAssetsDir = path.join(DIST_DIR, 'assets', 'aistudio');
if (fs.existsSync(uploadedAssetsDir)) {
  fs.rmSync(uploadedAssetsDir, { recursive: true, force: true });
  console.log('[prerender] Stripped dist/assets/aistudio/ from production output.');
}

const baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf8');

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function replaceMeta(html, { title, description, canonical, ogImage, ogImageAlt, ogType = 'website', extraJsonLd = null, fallbackHtml }) {
  let out = html;

  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  );
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:alt" content="${escapeHtml(ogImageAlt)}" />`,
  );
  out = out.replace(
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:url" content="${escapeHtml(canonical)}" />`,
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
  );
  out = out.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
  );
  out = out.replace(
    /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image:alt" content="${escapeHtml(ogImageAlt)}" />`,
  );

  if (extraJsonLd) {
    out = out.replace(
      '</head>',
      `  <script type="application/ld+json">${JSON.stringify(extraJsonLd)}</script>\n  </head>`,
    );
  }

  out = out.replace(
    '<div id="root"></div>',
    `<div id="root">${fallbackHtml}</div>`,
  );

  return out;
}

// 2. Pre-render crawler-readable home page HTML inside dist/index.html
const homeFallback = `<main style="max-width:960px;margin:0 auto;padding:48px 20px;font-family:sans-serif;color:#12161C">
  <h1>Your idea, built into a working product.</h1>
  <p>I'm Chandan. I build apps, AI tools and websites for founders and businesses. Tell me what you need and get a fixed-scope quote within 24 hours.</p>
  <p>
    <a href="/work/crack-detection">NCACE-2026 Best Paper</a> ·
    <a href="/work/drishti-mitra">Startup Bihar final round</a> ·
    <a href="/work/seebetter">Seva First finalist</a>
  </p>
  <h2>Selected work</h2>
  <ul>
    <li><a href="/work/drishti-mitra">Drishti Mitra</a> — Offline assistive Android prototype. Prototype only; no clinical or field validation claimed.</li>
    <li><a href="/work/seebetter">SeeBetter</a> — Diabetic retinopathy screening prototype. Internal evaluation only (APTOS n = 732, AUC 0.979); not clinically validated.</li>
    <li><a href="/work/crack-detection">Concrete Crack Detection</a> — NCACE-2026 Best Paper comparing MobileNetV2, TinyCNN, and EfficientNetB0. Later self-audit identified possible train/test split overlap.</li>
    <li><a href="/work/langwizz">Langwizz</a> — Flutter language-learning app with Node.js/MongoDB backend. Working build only; not on app stores.</li>
    <li><a href="/work/startup-junction">Startup Junction</a> — Live React, TypeScript, Firebase and Gemini API web platform at startup-junction.in.</li>
  </ul>
  <h2>See what I build</h2>
  <p>Try a lightweight on-device object detector powered by MediaPipe and EfficientDet-Lite with optional English or Hindi speech and live captions. Your camera stays on your device. Want AI like this in your product? <a href="/#contact">Get a quote</a>.</p>
  <h2>What do you need?</h2>
  <ul>
    <li><strong>An app:</strong> Android and web apps your customers can actually use (Flutter, React, Next.js, Node.js).</li>
    <li><strong>AI and automation:</strong> Let software do the looking, sorting and repeating (computer vision, ML, LLM tools, workflows).</li>
    <li><strong>A website or store:</strong> A fast site that explains what you sell and gets you enquiries (websites, online stores, SEO).</li>
    <li>Also: UI/UX and brand design.</li>
  </ul>
  <h2>How it works</h2>
  <ol>
    <li>You tell me the problem.</li>
    <li>I send a fixed scope and quote within 24 hours.</li>
    <li>I build and show you progress.</li>
    <li>We test and launch.</li>
  </ol>
  <h2>Packages</h2>
  <ul>
    <li>Website — Quoted to your scope</li>
    <li>App — Quoted to your scope</li>
    <li>AI tool — Quoted to your scope</li>
  </ul>
  <h2>About</h2>
  <p>I'm a B.Tech CSE (AI) student at Motihari College of Engineering with a diploma in Electrical Engineering, and the founder of Buying Prompts, an AI prompt marketplace running since 2023.</p>
  <h2>Contact</h2>
  <p>Tell me what you're trying to build. Email: <a href="mailto:chandan.cse.ai@gmail.com">chandan.cse.ai@gmail.com</a></p>
</main>`;

fs.writeFileSync(
  BASE_HTML_PATH,
  replaceMeta(baseHtml, {
    title: 'Chandan Kumar — App, AI & Web Developer | aersews.in',
    description:
      'I build apps, AI tools and websites for founders and businesses. Tell me what you need and get a fixed-scope quote within 24 hours.',
    canonical: 'https://aersews.in/',
    ogImage: 'https://aersews.in/og/home.png',
    ogImageAlt: 'Chandan Kumar — App, AI and Web Developer (aersews.in)',
    fallbackHtml: homeFallback,
  }),
);

// 3. Pre-render each of the 5 case studies into dist/work/<slug>/index.html
const CASE_ROUTES = [
  {
    slug: 'drishti-mitra',
    title: 'Drishti Mitra Case Study — Offline Assistive Android App | Chandan Kumar',
    description:
      'Spoken help for blind and low-vision users, without the internet. Offline Android prototype in Kotlin, Jetpack Compose and CameraX with Hindi and English speech.',
    heading: 'Spoken help for blind and low-vision users, without the internet.',
    projectName: 'Drishti Mitra',
    summary:
      'Offline, voice-first assistive Android prototype in Kotlin, Jetpack Compose, and CameraX for object detection, text reading, and face recognition with Hindi and English speech.',
    limitation: 'Working prototype, not validated in the field. No public users, downloads, benchmark accuracy claims, or clinical validation are claimed.',
    type: 'SoftwareSourceCode',
  },
  {
    slug: 'seebetter',
    title: 'SeeBetter Case Study — Retinal Screening Prototype | Chandan Kumar',
    description:
      'Early screening support for diabetic eye disease. EfficientNet-B3 with an image-quality check exported to ONNX and MATLAB/Simulink. Not clinically validated.',
    heading: 'Early screening support for diabetic eye disease.',
    projectName: 'SeeBetter',
    summary:
      'EfficientNet-B3 diabetic retinopathy screening prototype with an image-quality check, exported to ONNX and MATLAB/Simulink. Seva First finalist.',
    limitation: 'Prototype; internal APTOS test (n = 732, AUC 0.979); not clinically validated; not a medical device.',
    type: 'ScholarlyArticle',
  },
  {
    slug: 'crack-detection',
    title: 'Concrete Crack Detection Research — NCACE-2026 Best Paper | Chandan Kumar',
    description:
      'Finding cracks in concrete from photos. NCACE-2026 Best Paper (March 2026) comparing MobileNetV2, a small custom CNN and EfficientNetB0 on a public 40,000-image dataset, with self-audit notes.',
    heading: 'Finding cracks in concrete from photos.',
    projectName: 'Concrete Crack Detection',
    summary:
      'NCACE-2026 Best Paper (March 2026, Paper ID 913, Certificate NCACE-2026/BPA/9) comparing MobileNetV2, a small custom CNN, and EfficientNetB0 on a public 40,000-image dataset.',
    limitation: 'A later self-audit found possible train/test overlap in the original setup. Follow-up SDNET2018 work is kept strictly separate.',
    type: 'ScholarlyArticle',
  },
  {
    slug: 'langwizz',
    title: 'Langwizz Case Study — Flutter Language-Learning App | Chandan Kumar',
    description:
      'Cross-platform Flutter language-learning app with BLoC, Socket.IO, WebRTC, Firebase push and a Node.js/Express/MongoDB backend. Working build.',
    heading: 'Langwizz',
    projectName: 'Langwizz',
    summary:
      'Cross-platform Flutter and Dart language-learning app (BLoC, GoRouter, Hive, Socket.IO, WebRTC, Firebase push) paired with a Node.js, Express, and MongoDB backend.',
    limitation: 'Working build only — not published on Play Store or App Store. No public user counts or revenue claimed.',
    type: 'SoftwareApplication',
  },
  {
    slug: 'startup-junction',
    title: 'Startup Junction Case Study — React & Firebase Web App | Chandan Kumar',
    description:
      'Web platform built with React, TypeScript, Vite, Firebase and Gemini API for engineering students exploring startups, ideas and collaborators.',
    heading: 'Startup Junction',
    projectName: 'Startup Junction',
    summary:
      'Web platform at startup-junction.in helping engineering students explore startup opportunities, ideas, and collaborators using React, TypeScript, Vite, Firebase, and Gemini API.',
    limitation: 'Early student platform with no revenue, paying clients, or public user counts claimed.',
    type: 'WebApplication',
  },
];

for (const route of CASE_ROUTES) {
  const dir = path.join(DIST_DIR, 'work', route.slug);
  fs.mkdirSync(dir, { recursive: true });
  const canonical = `https://aersews.in/work/${route.slug}`;
  const ogImage = `https://aersews.in/og/${route.slug}.png`;

  const fallbackHtml = `<main style="max-width:860px;margin:0 auto;padding:48px 20px;font-family:sans-serif;color:#12161C">
  <p><a href="/">← Chandan Kumar (aersews.in)</a></p>
  <p>${escapeHtml(route.projectName)}</p>
  <h1>${escapeHtml(route.heading)}</h1>
  <p>${escapeHtml(route.summary)}</p>
  <h2>Status and limits</h2>
  <p>${escapeHtml(route.limitation)}</p>
  <h2>Need something like this?</h2>
  <p><a href="/#contact">Get a quote</a> · Email: <a href="mailto:chandan.cse.ai@gmail.com">chandan.cse.ai@gmail.com</a></p>
</main>`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': route.type,
    name: route.projectName,
    headline: route.title,
    description: route.description,
    url: canonical,
    image: ogImage,
    author: { '@id': 'https://aersews.in/#person' },
  };

  fs.writeFileSync(
    path.join(dir, 'index.html'),
    replaceMeta(baseHtml, {
      title: route.title,
      description: route.description,
      canonical,
      ogImage,
      ogImageAlt: `${route.projectName} — Case Study by Chandan Kumar`,
      ogType: 'article',
      extraJsonLd: jsonLd,
      fallbackHtml,
    }),
  );
  console.log(`[prerender] Wrote dist/work/${route.slug}/index.html`);
}

// 4. Write real 404.html (served with HTTP 404 by Vercel when cleanUrls is on)
const notFoundHtml = replaceMeta(baseHtml, {
  title: 'Page not found | aersews.in',
  description: 'That link does not exist on aersews.in.',
  canonical: 'https://aersews.in/404',
  ogImage: 'https://aersews.in/og/home.png',
  ogImageAlt: 'aersews.in — Page not found',
  fallbackHtml: `<main style="max-width:720px;margin:0 auto;padding:64px 20px;font-family:sans-serif;color:#12161C">
  <h1>Page not found</h1>
  <p>That link does not exist on aersews.in. <a href="/">Return to the home page</a>.</p>
</main>`,
});

fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml);
console.log('[prerender] Wrote dist/404.html');
