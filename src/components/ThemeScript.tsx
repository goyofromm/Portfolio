export function ThemeScript() {
  const script = `
    (function () {
      try {
        var storageKey = 'flowerdev-theme';
        var stored = localStorage.getItem(storageKey);
        var theme = stored === 'light' || stored === 'dark'
          ? stored
          : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        document.documentElement.classList.toggle('dark', theme === 'dark');
      } catch (e) {}
    })();
  `;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
