// El asterisco de ocho rayos (design/logo-mark.svg, el mismo de Argos). Siempre en tinta:
// toma el color del texto (currentColor). Decorativo salvo que se pase un label.
const RAYS = [0, 45, 90, 135, 180, 225, 270, 315];

export function Mark({ className, label }: { className?: string; label?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="currentColor"
      className={className}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      {RAYS.map((a) => (
        <polygon key={a} points="49.1,50 50.9,50 54.8,3 45.2,3" transform={a ? `rotate(${a} 50 50)` : undefined} />
      ))}
    </svg>
  );
}
