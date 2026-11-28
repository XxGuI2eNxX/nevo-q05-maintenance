// ต้องแสดงแจ้งเตือนทุกครั้งที่ได้รับ push ไม่งั้น iOS จะยกเลิกสิทธิ์
self.addEventListener("push", (event) => {
  let data = {};
  try { data = event.data.json(); } catch {}
  event.waitUntil(self.registration.showNotification(data.title || "NEVO Q05", {
    body: data.body || "",
    icon: "apple-touch-icon.png",
    data: { url: data.url || "./" },
  }));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow(event.notification.data.url));
});
