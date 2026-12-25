import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');

if (!fs.existsSync(BASE_HTML_PATH)) {
  throw new Error('dist/index.html not found. Run vite build first.');
}

// 1. Strip private AI Studio upload folder (Master Profile .md & raw 500 KB JPEG) from dist/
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

// 2. Pre-render crawler-readable home page shell inside dist/index.html
const homeFallback = `<main style="max-width:960px;margin:0 auto;padding:48px 20px;font-family:sans-serif">
  <h1>I build apps, AI tools and websites for founders and businesses.</h1>
  <p>Chandan Kumar (aersews) — Motihari, Bihar, India. Freelance AI developer, Flutter developer in India, computer vision developer in Bihar, and website developer for startups. Fixed-scope packages, quote within 24 hours.</p>
  <h2>Services</h2>
  <ul>
    <li>Mobile and web apps (Flutter, React, Next.js, Node.js)</li>
    <li>AI and automation (computer vision, ML models, LLM tools, workflow automation)</li>
    <li>Websites, online stores and SEO</li>
    <li>UI/UX and brand design</li>
    <li>Video and YouTube editing</li>
  </ul>
  <h2>Selected Case Studies</h2>
  <ul>
    <li><a href="/work/drishti-mitra">Drishti Mitra — Offline assistive Android prototype</a></li>
    <li><a href="/work/seebetter">SeeBetter — Diabetic retinopathy screening prototype (internal evaluation only)</a></li>
    <li><a href="/work/langwizz">Langwizz — Flutter language-learning app</a></li>
    <li><a href="/work/startup-junction">Startup Junction — Student founder web platform</a></li>
    <li><a href="/work/crack-detection">Concrete Crack Detection — NCACE-2026 Best Paper</a></li>
  </ul>
  <p>Contact: <a href="mailto:chandan.cse.ai@gmail.com">chandan.cse.ai@gmail.com</a></p>
</main>`;

fs.writeFileSync(
  BASE_HTML_PATH,
  replaceMeta(baseHtml, {
    title: 'Chandan Kumar — App, AI & Web Developer | aersews.in',
    description:
      'Chandan Kumar (aersews) — freelance AI developer, Flutter developer in India, computer vision developer in Bihar, and website developer for startups.',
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
      'Voice-first offline Android assistive prototype in Kotlin, Jetpack Compose and CameraX with Hindi and English speech. Startup Bihar final round.',
    heading: 'Drishti Mitra',
    summary:
      'Offline, voice-first assistive Android prototype for blind and low-vision users. Built with Kotlin, Jetpack Compose, CameraX, EfficientDet-Lite2, OCR, and face recognition with Hindi and English speech.',
    limitation: 'Prototype only. No public users, downloads, benchmark accuracy claims, or clinical/field validation are claimed.',
    type: 'SoftwareSourceCode',
  },
  {
    slug: 'seebetter',
    title: 'SeeBetter Case Study — Retinal Screening Prototype | Chandan Kumar',
    description:
      'Diabetic retinopathy screening prototype using EfficientNet-B3 with ONNX export. Internal APTOS test (n=732, AUC 0.979). Not clinically validated.',
    heading: 'SeeBetter',
    summary:
      'Diabetic retinopathy screening prototype pairing EfficientNet-B3 with a heuristic image-quality gate, exported to ONNX and MATLAB/Simulink. Seva First finalist.',
    limitation: 'Prototype, internal evaluation only (APTOS n = 732, AUC 0.979), not clinically validated, and not a medical device.',
    type: 'ScholarlyArticle',
  },
  {
    slug: 'langwizz',
    title: 'Langwizz Case Study — Flutter Language-Learning App | Chandan Kumar',
    description:
      'Cross-platform Flutter language-learning app with BLoC, Socket.IO, WebRTC, Firebase push and a Node.js/Express/MongoDB backend. Working build.',
    heading: 'Langwizz',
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
    summary:
      'Web platform at startup-junction.in helping engineering students explore startup opportunities, ideas, and collaborators using React, TypeScript, Vite, Firebase, and Gemini API.',
    limitation: 'Early student platform with no revenue, paying clients, or public user counts claimed.',
    type: 'WebApplication',
  },
  {
    slug: 'crack-detection',
    title: 'Concrete Crack Detection Research — NCACE-2026 Best Paper | Chandan Kumar',
    description:
      'NCACE-2026 Best Paper comparing MobileNetV2 (99.68%, 2.43M params, 70.7 ms CPU), custom TinyCNN (0.10M, 99.07%) and EfficientNetB0 with honest audit notes.',
    heading: 'Concrete Crack Detection Research',
    summary:
      'NCACE-2026 Best Paper Award (March 2026, Paper ID 913, Certificate NCACE-2026/BPA/9) comparing MobileNetV2, custom TinyCNN (0.10M parameters), and EfficientNetB0 on a 40,000-image public dataset.',
    limitation: 'Later self-audit identified possible train/test split overlap in the original setup. Follow-up SDNET2018 nested-CV work is kept strictly separate.',
    type: 'ScholarlyArticle',
  },
];

for (const route of CASE_ROUTES) {
  const dir = path.join(DIST_DIR, 'work', route.slug);
  fs.mkdirSync(dir, { recursive: true });
  const canonical = `https://aersews.in/work/${route.slug}`;
  const ogImage = `https://aersews.in/og/${route.slug}.png`;

  const fallbackHtml = `<main style="max-width:860px;margin:0 auto;padding:48px 20px;font-family:sans-serif">
  <p><a href="/">← Chandan Kumar (aersews.in)</a></p>
  <h1>${escapeHtml(route.heading)}</h1>
  <p>${escapeHtml(route.summary)}</p>
  <p><strong>Status &amp; limitations:</strong> ${escapeHtml(route.limitation)}</p>
  <p>Contact: <a href="mailto:chandan.cse.ai@gmail.com">chandan.cse.ai@gmail.com</a></p>
</main>`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': route.type,
    name: route.heading,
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
      ogImageAlt: `${route.heading} — Case Study by Chandan Kumar`,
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
  fallbackHtml: `<main style="max-width:720px;margin:0 auto;padding:64px 20px;font-family:sans-serif">
  <h1>Page not found</h1>
  <p>That link does not exist on aersews.in. <a href="/">Return to the home page</a>.</p>
</main>`,
});

fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml);
console.log('[prerender] Wrote dist/404.html');
