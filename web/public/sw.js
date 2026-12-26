// Só avisos: o app não guarda nada para uso sem internet.

self.addEventListener("push", (event) => {
  const { title, body, url } = event.data.json();
  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      icon: "/icon-192.png",
      // Avisos da mesma tela se substituem em vez de se acumular.
      tag: url,
      renotify: true,
      data: url,
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = new URL(event.notification.data, self.location.origin).href;
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((windows) => {
      // Não tira ninguém de uma partida ao vivo: ela tem relógio.
      const open = windows.find((w) => !new URL(w.url).pathname.startsWith("/jogar/online"));
      if (!open) return self.clients.openWindow(url);
      open.postMessage({ open: event.notification.data });
      return open.focus();
    })
  );
});
