/* CABO VIAGENS — tema automático por horário local do dispositivo
   Claro: 05:30 até antes de 17:30
   Escuro: 17:30 até antes de 05:30
*/
(() => {
  const root = document.documentElement;
  const meta = document.getElementById("themeColorMeta");

  const applyScheduledTheme = () => {
    const now = new Date();
    const minutes = now.getHours() * 60 + now.getMinutes();
    const dayStart = 5 * 60 + 30;   // 05:30
    const nightStart = 17 * 60 + 30; // 17:30
    const isDay = minutes >= dayStart && minutes < nightStart;
    const theme = isDay ? "light" : "dark";

    root.setAttribute("data-theme", theme);
    if (meta) meta.setAttribute("content", isDay ? "#F3F6FA" : "#0B111B");
  };

  applyScheduledTheme();
  // Reavalia periodicamente para atualizar o tema enquanto o app permanece aberto.
  window.setInterval(applyScheduledTheme, 30 * 1000);

  // Reavalia também quando o usuário retorna ao aplicativo após deixá-lo em segundo plano.
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) applyScheduledTheme();
  });
  window.addEventListener("focus", applyScheduledTheme);
})();
