#!/usr/bin/env node
/**
 * IndexNow submission for fieldsoftwareguide.com.
 *
 * Tells Bing (and the other IndexNow engines) which URLs are new or changed. The key file
 * public/b07db2fa9810c3c5c379ba3217944e38.txt has been live since 2026-07-16.
 *
 * Operating rule: submissions fire only on an explicit owner go. The default is a dry run that
 * prints what would be sent; nothing leaves this machine without --submit.
 *
 * Usage:
 *   node scripts/indexnow.mjs                      dry run, every URL in the live sitemap
 *   node scripts/indexnow.mjs --since 2026-12-02   dry run, URLs whose sitemap lastmod is on or after the date
 *   node scripts/indexnow.mjs --url /pricing/workiz --url /by-industry/tree-care
 *   add --submit to any of the above to send the list
 */
const HOST = 'fieldsoftwareguide.com'
const ORIGIN = `https://${HOST}`
const KEY = 'b07db2fa9810c3c5c379ba3217944e38'
const KEY_LOCATION = `${ORIGIN}/${KEY}.txt`
const ENDPOINT = 'https://api.indexnow.org/indexnow'
const MAX_URLS = 10000

function parseArgs(argv) {
  const opts = { submit: false, since: null, urls: [] }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a === '--submit') opts.submit = true
    else if (a === '--since') opts.since = argv[++i]
    else if (a === '--url') opts.urls.push(argv[++i])
    else throw new Error(`Unknown argument: ${a}`)
  }
  if (opts.since && !/^\d{4}-\d{2}-\d{2}$/.test(opts.since)) throw new Error('--since needs YYYY-MM-DD')
  if (opts.since && opts.urls.length) throw new Error('Use --since or --url, not both')
  return opts
}

async function sitemapEntries() {
  const res = await fetch(`${ORIGIN}/sitemap.xml`)
  if (!res.ok) throw new Error(`Sitemap returned ${res.status}`)
  const xml = await res.text()
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
    loc: (m[1].match(/<loc>([^<]+)<\/loc>/) || [])[1],
    lastmod: ((m[1].match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1] || '').slice(0, 10),
  })).filter((e) => e.loc)
}

function absolute(u) {
  const url = new URL(u, ORIGIN)
  if (url.host !== HOST) throw new Error(`Not on ${HOST}: ${u}`)
  return url.href.replace(/\/$/, '') || ORIGIN
}

async function main() {
  const opts = parseArgs(process.argv.slice(2))
  let urls
  if (opts.urls.length) {
    urls = opts.urls.map(absolute)
  } else {
    const entries = await sitemapEntries()
    urls = entries.filter((e) => !opts.since || e.lastmod >= opts.since).map((e) => e.loc)
  }
  urls = [...new Set(urls)]
  if (!urls.length) return console.log('No URLs match; nothing to send.')
  if (urls.length > MAX_URLS) throw new Error(`IndexNow accepts at most ${MAX_URLS} URLs per request`)

  console.log(`${urls.length} URL(s):`)
  for (const u of urls) console.log(`  ${u}`)
  if (!opts.submit) return console.log('\nDry run. Add --submit to send these to IndexNow.')

  const key = await fetch(KEY_LOCATION).then((r) => (r.ok ? r.text() : ''))
  if (key.trim() !== KEY) throw new Error(`Key file ${KEY_LOCATION} is missing or does not match`)

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls }),
  })
  const note = { 200: 'accepted', 202: 'received, key check pending', 400: 'bad request', 403: 'key not valid', 422: 'URLs do not match the host or key', 429: 'too many requests' }[res.status] || ''
  console.log(`\nIndexNow responded ${res.status} ${note}`)
  if (res.status !== 200 && res.status !== 202) process.exitCode = 1
}

main().catch((e) => {
  console.error(e.message)
  process.exitCode = 1
})
