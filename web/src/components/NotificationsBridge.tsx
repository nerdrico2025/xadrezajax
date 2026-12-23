import { useEffect } from "react";
import { useNavigate } from "react-router";
import { refreshNotifications } from "@/services/notifications";

/** Leva à tela do aviso tocado com o app já aberto e mantém a inscrição em dia. */
export function NotificationsBridge() {
  const navigate = useNavigate();

  useEffect(() => {
    const worker = navigator.serviceWorker;
    if (!worker) return;
    const onMessage = (e: MessageEvent<{ open?: string }>) => {
      if (e.data?.open) navigate(e.data.open);
    };
    worker.addEventListener("message", onMessage);
    return () => worker.removeEventListener("message", onMessage);
  }, [navigate]);

  useEffect(() => {
    // Sem internet, tenta na próxima vez que abrir.
    refreshNotifications().catch(() => {});
  }, []);

  return null;
}
