// ─────────────────────────────────────────────────────────────────────────────
//  Manny — MandrelV2 Mascot · Public API
//
//  Quick start:
//    import { MannyOverlay, MannyStyles, MANNY_STATES } from "@/components/shared/Manny";
//
//    // In App.tsx (once):
//    <MannyStyles />
//
//    // Wherever you need the overlay:
//    <MannyOverlay
//      state={isStreaming ? MANNY_STATES.WORKING : MANNY_STATES.IDLE}
//      visible={showManny}
//      onDismiss={() => setShowManny(false)}
//    />
// ─────────────────────────────────────────────────────────────────────────────

export { MannyCharacter }  from "./MannyCharacter";
export { MannyOverlay }    from "./MannyOverlay";
export { MannyBlocking }   from "./MannyBlocking";
export { MannyStyles }     from "./MannyStyles";
export { MANNY_STATES }    from "./types";
export type { MannyState, MannyOverlayProps, MannyCharacterProps } from "./types";
