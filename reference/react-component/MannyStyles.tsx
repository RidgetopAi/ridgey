// ─────────────────────────────────────────────────────────────────────────────
//  Manny — MandrelV2 Mascot · Style Injector
//  Drop <MannyStyles /> once, high in your component tree (e.g. App.tsx)
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect } from "react";
import { MANNY_STYLES } from "./styles";

const STYLE_ID = "manny-keyframes";

export function MannyStyles() {
  useEffect(() => {
    if (document.getElementById(STYLE_ID)) return;
    const el = document.createElement("style");
    el.id = STYLE_ID;
    el.textContent = MANNY_STYLES;
    document.head.appendChild(el);
    return () => { document.getElementById(STYLE_ID)?.remove(); };
  }, []);

  return null;
}
