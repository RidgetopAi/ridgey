// ─────────────────────────────────────────────────────────────────────────────
//  Manny — MandrelV2 Mascot · Blocking Overlay
//  Full-screen backdrop with centered Manny. Used for auth loading, etc.
// ─────────────────────────────────────────────────────────────────────────────

import type { MannyState } from "./types";
import { MannyOverlay } from "./MannyOverlay";

interface MannyBlockingProps {
  state: MannyState;
  message?: string;
}

export function MannyBlocking({ state, message }: MannyBlockingProps) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0, 0, 0, 0.85)",
        backdropFilter: "blur(4px)",
      }}
    >
      <MannyOverlay state={state} message={message} size={120} />
    </div>
  );
}
