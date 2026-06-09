export const BOXER_ASSETS = Object.freeze({
  bag: `
    <svg viewBox="0 0 100 120" width="100%" height="100%">
      <!-- Hanging Chain -->
      <line x1="50" y1="0" x2="50" y2="25" stroke="#777" stroke-width="4" />
      <circle cx="50" cy="12" r="4" fill="none" stroke="#777" stroke-width="2" />
      <!-- Hanger Cap -->
      <rect x="40" y="25" width="20" height="8" rx="2" fill="#ff0055" />
      <!-- Canvas Heavy Bag -->
      <rect x="30" y="33" width="40" height="70" rx="15" fill="#c2a67a" stroke="#fff" stroke-width="3" />
      <!-- Stripe Accents -->
      <rect x="30" y="50" width="40" height="8" fill="#a4885c" />
      <rect x="30" y="75" width="40" height="8" fill="#a4885c" />
      <!-- Stitch lines (Retro details) -->
      <line x1="50" y1="33" x2="50" y2="103" stroke="#5d4c35" stroke-dasharray="3,3" stroke-width="2" />
    </svg>
  `,
  glove: `
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <!-- Wrist Cuff -->
      <rect x="35" y="65" width="30" height="20" rx="3" fill="#ff0055" stroke="#fff" stroke-width="3" />
      <rect x="35" y="72" width="30" height="5" fill="#39ff14" />
      <!-- Main Glove Body -->
      <rect x="30" y="25" width="40" height="42" rx="15" fill="#ff0055" stroke="#fff" stroke-width="3" />
      <!-- Glove Thumb -->
      <rect x="18" y="40" width="16" height="20" rx="8" fill="#ff0055" stroke="#fff" stroke-width="3" />
      <!-- Punch highlight -->
      <path d="M 60 35 Q 65 45 60 55" fill="none" stroke="#fff" stroke-width="2" />
    </svg>
  `,
  fighterNeutral: `
    <svg viewBox="0 0 100 120" width="100%" height="100%">
      <!-- Head / Hair -->
      <circle cx="50" cy="30" r="10" fill="#ff0055" stroke="#fff" stroke-width="3" />
      <!-- Body -->
      <line x1="50" y1="40" x2="50" y2="80" stroke="#ff0055" stroke-width="4" />
      <!-- Guard Arms -->
      <path d="M 50 50 L 35 48 L 30 38" fill="none" stroke="#ff0055" stroke-width="4" stroke-linecap="round" />
      <path d="M 50 50 L 65 48 L 70 38" fill="none" stroke="#ff0055" stroke-width="4" stroke-linecap="round" />
      <!-- Red Gloves -->
      <circle cx="30" cy="35" r="6" fill="#39ff14" />
      <circle cx="70" cy="35" r="6" fill="#39ff14" />
      <!-- Legs (Boxing stance) -->
      <line x1="50" y1="80" x2="40" y2="105" stroke="#ff0055" stroke-width="4" />
      <line x1="50" y1="80" x2="60" y2="105" stroke="#ff0055" stroke-width="4" />
    </svg>
  `,
  fighterPunching: `
    <svg viewBox="0 0 100 120" width="100%" height="100%">
      <!-- Head -->
      <circle cx="45" cy="32" r="10" fill="#ff0055" stroke="#fff" stroke-width="3" />
      <!-- Body (leaning forward) -->
      <line x1="45" y1="42" x2="55" y2="80" stroke="#ff0055" stroke-width="4" />
      <!-- Left Hand Guarding -->
      <path d="M 48 50 L 33 45 L 30 35" fill="none" stroke="#ff0055" stroke-width="4" stroke-linecap="round" />
      <!-- Right Hand Extended Punch -->
      <path d="M 50 50 L 78 45 L 90 45" fill="none" stroke="#ff0055" stroke-width="4" stroke-linecap="round" />
      <!-- Gloves -->
      <circle cx="30" cy="32" r="6" fill="#39ff14" />
      <circle cx="92" cy="45" r="7" fill="#39ff14" />
      <!-- Stance -->
      <line x1="55" y1="80" x2="40" y2="105" stroke="#ff0055" stroke-width="4" />
      <line x1="55" y1="80" x2="70" y2="105" stroke="#ff0055" stroke-width="4" />
    </svg>
  `,
  opponentTemplate: `
    <svg viewBox="0 0 100 120" width="100%" height="100%">
      <!-- Opponent Head -->
      <circle cx="50" cy="30" r="10" fill="#00ffff" stroke="#fff" stroke-width="3" />
      <!-- Body -->
      <line x1="50" y1="40" x2="50" y2="80" stroke="#00ffff" stroke-width="4" />
      <!-- Arms -->
      <path d="M 50 50 L 30 55 L 20 60" fill="none" stroke="#00ffff" stroke-width="4" stroke-linecap="round" />
      <path d="M 50 50 L 70 55 L 80 60" fill="none" stroke="#00ffff" stroke-width="4" stroke-linecap="round" />
      <!-- Gloves -->
      <circle cx="18" cy="62" r="6" fill="#ff0055" />
      <circle cx="82" cy="62" r="6" fill="#ff0055" />
      <!-- Legs -->
      <line x1="50" y1="80" x2="42" y2="105" stroke="#00ffff" stroke-width="4" />
      <line x1="50" y1="80" x2="58" y2="105" stroke="#00ffff" stroke-width="4" />
    </svg>
  `,
});
