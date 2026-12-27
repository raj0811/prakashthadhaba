// Run after `npm run build`: npm run test:e2e   (uses the installed Google Chrome)
import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const PORT = 4917;
const base = `http://localhost:${PORT}`;
if (await fetch(base).then(() => true, () => false)) throw new Error(`Port ${PORT} is in use. Change PORT in tests/e2e.mjs.`);
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], { stdio: "ignore" });
const results = [];
const check = async (name, fn) => {
  try {
    await fn();
    results.push(`PASS ${name}`);
  } catch (e) {
    results.push(`FAIL ${name}: ${e.message.split("\n").slice(0, 4).join(" | ")}`);
  }
};

let browser;
try {
  await mkdir("screenshots", { recursive: true });
  for (let i = 0; i < 60; i++) {
    if (await fetch(base).then((r) => r.ok, () => false)) break;
    await new Promise((r) => setTimeout(r, 500));
  }
  browser = await chromium.launch({ channel: "chrome" });
  const errors = [];
  const newPage = async (viewport) => {
    const context = await browser.newContext({ viewport, permissions: ["clipboard-read", "clipboard-write"] });
    context.setDefaultTimeout(8000);
    // Nothing may reach WhatsApp or Instagram during tests.
    await context.route(/wa\.me|whatsapp\.com|instagram\.com/, (r) => r.fulfill({ body: "blocked in tests", contentType: "text/plain" }));
    const page = await context.newPage();
    page.on("console", (m) => (m.type() === "error" || m.type() === "warning") && errors.push(`${page.url()} ${m.text()}`));
    page.on("pageerror", (e) => errors.push(`${page.url()} ${e.message}`));
    return page;
  };
  // Scroll through once so lazy images and scroll reveals have happened.
  const settle = async (page) => {
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 80));
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    });
    await page.waitForTimeout(1200);
  };

  const phone = await newPage({ width: 390, height: 844 });
  const row = (name) => phone.locator(".menu-sections section:not(#recommended) .row", { has: phone.locator("h3", { hasText: new RegExp(`^${name.replace(/[()]/g, "\\$&")}$`) }) });

  await check("/menu opens directly and is server rendered", async () => {
    const html = await (await fetch(`${base}/menu`)).text();
    for (const s of ["Makhani", "Chicken Dhaniya Adraki", 'id="dal"']) assert.ok(html.includes(s), s);
    await phone.goto(`${base}/menu`, { waitUntil: "networkidle" });
    await phone.screenshot({ path: "screenshots/menu-mobile.png" });
  });
  await check("search, empty state and clear", async () => {
    const box = phone.getByRole("searchbox");
    await box.fill("dhaniya");
    assert.equal(await phone.locator(".menu-sections .row").count(), 2);
    await box.fill("pizza");
    await phone.getByText("No dish matches that").waitFor();
    await phone.locator(".empty button").click();
    await phone.waitForFunction(() => document.querySelectorAll(".menu-sections .row").length > 100);
  });
  await check("veg and non-veg filters", async () => {
    await phone.getByRole("button", { name: "Veg", exact: true }).click();
    assert.equal(await phone.locator(".menu-sections .mark.nonveg").count(), 0);
    await phone.getByRole("button", { name: "Non-veg", exact: true }).click();
    assert.equal(await phone.locator(".menu-sections .mark.veg").count(), 0);
    await phone.getByRole("button", { name: "All", exact: true }).click();
  });
  await check("category navigation and highlighting", async () => {
    await phone.locator('.cats a[href="#dal"]').click();
    await phone.waitForFunction(() => document.querySelector('.cats a[href="#dal"]')?.getAttribute("aria-current") === "true");
    const top = await phone.locator("#dal h2").evaluate((e) => e.getBoundingClientRect().top);
    assert.ok(top > 100 && top < 320, `heading at ${top}`);
  });
  await check("add, quantities and totals", async () => {
    await row("Chicken Makhani").getByRole("button", { name: "Add Chicken Makhani" }).click();
    await row("Butter Naan").getByRole("button", { name: "Add Butter Naan" }).click();
    for (let i = 0; i < 3; i++) await row("Butter Naan").getByRole("button", { name: "Add one Butter Naan" }).click();
    await row("Sweet Lassi (270 ml)").getByRole("button", { name: /^Add Sweet Lassi/ }).click();
    await row("Sweet Lassi (270 ml)").getByRole("button", { name: /^Add one/ }).click();
    const bar = await phone.locator(".cart-bar").innerText();
    assert.match(bar, /7 items/);
    assert.match(bar, /₹1,873/); // 727 + 4×162 + 2×249
    await phone.screenshot({ path: "screenshots/menu-mobile-cart-bar.png" });
  });
  await check("cart persists after refresh; note, remove", async () => {
    await phone.reload({ waitUntil: "networkidle" });
    await phone.locator(".cart-bar").click();
    const drawer = phone.locator(".drawer");
    await drawer.getByLabel("Note for Chicken Makhani").fill("less spicy");
    await drawer.getByLabel("Special instructions").fill("Extra onions, no coriander");
    await phone.waitForTimeout(350);
    await phone.screenshot({ path: "screenshots/cart-mobile.png" });
    await drawer.getByRole("button", { name: "Remove Sweet Lassi (270 ml)" }).click();
    assert.match(await drawer.locator(".bill .grand").innerText(), /₹1,375/);
    await phone.goto(`${base}/cart`, { waitUntil: "networkidle" });
    assert.equal(await phone.locator("main .cart-item").count(), 2);
  });
  await check("delivery checkout validates, drafts the message and keeps the cart", async () => {
    await phone.goto(`${base}/checkout`, { waitUntil: "networkidle" });
    await phone.getByRole("button", { name: "Review message" }).click();
    assert.equal(await phone.locator(".field small").count(), 3);
    await phone.getByLabel("Your name").fill("Test Guest");
    await phone.getByLabel("Mobile number").fill("98123 45678");
    await phone.getByLabel("Delivery address").fill("12 Sample Road, Sample Nagar");
    await phone.getByLabel("Landmark").fill("Near the park & gate #2");
    await phone.getByRole("button", { name: "Review message" }).click();
    const href = await phone.locator("#send-whatsapp").getAttribute("href");
    const url = new URL(href);
    assert.equal(url.origin + url.pathname, "https://wa.me/919029072323");
    assert.ok(href.includes("%0A") && href.includes("%E2%82%B9"), "line breaks and rupee sign encoded");
    const text = url.searchParams.get("text");
    assert.equal(text, await phone.locator(".preview-msg").textContent());
    for (const s of ["Home Delivery", "Qty: 4 × ₹162", "*Subtotal: ₹1,375*", "Note: less spicy", "Address: 12 Sample Road", "Near the park & gate #2", "Extra onions"]) assert.ok(text.includes(s), s);
    await phone.screenshot({ path: "screenshots/checkout-mobile.png", fullPage: true });
    const popup = phone.context().waitForEvent("page");
    await phone.locator("#send-whatsapp").click();
    await (await popup).close();
    await phone.getByText("Your order is ready to send").waitFor();
    await phone.getByRole("button", { name: "Copy order" }).click();
    assert.equal((await phone.evaluate(() => navigator.clipboard.readText())).replace(/\r/g, ""), text);
    assert.equal(await phone.locator(".summary li").count(), 2);
    assert.doesNotMatch(await phone.evaluate(() => JSON.stringify(localStorage)), /Test Guest|9812345678/);
  });
  await check("pickup checkout omits the address", async () => {
    await phone.goto(`${base}/checkout`, { waitUntil: "networkidle" });
    await phone.getByLabel("Self pickup").check();
    assert.equal(await phone.getByLabel("Delivery address").count(), 0);
    await phone.getByLabel("Your name").fill("Test Guest");
    await phone.getByLabel("Mobile number").fill("9812345678");
    await phone.getByLabel("Preferred pickup time").fill("8:30 pm");
    await phone.getByRole("button", { name: "Review message" }).click();
    const text = new URL(await phone.locator("#send-whatsapp").getAttribute("href")).searchParams.get("text");
    assert.match(text, /Self Pickup[\s\S]*pickup time: 8:30 pm/);
    assert.doesNotMatch(text, /Address:/);
  });

  await check("every page, internal link and food image loads", async () => {
    const page = await newPage({ width: 1440, height: 900 });
    const seen = new Set();
    for (const path of ["/", "/menu", "/cart", "/checkout", "/gallery", "/contact", "/privacy"]) {
      const res = await page.goto(base + path, { waitUntil: "networkidle" });
      assert.equal(res.status(), 200, path);
      await settle(page);
      const broken = await page.$$eval("img", (imgs) => imgs.filter((i) => i.offsetParent && i.complete && !i.naturalWidth).map((i) => i.src));
      assert.deepEqual(broken, [], path);
      for (const h of await page.$$eval('a[href^="/"]', (a) => a.map((x) => x.getAttribute("href")))) seen.add(h.split("#")[0] || "/");
    }
    for (const h of seen) assert.equal((await fetch(base + h)).status, 200, h);
    for (const p of ["/sitemap.xml", "/robots.txt"]) assert.equal((await fetch(base + p)).status, 200, p);
    await page.context().close();
  });
  await check("no horizontal overflow at 360 to 1920", async () => {
    const bad = [];
    for (const width of [360, 390, 430, 768, 1024, 1440, 1920]) {
      const page = await newPage({ width, height: 900 });
      for (const path of ["/", "/menu", "/checkout", "/gallery", "/contact"]) {
        await page.goto(base + path, { waitUntil: "load" });
        const extra = await page.evaluate(() => {
          window.scrollTo(2000, 0);
          const nav = document.querySelector(".nav-inner");
          return Math.max(window.scrollX, nav.scrollWidth - nav.clientWidth);
        });
        if (extra > 1) bad.push(`${width}${path} by ${extra}px`);
      }
      await page.context().close();
    }
    assert.deepEqual(bad, []);
  });
  await check("map link and screenshots", async () => {
    for (const [name, viewport] of [["desktop", { width: 1440, height: 900 }], ["mobile", { width: 390, height: 844 }]]) {
      const page = await newPage(viewport);
      await page.goto(base, { waitUntil: "networkidle" });
      await page.waitForTimeout(1500);
      await page.screenshot({ path: `screenshots/home-${name}-hero.png` });
      await settle(page);
      await page.screenshot({ path: `screenshots/home-${name}-full.png`, fullPage: true });
      assert.equal(await page.locator(".thali").getAttribute("href"), "https://maps.app.goo.gl/fLGZPM3m4x2htDpF7");
      await page.evaluate(async () => {
        window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 600));
      });
      await page.screenshot({ path: `screenshots/footer-${name}.png` });
      await page.evaluate(() => document.querySelector(".thali").scrollIntoView({ block: "center", behavior: "instant" }));
      await page.waitForTimeout(3800);
      await page.locator(".thali").screenshot({ path: `screenshots/map-${name}.png` });
      for (const path of ["menu", "gallery"]) {
        await page.goto(`${base}/${path}`, { waitUntil: "networkidle" });
        await settle(page);
        await page.screenshot({ path: `screenshots/${path}-${name}-view.png` });
      }
      await page.context().close();
    }
  });
  await check("homepage on phones: hero, buttons, bands and sample labels", async () => {
    for (const [width, height] of [[360, 640], [390, 844], [430, 932]]) {
      const page = await newPage({ width, height });
      await page.goto(base, { waitUntil: "networkidle" });
      await page.waitForTimeout(2500);
      const fold = await page.locator(".hero .actions").evaluate((e) => e.getBoundingClientRect().bottom);
      assert.ok(fold <= height, `${width}: hero buttons end at ${fold} of ${height}`);
      await page.screenshot({ path: `screenshots/phone-${width}-hero.png` });
      await settle(page);
      assert.equal(await page.locator(".band").count(), 3);
      assert.equal(await page.locator(".slips li").count(), await page.locator(".slips .stamp").count());
      for (const [name, selector] of [["band", ".band >> nth=0"], ["reviews", ".reviews"]]) {
        await page.locator(selector).evaluate((e) => e.scrollIntoView({ behavior: "instant" }));
        await page.waitForTimeout(1400);
        await page.screenshot({ path: `screenshots/phone-${width}-${name}.png` });
      }
      await page.context().close();
    }
  });
  await check("console is clean", async () => assert.deepEqual([...new Set(errors)].slice(0, 8), []));
} finally {
  await browser?.close();
  server.kill();
  console.log(results.join("\n"));
  process.exitCode = results.some((r) => r.startsWith("FAIL")) ? 1 : 0;
}
