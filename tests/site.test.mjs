import { test } from "node:test"
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"

const html = readFileSync("dist/index.html", "utf8")

test("the built page has no placeholder or broken local links", () => {
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)) {
    assert.ok(href && href !== "#", `Placeholder link: ${href}`)
    if (href.startsWith("#")) {
      assert.ok(html.includes(`id="${href.slice(1)}"`), `Missing anchor: ${href}`)
    } else if (href.startsWith("/")) {
      assert.ok(existsSync(join("dist", href === "/" ? "index.html" : href)), `Missing page: ${href}`)
    }
  }
  for (const [, src] of html.matchAll(/<img\b[^>]*\bsrc="([^"]*)"/g)) {
    if (src.startsWith("/")) assert.ok(existsSync(join("dist", src)), `Missing image: ${src}`)
  }
})

test("the built page includes RTL metadata and the custom domain", () => {
  assert.match(html, /<html\b[^>]*lang="fa"[^>]*dir="rtl"/)
  assert.match(html, /property="og:title"/)
  assert.match(html, /property="og:image"/)
  assert.equal(readFileSync("dist/CNAME", "utf8").trim(), "tehrankidneyacademy.ir")
})

test("the removed hospital address is not displayed", () => {
  assert.doesNotMatch(html, /بیمارستان امام خمینی/)
})

test("the contact card is downloadable without placing a phone call", () => {
  const vcard = readFileSync("dist/contact.vcf", "utf8")
  assert.match(vcard, /^BEGIN:VCARD\r\nVERSION:3\.0\r\n/)
  assert.match(vcard, /FN:آکادمی کلیه تهران\r\n/)
  assert.match(vcard, /TEL;TYPE=CELL:\+989218823274\r\n/)
  assert.match(vcard, /END:VCARD\r\n$/)
  assert.match(html, /href="\/contact\.vcf"[^>]*download/)
  assert.doesNotMatch(html, /href="tel:/)
})
