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
      // No iPhone, o app em segundo plano fica pausado e perde uma mensagem mandada
      // antes de voltar à frente. Por isso: primeiro traz para a frente, depois
      // troca a tela. Se a mensagem não servir, abre o endereço direto.
      return open
        .focus()
        .then((client) => {
          const target = client || open;
          if (new URL(target.url).href === url) return target;
          if (typeof target.navigate === "function") return target.navigate(url);
          target.postMessage({ open: event.notification.data });
          return target;
        })
        .catch(() => self.clients.openWindow(url));
    })
  );
});
