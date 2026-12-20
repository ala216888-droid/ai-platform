// خدمة بسيطة عشان سهيل يتثبّت كتطبيق على الجوال — ما نخزّن شي حساس، كل الطلبات تروح للنت مباشرة
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;   // بس فتح الصفحات
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;display:grid;place-items:center;height:100vh;background:#040706;color:#E6FFFA;font-family:Tahoma;text-align:center"><div><div style="font-size:54px">✦</div><h2>ما فيه نت</h2><p>سهيل يحتاج اتصال — جرّب مرة ثانية.</p><button onclick="location.reload()" style="padding:12px 22px;border:0;border-radius:99px;background:#5EEAD4;font-weight:700">حاول مرة ثانية</button></div>',
    { headers: { "Content-Type": "text/html; charset=utf-8" } })));
});
