import { useState, useEffect, useRef, useCallback } from "react";
import {
  Play, Pause, SkipForward, RotateCcw, Mic, MicOff,
  Volume2, VolumeX, ChevronLeft, Timer, Dumbbell, Snowflake,
  Heart, Activity, Footprints, StretchHorizontal, Target,
  CheckCircle2, Clock, Zap, ArrowRight
} from "lucide-react";

/* ─── SVG EXERCISE ILLUSTRATIONS ─── */
const ExerciseIllustration = ({ exerciseId, phase, isRest }) => {
  const showPeak = phase === "hold";
  
  const illustrations = {
    1: { // Wall Retraction
      peak: (
        <svg viewBox="0 0 300 240" fill="none">
          <rect x="220" y="20" width="12" height="220" rx="2" fill="#1e3a5f" opacity="0.3"/>
          {/* Body */}
          <circle cx="160" cy="55" r="18" fill="#64b5f6" stroke="#1e3a5f" strokeWidth="2"/>
          <line x1="160" y1="73" x2="160" y2="150" stroke="#64b5f6" strokeWidth="4" strokeLinecap="round"/>
          {/* Arms pulled BACK - peak */}
          <line x1="160" y1="95" x2="200" y2="85" stroke="#64b5f6" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="200" y1="85" x2="218" y2="95" stroke="#64b5f6" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="160" y1="95" x2="200" y2="105" stroke="#64b5f6" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="200" y1="105" x2="218" y2="95" stroke="#64b5f6" strokeWidth="3.5" strokeLinecap="round"/>
          {/* Squeeze arrows */}
          <path d="M185 70 L195 75 L185 80" stroke="#4fc3f7" strokeWidth="1.5" fill="none" opacity="0.8"/>
          <path d="M185 110 L195 105 L185 100" stroke="#4fc3f7" strokeWidth="1.5" fill="none" opacity="0.8"/>
          {/* Legs */}
          <line x1="160" y1="150" x2="145" y2="210" stroke="#64b5f6" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="160" y1="150" x2="175" y2="210" stroke="#64b5f6" strokeWidth="3.5" strokeLinecap="round"/>
          {/* Scapula highlight */}
          <ellipse cx="175" cy="95" rx="12" ry="18" fill="#4fc3f7" opacity="0.15" stroke="#4fc3f7" strokeWidth="1" strokeDasharray="3 3"/>
          <text x="80" y="95" fill="#4fc3f7" fontSize="10" fontFamily="sans-serif" opacity="0.7">SQUEEZE</text>
        </svg>
      ),
      trough: (
        <svg viewBox="0 0 300 240" fill="none">
          <rect x="220" y="20" width="12" height="220" rx="2" fill="#1e3a5f" opacity="0.3"/>
          <circle cx="160" cy="55" r="18" fill="#90caf9" stroke="#1e3a5f" strokeWidth="2" opacity="0.6"/>
          <line x1="160" y1="73" x2="160" y2="150" stroke="#90caf9" strokeWidth="4" strokeLinecap="round" opacity="0.6"/>
          {/* Arms relaxed at sides */}
          <line x1="160" y1="95" x2="185" y2="100" stroke="#90caf9" strokeWidth="3.5" strokeLinecap="round" opacity="0.6"/>
          <line x1="185" y1="100" x2="195" y2="120" stroke="#90caf9" strokeWidth="3.5" strokeLinecap="round" opacity="0.6"/>
          <line x1="160" y1="95" x2="185" y2="100" stroke="#90caf9" strokeWidth="3.5" strokeLinecap="round" opacity="0.6"/>
          <line x1="160" y1="150" x2="145" y2="210" stroke="#90caf9" strokeWidth="3.5" strokeLinecap="round" opacity="0.6"/>
          <line x1="160" y1="150" x2="175" y2="210" stroke="#90caf9" strokeWidth="3.5" strokeLinecap="round" opacity="0.6"/>
          <text x="95" y="95" fill="#90caf9" fontSize="10" fontFamily="sans-serif" opacity="0.5">RELAX</text>
        </svg>
      ),
    },
    2: { // Prone Retraction
      peak: (
        <svg viewBox="0 0 300 240" fill="none">
          <rect x="30" y="130" width="240" height="10" rx="3" fill="#1e3a5f" opacity="0.2"/>
          {/* Body lying prone */}
          <circle cx="80" cy="115" r="16" fill="#64b5f6" stroke="#1e3a5f" strokeWidth="2"/>
          <line x1="96" y1="118" x2="220" y2="125" stroke="#64b5f6" strokeWidth="4" strokeLinecap="round"/>
          {/* Arms lifted squeezing */}
          <line x1="130" y1="122" x2="125" y2="98" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <line x1="170" y1="124" x2="165" y2="100" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          {/* Upward arrows */}
          <path d="M125 108 L125 92 M120 97 L125 92 L130 97" stroke="#4fc3f7" strokeWidth="1.5" fill="none"/>
          <path d="M165 110 L165 94 M160 99 L165 94 L170 99" stroke="#4fc3f7" strokeWidth="1.5" fill="none"/>
          {/* Legs */}
          <line x1="220" y1="125" x2="240" y2="130" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <line x1="220" y1="125" x2="245" y2="128" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <text x="110" y="80" fill="#4fc3f7" fontSize="10" fontFamily="sans-serif" opacity="0.7">LIFT & SQUEEZE</text>
        </svg>
      ),
      trough: (
        <svg viewBox="0 0 300 240" fill="none">
          <rect x="30" y="130" width="240" height="10" rx="3" fill="#1e3a5f" opacity="0.2"/>
          <circle cx="80" cy="118" r="16" fill="#90caf9" stroke="#1e3a5f" strokeWidth="2" opacity="0.6"/>
          <line x1="96" y1="122" x2="220" y2="128" stroke="#90caf9" strokeWidth="4" strokeLinecap="round" opacity="0.6"/>
          <line x1="130" y1="126" x2="120" y2="135" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <line x1="170" y1="127" x2="160" y2="136" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <line x1="220" y1="128" x2="240" y2="132" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <line x1="220" y1="128" x2="245" y2="130" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <text x="120" y="155" fill="#90caf9" fontSize="10" fontFamily="sans-serif" opacity="0.5">REST DOWN</text>
        </svg>
      ),
    },
    3: { // Neck Stretch
      peak: (
        <svg viewBox="0 0 300 240" fill="none">
          <circle cx="150" cy="70" r="22" fill="#64b5f6" stroke="#1e3a5f" strokeWidth="2"/>
          <line x1="150" y1="92" x2="150" y2="170" stroke="#64b5f6" strokeWidth="4" strokeLinecap="round"/>
          {/* Head tilted to side */}
          <circle cx="170" cy="60" r="22" fill="#64b5f6" stroke="#1e3a5f" strokeWidth="2" opacity="0.4" strokeDasharray="4 3"/>
          <path d="M150 70 Q160 55 170 60" stroke="#4fc3f7" strokeWidth="1.5" fill="none" strokeDasharray="3 3"/>
          {/* Hand on head */}
          <line x1="150" y1="110" x2="120" y2="100" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <line x1="120" y1="100" x2="135" y2="70" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <line x1="150" y1="110" x2="180" y2="130" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          {/* Stretch indicator */}
          <path d="M185 55 Q195 50 190 40" stroke="#4fc3f7" strokeWidth="1.5" fill="none"/>
          <text x="85" y="195" fill="#4fc3f7" fontSize="10" fontFamily="sans-serif" opacity="0.7">GENTLE STRETCH</text>
        </svg>
      ),
      trough: (
        <svg viewBox="0 0 300 240" fill="none">
          <circle cx="150" cy="70" r="22" fill="#90caf9" stroke="#1e3a5f" strokeWidth="2" opacity="0.6"/>
          <line x1="150" y1="92" x2="150" y2="170" stroke="#90caf9" strokeWidth="4" strokeLinecap="round" opacity="0.6"/>
          <line x1="150" y1="110" x2="120" y2="140" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <line x1="150" y1="110" x2="180" y2="140" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <text x="110" y="195" fill="#90caf9" fontSize="10" fontFamily="sans-serif" opacity="0.5">NEUTRAL</text>
        </svg>
      ),
    },
    4: { // Pec Stretch Sternum 90°
      peak: (
        <svg viewBox="0 0 300 240" fill="none">
          <rect x="60" y="20" width="8" height="200" rx="2" fill="#1e3a5f" opacity="0.25"/>
          <circle cx="130" cy="60" r="18" fill="#64b5f6" stroke="#1e3a5f" strokeWidth="2"/>
          <line x1="130" y1="78" x2="130" y2="155" stroke="#64b5f6" strokeWidth="4" strokeLinecap="round"/>
          {/* Arm on doorframe at 90° */}
          <line x1="130" y1="100" x2="90" y2="95" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <line x1="90" y1="95" x2="66" y2="60" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          {/* Other arm */}
          <line x1="130" y1="100" x2="165" y2="130" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          {/* Stretch arrows on chest */}
          <path d="M115 90 L105 85" stroke="#4fc3f7" strokeWidth="1.5" fill="none"/>
          <path d="M115 110 L105 115" stroke="#4fc3f7" strokeWidth="1.5" fill="none"/>
          <text x="60" y="30" fill="#4fc3f7" fontSize="9" fontFamily="sans-serif" opacity="0.5">90°</text>
          <line x1="130" y1="155" x2="115" y2="215" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <line x1="130" y1="155" x2="145" y2="215" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <text x="145" y="95" fill="#4fc3f7" fontSize="10" fontFamily="sans-serif" opacity="0.7">PEC STRETCH</text>
        </svg>
      ),
      trough: (
        <svg viewBox="0 0 300 240" fill="none">
          <circle cx="150" cy="60" r="18" fill="#90caf9" stroke="#1e3a5f" strokeWidth="2" opacity="0.6"/>
          <line x1="150" y1="78" x2="150" y2="155" stroke="#90caf9" strokeWidth="4" strokeLinecap="round" opacity="0.6"/>
          <line x1="150" y1="100" x2="120" y2="130" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <line x1="150" y1="100" x2="180" y2="130" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <line x1="150" y1="155" x2="135" y2="215" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <line x1="150" y1="155" x2="165" y2="215" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <text x="110" y="195" fill="#90caf9" fontSize="10" fontFamily="sans-serif" opacity="0.5">RELEASE</text>
        </svg>
      ),
    },
    5: { // Pec Stretch Clavicle 120°
      peak: (
        <svg viewBox="0 0 300 240" fill="none">
          <rect x="60" y="20" width="8" height="200" rx="2" fill="#1e3a5f" opacity="0.25"/>
          <circle cx="130" cy="65" r="18" fill="#64b5f6" stroke="#1e3a5f" strokeWidth="2"/>
          <line x1="130" y1="83" x2="130" y2="160" stroke="#64b5f6" strokeWidth="4" strokeLinecap="round"/>
          {/* Arm higher - 120° */}
          <line x1="130" y1="100" x2="90" y2="85" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <line x1="90" y1="85" x2="66" y2="45" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <line x1="130" y1="100" x2="165" y2="130" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <text x="55" y="30" fill="#4fc3f7" fontSize="9" fontFamily="sans-serif" opacity="0.5">120°</text>
          <line x1="130" y1="160" x2="115" y2="215" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <line x1="130" y1="160" x2="145" y2="215" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <text x="140" y="88" fill="#4fc3f7" fontSize="10" fontFamily="sans-serif" opacity="0.7">UPPER PEC</text>
        </svg>
      ),
      trough: (
        <svg viewBox="0 0 300 240" fill="none">
          <circle cx="150" cy="60" r="18" fill="#90caf9" stroke="#1e3a5f" strokeWidth="2" opacity="0.6"/>
          <line x1="150" y1="78" x2="150" y2="155" stroke="#90caf9" strokeWidth="4" strokeLinecap="round" opacity="0.6"/>
          <line x1="150" y1="100" x2="120" y2="130" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <line x1="150" y1="100" x2="180" y2="130" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <line x1="150" y1="155" x2="135" y2="215" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <line x1="150" y1="155" x2="165" y2="215" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <text x="110" y="195" fill="#90caf9" fontSize="10" fontFamily="sans-serif" opacity="0.5">RELEASE</text>
        </svg>
      ),
    },
    6: { // Prone A
      peak: (
        <svg viewBox="0 0 300 240" fill="none">
          <rect x="30" y="135" width="240" height="10" rx="3" fill="#1e3a5f" opacity="0.2"/>
          <circle cx="75" cy="118" r="16" fill="#64b5f6" stroke="#1e3a5f" strokeWidth="2"/>
          <line x1="91" y1="122" x2="220" y2="130" stroke="#64b5f6" strokeWidth="4" strokeLinecap="round"/>
          {/* Arms in A - angled back and up */}
          <line x1="140" y1="127" x2="120" y2="95" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <line x1="170" y1="128" x2="155" y2="97" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          {/* A shape guide */}
          <text x="125" y="85" fill="#4fc3f7" fontSize="18" fontFamily="sans-serif" fontWeight="bold" opacity="0.3">A</text>
          <path d="M120 105 L120 90 M115 95 L120 90 L125 95" stroke="#4fc3f7" strokeWidth="1.5" fill="none"/>
          <line x1="220" y1="130" x2="245" y2="135" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <line x1="220" y1="130" x2="248" y2="132" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <text x="160" y="85" fill="#4fc3f7" fontSize="10" fontFamily="sans-serif" opacity="0.7">LIFT</text>
        </svg>
      ),
      trough: (
        <svg viewBox="0 0 300 240" fill="none">
          <rect x="30" y="135" width="240" height="10" rx="3" fill="#1e3a5f" opacity="0.2"/>
          <circle cx="75" cy="122" r="16" fill="#90caf9" stroke="#1e3a5f" strokeWidth="2" opacity="0.6"/>
          <line x1="91" y1="126" x2="220" y2="132" stroke="#90caf9" strokeWidth="4" strokeLinecap="round" opacity="0.6"/>
          <line x1="140" y1="130" x2="125" y2="140" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <line x1="170" y1="131" x2="160" y2="141" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <line x1="220" y1="132" x2="245" y2="136" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <text x="125" y="165" fill="#90caf9" fontSize="10" fontFamily="sans-serif" opacity="0.5">LOWER</text>
        </svg>
      ),
    },
    7: { // Prone Y
      peak: (
        <svg viewBox="0 0 300 240" fill="none">
          <rect x="30" y="135" width="240" height="10" rx="3" fill="#1e3a5f" opacity="0.2"/>
          <circle cx="75" cy="118" r="16" fill="#64b5f6" stroke="#1e3a5f" strokeWidth="2"/>
          <line x1="91" y1="122" x2="220" y2="130" stroke="#64b5f6" strokeWidth="4" strokeLinecap="round"/>
          {/* Arms in Y - wider overhead */}
          <line x1="120" y1="125" x2="80" y2="80" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <line x1="150" y1="127" x2="120" y2="75" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <text x="85" y="68" fill="#4fc3f7" fontSize="18" fontFamily="sans-serif" fontWeight="bold" opacity="0.3">Y</text>
          <path d="M85 90 L82 75 M77 82 L82 75 L87 80" stroke="#4fc3f7" strokeWidth="1.5" fill="none"/>
          <line x1="220" y1="130" x2="245" y2="135" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <line x1="220" y1="130" x2="248" y2="132" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <text x="125" y="65" fill="#4fc3f7" fontSize="10" fontFamily="sans-serif" opacity="0.7">LIFT WIDE</text>
        </svg>
      ),
      trough: (
        <svg viewBox="0 0 300 240" fill="none">
          <rect x="30" y="135" width="240" height="10" rx="3" fill="#1e3a5f" opacity="0.2"/>
          <circle cx="75" cy="122" r="16" fill="#90caf9" stroke="#1e3a5f" strokeWidth="2" opacity="0.6"/>
          <line x1="91" y1="126" x2="220" y2="132" stroke="#90caf9" strokeWidth="4" strokeLinecap="round" opacity="0.6"/>
          <line x1="120" y1="130" x2="100" y2="140" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <line x1="150" y1="131" x2="135" y2="141" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <line x1="220" y1="132" x2="245" y2="136" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <text x="125" y="165" fill="#90caf9" fontSize="10" fontFamily="sans-serif" opacity="0.5">LOWER</text>
        </svg>
      ),
    },
    8: { // Prone T
      peak: (
        <svg viewBox="0 0 300 240" fill="none">
          <rect x="30" y="135" width="240" height="10" rx="3" fill="#1e3a5f" opacity="0.2"/>
          <circle cx="75" cy="118" r="16" fill="#64b5f6" stroke="#1e3a5f" strokeWidth="2"/>
          <line x1="91" y1="122" x2="220" y2="130" stroke="#64b5f6" strokeWidth="4" strokeLinecap="round"/>
          {/* Arms straight out - T */}
          <line x1="140" y1="127" x2="140" y2="85" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <line x1="175" y1="129" x2="175" y2="87" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <text x="148" y="82" fill="#4fc3f7" fontSize="18" fontFamily="sans-serif" fontWeight="bold" opacity="0.3">T</text>
          <path d="M140 95 L140 80 M135 87 L140 80 L145 87" stroke="#4fc3f7" strokeWidth="1.5" fill="none"/>
          <path d="M175 97 L175 82 M170 89 L175 82 L180 89" stroke="#4fc3f7" strokeWidth="1.5" fill="none"/>
          <line x1="220" y1="130" x2="245" y2="135" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <line x1="220" y1="130" x2="248" y2="132" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
        </svg>
      ),
      trough: (
        <svg viewBox="0 0 300 240" fill="none">
          <rect x="30" y="135" width="240" height="10" rx="3" fill="#1e3a5f" opacity="0.2"/>
          <circle cx="75" cy="122" r="16" fill="#90caf9" stroke="#1e3a5f" strokeWidth="2" opacity="0.6"/>
          <line x1="91" y1="126" x2="220" y2="132" stroke="#90caf9" strokeWidth="4" strokeLinecap="round" opacity="0.6"/>
          <line x1="140" y1="130" x2="130" y2="141" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <line x1="175" y1="131" x2="165" y2="142" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <line x1="220" y1="132" x2="245" y2="136" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <text x="125" y="165" fill="#90caf9" fontSize="10" fontFamily="sans-serif" opacity="0.5">LOWER</text>
        </svg>
      ),
    },
    9: { // Prone Row
      peak: (
        <svg viewBox="0 0 300 240" fill="none">
          <rect x="30" y="135" width="240" height="10" rx="3" fill="#1e3a5f" opacity="0.2"/>
          <circle cx="75" cy="118" r="16" fill="#64b5f6" stroke="#1e3a5f" strokeWidth="2"/>
          <line x1="91" y1="122" x2="220" y2="130" stroke="#64b5f6" strokeWidth="4" strokeLinecap="round"/>
          {/* Elbows pulled back - rowing */}
          <line x1="130" y1="126" x2="130" y2="100" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <line x1="130" y1="100" x2="115" y2="115" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <line x1="170" y1="128" x2="170" y2="102" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <line x1="170" y1="102" x2="155" y2="117" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          {/* Pull arrows */}
          <path d="M125 107 L115 100" stroke="#4fc3f7" strokeWidth="1.5" fill="none"/>
          <path d="M165 109 L155 102" stroke="#4fc3f7" strokeWidth="1.5" fill="none"/>
          <line x1="220" y1="130" x2="245" y2="135" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <line x1="220" y1="130" x2="248" y2="132" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <text x="100" y="85" fill="#4fc3f7" fontSize="10" fontFamily="sans-serif" opacity="0.7">ROW UP</text>
        </svg>
      ),
      trough: (
        <svg viewBox="0 0 300 240" fill="none">
          <rect x="30" y="135" width="240" height="10" rx="3" fill="#1e3a5f" opacity="0.2"/>
          <circle cx="75" cy="122" r="16" fill="#90caf9" stroke="#1e3a5f" strokeWidth="2" opacity="0.6"/>
          <line x1="91" y1="126" x2="220" y2="132" stroke="#90caf9" strokeWidth="4" strokeLinecap="round" opacity="0.6"/>
          <line x1="130" y1="130" x2="120" y2="142" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <line x1="170" y1="131" x2="160" y2="143" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <line x1="220" y1="132" x2="245" y2="136" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <text x="120" y="165" fill="#90caf9" fontSize="10" fontFamily="sans-serif" opacity="0.5">LOWER DOWN</text>
        </svg>
      ),
    },
    10: { // Sleeper Stretch
      peak: (
        <svg viewBox="0 0 300 240" fill="none">
          <rect x="20" y="155" width="260" height="8" rx="3" fill="#1e3a5f" opacity="0.2"/>
          {/* Side lying */}
          <circle cx="90" cy="130" r="18" fill="#64b5f6" stroke="#1e3a5f" strokeWidth="2"/>
          <line x1="108" y1="135" x2="180" y2="148" stroke="#64b5f6" strokeWidth="4" strokeLinecap="round"/>
          {/* Right arm - internal rotation */}
          <line x1="120" y1="140" x2="120" y2="115" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <line x1="120" y1="115" x2="140" y2="150" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          {/* Rotation arrow */}
          <path d="M135 120 Q145 130 138 142" stroke="#4fc3f7" strokeWidth="1.5" fill="none" strokeDasharray="3 2"/>
          <path d="M142 137 L138 142 L133 138" stroke="#4fc3f7" strokeWidth="1.5" fill="none"/>
          {/* Legs */}
          <line x1="180" y1="148" x2="210" y2="155" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <line x1="180" y1="148" x2="215" y2="152" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <text x="145" y="110" fill="#4fc3f7" fontSize="10" fontFamily="sans-serif" opacity="0.7">INT. ROTATE</text>
        </svg>
      ),
      trough: (
        <svg viewBox="0 0 300 240" fill="none">
          <rect x="20" y="155" width="260" height="8" rx="3" fill="#1e3a5f" opacity="0.2"/>
          <circle cx="90" cy="130" r="18" fill="#90caf9" stroke="#1e3a5f" strokeWidth="2" opacity="0.6"/>
          <line x1="108" y1="135" x2="180" y2="148" stroke="#90caf9" strokeWidth="4" strokeLinecap="round" opacity="0.6"/>
          <line x1="120" y1="140" x2="120" y2="110" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <line x1="120" y1="110" x2="120" y2="95" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <line x1="180" y1="148" x2="210" y2="155" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <text x="120" y="85" fill="#90caf9" fontSize="10" fontFamily="sans-serif" opacity="0.5">NEUTRAL</text>
        </svg>
      ),
    },
    11: { // Supine Extension
      peak: (
        <svg viewBox="0 0 300 240" fill="none">
          <rect x="20" y="155" width="260" height="8" rx="3" fill="#1e3a5f" opacity="0.2"/>
          <circle cx="230" cy="138" r="16" fill="#64b5f6" stroke="#1e3a5f" strokeWidth="2"/>
          <line x1="80" y1="150" x2="214" y2="142" stroke="#64b5f6" strokeWidth="4" strokeLinecap="round"/>
          {/* Arms overhead going to 90° */}
          <line x1="170" y1="145" x2="170" y2="100" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <rect x="165" y="95" width="10" height="6" rx="2" fill="#4fc3f7" opacity="0.5"/>
          {/* Arc showing movement */}
          <path d="M170 100 Q140 80 130 110" stroke="#4fc3f7" strokeWidth="1.5" fill="none" strokeDasharray="4 3"/>
          <path d="M134 104 L130 110 L136 112" stroke="#4fc3f7" strokeWidth="1.5" fill="none"/>
          <line x1="80" y1="150" x2="50" y2="155" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <line x1="80" y1="150" x2="48" y2="152" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          <text x="110" y="85" fill="#4fc3f7" fontSize="10" fontFamily="sans-serif" opacity="0.7">180°→90°</text>
        </svg>
      ),
      trough: (
        <svg viewBox="0 0 300 240" fill="none">
          <rect x="20" y="155" width="260" height="8" rx="3" fill="#1e3a5f" opacity="0.2"/>
          <circle cx="230" cy="140" r="16" fill="#90caf9" stroke="#1e3a5f" strokeWidth="2" opacity="0.6"/>
          <line x1="80" y1="152" x2="214" y2="144" stroke="#90caf9" strokeWidth="4" strokeLinecap="round" opacity="0.6"/>
          <line x1="170" y1="147" x2="145" y2="148" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <line x1="80" y1="152" x2="50" y2="156" stroke="#90caf9" strokeWidth="3" strokeLinecap="round" opacity="0.6"/>
          <text x="120" y="175" fill="#90caf9" fontSize="10" fontFamily="sans-serif" opacity="0.5">ARMS DOWN</text>
        </svg>
      ),
    },
    12: { // Tibialis Posterior
      peak: (
        <svg viewBox="0 0 300 240" fill="none">
          {/* Seated figure */}
          <circle cx="130" cy="55" r="18" fill="#64b5f6" stroke="#1e3a5f" strokeWidth="2"/>
          <line x1="130" y1="73" x2="130" y2="135" stroke="#64b5f6" strokeWidth="4" strokeLinecap="round"/>
          {/* Seated on surface */}
          <rect x="90" y="135" width="80" height="6" rx="2" fill="#1e3a5f" opacity="0.2"/>
          {/* Cross leg */}
          <line x1="130" y1="135" x2="110" y2="175" stroke="#64b5f6" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="130" y1="135" x2="155" y2="175" stroke="#64b5f6" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="155" y1="175" x2="130" y2="180" stroke="#64b5f6" strokeWidth="3" strokeLinecap="round"/>
          {/* Foot with resistance */}
          <ellipse cx="108" cy="182" rx="14" ry="6" fill="#64b5f6" stroke="#1e3a5f" strokeWidth="1.5"/>
          {/* Weight on foot */}
          <rect x="100" y="170" width="16" height="6" rx="2" fill="#4fc3f7" opacity="0.5"/>
          <path d="M108 170 L108 160" stroke="#4fc3f7" strokeWidth="1.5"/>
          <path d="M103 165 L108 160 L113 165" stroke="#4fc3f7" strokeWidth="1.5" fill="none"/>
          <text x="155" y="175" fill="#4fc3f7" fontSize="10" fontFamily="sans-serif" opacity="0.7">RESIST</text>
        </svg>
      ),
      trough: (
        <svg viewBox="0 0 300 240" fill="none">
          <circle cx="130" cy="55" r="18" fill="#90caf9" stroke="#1e3a5f" strokeWidth="2" opacity="0.6"/>
          <line x1="130" y1="73" x2="130" y2="135" stroke="#90caf9" strokeWidth="4" strokeLinecap="round" opacity="0.6"/>
          <rect x="90" y="135" width="80" height="6" rx="2" fill="#1e3a5f" opacity="0.15"/>
          <line x1="130" y1="135" x2="110" y2="180" stroke="#90caf9" strokeWidth="3.5" strokeLinecap="round" opacity="0.6"/>
          <line x1="130" y1="135" x2="155" y2="180" stroke="#90caf9" strokeWidth="3.5" strokeLinecap="round" opacity="0.6"/>
          <text x="120" y="210" fill="#90caf9" fontSize="10" fontFamily="sans-serif" opacity="0.5">RELAX</text>
        </svg>
      ),
    },
    13: { // Foot Intrinsic
      peak: (
        <svg viewBox="0 0 300 240" fill="none">
          {/* Foot outline */}
          <path d="M100 140 Q90 100 110 80 Q130 70 150 80 Q165 90 170 110 Q175 140 170 170 Q160 190 130 195 Q100 190 95 170 Z" fill="#64b5f6" opacity="0.15" stroke="#64b5f6" strokeWidth="2"/>
          {/* Toes curling */}
          <path d="M115 82 Q110 70 118 68" stroke="#64b5f6" strokeWidth="2" strokeLinecap="round"/>
          <path d="M130 76 Q128 64 135 62" stroke="#64b5f6" strokeWidth="2" strokeLinecap="round"/>
          <path d="M145 80 Q145 68 152 67" stroke="#64b5f6" strokeWidth="2" strokeLinecap="round"/>
          <path d="M155 90 Q157 78 163 78" stroke="#64b5f6" strokeWidth="2" strokeLinecap="round"/>
          {/* Towel */}
          <rect x="100" y="85" width="65" height="8" rx="3" fill="#4fc3f7" opacity="0.3"/>
          <path d="M110 85 Q115 80 120 85 Q125 90 130 85 Q135 80 140 85 Q145 90 150 85" stroke="#4fc3f7" strokeWidth="1.5" fill="none"/>
          {/* Curl arrows */}
          <path d="M130 95 L130 78" stroke="#4fc3f7" strokeWidth="1.5"/>
          <path d="M125 83 L130 78 L135 83" stroke="#4fc3f7" strokeWidth="1.5" fill="none"/>
          <text x="180" y="120" fill="#4fc3f7" fontSize="10" fontFamily="sans-serif" opacity="0.7">CURL</text>
          {/* Pebbles */}
          <circle cx="200" cy="160" r="5" fill="#4fc3f7" opacity="0.3"/>
          <circle cx="215" cy="155" r="4" fill="#4fc3f7" opacity="0.25"/>
          <circle cx="210" cy="168" r="3" fill="#4fc3f7" opacity="0.2"/>
          <text x="195" y="185" fill="#4fc3f7" fontSize="9" fontFamily="sans-serif" opacity="0.5">PEBBLES</text>
        </svg>
      ),
      trough: (
        <svg viewBox="0 0 300 240" fill="none">
          <path d="M100 140 Q90 100 110 80 Q130 70 150 80 Q165 90 170 110 Q175 140 170 170 Q160 190 130 195 Q100 190 95 170 Z" fill="#90caf9" opacity="0.1" stroke="#90caf9" strokeWidth="2" opacity="0.5"/>
          <text x="110" y="140" fill="#90caf9" fontSize="10" fontFamily="sans-serif" opacity="0.5">SPREAD TOES</text>
        </svg>
      ),
    },
  };

  const illus = illustrations[exerciseId] || illustrations[1];
  if (isRest) return (
    <div style={{ width: "100%", maxWidth: 280, height: 180, display: "flex", alignItems: "center", justifyContent: "center", opacity: 0.4 }}>
      {illus.trough}
    </div>
  );

  return (
    <div style={{ width: "100%", maxWidth: 280, height: 180, position: "relative" }}>
      <div style={{
        position: "absolute", inset: 0,
        opacity: showPeak ? 1 : 0.3,
        transition: "opacity 0.5s ease",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        {illus.peak}
      </div>
      <div style={{
        position: "absolute", inset: 0,
        opacity: showPeak ? 0 : 1,
        transition: "opacity 0.5s ease",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        {illus.trough}
      </div>
      {/* Position Label */}
      <div style={{
        position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)",
        background: showPeak ? "rgba(100,181,246,0.15)" : "rgba(144,202,249,0.08)",
        border: `1px solid ${showPeak ? "rgba(100,181,246,0.3)" : "rgba(144,202,249,0.15)"}`,
        borderRadius: 12, padding: "3px 14px",
        fontSize: 10, fontWeight: 600, letterSpacing: 1.5,
        color: showPeak ? "#64b5f6" : "#90caf9",
        textTransform: "uppercase",
      }}>
        {showPeak ? "PEAK" : "RETURN"}
      </div>
    </div>
  );
};

/* ─── EXERCISES DATA ─── */
const EXERCISES = [
  { id: 1, name: "Wall Retraction", desc: "Stand against wall, squeeze shoulder blades together", holdSecs: 5, reps: 10, sets: 4, restBetweenSets: 15, category: "retraction" },
  { id: 2, name: "Prone Retraction", desc: "Lying on stomach, arms at sides, squeeze blades", holdSecs: 5, reps: 10, sets: 4, restBetweenSets: 15, category: "retraction" },
  { id: 3, name: "Neck Stretch", desc: "Gentle neck stretches – front, side and back", holdSecs: 30, reps: 1, sets: 4, restBetweenSets: 5, category: "stretch" },
  { id: 4, name: "Pec Stretch 90°", desc: "Doorway stretch, elbow at 90° flexion – sternum fibres", holdSecs: 30, reps: 1, sets: 4, restBetweenSets: 5, category: "stretch" },
  { id: 5, name: "Pec Stretch 120°", desc: "Doorway stretch, elbow at 120° flexion – clavicular fibres", holdSecs: 30, reps: 1, sets: 4, restBetweenSets: 5, category: "stretch" },
  { id: 6, name: "Prone 'A' Raise", desc: "Face down, arms in A position, lift with light weights", holdSecs: 5, reps: 10, sets: 4, restBetweenSets: 15, category: "strengthen" },
  { id: 7, name: "Prone 'Y' Raise", desc: "Face down, arms in Y position overhead, lift", holdSecs: 5, reps: 10, sets: 4, restBetweenSets: 15, category: "strengthen" },
  { id: 8, name: "Prone 'T' Raise", desc: "Face down, arms straight out to sides, lift", holdSecs: 5, reps: 10, sets: 4, restBetweenSets: 15, category: "strengthen" },
  { id: 9, name: "Prone Row", desc: "Face down, row elbows back, squeeze blades", holdSecs: 5, reps: 10, sets: 4, restBetweenSets: 15, category: "strengthen" },
  { id: 10, name: "Sleeper Stretch", desc: "Right side lying, internal rotation with support", holdSecs: 0, reps: 10, sets: 4, restBetweenSets: 15, category: "stretch" },
  { id: 11, name: "Supine Extension", desc: "On back, shoulder extension 180°→90° with weights", holdSecs: 0, reps: 10, sets: 4, restBetweenSets: 15, category: "strengthen" },
  { id: 12, name: "Tibialis Posterior", desc: "Cross-leg seated, strengthen with weights", holdSecs: 5, reps: 10, sets: 4, restBetweenSets: 15, category: "foot" },
  { id: 13, name: "Foot Intrinsics", desc: "Towel curls and pebble picking", holdSecs: 0, reps: 10, sets: 4, restBetweenSets: 15, category: "foot" },
];

const CATEGORY_META = {
  retraction: { icon: Target, accent: "#64b5f6", label: "Retraction" },
  stretch: { icon: StretchHorizontal, accent: "#81d4fa", label: "Stretching" },
  strengthen: { icon: Dumbbell, accent: "#42a5f5", label: "Strengthening" },
  foot: { icon: Footprints, accent: "#4dd0e1", label: "Foot & Ankle" },
};

const speak = (text) => {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 1.0; u.pitch = 1.0; u.volume = 1;
    window.speechSynthesis.speak(u);
  }
};

const fmt = (s) => {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec.toString().padStart(2, "0")}`;
};

/* ─── CIRCULAR TIMER COMPONENT ─── */
const RingTimer = ({ value, max, size, stroke, color, label, format }) => {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const progress = max > 0 ? value / max : 0;
  const offset = circ * (1 - progress);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
      <div style={{ position: "relative", width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(100,181,246,0.08)" strokeWidth={stroke} />
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
            strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 0.4s ease" }} />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontSize: size > 100 ? 36 : 16, fontWeight: 700, color: "#e3f2fd", fontFamily: "'Outfit', sans-serif", letterSpacing: -1 }}>
            {format ? format(value) : value}
          </div>
        </div>
      </div>
      <span style={{ fontSize: 9, fontWeight: 600, letterSpacing: 2, color: "rgba(100,181,246,0.5)", textTransform: "uppercase" }}>{label}</span>
    </div>
  );
};

/* ─── MAIN APP ─── */
export default function ShoulderFix() {
  const [screen, setScreen] = useState("home");
  const [exIdx, setExIdx] = useState(0);
  const [set, setSet] = useState(1);
  const [rep, setRep] = useState(1);
  const [phase, setPhase] = useState("hold");
  const [repTimer, setRepTimer] = useState(0);
  const [running, setRunning] = useState(false);
  const [voiceOn, setVoiceOn] = useState(true);
  const [day, setDay] = useState(1);
  const [done, setDone] = useState([]);
  const [totalTime, setTotalTime] = useState(0);
  const [setTime, setSetTime] = useState(0);
  const [setTimerMax, setSetTimerMax] = useState(0);
  const [showDone, setShowDone] = useState(false);
  const [micOn, setMicOn] = useState(false);
  const [lastCmd, setLastCmd] = useState("");
  const [peakToggle, setPeakToggle] = useState(true);
  const ivRef = useRef(null);
  const recRef = useRef(null);
  const peakIvRef = useRef(null);

  const ex = EXERCISES[exIdx];
  const cat = CATEGORY_META[ex?.category] || CATEGORY_META.strengthen;
  const CatIcon = cat.icon;

  // Peak/trough animation toggle for dynamic (holdSecs=0) exercises
  useEffect(() => {
    if (running && ex && ex.holdSecs === 0 && phase === "hold") {
      peakIvRef.current = setInterval(() => setPeakToggle(p => !p), 1500);
    }
    return () => clearInterval(peakIvRef.current);
  }, [running, exIdx, phase]);

  // Compute set total time
  const computeSetMax = (exercise) => {
    const holdTime = exercise.holdSecs || 3;
    return exercise.reps * holdTime + (exercise.reps - 1) * 2; // reps * hold + gaps
  };

  // Voice Recognition
  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      const r = new SR();
      r.continuous = true; r.interimResults = false; r.lang = "en-US";
      r.onresult = (e) => {
        const t = e.results[e.results.length - 1];
        if (t.isFinal) {
          const c = t[0].transcript.toLowerCase().trim();
          setLastCmd(c);
          if (c.includes("start") || c.includes("go") || c.includes("play")) setRunning(true);
          else if (c.includes("stop") || c.includes("pause")) setRunning(false);
          else if (c.includes("skip") || c.includes("next")) nextExercise();
          else if (c.includes("restart") || c.includes("reset")) restartExercise();
        }
      };
      r.onerror = () => setMicOn(false);
      r.onend = () => { if (micOn) try { r.start(); } catch(e) {} };
      recRef.current = r;
    }
    return () => { try { recRef.current?.stop(); } catch(e) {} };
  }, []);

  const toggleMic = () => {
    if (!recRef.current) return;
    if (micOn) { recRef.current.stop(); setMicOn(false); }
    else { try { recRef.current.start(); setMicOn(true); } catch(e) {} }
  };

  // Main tick
  useEffect(() => {
    if (running && screen === "workout") {
      ivRef.current = setInterval(() => {
        setRepTimer(t => {
          if (t <= 1) { handleEnd(); return 0; }
          if (t === 4 && phase === "hold" && voiceOn) speak("3");
          return t - 1;
        });
        setTotalTime(t => t + 1);
        setSetTime(t => t + 1);
      }, 1000);
    }
    return () => clearInterval(ivRef.current);
  }, [running, screen, phase, rep, set, exIdx, voiceOn]);

  const getRepMax = () => phase === "rest" ? ex.restBetweenSets : phase === "repGap" ? 2 : (ex.holdSecs || 3);

  const handleEnd = () => {
    const e = EXERCISES[exIdx];
    if (phase === "hold") {
      if (rep < e.reps) {
        setRep(r => r + 1);
        setPhase("repGap"); setRepTimer(2);
        if (voiceOn) speak(`${rep + 1}`);
      } else if (set < e.sets) {
        setSet(s => s + 1); setRep(1);
        setPhase("rest"); setRepTimer(e.restBetweenSets);
        setSetTime(0);
        setSetTimerMax(computeSetMax(e));
        if (voiceOn) speak(`Rest. Set ${set + 1} next.`);
      } else {
        setDone(d => [...d, e.id]);
        if (voiceOn) speak(`${e.name} done!`);
        if (exIdx < EXERCISES.length - 1) {
          setTimeout(() => {
            const ni = exIdx + 1;
            const ne = EXERCISES[ni];
            setExIdx(ni); setSet(1); setRep(1); setPhase("hold");
            setRepTimer(ne.holdSecs || 3);
            setSetTime(0); setSetTimerMax(computeSetMax(ne));
            setRunning(false);
            if (voiceOn) speak(`Next: ${ne.name}`);
          }, 1500);
        } else {
          setShowDone(true); setRunning(false);
          if (voiceOn) speak("Workout complete! Great job!");
        }
      }
    } else if (phase === "rest") {
      setPhase("hold"); setRepTimer(e.holdSecs || 3);
      if (voiceOn) speak(`Set ${set}. Go!`);
    } else if (phase === "repGap") {
      setPhase("hold"); setRepTimer(e.holdSecs || 3);
    }
  };

  const nextExercise = () => {
    if (exIdx < EXERCISES.length - 1) {
      setDone(d => [...d, ex.id]);
      const ni = exIdx + 1; const ne = EXERCISES[ni];
      setExIdx(ni); setSet(1); setRep(1); setPhase("hold");
      setRepTimer(ne.holdSecs || 3); setSetTime(0); setSetTimerMax(computeSetMax(ne));
      setRunning(false);
      if (voiceOn) speak(`Skipped to ${ne.name}`);
    }
  };

  const restartExercise = () => {
    setSet(1); setRep(1); setPhase("hold");
    setRepTimer(ex.holdSecs || 3); setSetTime(0); setSetTimerMax(computeSetMax(ex));
    setRunning(false);
    if (voiceOn) speak(`Restarting ${ex.name}`);
  };

  const startWorkout = (idx = 0) => {
    const e = EXERCISES[idx];
    setExIdx(idx); setSet(1); setRep(1); setPhase("hold");
    setRepTimer(e.holdSecs || 3); setRunning(false);
    setDone([]); setTotalTime(0); setSetTime(0);
    setSetTimerMax(computeSetMax(e)); setShowDone(false);
    setScreen("workout");
    if (voiceOn) speak(`${e.name}. Say Go when ready.`);
  };

  const CSS = `
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-thumb { background: rgba(100,181,246,0.2); border-radius: 4px; }
    @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
    @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.4; } }
    @keyframes breathe { 0%,100% { transform:scale(1); } 50% { transform:scale(1.02); } }
    @keyframes ripple { 0% { box-shadow: 0 0 0 0 rgba(100,181,246,0.3); } 100% { box-shadow: 0 0 0 16px rgba(100,181,246,0); } }
    @keyframes micPulse { 0%,100% { box-shadow: 0 0 0 0 rgba(239,83,80,0.3); } 50% { box-shadow: 0 0 0 10px rgba(239,83,80,0); } }
    @keyframes scaleIn { from { transform:scale(0.85); opacity:0; } to { transform:scale(1); opacity:1; } }
  `;

  const bgBase = "linear-gradient(160deg, #0a1628 0%, #0d1f3c 30%, #0b1929 60%, #091420 100%)";

  // ─── HOME ───
  if (screen === "home") {
    return (
      <div style={{ minHeight: "100vh", background: bgBase, color: "#e3f2fd", fontFamily: "'Outfit', sans-serif", overflow: "auto" }}>
        <style>{CSS}</style>
        <div style={{ padding: "36px 24px 16px", textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(100,181,246,0.08)", border: "1px solid rgba(100,181,246,0.15)", borderRadius: 20, padding: "5px 16px", marginBottom: 16 }}>
            <Activity size={13} color="#64b5f6" />
            <span style={{ fontSize: 10, letterSpacing: 3, color: "#64b5f6", fontWeight: 600, textTransform: "uppercase" }}>30-Day Scapula Rehab</span>
          </div>
          <h1 style={{ fontSize: 34, fontWeight: 800, letterSpacing: -1.5, marginBottom: 4, background: "linear-gradient(135deg, #e3f2fd, #64b5f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            ShoulderFix
          </h1>
          <p style={{ fontSize: 12, color: "rgba(100,181,246,0.4)", marginBottom: 24, fontFamily: "'DM Mono', monospace" }}>
            Day {day}/30 · Right Shoulder · Dr. Arun Kumar (PT)
          </p>

          {/* Day Grid */}
          <div style={{ display: "flex", justifyContent: "center", gap: 4, flexWrap: "wrap", maxWidth: 340, margin: "0 auto 28px" }}>
            {Array.from({ length: 30 }, (_, i) => (
              <div key={i} style={{
                width: 10, height: 10, borderRadius: 3,
                background: i+1 < day ? "#64b5f6" : i+1 === day ? "#e3f2fd" : "rgba(100,181,246,0.06)",
                border: i+1 === day ? "1px solid #64b5f6" : "1px solid transparent",
                transition: "all 0.2s",
              }} />
            ))}
          </div>

          <button onClick={() => startWorkout(0)} style={{
            background: "linear-gradient(135deg, #42a5f5, #1e88e5)", color: "#fff",
            border: "none", padding: "18px 56px", borderRadius: 18, fontSize: 16, fontWeight: 700,
            cursor: "pointer", letterSpacing: 1, display: "inline-flex", alignItems: "center", gap: 10,
            animation: "ripple 2s ease infinite", marginBottom: 8,
          }}>
            <Play size={18} fill="#fff" /> START WORKOUT
          </button>
          <p style={{ fontSize: 11, color: "rgba(100,181,246,0.3)", fontFamily: "'DM Mono', monospace" }}>~35 min · {EXERCISES.length} exercises</p>
        </div>

        {/* Day selector */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "center", padding: "8px 0 20px" }}>
          <button onClick={() => setDay(d => Math.max(1, d-1))} style={{ background: "rgba(100,181,246,0.06)", border: "1px solid rgba(100,181,246,0.12)", color: "#64b5f6", borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 14, fontFamily: "'DM Mono', monospace" }}>−</button>
          <span style={{ fontSize: 18, fontWeight: 700, minWidth: 32, textAlign: "center", fontFamily: "'DM Mono', monospace" }}>Day {day}</span>
          <button onClick={() => setDay(d => Math.min(30, d+1))} style={{ background: "rgba(100,181,246,0.06)", border: "1px solid rgba(100,181,246,0.12)", color: "#64b5f6", borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 14, fontFamily: "'DM Mono', monospace" }}>+</button>
        </div>

        {/* Exercise Cards */}
        <div style={{ padding: "0 16px 100px" }}>
          {Object.entries(CATEGORY_META).map(([catKey, { icon: Icon, accent, label }]) => {
            const items = EXERCISES.filter(e => e.category === catKey);
            if (!items.length) return null;
            return (
              <div key={catKey} style={{ marginBottom: 24 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10, paddingLeft: 4 }}>
                  <Icon size={13} color={accent} />
                  <span style={{ fontSize: 10, letterSpacing: 3, color: accent, fontWeight: 600, textTransform: "uppercase" }}>{label}</span>
                </div>
                {items.map((exercise, i) => (
                  <div key={exercise.id} onClick={() => startWorkout(EXERCISES.indexOf(exercise))} style={{
                    background: "rgba(100,181,246,0.03)", border: "1px solid rgba(100,181,246,0.06)",
                    borderRadius: 14, padding: "14px 16px", marginBottom: 6, cursor: "pointer",
                    display: "flex", alignItems: "center", gap: 14,
                    animation: `fadeUp 0.3s ease ${i*0.06}s both`, transition: "all 0.2s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(100,181,246,0.07)"; e.currentTarget.style.borderColor = "rgba(100,181,246,0.15)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(100,181,246,0.03)"; e.currentTarget.style.borderColor = "rgba(100,181,246,0.06)"; }}
                  >
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: `${accent}11`, border: `1px solid ${accent}22`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: accent, fontFamily: "'DM Mono', monospace" }}>{EXERCISES.indexOf(exercise) + 1}</span>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{exercise.name}</div>
                      <div style={{ fontSize: 10, color: "rgba(100,181,246,0.35)", fontFamily: "'DM Mono', monospace" }}>
                        {exercise.holdSecs > 0 ? `${exercise.holdSecs}s hold` : "dynamic"} · {exercise.reps}r × {exercise.sets}s
                      </div>
                    </div>
                    <ArrowRight size={14} color="rgba(100,181,246,0.2)" />
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        {/* Bottom Reminder */}
        <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent, #0a1628 50%)", padding: "32px 20px 14px", textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 16, fontSize: 10, color: "rgba(100,181,246,0.3)" }}>
            <span><Snowflake size={10} style={{ verticalAlign: "middle" }} /> Ice 10–15min / 3–4hr</span>
            <span>🚫 No overhead lifts</span>
            <span><Footprints size={10} style={{ verticalAlign: "middle" }} /> Arch supports</span>
          </div>
        </div>
      </div>
    );
  }

  // ─── COMPLETION ───
  if (showDone) {
    return (
      <div style={{ minHeight: "100vh", background: bgBase, color: "#e3f2fd", fontFamily: "'Outfit', sans-serif", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24 }}>
        <style>{CSS}</style>
        <div style={{ animation: "scaleIn 0.5s ease" }}>
          <CheckCircle2 size={64} color="#64b5f6" style={{ marginBottom: 16 }} />
        </div>
        <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, background: "linear-gradient(135deg, #e3f2fd, #64b5f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Day {day} Done!</h1>
        <p style={{ fontSize: 14, color: "rgba(100,181,246,0.4)", marginBottom: 28, fontFamily: "'DM Mono', monospace" }}>
          {done.length}/{EXERCISES.length} exercises · {fmt(totalTime)}
        </p>
        <div style={{ background: "rgba(100,181,246,0.06)", border: "1px solid rgba(100,181,246,0.12)", borderRadius: 20, padding: "24px 40px", textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 11, color: "#64b5f6", letterSpacing: 2, marginBottom: 6 }}>STREAK</div>
          <div style={{ fontSize: 52, fontWeight: 800 }}>{day}<span style={{ fontSize: 20, color: "rgba(100,181,246,0.3)" }}>/30</span></div>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <button onClick={() => { setDay(d => Math.min(30, d+1)); setScreen("home"); setShowDone(false); }} style={{
            background: "linear-gradient(135deg, #42a5f5, #1e88e5)", color: "#fff", border: "none",
            padding: "15px 30px", borderRadius: 14, fontSize: 14, fontWeight: 700, cursor: "pointer",
            display: "flex", alignItems: "center", gap: 8,
          }}>
            <CheckCircle2 size={16} /> Mark Day {day}
          </button>
          <button onClick={() => { setScreen("home"); setShowDone(false); }} style={{
            background: "rgba(100,181,246,0.06)", color: "#90caf9", border: "1px solid rgba(100,181,246,0.12)",
            padding: "15px 30px", borderRadius: 14, fontSize: 14, cursor: "pointer",
          }}>Home</button>
        </div>
      </div>
    );
  }

  // ─── WORKOUT SCREEN ───
  const repMax = getRepMax();
  const repProgress = repMax > 0 ? repTimer / repMax : 0;
  const setMax = setTimerMax || computeSetMax(ex);

  return (
    <div style={{ minHeight: "100vh", background: bgBase, color: "#e3f2fd", fontFamily: "'Outfit', sans-serif", display: "flex", flexDirection: "column", alignItems: "center", padding: "16px 16px 24px" }}>
      <style>{CSS}</style>

      {/* Top Bar */}
      <div style={{ width: "100%", maxWidth: 420, display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <button onClick={() => { setRunning(false); setScreen("home"); }} style={{ background: "rgba(100,181,246,0.06)", border: "1px solid rgba(100,181,246,0.1)", color: "#90caf9", padding: "8px 14px", borderRadius: 10, fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
          <ChevronLeft size={14} /> Back
        </button>
        <div style={{ fontSize: 10, color: "rgba(100,181,246,0.3)", fontFamily: "'DM Mono', monospace" }}>
          {exIdx+1}/{EXERCISES.length}
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <button onClick={() => setVoiceOn(!voiceOn)} style={{ background: voiceOn ? "rgba(100,181,246,0.1)" : "rgba(100,181,246,0.04)", border: "1px solid rgba(100,181,246,0.12)", borderRadius: 10, padding: "8px 10px", cursor: "pointer", color: "#64b5f6" }}>
            {voiceOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>
          <button onClick={toggleMic} style={{ background: micOn ? "rgba(239,83,80,0.12)" : "rgba(100,181,246,0.04)", border: `1px solid ${micOn ? "rgba(239,83,80,0.3)" : "rgba(100,181,246,0.12)"}`, borderRadius: 10, padding: "8px 10px", cursor: "pointer", animation: micOn ? "micPulse 1.5s ease infinite" : "none", color: micOn ? "#ef5350" : "#64b5f6" }}>
            {micOn ? <Mic size={15} /> : <MicOff size={15} />}
          </button>
        </div>
      </div>

      {/* Mic Indicator */}
      {micOn && (
        <div style={{ background: "rgba(239,83,80,0.08)", border: "1px solid rgba(239,83,80,0.15)", borderRadius: 10, padding: "5px 14px", marginBottom: 8, fontSize: 10, color: "#ef5350", display: "flex", alignItems: "center", gap: 6, animation: "fadeUp 0.2s ease" }}>
          <Mic size={10} /> Listening{lastCmd ? `: "${lastCmd}"` : "..."}
        </div>
      )}

      {/* Overall Progress */}
      <div style={{ width: "100%", maxWidth: 420, height: 3, background: "rgba(100,181,246,0.06)", borderRadius: 2, marginBottom: 16 }}>
        <div style={{ height: "100%", width: `${(done.length / EXERCISES.length) * 100}%`, background: "linear-gradient(90deg, #42a5f5, #64b5f6)", borderRadius: 2, transition: "width 0.5s ease" }} />
      </div>

      {/* Exercise Title */}
      <div style={{ textAlign: "center", marginBottom: 8 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
          <CatIcon size={14} color={cat.accent} />
          <span style={{ fontSize: 10, letterSpacing: 2, color: cat.accent, fontWeight: 600, textTransform: "uppercase" }}>{cat.label}</span>
        </div>
        <h2 style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5, marginBottom: 3 }}>{ex.name}</h2>
        <p style={{ fontSize: 11, color: "rgba(100,181,246,0.35)", maxWidth: 300, lineHeight: 1.5 }}>{ex.desc}</p>
      </div>

      {/* ─── EXERCISE ILLUSTRATION (CENTER) ─── */}
      <div style={{
        width: "100%", maxWidth: 320, margin: "8px auto 12px",
        background: "rgba(100,181,246,0.03)",
        border: "1px solid rgba(100,181,246,0.08)",
        borderRadius: 20, padding: "12px 16px",
        display: "flex", alignItems: "center", justifyContent: "center",
        minHeight: 200,
        animation: running ? "breathe 3s ease-in-out infinite" : "none",
      }}>
        <ExerciseIllustration
          exerciseId={ex.id}
          phase={ex.holdSecs === 0 ? (peakToggle ? "hold" : "return") : phase}
          isRest={phase === "rest"}
        />
      </div>

      {/* Phase Badge */}
      <div style={{
        background: phase === "rest" ? "rgba(255,183,77,0.1)" : `rgba(100,181,246,0.08)`,
        border: `1px solid ${phase === "rest" ? "rgba(255,183,77,0.25)" : "rgba(100,181,246,0.15)"}`,
        borderRadius: 16, padding: "4px 18px", marginBottom: 14,
        fontSize: 10, fontWeight: 700, letterSpacing: 2.5, textTransform: "uppercase",
        color: phase === "rest" ? "#ffb74d" : phase === "repGap" ? "rgba(100,181,246,0.5)" : "#64b5f6",
      }}>
        {phase === "hold" ? "HOLD" : phase === "rest" ? "REST" : "READY"}
      </div>

      {/* ─── TRIPLE TIMER DISPLAY ─── */}
      <div style={{ display: "flex", alignItems: "flex-end", gap: 20, marginBottom: 20, justifyContent: "center" }}>
        {/* Set Timer (left, small) */}
        <RingTimer
          value={Math.min(setTime, setMax)}
          max={setMax}
          size={64}
          stroke={3}
          color="rgba(100,181,246,0.4)"
          label="Set"
          format={fmt}
        />
        {/* Rep Timer (center, large) */}
        <RingTimer
          value={repTimer}
          max={repMax}
          size={140}
          stroke={5}
          color={phase === "rest" ? "#ffb74d" : "#64b5f6"}
          label={phase === "rest" ? "Rest" : "Rep"}
          format={(v) => v}
        />
        {/* Total Timer (right, small) */}
        <RingTimer
          value={totalTime % 3600}
          max={3600}
          size={64}
          stroke={3}
          color="rgba(100,181,246,0.25)"
          label="Total"
          format={fmt}
        />
      </div>

      {/* Sets & Reps Counters */}
      <div style={{ display: "flex", gap: 28, marginBottom: 16 }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 9, color: "rgba(100,181,246,0.35)", letterSpacing: 2, marginBottom: 3, fontFamily: "'DM Mono', monospace" }}>SET</div>
          <div style={{ fontSize: 26, fontWeight: 700 }}>{set}<span style={{ fontSize: 13, color: "rgba(100,181,246,0.2)" }}>/{ex.sets}</span></div>
        </div>
        <div style={{ width: 1, background: "rgba(100,181,246,0.08)" }} />
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 9, color: "rgba(100,181,246,0.35)", letterSpacing: 2, marginBottom: 3, fontFamily: "'DM Mono', monospace" }}>REP</div>
          <div style={{ fontSize: 26, fontWeight: 700 }}>{rep}<span style={{ fontSize: 13, color: "rgba(100,181,246,0.2)" }}>/{ex.reps}</span></div>
        </div>
      </div>

      {/* Set Dots */}
      <div style={{ display: "flex", gap: 6, marginBottom: 22 }}>
        {Array.from({ length: ex.sets }, (_, i) => (
          <div key={i} style={{
            width: i+1 === set ? 22 : 8, height: 8, borderRadius: 4,
            background: i+1 < set ? "#64b5f6" : i+1 === set ? "rgba(100,181,246,0.5)" : "rgba(100,181,246,0.08)",
            transition: "all 0.3s ease",
          }} />
        ))}
      </div>

      {/* Controls */}
      <div style={{ display: "flex", gap: 14, marginBottom: 16 }}>
        <button onClick={restartExercise} style={{
          background: "rgba(100,181,246,0.06)", border: "1px solid rgba(100,181,246,0.1)",
          borderRadius: 16, padding: "14px 18px", cursor: "pointer", color: "#90caf9", display: "flex", alignItems: "center",
        }}>
          <RotateCcw size={20} />
        </button>
        <button onClick={() => { setRunning(!running); if (!running && voiceOn) speak(phase === "rest" ? "Resting" : "Go!"); }} style={{
          background: running ? "rgba(239,83,80,0.1)" : "linear-gradient(135deg, #42a5f5, #1e88e5)",
          border: running ? "1px solid rgba(239,83,80,0.25)" : "none",
          borderRadius: 16, padding: "14px 40px", cursor: "pointer",
          fontSize: 15, fontWeight: 700, color: running ? "#ef5350" : "#fff",
          display: "flex", alignItems: "center", gap: 8,
        }}>
          {running ? <><Pause size={18} /> PAUSE</> : <><Play size={18} fill="#fff" /> GO</>}
        </button>
        <button onClick={nextExercise} style={{
          background: "rgba(100,181,246,0.06)", border: "1px solid rgba(100,181,246,0.1)",
          borderRadius: 16, padding: "14px 18px", cursor: "pointer", color: "#90caf9", display: "flex", alignItems: "center",
        }}>
          <SkipForward size={20} />
        </button>
      </div>

      {/* Voice help */}
      {micOn && (
        <div style={{ background: "rgba(100,181,246,0.03)", borderRadius: 10, padding: "8px 16px", fontSize: 10, color: "rgba(100,181,246,0.3)", textAlign: "center" }}>
          Voice: "Go" · "Pause" · "Next" · "Restart"
        </div>
      )}

      {/* Quick Nav */}
      <div style={{ marginTop: 14, display: "flex", gap: 4, flexWrap: "wrap", justifyContent: "center", maxWidth: 370 }}>
        {EXERCISES.map((e, i) => (
          <button key={e.id} onClick={() => {
            setExIdx(i); setSet(1); setRep(1); setPhase("hold");
            setRepTimer(e.holdSecs || 3); setSetTime(0); setSetTimerMax(computeSetMax(e));
            setRunning(false);
          }} style={{
            width: 26, height: 26, borderRadius: 7, fontSize: 10, fontWeight: 600,
            fontFamily: "'DM Mono', monospace",
            background: i === exIdx ? "#42a5f5" : done.includes(e.id) ? "rgba(100,181,246,0.15)" : "rgba(100,181,246,0.04)",
            color: i === exIdx ? "#fff" : done.includes(e.id) ? "#64b5f6" : "rgba(100,181,246,0.25)",
            border: "1px solid transparent", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            {i+1}
          </button>
        ))}
      </div>
    </div>
  );
}
