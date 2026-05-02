// ─────────────────────────────────────────────────────────────────────────────
//  Manny — MandrelV2 Mascot · Overlay Widget
//  Usage:
//    <MannyOverlay state={modelState} message="Custom message..." visible />
//
//  Hook state to your API lifecycle:
//    idle     → default / waiting
//    thinking → prompt submitted, waiting for first token
//    working  → streaming response
//    success  → generation complete
//    alert    → error / user attention needed
//    sleeping → idle timeout / no activity
// ─────────────────────────────────────────────────────────────────────────────

import type { MannyOverlayProps } from "./types";
import { MannyCharacter } from "./MannyCharacter";

const DEFAULT_MESSAGES: Record<string, string> = {
  idle:     "Ready when you are, boss.",
  thinking: "Connecting the forge nodes...",
  working:  "Hammering out your request. Hold tight.",
  success:  "Nailed it. Clean as a fresh billet.",
  alert:    "Hey! Something needs your attention.",
  sleeping: "zzz... wake me when there's work...",
};

const STATE_LABELS: Record<string, string> = {
  idle:     "Idle",
  thinking: "Thinking...",
  working:  "Processing",
  success:  "Complete",
  alert:    "Alert",
  sleeping: "Sleeping",
};

const PROGRESS_WIDTH: Record<string, string> = {
  idle:     "20%",
  thinking: "40%",
  working:  "65%",
  success:  "100%",
  alert:    "15%",
  sleeping: "0%",
};

export function MannyOverlay({
  state,
  message,
  onDismiss,
  visible = true,
  size = 100,
}: MannyOverlayProps) {
  if (!visible) return null;

  const displayMessage = message ?? DEFAULT_MESSAGES[state] ?? "";

  return (
    <div
      className="manny-overlay-enter"
      style={{
        position: "relative",
        background: "linear-gradient(135deg, #12100e 0%, #1a1208 100%)",
        border: "1px solid rgba(255, 107, 43, 0.35)",
        borderRadius: "16px",
        padding: "16px 20px",
        display: "flex",
        alignItems: "center",
        gap: "16px",
        maxWidth: "360px",
        boxShadow: [
          "0 0 0 1px rgba(255,107,43,0.08)",
          "0 8px 32px rgba(0,0,0,0.6)",
          "0 0 60px rgba(255,80,0,0.06)",
        ].join(", "),
        userSelect: "none",
      }}
    >
      {/* Edge glow */}
      <div style={{
        position: "absolute", inset: 0, borderRadius: "16px",
        background: "linear-gradient(135deg, rgba(255,107,43,0.06) 0%, transparent 50%)",
        pointerEvents: "none",
      }} />

      {/* Character */}
      <div style={{ flexShrink: 0 }}>
        <MannyCharacter state={state} size={size} />
      </div>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        {/* Label row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "6px" }}>
          <span style={{
            fontFamily: "monospace",
            fontWeight: 700,
            fontSize: "10px",
            letterSpacing: "0.18em",
            color: "rgba(255,107,43,0.65)",
            textTransform: "uppercase",
          }}>
            MANNY — {STATE_LABELS[state]}
          </span>
          {onDismiss && (
            <button
              onClick={onDismiss}
              aria-label="Dismiss"
              style={{
                background: "none",
                border: "none",
                color: "rgba(255,150,100,0.4)",
                cursor: "pointer",
                fontSize: "14px",
                lineHeight: 1,
                padding: "0 0 0 8px",
                transition: "color 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,150,100,0.9)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,150,100,0.4)")}
            >
              ×
            </button>
          )}
        </div>

        {/* Message */}
        <div style={{
          fontFamily: "monospace",
          fontSize: "12px",
          color: "#f0d0b0",
          lineHeight: 1.55,
          marginBottom: "12px",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
        }}>
          {displayMessage}
        </div>

        {/* Progress bar */}
        <div style={{
          width: "100%",
          height: "2px",
          background: "rgba(255,107,43,0.12)",
          borderRadius: "1px",
          overflow: "hidden",
        }}>
          <div style={{
            height: "100%",
            background: "linear-gradient(90deg, #ff6b2b, #ffaa44)",
            width: PROGRESS_WIDTH[state] ?? "0%",
            transition: "width 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
            ...(state === "working" ? { animationName: "manny-progress-pulse", animationDuration: "0.8s", animationIterationCount: "infinite" } : {}),
          }} />
        </div>
      </div>
    </div>
  );
}
