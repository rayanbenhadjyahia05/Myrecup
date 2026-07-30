// Applique le thème avant le premier rendu pour éviter le "flash" clair/sombre.
const script = `(function(){try{var t=localStorage.getItem('sa7ti-theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

export default function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
