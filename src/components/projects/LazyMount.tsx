"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Monta su contenido recién cuando se acerca a la pantalla. Sirve para las demos de proyectos:
 * no suman DOM ni hidratación a la carga inicial.
 */
export function LazyMount({ children, margin = "900px 0px" }: { children: ReactNode; margin?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return (
    <div ref={ref} className="h-full">
      {show ? children : null}
    </div>
  );
}
