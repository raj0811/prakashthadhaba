// Usage: npm run qr -- https://your-domain.com
import { mkdir, writeFile } from "node:fs/promises";
import QRCode from "qrcode";

const input = process.argv[2] ?? process.env.NEXT_PUBLIC_SITE_URL;
let url;
try {
  url = new URL("/menu", input);
} catch {
  console.error("Give the live site address: npm run qr -- https://your-domain.com");
  process.exit(1);
}
if (url.protocol !== "https:" || /^(localhost|127\.|0\.|10\.|192\.168\.|\[)/.test(url.hostname) || !url.hostname.includes(".")) {
  console.error(`Refusing ${url.href}: a printed QR code needs the final public https domain.`);
  process.exit(1);
}

const options = { errorCorrectionLevel: "M", margin: 4, color: { dark: "#24211D", light: "#FFFFFF" } };
const dir = new URL("../public/qr/", import.meta.url);
await mkdir(dir, { recursive: true });
await QRCode.toFile(new URL("menu-qr.png", dir).pathname.replace(/^\/([A-Z]:)/i, "$1").replace(/%20/g, " "), url.href, { ...options, width: 2048 });
const svg = await QRCode.toString(url.href, { ...options, type: "svg" });
await writeFile(new URL("menu-qr.svg", dir), svg);

// A6 table card.
const inner = svg.replace(/^[\s\S]*?<svg/, '<svg x="17.5" y="44" width="70" height="70"');
await writeFile(new URL("table-card.svg", dir), `<svg xmlns="http://www.w3.org/2000/svg" width="105mm" height="148mm" viewBox="0 0 105 148">
<rect width="105" height="148" fill="#FAF4E6"/><rect x="4" y="4" width="97" height="140" fill="none" stroke="#A52320" stroke-width="1.2"/><rect x="6" y="6" width="93" height="136" fill="none" stroke="#E9AA27" stroke-width=".8"/>
<g text-anchor="middle" font-family="Georgia,serif" fill="#681D19"><text x="52.5" y="22" font-size="9">Pratap The Dhaba</text><text x="52.5" y="31" font-size="4.5" font-style="italic">Simply Punjabi</text><text x="52.5" y="125" font-size="6">Scan for our menu</text><text x="52.5" y="135" font-size="3.4">${url.host}/menu</text></g>
${inner}</svg>`);
console.log(`QR codes for ${url.href} written to public/qr/`);
