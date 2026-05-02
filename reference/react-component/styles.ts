// ─────────────────────────────────────────────────────────────────────────────
//  Manny — MandrelV2 Mascot · CSS Keyframes
//  Injected as a <style> tag via MannyStyles component
// ─────────────────────────────────────────────────────────────────────────────

export const MANNY_STYLES = `
  @keyframes manny-idle-bob {
    0%, 100% { transform: translateY(0px) rotate(-1deg); }
    50%       { transform: translateY(-6px) rotate(1deg); }
  }
  @keyframes manny-idle-glow {
    0%, 100% { filter: drop-shadow(0 0 6px #ff6b2b) drop-shadow(0 0 12px #ff3a00); }
    50%       { filter: drop-shadow(0 0 12px #ffaa44) drop-shadow(0 0 24px #ff6b2b); }
  }
  @keyframes manny-eye-blink {
    0%, 90%, 100% { transform: scaleY(1); }
    95%           { transform: scaleY(0.05); }
  }
  @keyframes manny-think-orbit {
    from { transform: rotate(0deg) translateX(28px) rotate(0deg); }
    to   { transform: rotate(360deg) translateX(28px) rotate(-360deg); }
  }
  @keyframes manny-think-orbit-reverse {
    from { transform: rotate(0deg) translateX(28px) rotate(0deg); }
    to   { transform: rotate(-360deg) translateX(28px) rotate(360deg); }
  }
  @keyframes manny-think-body {
    0%, 100% { transform: rotate(-3deg); }
    50%      { transform: rotate(3deg); }
  }
  @keyframes manny-think-pulse {
    0%, 100% { opacity: 0.4; r: 3; }
    50%      { opacity: 1.0; r: 5; }
  }
  @keyframes manny-work-hammer {
    0%   { transform: rotate(-40deg) translateY(0); }
    40%  { transform: rotate(30deg) translateY(4px); }
    50%  { transform: rotate(35deg) translateY(5px); }
    60%  { transform: rotate(-40deg) translateY(0); }
    100% { transform: rotate(-40deg) translateY(0); }
  }
  @keyframes manny-spark1 {
    0%, 60%, 100% { opacity: 0; transform: translate(0,0) scale(0); }
    55%  { opacity: 1; transform: translate(8px, -6px) scale(1); }
    65%  { opacity: 0; transform: translate(14px, -12px) scale(0.5); }
  }
  @keyframes manny-spark2 {
    0%, 60%, 100% { opacity: 0; transform: translate(0,0) scale(0); }
    57%  { opacity: 1; transform: translate(-6px, -8px) scale(1); }
    67%  { opacity: 0; transform: translate(-10px, -16px) scale(0.5); }
  }
  @keyframes manny-work-bounce {
    0%, 100% { transform: translateY(0); }
    25%      { transform: translateY(-3px); }
    50%      { transform: translateY(0); }
    75%      { transform: translateY(-1px); }
  }
  @keyframes manny-success-jump {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    20%      { transform: translateY(-20px) rotate(-5deg); }
    40%      { transform: translateY(-22px) rotate(5deg); }
    60%      { transform: translateY(-10px) rotate(-2deg); }
    80%      { transform: translateY(-2px) rotate(1deg); }
  }
  @keyframes manny-success-star {
    0%    { opacity: 0; transform: scale(0) rotate(0deg); }
    30%   { opacity: 1; transform: scale(1.2) rotate(180deg); }
    70%   { opacity: 1; transform: scale(1) rotate(270deg); }
    100%  { opacity: 0; transform: scale(0) rotate(360deg); }
  }
  @keyframes manny-success-glow {
    0%, 100% { filter: drop-shadow(0 0 8px #ffdd44) drop-shadow(0 0 20px #ff8800); }
    50%      { filter: drop-shadow(0 0 20px #ffff88) drop-shadow(0 0 40px #ffcc00); }
  }
  @keyframes manny-alert-shake {
    0%, 100% { transform: translateX(0); }
    15%      { transform: translateX(-6px) rotate(-4deg); }
    30%      { transform: translateX(6px) rotate(4deg); }
    45%      { transform: translateX(-4px) rotate(-2deg); }
    60%      { transform: translateX(4px) rotate(2deg); }
    75%      { transform: translateX(-2px); }
  }
  @keyframes manny-alert-eye-flash {
    0%, 49%, 100% { fill: #ff4444; }
    50%, 99%      { fill: #ffff00; }
  }
  @keyframes manny-alert-exclaim {
    0%, 100% { transform: scale(1); opacity: 1; }
    50%      { transform: scale(1.3); opacity: 0.8; }
  }
  @keyframes manny-sleep-droop {
    0%, 100% { transform: rotate(5deg) translateY(2px); }
    50%      { transform: rotate(8deg) translateY(5px); }
  }
  @keyframes manny-sleep-zzz {
    0%   { opacity: 0; transform: translate(0px, 0px) scale(0.5); }
    20%  { opacity: 1; transform: translate(4px, -8px) scale(0.7); }
    80%  { opacity: 0.7; transform: translate(14px, -24px) scale(1); }
    100% { opacity: 0; transform: translate(18px, -32px) scale(1.2); }
  }
  @keyframes manny-sleep-zzz2 {
    0%   { opacity: 0; transform: translate(0px, 0px) scale(0.5); }
    20%  { opacity: 1; transform: translate(6px, -10px) scale(0.9); }
    80%  { opacity: 0.7; transform: translate(18px, -30px) scale(1.3); }
    100% { opacity: 0; transform: translate(24px, -42px) scale(1.5); }
  }
  @keyframes manny-progress-pulse {
    0%, 100% { opacity: 0.6; }
    50%      { opacity: 1.0; }
  }

  .manny-state-idle     { animation: manny-idle-bob 2s ease-in-out infinite, manny-idle-glow 2s ease-in-out infinite; }
  .manny-state-thinking { animation: manny-think-body 1.2s ease-in-out infinite; filter: drop-shadow(0 0 8px #44aaff) drop-shadow(0 0 16px #0066ff); }
  .manny-state-working  { animation: manny-work-bounce 0.6s ease-in-out infinite; filter: drop-shadow(0 0 6px #ff6b2b) drop-shadow(0 0 16px #ff3a00); }
  .manny-state-success  { animation: manny-success-jump 0.8s ease-out infinite, manny-success-glow 0.5s ease-in-out infinite; }
  .manny-state-alert    { animation: manny-alert-shake 0.5s ease-in-out infinite; filter: drop-shadow(0 0 8px #ff2222) drop-shadow(0 0 20px #ff0000); }
  .manny-state-sleeping { animation: manny-sleep-droop 3s ease-in-out infinite; filter: drop-shadow(0 0 4px #4455aa) drop-shadow(0 0 8px #223366); }

  .manny-eye-blink   { animation: manny-eye-blink 4s ease-in-out infinite; transform-origin: center; }
  .manny-orbit-dot   { animation: manny-think-orbit 1.5s linear infinite; transform-origin: 50px 50px; }
  .manny-orbit-dot-r { animation: manny-think-orbit-reverse 1.5s linear infinite; animation-delay: -0.75s; transform-origin: 50px 50px; }
  .manny-think-dot-1 { animation: manny-think-pulse 1s ease-in-out infinite; }
  .manny-think-dot-2 { animation: manny-think-pulse 1s ease-in-out infinite; animation-delay: 0.33s; }
  .manny-think-dot-3 { animation: manny-think-pulse 1s ease-in-out infinite; animation-delay: 0.66s; }
  .manny-hammer-arm  { animation: manny-work-hammer 0.6s ease-in-out infinite; transform-origin: 44px 36px; }
  .manny-spark-1     { animation: manny-spark1 0.6s ease-out infinite; }
  .manny-spark-2     { animation: manny-spark2 0.6s ease-out infinite; animation-delay: 0.05s; }
  .manny-star-1      { animation: manny-success-star 1.2s ease-out infinite; animation-delay: 0s; }
  .manny-star-2      { animation: manny-success-star 1.2s ease-out infinite; animation-delay: 0.3s; }
  .manny-star-3      { animation: manny-success-star 1.2s ease-out infinite; animation-delay: 0.6s; }
  .manny-alert-eye   { animation: manny-alert-eye-flash 0.3s steps(1) infinite; }
  .manny-exclaim     { animation: manny-alert-exclaim 0.5s ease-in-out infinite; transform-origin: center; }
  .manny-zzz-1       { animation: manny-sleep-zzz  2.4s ease-in-out infinite; animation-delay: 0s; }
  .manny-zzz-2       { animation: manny-sleep-zzz2 2.4s ease-in-out infinite; animation-delay: 0.8s; }
  .manny-zzz-3       { animation: manny-sleep-zzz  2.4s ease-in-out infinite; animation-delay: 1.6s; }
  .manny-progress-pulse { animation: manny-progress-pulse 0.8s ease-in-out infinite; }

  .manny-overlay-enter {
    animation: manny-overlay-in 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  }
  .manny-overlay-exit {
    animation: manny-overlay-out 0.2s ease-in forwards;
  }
  @keyframes manny-overlay-in {
    from { opacity: 0; transform: scale(0.85) translateY(12px); }
    to   { opacity: 1; transform: scale(1) translateY(0); }
  }
  @keyframes manny-overlay-out {
    from { opacity: 1; transform: scale(1) translateY(0); }
    to   { opacity: 0; transform: scale(0.9) translateY(8px); }
  }
`;
