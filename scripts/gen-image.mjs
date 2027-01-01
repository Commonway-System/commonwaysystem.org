// Makes one featured-image draft with Google's image API (method and prompt rules: docs/engineering/image-sources.md).
// Each call costs about 6 to 9 cents.
// node scripts/gen-image.mjs <prompt.txt> <out.png> [input image ...]   Key read from .env, never printed.
import { readFileSync, writeFileSync } from 'node:fs'
const env = readFileSync(new URL('../.env', import.meta.url), 'utf8')
const key = env.match(/^GEMINI_API_KEY=(.*)$/m)[1].trim().replace(/^["']|["']$/g, '')
const [promptFile, out, ...imgs] = process.argv.slice(2)
const mime = (f) => (/\.png$/i.test(f) ? 'image/png' : /\.webp$/i.test(f) ? 'image/webp' : 'image/jpeg')
const parts = [...imgs.map((f) => ({ inlineData: { mimeType: mime(f), data: readFileSync(f).toString('base64') } })), { text: readFileSync(promptFile, 'utf8') }]
const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-nano-banana-3:generateContent', {
  method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
  body: JSON.stringify({ contents: [{ parts }], generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: '16:9', imageSize: '2K' } } }),
  signal: AbortSignal.timeout(180000),
})
const j = await r.json()
const p = j.candidates?.[0]?.content?.parts?.find((x) => x.inlineData)
if (!p) { console.error(r.status, JSON.stringify(j.error?.message ?? j.candidates?.[0]?.finishReason ?? 'no image').slice(0, 400)); process.exit(1) }
writeFileSync(out, Buffer.from(p.inlineData.data, 'base64')); console.log('saved', out)
