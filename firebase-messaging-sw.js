/* Firebase Cloud Messaging service worker for Silent Hill.
   Public Firebase web configuration only; never put private server keys here. */

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || self.location.origin;
  event.waitUntil((async () => {
    const windows = await clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of windows) {
      if ("focus" in client) {
        await client.focus();
        if ("navigate" in client && targetUrl) await client.navigate(targetUrl);
        return;
      }
    }
    if (clients.openWindow) await clients.openWindow(targetUrl);
  })();
});

importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAsbYDxbTMNdcQjrUI9_O6MNv9-vwjSNIc",
  authDomain: "psina-687b9.firebaseapp.com",
  projectId: "psina-687b9",
  messagingSenderId: "117680586779",
  appId: "1:117680586779:web:40adbc82306159f584b8be"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(payload => {
  // FCM automatically displays notification payloads.
  // For data-only payloads, display a notification ourselves.
  if (payload.notification) return;

  const title = payload.data?.title || "Silent Hill";
  const options = {
    body: payload.data?.body || "Получено новое уведомление.",
    icon: "./images/file.png",
    data: { url: payload.data?.url || self.location.origin }
  };
  return self.registration.showNotification(title, options);
});
