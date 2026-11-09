import { readFile, writeFile } from 'node:fs/promises'
import { invitation } from '../src/config/invitation.ts'

// Social crawlers do not execute React. Write configured absolute URLs into the built HTML.
const htmlPath = new URL('../dist/index.html', import.meta.url)
let html = await readFile(htmlPath, 'utf8')
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
if (invitation.siteUrl) {
  const site = new URL(invitation.siteUrl)
  if (!['http:', 'https:'].includes(site.protocol)) throw new Error('siteUrl must use HTTP(S).')
  const image = new URL(invitation.shareImageUrl, site)
  if (!['http:', 'https:'].includes(image.protocol)) throw new Error('shareImageUrl must use HTTP(S).')
  html = html.replace('content="/social-preview.png"', `content="${escape(image.href)}"`)
    .replace('content="/social-preview.png"', `content="${escape(image.href)}"`)
    .replace('</head>', `<link rel="canonical" href="${escape(site.href)}" /><meta property="og:url" content="${escape(site.href)}" /></head>`)
} else {
  console.log('Preview build: set invitation.siteUrl before publishing for absolute social metadata.')
}
await writeFile(htmlPath, html)
