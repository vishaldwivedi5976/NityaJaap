import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
const root = path.resolve("dist");
async function files(dir) {
  const result = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) result.push(...(await files(file)));
    else result.push(path.relative(root, file).split(path.sep).join("/"));
  }
  return result;
}
const html = await readFile(path.join(root, "index.html"), "utf8");
await writeFile(
  path.join(root, "index.html"),
  html
    .replace('<html lang="en">', '<html lang="hi">')
    .replace(
      "</body>",
      '<script>if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(function(){});</script></body>',
    ),
);
const assets = (await files(root)).filter(
  (f) =>
    f !== "sw.js" &&
    f !== "metadata.json" &&
    !f.includes("/android/") &&
    !f.includes("/ios/"),
);
const key =
  "japsadhna-web-" +
  createHash("sha256")
    .update(assets.join("\n") + html)
    .digest("hex")
    .slice(0, 16);
const worker = `const CACHE=${JSON.stringify(key)};
const URLS=${JSON.stringify(assets.map((f) => "/" + f))};
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(URLS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('japsadhna-web-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin||event.request.headers.has('range'))return;
 const key=event.request.mode==='navigate'?'/index.html':event.request;
 event.respondWith(caches.open(CACHE).then(async c=>(await c.match(key))||fetch(event.request)));
});`;
await writeFile(path.join(root, "sw.js"), worker);
console.log("Offline web cache prepared for " + assets.length + " files.");
