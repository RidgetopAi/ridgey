// ─────────────────────────────────────────────────────────────────────────────
//  Manny — MandrelV2 Mascot · Types
// ─────────────────────────────────────────────────────────────────────────────

export const MANNY_STATES = {
  IDLE:     "idle",
  THINKING: "thinking",
  WORKING:  "working",
  SUCCESS:  "success",
  ALERT:    "alert",
  SLEEPING: "sleeping",
} as const;

export type MannyState = typeof MANNY_STATES[keyof typeof MANNY_STATES];

export interface MannyOverlayProps {
  /** Current animation state — hook this to your API call lifecycle */
  state: MannyState;
  /** Message to display. Falls back to default state message if omitted. */
  message?: string;
  /** Called when user clicks the dismiss (×) button */
  onDismiss?: () => void;
  /** Show/hide the overlay entirely */
  visible?: boolean;
  /** Size of the character SVG in px (default: 120) */
  size?: number;
}

export interface MannyCharacterProps {
  state: MannyState;
  size?: number;
}
