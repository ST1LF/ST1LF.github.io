importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAsbYDxbTMNdcQjrUI9_O6MNv9-vwjSNIc",
  authDomain: "psina-687b9.firebaseapp.com",
  projectId: "psina-687b9",
  messagingSenderId: "117680586779",
  appId: "1:117680586779:web:40adbc82306159f584b8be"
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const url = event.notification.data?.url || self.location.origin;

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
      const existing = list.find(c => "focus" in c);
      if (existing) return existing.focus();
      return clients.openWindow?.(url);
    })
  );
});

firebase.messaging().onBackgroundMessage(payload => {
  if (payload.notification) return;

  return self.registration.showNotification(
    payload.data?.title || "Silent Hill",
    {
      body: payload.data?.body || "Получено новое уведомление.",
      icon: "./images/file.png",
      data: { url: payload.data?.url || self.location.origin }
    }
  );
});
