/** Грубе визначення типу пристрою за user-agent (для повідомлення в Telegram) */
export function describeDevice(ua: string | null): string {
  if (!ua) return "Невідомо";
  const s = ua.toLowerCase();

  const type = /ipad|tablet|(android(?!.*mobile))/.test(s)
    ? "Планшет"
    : /mobi|iphone|ipod|android/.test(s)
      ? "Телефон"
      : "Комп'ютер";

  const os = /iphone|ipad|ipod/.test(s)
    ? "iOS"
    : /android/.test(s)
      ? "Android"
      : /windows/.test(s)
        ? "Windows"
        : /mac os x|macintosh/.test(s)
          ? "macOS"
          : /linux/.test(s)
            ? "Linux"
            : "інша ОС";

  const browser = /edg\//.test(s)
    ? "Edge"
    : /opr\/|opera/.test(s)
      ? "Opera"
      : /firefox|fxios/.test(s)
        ? "Firefox"
        : /chrome|crios/.test(s)
          ? "Chrome"
          : /safari/.test(s)
            ? "Safari"
            : "інший браузер";

  return `${type} · ${os} · ${browser}`;
}
