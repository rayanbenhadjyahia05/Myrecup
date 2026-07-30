/* eslint-disable @next/next/no-img-element */
// Logo Sa7ti : symbole (image) + mot « Sa7ti » avec le 7 en vert menthe.
// Le texte utilise le token `ink` pour rester lisible en clair comme en sombre.

export default function Logo({
  markSize = 36,
  textClass = "text-xl",
  showText = true,
}: {
  markSize?: number;
  textClass?: string;
  showText?: boolean;
}) {
  return (
    <span className="flex items-center gap-2">
      <img
        src="/logo-mark.png"
        alt="Sa7ti"
        width={markSize}
        height={markSize}
        style={{ width: markSize, height: markSize }}
      />
      {showText && (
        <span className={`${textClass} font-bold tracking-tight`}>
          <span className="text-ink">Sa</span>
          <span className="text-mint">7</span>
          <span className="text-ink">ti</span>
        </span>
      )}
    </span>
  );
}
