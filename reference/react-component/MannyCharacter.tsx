// ─────────────────────────────────────────────────────────────────────────────
//  Manny — MandrelV2 Mascot · SVG Character
// ─────────────────────────────────────────────────────────────────────────────

import type { MannyCharacterProps } from "./types";
import { MANNY_STATES } from "./types";

export function MannyCharacter({ state, size = 120 }: MannyCharacterProps) {
  const cls = `manny-state-${state}`;

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      style={{ overflow: "visible" }}
      aria-label={`Manny — ${state}`}
      role="img"
    >
      {/* ── THINKING: orbit rings ── */}
      {state === MANNY_STATES.THINKING && (
        <>
          <circle className="manny-orbit-dot" cx="50" cy="22" r="4" fill="#44aaff" opacity="0.9" />
          <circle className="manny-orbit-dot-r" cx="50" cy="22" r="3" fill="#88ccff" opacity="0.7" />
          <ellipse cx="50" cy="22" rx="28" ry="10" fill="none" stroke="#44aaff" strokeWidth="0.5" opacity="0.3" />
        </>
      )}

      {/* ── SUCCESS: stars ── */}
      {state === MANNY_STATES.SUCCESS && (
        <>
          <text className="manny-star-1" x="18" y="22" fontSize="14" textAnchor="middle">⭐</text>
          <text className="manny-star-2" x="82" y="18" fontSize="10" textAnchor="middle">✦</text>
          <text className="manny-star-3" x="72" y="30" fontSize="12" textAnchor="middle">★</text>
        </>
      )}

      {/* ── ALERT: exclamation ── */}
      {state === MANNY_STATES.ALERT && (
        <text className="manny-exclaim" x="72" y="20" fontSize="20" textAnchor="middle" fill="#ff4444">!</text>
      )}

      {/* ── SLEEPING: zzz ── */}
      {state === MANNY_STATES.SLEEPING && (
        <>
          <text className="manny-zzz-1" x="68" y="28" fontSize="10" fill="#8899cc" opacity="0">z</text>
          <text className="manny-zzz-2" x="68" y="28" fontSize="13" fill="#6677bb" opacity="0">Z</text>
          <text className="manny-zzz-3" x="68" y="28" fontSize="16" fill="#445599" opacity="0">Z</text>
        </>
      )}

      {/* ─── MAIN CHARACTER BODY ─── */}
      <g className={cls}>
        {/* Shadow */}
        <ellipse cx="50" cy="96" rx="22" ry="4" fill="#000" opacity="0.3" />

        {/* Body */}
        <rect x="32" y="38" width="36" height="46" rx="6" fill="url(#manny-bodyGrad)" />

        {/* Collar / cap top */}
        <rect x="28" y="34" width="44" height="12" rx="5" fill="url(#manny-collarGrad)" />
        <rect x="30" y="35" width="20" height="3" rx="2" fill="rgba(255,255,255,0.25)" />

        {/* Feet */}
        <rect x="34" y="80" width="10" height="8" rx="3" fill="#c44d1a" />
        <rect x="56" y="80" width="10" height="8" rx="3" fill="#c44d1a" />

        {/* Belt ring */}
        <rect x="30" y="60" width="40" height="5" rx="2" fill="#b84400" opacity="0.7" />
        <rect x="30" y="61" width="40" height="1.5" rx="1" fill="rgba(255,180,80,0.4)" />

        {/* Chest plate */}
        <rect x="37" y="44" width="26" height="14" rx="3" fill="rgba(0,0,0,0.2)" />
        <rect x="39" y="46" width="22" height="10" rx="2" fill="url(#manny-screenGrad)" />
        {/* Scanlines */}
        {[47, 49, 51, 53].map((y) => (
          <rect key={y} x="39" y={y} width="22" height="1" fill="rgba(0,255,180,0.2)" />
        ))}

        {/* Head */}
        <rect x="30" y="12" width="40" height="28" rx="8" fill="url(#manny-headGrad)" />
        <rect x="32" y="13" width="16" height="5" rx="3" fill="rgba(255,255,255,0.2)" />

        {/* ── Eyes ── */}
        <g className="manny-eye-blink">
          {state === MANNY_STATES.ALERT ? (
            <>
              <rect className="manny-alert-eye" x="36" y="21" width="10" height="10" rx="2" fill="#ff4444" />
              <rect className="manny-alert-eye" x="54" y="21" width="10" height="10" rx="2" fill="#ff4444" />
            </>
          ) : state === MANNY_STATES.SLEEPING ? (
            <>
              <line x1="35" y1="26" x2="47" y2="26" stroke="#aac" strokeWidth="3" strokeLinecap="round" />
              <line x1="53" y1="26" x2="65" y2="26" stroke="#aac" strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <>
              <rect
                x="36" y="21" width="10" height="10" rx="2"
                fill={state === MANNY_STATES.THINKING ? "#44aaff" : state === MANNY_STATES.SUCCESS ? "#ffdd44" : "#ff6b2b"}
              />
              <rect
                x="54" y="21" width="10" height="10" rx="2"
                fill={state === MANNY_STATES.THINKING ? "#44aaff" : state === MANNY_STATES.SUCCESS ? "#ffdd44" : "#ff6b2b"}
              />
              <rect x="39" y="24" width="4" height="4" rx="1" fill="rgba(0,0,0,0.7)" />
              <rect x="57" y="24" width="4" height="4" rx="1" fill="rgba(0,0,0,0.7)" />
            </>
          )}
        </g>

        {/* ── Mouth ── */}
        {state === MANNY_STATES.SUCCESS  && <path d="M 38 36 Q 50 42 62 36" fill="none" stroke="#ffdd44" strokeWidth="2.5" strokeLinecap="round" />}
        {state === MANNY_STATES.ALERT    && <path d="M 38 38 Q 50 34 62 38" fill="none" stroke="#ff4444" strokeWidth="2.5" strokeLinecap="round" />}
        {state === MANNY_STATES.SLEEPING && <path d="M 40 36 Q 50 38 60 36" fill="none" stroke="#8899cc" strokeWidth="2" strokeLinecap="round" />}
        {state === MANNY_STATES.WORKING  && <path d="M 40 35 L 60 35" fill="none" stroke="#ff6b2b" strokeWidth="2.5" strokeLinecap="round" />}
        {(state === MANNY_STATES.IDLE || state === MANNY_STATES.THINKING) && (
          <path d="M 40 36 Q 50 39 60 36" fill="none" stroke="#ff8855" strokeWidth="2" strokeLinecap="round" />
        )}

        {/* ── Arms ── */}
        {state !== MANNY_STATES.WORKING && (
          <rect x="18" y="42" width="14" height="8" rx="4" fill="#cc5522" />
        )}

        {state === MANNY_STATES.WORKING ? (
          <g className="manny-hammer-arm">
            <rect x="60" y="36" width="20" height="6" rx="3" fill="#cc5522" />
            <rect x="76" y="28" width="12" height="16" rx="3" fill="#888" />
            <rect x="76" y="29" width="12" height="4" rx="2" fill="#aaa" />
            <circle className="manny-spark-1" cx="74" cy="60" r="2.5" fill="#ffcc00" />
            <circle className="manny-spark-2" cx="74" cy="60" r="2" fill="#ff6600" />
          </g>
        ) : (
          <rect x="68" y="42" width="14" height="8" rx="4" fill="#cc5522" />
        )}

        {/* ── Chest screen content by state ── */}
        {state === MANNY_STATES.THINKING && (
          <>
            <circle className="manny-think-dot-1" cx="44" cy="51" r="3" fill="#44aaff" />
            <circle className="manny-think-dot-2" cx="50" cy="51" r="3" fill="#44aaff" />
            <circle className="manny-think-dot-3" cx="56" cy="51" r="3" fill="#44aaff" />
          </>
        )}
        {state === MANNY_STATES.WORKING && (
          <rect className="manny-progress-pulse" x="39" y="48" width="22" height="4" rx="2" fill="#ff6b2b" opacity="0.8" />
        )}
        {state === MANNY_STATES.SUCCESS && (
          <path d="M 42 51 L 47 56 L 58 46" fill="none" stroke="#ffdd44" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        )}
      </g>

      {/* ─── SVG Gradient Defs ─── */}
      <defs>
        <linearGradient id="manny-bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#e86030" />
          <stop offset="50%"  stopColor="#c04820" />
          <stop offset="100%" stopColor="#8b2f0a" />
        </linearGradient>
        <linearGradient id="manny-collarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#f07040" />
          <stop offset="100%" stopColor="#a03010" />
        </linearGradient>
        <linearGradient id="manny-headGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#d85528" />
          <stop offset="100%" stopColor="#8b2f0a" />
        </linearGradient>
        <radialGradient id="manny-screenGrad" cx="30%" cy="30%">
          <stop offset="0%"   stopColor="#113322" />
          <stop offset="100%" stopColor="#001a0d" />
        </radialGradient>
      </defs>
    </svg>
  );
}
