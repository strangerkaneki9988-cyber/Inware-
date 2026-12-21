// ==========================================================================
// INWARE — CENTRAL AVATAR SYSTEM
// High-fidelity Liquid Glass & Cosmic Spatial Avatar System
// ==========================================================================

// Helper: Convert raw SVG string to safe Data URI
function svgToDataUri(svg) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.trim());
}

// --------------------------------------------------------------------------
// 1. BUILT-IN COSMIC PRESET AVATARS (12 Unique Spatial Vectors)
// --------------------------------------------------------------------------
export const PRESET_AVATARS = [
    {
        id: "preset:nebula",
        name: "Cosmic Nebula",
        color: "#8b5cf6",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <defs>
                <radialGradient id="nebula_bg" cx="50%" cy="50%" r="60%">
                    <stop offset="0%" stop-color="#7c3aed"/>
                    <stop offset="50%" stop-color="#312e81"/>
                    <stop offset="100%" stop-color="#090a15"/>
                </radialGradient>
                <linearGradient id="swirl_1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#ec4899" stop-opacity="0.8"/>
                    <stop offset="100%" stop-color="#6366f1" stop-opacity="0"/>
                </linearGradient>
                <radialGradient id="core_glow" cx="50%" cy="50%" r="30%">
                    <stop offset="0%" stop-color="#ffffff"/>
                    <stop offset="40%" stop-color="#c084fc"/>
                    <stop offset="100%" stop-color="#7c3aed" stop-opacity="0"/>
                </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="50" fill="url(#nebula_bg)"/>
            <path d="M15 45 Q 50 10 85 45 Q 50 80 15 45" fill="none" stroke="url(#swirl_1)" stroke-width="8" opacity="0.75" filter="blur(1px)"/>
            <circle cx="50" cy="50" r="16" fill="url(#core_glow)"/>
            <circle cx="30" cy="30" r="1.5" fill="#ffffff" opacity="0.9"/>
            <circle cx="70" cy="28" r="1.2" fill="#c4b5fd" opacity="0.8"/>
            <circle cx="28" cy="72" r="1.8" fill="#fbcfe8" opacity="0.85"/>
            <circle cx="74" cy="68" r="1.4" fill="#ffffff" opacity="0.9"/>
            <polygon points="50,42 52,48 58,50 52,52 50,58 48,52 42,50 48,48" fill="#ffffff"/>
        </svg>`
    },
    {
        id: "preset:supernova",
        name: "Supernova Cyan",
        color: "#06b6d4",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <defs>
                <radialGradient id="nova_bg" cx="50%" cy="50%" r="65%">
                    <stop offset="0%" stop-color="#0e7490"/>
                    <stop offset="45%" stop-color="#164e63"/>
                    <stop offset="100%" stop-color="#04121a"/>
                </radialGradient>
                <radialGradient id="nova_core" cx="50%" cy="50%" r="35%">
                    <stop offset="0%" stop-color="#ffffff"/>
                    <stop offset="35%" stop-color="#67e8f9"/>
                    <stop offset="70%" stop-color="#06b6d4" stop-opacity="0.5"/>
                    <stop offset="100%" stop-color="#0891b2" stop-opacity="0"/>
                </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="50" fill="url(#nova_bg)"/>
            <circle cx="50" cy="50" r="38" fill="none" stroke="#22d3ee" stroke-width="1.5" stroke-dasharray="6,4" opacity="0.5"/>
            <circle cx="50" cy="50" r="28" fill="none" stroke="#a5f3fc" stroke-width="1" opacity="0.4"/>
            <circle cx="50" cy="50" r="20" fill="url(#nova_core)"/>
            <path d="M50 15 L50 85 M15 50 L85 50 M25 25 L75 75 M75 25 L25 75" stroke="#ffffff" stroke-width="1.2" opacity="0.75"/>
            <polygon points="50,38 53,47 62,50 53,53 50,62 47,53 38,50 47,47" fill="#ffffff"/>
        </svg>`
    },
    {
        id: "preset:aurora",
        name: "Starlight Aurora",
        color: "#10b981",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <defs>
                <linearGradient id="aurora_bg" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#064e3b"/>
                    <stop offset="50%" stop-color="#022c22"/>
                    <stop offset="100%" stop-color="#020b08"/>
                </linearGradient>
                <linearGradient id="wave1" x1="0%" y1="50%" x2="100%" y2="50%">
                    <stop offset="0%" stop-color="#34d399" stop-opacity="0.8"/>
                    <stop offset="50%" stop-color="#38bdf8" stop-opacity="0.9"/>
                    <stop offset="100%" stop-color="#a855f7" stop-opacity="0.7"/>
                </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="50" fill="url(#aurora_bg)"/>
            <path d="M0 65 Q 25 35 50 55 T 100 35 L 100 100 L 0 100 Z" fill="url(#wave1)" opacity="0.6"/>
            <path d="M0 45 Q 35 70 70 40 T 100 60 L 100 100 L 0 100 Z" fill="#6ee7b7" opacity="0.35"/>
            <circle cx="22" cy="22" r="1.5" fill="#ffffff"/>
            <circle cx="78" cy="20" r="2" fill="#e0e7ff"/>
            <circle cx="48" cy="18" r="1" fill="#ffffff" opacity="0.8"/>
            <circle cx="68" cy="72" r="1.3" fill="#ffffff" opacity="0.8"/>
            <polygon points="78,16 79,19 82,20 79,21 78,24 77,21 74,20 77,19" fill="#ffffff"/>
        </svg>`
    },
    {
        id: "preset:cyber_void",
        name: "Obsidian Void",
        color: "#6366f1",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <defs>
                <linearGradient id="void_bg" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#0a0a14"/>
                    <stop offset="100%" stop-color="#020205"/>
                </linearGradient>
                <linearGradient id="horizon_glow" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#818cf8"/>
                    <stop offset="100%" stop-color="#4338ca"/>
                </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="50" fill="url(#void_bg)"/>
            <ellipse cx="50" cy="42" rx="22" ry="22" fill="url(#horizon_glow)"/>
            <ellipse cx="50" cy="40" rx="20" ry="20" fill="#09090f"/>
            <line x1="10" y1="65" x2="90" y2="65" stroke="#818cf8" stroke-width="1.5" opacity="0.8"/>
            <line x1="20" y1="74" x2="80" y2="74" stroke="#6366f1" stroke-width="1.2" opacity="0.6"/>
            <line x1="30" y1="83" x2="70" y2="83" stroke="#4f46e5" stroke-width="1" opacity="0.4"/>
            <line x1="50" y1="65" x2="50" y2="92" stroke="#818cf8" stroke-width="1" opacity="0.5"/>
            <line x1="35" y1="65" x2="20" y2="92" stroke="#818cf8" stroke-width="1" opacity="0.4"/>
            <line x1="65" y1="65" x2="80" y2="92" stroke="#818cf8" stroke-width="1" opacity="0.4"/>
            <circle cx="50" cy="30" r="3" fill="#ffffff" opacity="0.9"/>
        </svg>`
    },
    {
        id: "preset:luna",
        name: "Luna Glow",
        color: "#38bdf8",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <defs>
                <radialGradient id="luna_bg" cx="50%" cy="50%" r="60%">
                    <stop offset="0%" stop-color="#0f172a"/>
                    <stop offset="60%" stop-color="#020617"/>
                    <stop offset="100%" stop-color="#000000"/>
                </radialGradient>
                <radialGradient id="luna_core" cx="38%" cy="38%" r="55%">
                    <stop offset="0%" stop-color="#ffffff"/>
                    <stop offset="60%" stop-color="#bae6fd"/>
                    <stop offset="100%" stop-color="#38bdf8"/>
                </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="50" fill="url(#luna_bg)"/>
            <path d="M58 22 A 28 28 0 1 0 78 68 A 24 24 0 1 1 58 22 Z" fill="url(#luna_core)"/>
            <circle cx="28" cy="28" r="1.5" fill="#ffffff" opacity="0.8"/>
            <circle cx="34" cy="74" r="1" fill="#7dd3fc" opacity="0.7"/>
            <circle cx="78" cy="32" r="1.2" fill="#ffffff" opacity="0.9"/>
            <ellipse cx="50" cy="50" rx="42" ry="14" fill="none" stroke="#38bdf8" stroke-width="1" stroke-dasharray="3,3" opacity="0.35" transform="rotate(-25 50 50)"/>
        </svg>`
    },
    {
        id: "preset:solar",
        name: "Solar Flare",
        color: "#f59e0b",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <defs>
                <radialGradient id="sol_bg" cx="50%" cy="50%" r="65%">
                    <stop offset="0%" stop-color="#7c2d12"/>
                    <stop offset="50%" stop-color="#451a03"/>
                    <stop offset="100%" stop-color="#120401"/>
                </radialGradient>
                <radialGradient id="sol_core" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#fef08a"/>
                    <stop offset="40%" stop-color="#f59e0b"/>
                    <stop offset="80%" stop-color="#ef4444"/>
                    <stop offset="100%" stop-color="#b91c1c"/>
                </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="50" fill="url(#sol_bg)"/>
            <circle cx="50" cy="50" r="26" fill="url(#sol_core)"/>
            <circle cx="50" cy="50" r="32" fill="none" stroke="#f59e0b" stroke-width="2" opacity="0.6"/>
            <circle cx="50" cy="50" r="40" fill="none" stroke="#ef4444" stroke-width="1" opacity="0.4" stroke-dasharray="4,4"/>
            <path d="M50 14 L50 20 M50 80 L50 86 M14 50 L20 50 M80 50 L86 50 M25 25 L30 30 M70 70 L75 75 M75 25 L70 30 M25 75 L30 70" stroke="#fde047" stroke-width="2" stroke-linecap="round"/>
        </svg>`
    },
    {
        id: "preset:quantum",
        name: "Quantum Prism",
        color: "#ec4899",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <defs>
                <radialGradient id="prism_bg" cx="50%" cy="50%" r="60%">
                    <stop offset="0%" stop-color="#4a044e"/>
                    <stop offset="70%" stop-color="#1e0220"/>
                    <stop offset="100%" stop-color="#060007"/>
                </radialGradient>
                <linearGradient id="prism_side1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#ec4899"/>
                    <stop offset="100%" stop-color="#8b5cf6"/>
                </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="50" fill="url(#prism_bg)"/>
            <polygon points="50,18 78,34 78,66 50,82 22,66 22,34" fill="none" stroke="#f472b6" stroke-width="2" opacity="0.85"/>
            <polygon points="50,28 70,40 70,60 50,72 30,60 30,40" fill="url(#prism_side1)" opacity="0.6"/>
            <polygon points="50,38 60,44 60,56 50,62 40,56 40,44" fill="#ffffff" opacity="0.85"/>
            <line x1="50" y1="18" x2="50" y2="82" stroke="#ffffff" stroke-width="1" opacity="0.5"/>
            <line x1="22" y1="34" x2="78" y2="66" stroke="#ffffff" stroke-width="1" opacity="0.3"/>
            <line x1="22" y1="66" x2="78" y2="34" stroke="#ffffff" stroke-width="1" opacity="0.3"/>
        </svg>`
    },
    {
        id: "preset:andromeda",
        name: "Andromeda Spiral",
        color: "#a855f7",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <defs>
                <radialGradient id="andro_bg" cx="50%" cy="50%" r="60%">
                    <stop offset="0%" stop-color="#2e1065"/>
                    <stop offset="60%" stop-color="#0f0728"/>
                    <stop offset="100%" stop-color="#03000a"/>
                </radialGradient>
                <linearGradient id="andro_swirl" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#d8b4fe"/>
                    <stop offset="50%" stop-color="#c084fc"/>
                    <stop offset="100%" stop-color="#7e22ce"/>
                </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="50" fill="url(#andro_bg)"/>
            <path d="M 50 50 Q 65 30 80 40 T 90 60" fill="none" stroke="url(#andro_swirl)" stroke-width="4" stroke-linecap="round" opacity="0.9"/>
            <path d="M 50 50 Q 35 70 20 60 T 10 40" fill="none" stroke="url(#andro_swirl)" stroke-width="4" stroke-linecap="round" opacity="0.9"/>
            <path d="M 50 50 Q 70 65 60 80 T 40 90" fill="none" stroke="#f472b6" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
            <path d="M 50 50 Q 30 35 40 20 T 60 10" fill="none" stroke="#f472b6" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
            <circle cx="50" cy="50" r="8" fill="#ffffff"/>
            <circle cx="50" cy="50" r="14" fill="#d8b4fe" opacity="0.4"/>
        </svg>`
    },
    {
        id: "preset:eclipse",
        name: "Eclipse Corona",
        color: "#c084fc",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <defs>
                <radialGradient id="eclipse_bg" cx="50%" cy="50%" r="60%">
                    <stop offset="0%" stop-color="#18181b"/>
                    <stop offset="70%" stop-color="#09090b"/>
                    <stop offset="100%" stop-color="#000000"/>
                </radialGradient>
                <radialGradient id="corona_glow" cx="52%" cy="48%" r="48%">
                    <stop offset="40%" stop-color="#ffffff"/>
                    <stop offset="65%" stop-color="#a855f7"/>
                    <stop offset="90%" stop-color="#6366f1" stop-opacity="0.3"/>
                    <stop offset="100%" stop-color="#3b82f6" stop-opacity="0"/>
                </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="50" fill="url(#eclipse_bg)"/>
            <circle cx="52" cy="48" r="32" fill="url(#corona_glow)"/>
            <circle cx="50" cy="50" r="28" fill="#05070d"/>
            <circle cx="70" cy="32" r="4.5" fill="#ffffff"/>
            <polygon points="70,24 72,30 78,32 72,34 70,40 68,34 62,32 68,30" fill="#ffffff"/>
            <circle cx="30" cy="70" r="1.2" fill="#e4e4e7" opacity="0.8"/>
            <circle cx="20" cy="35" r="1" fill="#e4e4e7" opacity="0.6"/>
        </svg>`
    },
    {
        id: "preset:drifter",
        name: "Astral Drifter",
        color: "#3b82f6",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <defs>
                <radialGradient id="drift_bg" cx="50%" cy="50%" r="60%">
                    <stop offset="0%" stop-color="#172554"/>
                    <stop offset="65%" stop-color="#0f172a"/>
                    <stop offset="100%" stop-color="#020617"/>
                </radialGradient>
                <linearGradient id="visor_grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#38bdf8"/>
                    <stop offset="50%" stop-color="#818cf8"/>
                    <stop offset="100%" stop-color="#c084fc"/>
                </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="50" fill="url(#drift_bg)"/>
            <circle cx="50" cy="46" r="24" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
            <rect x="36" y="38" width="28" height="16" rx="8" fill="url(#visor_grad)"/>
            <path d="M 38 41 Q 50 44 62 41" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" fill="none" opacity="0.8"/>
            <path d="M 32 68 C 32 58 40 56 50 56 C 60 56 68 58 68 68 L 68 85 L 32 85 Z" fill="#cbd5e1"/>
            <rect x="42" y="62" width="16" height="12" rx="3" fill="#64748b"/>
            <circle cx="20" cy="24" r="1.5" fill="#ffffff" opacity="0.9"/>
            <circle cx="80" cy="30" r="1.2" fill="#93c5fd" opacity="0.8"/>
        </svg>`
    },
    {
        id: "preset:saturn",
        name: "Celestial Saturn",
        color: "#f43f5e",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <defs>
                <radialGradient id="sat_bg" cx="50%" cy="50%" r="60%">
                    <stop offset="0%" stop-color="#4c0519"/>
                    <stop offset="60%" stop-color="#1f020a"/>
                    <stop offset="100%" stop-color="#050002"/>
                </radialGradient>
                <linearGradient id="sat_planet" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#fb7185"/>
                    <stop offset="60%" stop-color="#e11d48"/>
                    <stop offset="100%" stop-color="#881337"/>
                </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="50" fill="url(#sat_bg)"/>
            <g transform="rotate(-25 50 50)">
                <ellipse cx="50" cy="50" rx="38" ry="12" fill="none" stroke="#fda4af" stroke-width="3.5" opacity="0.85"/>
                <ellipse cx="50" cy="50" rx="44" ry="15" fill="none" stroke="#f43f5e" stroke-width="1.5" opacity="0.5"/>
                <circle cx="50" cy="50" r="22" fill="url(#sat_planet)"/>
                <path d="M 12 50 A 38 12 0 0 0 88 50" fill="none" stroke="#ffe4e6" stroke-width="3.5"/>
            </g>
            <circle cx="30" cy="20" r="1.5" fill="#ffffff"/>
            <circle cx="75" cy="80" r="1.2" fill="#ffffff" opacity="0.8"/>
        </svg>`
    },
    {
        id: "preset:pulsar",
        name: "Neon Pulsar",
        color: "#14b8a6",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
            <defs>
                <radialGradient id="pul_bg" cx="50%" cy="50%" r="60%">
                    <stop offset="0%" stop-color="#042f2e"/>
                    <stop offset="60%" stop-color="#021a19"/>
                    <stop offset="100%" stop-color="#000808"/>
                </radialGradient>
                <radialGradient id="pul_core" cx="50%" cy="50%" r="40%">
                    <stop offset="0%" stop-color="#ffffff"/>
                    <stop offset="40%" stop-color="#5eead4"/>
                    <stop offset="100%" stop-color="#0f766e" stop-opacity="0"/>
                </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="50" fill="url(#pul_bg)"/>
            <circle cx="50" cy="50" r="42" fill="none" stroke="#2dd4bf" stroke-width="1" opacity="0.3"/>
            <circle cx="50" cy="50" r="32" fill="none" stroke="#2dd4bf" stroke-width="1.5" opacity="0.5"/>
            <circle cx="50" cy="50" r="22" fill="none" stroke="#5eead4" stroke-width="2" opacity="0.75"/>
            <circle cx="50" cy="50" r="14" fill="url(#pul_core)"/>
            <polygon points="50,30 54,46 70,50 54,54 50,70 46,54 30,50 46,46" fill="#ffffff"/>
        </svg>`
    }
];

// Map of presets by key, id, and legacy integer index
const PRESET_MAP = new Map();
PRESET_AVATARS.forEach((p, idx) => {
    const dataUri = svgToDataUri(p.svg);
    p.dataUri = dataUri;
    PRESET_MAP.set(p.id, p);
    PRESET_MAP.set(String(idx), p);
    PRESET_MAP.set(idx, p);
    // Support without prefix
    PRESET_MAP.set(p.id.replace("preset:", ""), p);
});

// --------------------------------------------------------------------------
// 2. DETERMINISTIC DEFAULT COSMIC MONOGRAM AVATAR
// --------------------------------------------------------------------------
const COSMIC_GRADIENTS = [
    ["#6366f1", "#a855f7"],
    ["#3b82f6", "#06b6d4"],
    ["#ec4899", "#8b5cf6"],
    ["#f59e0b", "#ef4444"],
    ["#10b981", "#3b82f6"],
    ["#8b5cf6", "#ec4899"],
    ["#14b8a6", "#6366f1"],
    ["#f43f5e", "#a855f7"]
];

function hashString(str) {
    let hash = 0;
    const s = String(str || "inware");
    for (let i = 0; i < s.length; i++) {
        hash = ((hash << 5) - hash) + s.charCodeAt(i);
        hash |= 0;
    }
    return Math.abs(hash);
}

export function getDefaultAvatar(profile, options = {}) {
    const name = (profile?.name || profile?.username || "User").trim();
    const initials = name
        ? (name.includes(" ") ? (name.split(" ")[0][0] + name.split(" ")[1][0]) : name.slice(0, 1)).toUpperCase()
        : "U";

    const hash = hashString(profile?.id || profile?.username || name);
    const [c1, c2] = COSMIC_GRADIENTS[hash % COSMIC_GRADIENTS.length];

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <defs>
            <linearGradient id="grad_${hash}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${c1}"/>
                <stop offset="100%" stop-color="${c2}"/>
            </linearGradient>
            <radialGradient id="sheen_${hash}" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.35"/>
                <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
            </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="50" fill="url(#grad_${hash})"/>
        <circle cx="50" cy="50" r="50" fill="url(#sheen_${hash})"/>
        <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
        <text x="50" y="${initials.length > 1 ? '56' : '58'}" font-family="system-ui, -apple-system, sans-serif" font-size="${initials.length > 1 ? '36' : '44'}" font-weight="800" fill="#ffffff" text-anchor="middle" dominant-baseline="middle" letter-spacing="-1">${initials}</text>
    </svg>`;

    return svgToDataUri(svg);
}

// --------------------------------------------------------------------------
// 2B. CROSS-DEVICE AVATAR STORAGE & SYNCHRONIZATION
// Persists uploaded photos & custom monograms in the existing public "post"
// Supabase Storage bucket (never blob: URLs, never repurposing avatar_idx).
// Mirrors the logged-in user's own selection in Supabase Auth user_metadata
// so changes (including resets to presets) sync immediately across devices.
// --------------------------------------------------------------------------
const CUSTOM_AVATAR_KEY_PREFIX = "inware_avatar_custom_";
const PROFILE_AVATAR_FILENAME_RE = /^profile-.*\.(jpe?g|png|webp|gif)$/i;
const AVATAR_LOOKUP_TTL_MS = 60 * 1000; // 1 minute TTL for Storage lookups
const AVATAR_SYNC_EVENT = "inware.profile.avatar.updated";

let registeredSupabaseClient = null;
let currentAuthUserId = null;
let authListenerBound = false;
let focusSyncBound = false;
let lastFocusSyncAt = 0;

// Authoritative in-memory map:
// userId -> { url: string | null, path?: string | null, updatedAt?: number, checkedAt: number, source: "auth" | "storage" | "none" }
const resolvedAvatarMap = new Map();
const inflightAvatarLookups = new Map();
const retriedSignedUrls = new Set();

function isHttpUrl(val) {
    return typeof val === "string" && /^https?:\/\//i.test(val.trim());
}

function isBlobUrl(val) {
    return typeof val === "string" && /^blob:/i.test(val.trim());
}

function isSafeImageUrl(val) {
    if (typeof val !== "string") return false;
    const trimmed = val.trim();
    return /^https?:\/\//i.test(trimmed) || /^data:image\//i.test(trimmed);
}

function isSignedStorageUrl(val) {
    return typeof val === "string" && /\/storage\/v1\/object\/sign\//i.test(val);
}

function extractAvatarTimestamp(fileObj) {
    const name = String(fileObj?.name || "");
    const match = name.match(/^profile-(\d{10,})-/);
    if (match) {
        const ts = Number(match[1]);
        if (Number.isFinite(ts)) return ts;
    }
    const created = Date.parse(fileObj?.created_at || fileObj?.updated_at || "");
    return Number.isFinite(created) ? created : 0;
}

function normalizePresetIndex(val) {
    if (typeof val === "number" && Number.isInteger(val) && val >= 0 && val < PRESET_AVATARS.length) {
        return val;
    }
    if (typeof val === "string") {
        const trimmed = val.trim();
        if (PRESET_MAP.has(trimmed)) {
            const idx = PRESET_AVATARS.findIndex(p => p.id === trimmed || p.id.replace("preset:", "") === trimmed);
            if (idx >= 0) return idx;
        }
        if (/^\d+$/.test(trimmed)) {
            const parsed = parseInt(trimmed, 10);
            if (!isNaN(parsed) && parsed >= 0 && parsed < PRESET_AVATARS.length) {
                return parsed;
            }
        }
    }
    return 0;
}

export function getPresetAvatarUrl(profileOrValue) {
    if (profileOrValue === null || profileOrValue === undefined) return "";
    const rawVal = typeof profileOrValue === "object"
        ? profileOrValue.avatar_idx
        : profileOrValue;

    if (typeof rawVal === "number") {
        const preset = PRESET_MAP.get(rawVal) || PRESET_MAP.get(String(rawVal));
        return preset ? preset.dataUri : "";
    }
    if (typeof rawVal === "string") {
        const trimmed = rawVal.trim();
        if (!trimmed || isBlobUrl(trimmed) || isHttpUrl(trimmed) || /^data:image\//i.test(trimmed)) {
            return "";
        }
        if (PRESET_MAP.has(trimmed)) {
            return PRESET_MAP.get(trimmed).dataUri;
        }
        if (/^\d+$/.test(trimmed)) {
            const parsed = parseInt(trimmed, 10);
            if (!isNaN(parsed) && PRESET_MAP.has(parsed)) {
                return PRESET_MAP.get(parsed).dataUri;
            }
        }
    }
    return "";
}

export function getCustomAvatar(userId) {
    if (!userId) return null;

    // Prefer authoritative server-synced resolution over localStorage
    if (resolvedAvatarMap.has(userId)) {
        const entry = resolvedAvatarMap.get(userId);
        if (entry.url && isSafeImageUrl(entry.url) && !isBlobUrl(entry.url)) {
            return entry.url;
        }
        if (entry.source === "auth" && entry.url === null) {
            return null;
        }
    }

    if (typeof window === "undefined" || !window.localStorage) return null;
    try {
        const stored = localStorage.getItem(CUSTOM_AVATAR_KEY_PREFIX + userId);
        if (!stored) return null;
        // Purge any stale temporary blob: URL immediately
        if (isBlobUrl(stored) || !isSafeImageUrl(stored)) {
            localStorage.removeItem(CUSTOM_AVATAR_KEY_PREFIX + userId);
            return null;
        }
        return stored.trim();
    } catch {
        return null;
    }
}

export function setCustomAvatar(userId, urlOrDataUri) {
    if (!userId) return;
    const trimmed = typeof urlOrDataUri === "string" ? urlOrDataUri.trim() : "";

    // Never persist temporary blob: URLs or unsafe schemes
    if (trimmed && (isBlobUrl(trimmed) || !isSafeImageUrl(trimmed))) {
        return;
    }

    if (typeof window !== "undefined" && window.localStorage) {
        try {
            if (trimmed) {
                localStorage.setItem(CUSTOM_AVATAR_KEY_PREFIX + userId, trimmed);
            } else {
                localStorage.removeItem(CUSTOM_AVATAR_KEY_PREFIX + userId);
            }
        } catch {
            // Local storage restricted or full
        }
    }
}

export function removeCustomAvatar(userId) {
    if (!userId || typeof window === "undefined" || !window.localStorage) return;
    try {
        localStorage.removeItem(CUSTOM_AVATAR_KEY_PREFIX + userId);
    } catch {
        // Local storage restricted
    }
}

function getStorageClient(supabaseClient) {
    return supabaseClient || registeredSupabaseClient || null;
}

function dispatchAvatarChanged(userId, payload = {}) {
    if (typeof window === "undefined" || !userId) return;
    window.dispatchEvent(new CustomEvent("inware:avatar:changed", {
        detail: {
            userId,
            customAvatarUrl: payload.customAvatarUrl ?? getCustomAvatar(userId),
            avatar_idx: payload.avatar_idx
        }
    }));
}

function refreshAvatarElements(userId, profileOverride = null) {
    if (typeof document === "undefined" || !userId) return;
    const profile = profileOverride
        ? { ...(profileMemoryCache.get(userId) || { id: userId }), ...profileOverride }
        : (profileMemoryCache.get(userId) || { id: userId });

    // Avoid triggering recursive lookups when refreshing after a resolution
    const elements = document.querySelectorAll(`[data-avatar-user-id="${CSS.escape ? CSS.escape(userId) : userId}"]`);
    elements.forEach(container => {
        renderAvatar(container, profile, { skipRemoteResolve: true });
    });
}

async function cleanupOldProfileAvatars(supabaseClient, userId, keepPath = null) {
    const client = getStorageClient(supabaseClient);
    if (!client || !userId) return;
    try {
        const { data: files, error } = await client.storage
            .from("post")
            .list(userId, { limit: 100, offset: 0 });
        if (error || !Array.isArray(files) || files.length === 0) return;

        const pathsToRemove = files
            .filter(f => f?.name && PROFILE_AVATAR_FILENAME_RE.test(f.name))
            .map(f => `${userId}/${f.name}`)
            .filter(p => p !== keepPath);

        if (pathsToRemove.length > 0) {
            await client.storage.from("post").remove(pathsToRemove);
        }
    } catch {
        // Best-effort cleanup; RLS may restrict DELETE on older files
    }
}

export async function persistAvatarToAuthMetadata(supabaseClient, urlOrNull, storagePathOrNull = null) {
    const client = getStorageClient(supabaseClient);
    if (!client?.auth?.updateUser) {
        return { ok: false, error: new Error("Auth client unavailable") };
    }
    try {
        const { data, error } = await client.auth.updateUser({
            data: {
                custom_avatar_url: urlOrNull && isHttpUrl(urlOrNull) ? urlOrNull.trim() : null,
                custom_avatar_path: urlOrNull ? (storagePathOrNull || null) : null,
                custom_avatar_updated_at: Date.now()
            }
        });
        if (error) {
            console.warn("Avatar auth metadata sync warning:", error.message);
            return { ok: false, error };
        }
        return { ok: true, user: data?.user || null };
    } catch (err) {
        console.warn("Avatar auth metadata sync exception:", err);
        return { ok: false, error: err };
    }
}

export async function uploadCustomAvatarFile(supabaseClient, userId, fileOrBlob, options = {}) {
    const client = getStorageClient(supabaseClient);
    if (!client || !userId || !fileOrBlob) {
        throw new Error("Missing client, user ID, or image file.");
    }

    const rawExt = options.extension
        || (typeof fileOrBlob.name === "string" && fileOrBlob.name.includes(".")
            ? fileOrBlob.name.split(".").pop().toLowerCase()
            : "");
    const allowedExts = { jpg: "jpg", jpeg: "jpeg", png: "png", webp: "webp", gif: "gif" };
    const mimeToExt = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp",
        "image/gif": "gif"
    };
    const extension = allowedExts[rawExt] || mimeToExt[fileOrBlob.type] || "png";
    const contentType = options.contentType || fileOrBlob.type || "image/png";
    const filePath = `${userId}/profile-${Date.now()}-${crypto.randomUUID()}.${extension}`;

    const { error: uploadError } = await client.storage
        .from("post")
        .upload(filePath, fileOrBlob, {
            cacheControl: "3600",
            upsert: false,
            contentType
        });

    if (uploadError) {
        throw new Error("Upload failed: " + uploadError.message);
    }

    const { data: publicUrlData } = client.storage
        .from("post")
        .getPublicUrl(filePath);

    const publicUrl = publicUrlData?.publicUrl || "";
    if (!isHttpUrl(publicUrl)) {
        throw new Error("Could not obtain a persistent URL for the uploaded image.");
    }

    // Persist in Supabase Auth user_metadata for instant cross-device sync
    const metaResult = await persistAvatarToAuthMetadata(client, publicUrl, filePath);
    if (!metaResult.ok) {
        console.warn("Saved to Storage, but auth metadata sync returned an error:", metaResult.error);
    }

    // Record as authoritative in-memory & warm local cache
    resolvedAvatarMap.set(userId, {
        url: publicUrl,
        path: filePath,
        updatedAt: Date.now(),
        checkedAt: Date.now(),
        source: "auth"
    });
    setCustomAvatar(userId, publicUrl);

    // Best-effort cleanup of older profile-* images so Storage stays clean
    cleanupOldProfileAvatars(client, userId, filePath).catch(() => {});

    return { publicUrl, filePath, metaSynced: metaResult.ok };
}

export async function clearCustomAvatarPersisted(supabaseClient, userId) {
    const client = getStorageClient(supabaseClient);
    const metaResult = await persistAvatarToAuthMetadata(client, null, null);

    resolvedAvatarMap.set(userId, {
        url: null,
        path: null,
        updatedAt: Date.now(),
        checkedAt: Date.now(),
        source: "auth"
    });
    removeCustomAvatar(userId);

    // Best-effort removal of older profile-* files so other viewers see the preset too
    cleanupOldProfileAvatars(client, userId, null).catch(() => {});

    return { ok: metaResult.ok };
}

export async function resolveUserAvatarFromStorage(supabaseClient, userId, options = {}) {
    const client = getStorageClient(supabaseClient);
    if (!client || !userId) return null;

    const existingEntry = resolvedAvatarMap.get(userId);
    const force = Boolean(options.force);

    // Respect authoritative explicit preset reset for current user
    if (!force && existingEntry?.source === "auth" && existingEntry.url === null) {
        return null;
    }

    if (!force && existingEntry && (Date.now() - existingEntry.checkedAt) < AVATAR_LOOKUP_TTL_MS) {
        return existingEntry.url;
    }

    if (inflightAvatarLookups.has(userId)) {
        return inflightAvatarLookups.get(userId);
    }

    const promise = (async () => {
        try {
            const { data: files, error } = await client.storage
                .from("post")
                .list(userId, {
                    limit: 100,
                    offset: 0,
                    sortBy: { column: "created_at", order: "desc" }
                });

            if (error) {
                console.warn("Avatar storage lookup warning:", error.message);
                return getCustomAvatar(userId);
            }

            const profileFiles = (files || []).filter(
                f => f?.name && PROFILE_AVATAR_FILENAME_RE.test(f.name)
            );

            if (profileFiles.length === 0) {
                // Only clear warm cache if we didn't have an authoritative auth URL
                if (existingEntry?.source === "auth" && existingEntry.url) {
                    return existingEntry.url;
                }
                const previousUrl = getCustomAvatar(userId);
                resolvedAvatarMap.set(userId, {
                    url: null,
                    checkedAt: Date.now(),
                    source: "storage"
                });
                removeCustomAvatar(userId);
                if (previousUrl !== null || options.alwaysRefresh) {
                    refreshAvatarElements(userId);
                    dispatchAvatarChanged(userId, { customAvatarUrl: null });
                }
                return null;
            }

            // Pick the newest profile image by embedded timestamp (fallback created_at)
            profileFiles.sort((a, b) => extractAvatarTimestamp(b) - extractAvatarTimestamp(a));
            const newest = profileFiles[0];
            const fullPath = `${userId}/${newest.name}`;
            const { data: publicUrlData } = client.storage
                .from("post")
                .getPublicUrl(fullPath);
            const publicUrl = publicUrlData?.publicUrl || "";

            if (!isHttpUrl(publicUrl)) {
                return null;
            }

            const previousUrl = getCustomAvatar(userId);
            resolvedAvatarMap.set(userId, {
                url: publicUrl,
                path: fullPath,
                updatedAt: extractAvatarTimestamp(newest),
                checkedAt: Date.now(),
                source: "storage"
            });
            setCustomAvatar(userId, publicUrl);

            if (previousUrl !== publicUrl || options.alwaysRefresh) {
                refreshAvatarElements(userId);
                dispatchAvatarChanged(userId, { customAvatarUrl: publicUrl });
            }

            return publicUrl;
        } catch (err) {
            console.warn("Avatar storage lookup error:", err);
            return getCustomAvatar(userId);
        } finally {
            inflightAvatarLookups.delete(userId);
        }
    })();

    inflightAvatarLookups.set(userId, promise);
    return promise;
}

export async function syncCurrentUserAvatar(supabaseClient, options = {}) {
    const client = getStorageClient(supabaseClient);
    if (!client?.auth?.getUser) return null;

    try {
        const { data: userData, error } = await client.auth.getUser();
        if (error || !userData?.user) return null;

        const user = userData.user;
        currentAuthUserId = user.id;
        const meta = user.user_metadata || {};
        const metaUrl = meta.custom_avatar_url;
        const metaUpdatedAt = Number(meta.custom_avatar_updated_at || 0);
        const previousUrl = getCustomAvatar(user.id);

        if (typeof metaUrl === "string" && isHttpUrl(metaUrl)) {
            const cleanUrl = metaUrl.trim();
            resolvedAvatarMap.set(user.id, {
                url: cleanUrl,
                path: meta.custom_avatar_path || null,
                updatedAt: metaUpdatedAt || Date.now(),
                checkedAt: Date.now(),
                source: "auth"
            });
            setCustomAvatar(user.id, cleanUrl);
            if (previousUrl !== cleanUrl || options.alwaysRefresh) {
                refreshAvatarElements(user.id);
                dispatchAvatarChanged(user.id, { customAvatarUrl: cleanUrl });
            }
            return cleanUrl;
        }

        // User explicitly switched back to a preset avatar on another device
        if (metaUrl === null && metaUpdatedAt > 0) {
            resolvedAvatarMap.set(user.id, {
                url: null,
                path: null,
                updatedAt: metaUpdatedAt,
                checkedAt: Date.now(),
                source: "auth"
            });
            removeCustomAvatar(user.id);
            if (previousUrl !== null || options.alwaysRefresh) {
                refreshAvatarElements(user.id);
                dispatchAvatarChanged(user.id, { customAvatarUrl: null });
            }
            return null;
        }

        // Legacy account: custom_avatar_url not yet written to user_metadata.
        // Check Storage bucket "post" for an already-uploaded profile-* photo
        // and backfill user_metadata so all devices stay synced instantaneously.
        const storageUrl = await resolveUserAvatarFromStorage(client, user.id, { force: true });
        if (storageUrl && isHttpUrl(storageUrl)) {
            const storagePath = resolvedAvatarMap.get(user.id)?.path || null;
            resolvedAvatarMap.set(user.id, {
                url: storageUrl,
                path: storagePath,
                checkedAt: Date.now(),
                source: "auth"
            });
            persistAvatarToAuthMetadata(client, storageUrl, storagePath).catch(() => {});
            return storageUrl;
        }

        return null;
    } catch (err) {
        console.warn("syncCurrentUserAvatar error:", err);
        return null;
    }
}

export async function resolveUserAvatar(supabaseClient, userId, options = {}) {
    const client = getStorageClient(supabaseClient);
    if (!client || !userId) return null;

    if (currentAuthUserId && userId === currentAuthUserId) {
        const entry = resolvedAvatarMap.get(userId);
        if (options.force || !entry || (Date.now() - entry.checkedAt) >= AVATAR_LOOKUP_TTL_MS) {
            return syncCurrentUserAvatar(client, options);
        }
        return entry.url;
    }

    return resolveUserAvatarFromStorage(client, userId, options);
}

export async function resolveAvatarsForUsers(supabaseClient, userIds = [], options = {}) {
    const client = getStorageClient(supabaseClient);
    if (!client || !Array.isArray(userIds) || userIds.length === 0) return;

    const uniqueIds = [...new Set(userIds.filter(Boolean))];
    const batchSize = 6;
    for (let i = 0; i < uniqueIds.length; i += batchSize) {
        const batch = uniqueIds.slice(i, i + batchSize);
        await Promise.all(batch.map(id => resolveUserAvatar(client, id, options)));
    }
}

export function initAvatarRemoteSync(supabaseClient) {
    if (!supabaseClient) return;
    registeredSupabaseClient = supabaseClient;

    // Kick off immediate server-truth check for the active account
    syncCurrentUserAvatar(supabaseClient).catch(() => {});

    // Listen for auth state changes (login/logout/user_updated) once
    if (!authListenerBound && supabaseClient.auth?.onAuthStateChange) {
        authListenerBound = true;
        supabaseClient.auth.onAuthStateChange((event, session) => {
            if (event === "SIGNED_OUT") {
                if (currentAuthUserId) {
                    resolvedAvatarMap.delete(currentAuthUserId);
                }
                currentAuthUserId = null;
                return;
            }
            if (session?.user?.id && (event === "SIGNED_IN" || event === "USER_UPDATED" || event === "INITIAL_SESSION")) {
                currentAuthUserId = session.user.id;
                syncCurrentUserAvatar(supabaseClient).catch(() => {});
            }
        });
    }

    // Re-sync when returning to this tab/device (throttled to 30s)
    if (!focusSyncBound && typeof window !== "undefined") {
        focusSyncBound = true;
        const handleReturn = () => {
            if (document.visibilityState === "hidden") return;
            const now = Date.now();
            if (now - lastFocusSyncAt < 30000) return;
            lastFocusSyncAt = now;
            if (registeredSupabaseClient) {
                syncCurrentUserAvatar(registeredSupabaseClient).catch(() => {});
            }
        };
        window.addEventListener("focus", handleReturn);
        document.addEventListener("visibilitychange", handleReturn);
    }
}

// --------------------------------------------------------------------------
// 3. GET AVATAR URL
// --------------------------------------------------------------------------
export function getAvatarUrl(profileOrValue, options = {}) {
    if (!profileOrValue) {
        return options.fallbackToDefault ? getDefaultAvatar(null, options) : "";
    }

    let rawVal = "";
    let userId = "";
    let directCustomUrl = "";
    if (typeof profileOrValue === "object") {
        userId = profileOrValue.id || "";
        rawVal = profileOrValue.avatar_idx;
        directCustomUrl = profileOrValue.custom_avatar_url || profileOrValue.avatar_url || profileOrValue.avatar || "";
    } else {
        rawVal = profileOrValue;
    }

    // 1. Custom DP passed explicitly on the object (e.g. live modal preview or verified URL)
    if (directCustomUrl && isSafeImageUrl(directCustomUrl) && !isBlobUrl(directCustomUrl)) {
        return directCustomUrl.trim();
    }

    // 2. Authoritative custom DP resolved from Supabase Auth/Storage (or warm cache)
    if (userId) {
        const customUrl = getCustomAvatar(userId);
        if (customUrl) {
            return customUrl;
        }
    }

    // 3. Direct HTTP/HTTPS or Data URI value (allow blob: ONLY for ephemeral modal preview)
    if (typeof rawVal === "string") {
        const trimmed = rawVal.trim();
        if (/^(https?:\/\/|data:image\/)/i.test(trimmed)) {
            return trimmed;
        }
        if (options.allowBlob && isBlobUrl(trimmed)) {
            return trimmed;
        }
        // Match preset ID or index
        if (PRESET_MAP.has(trimmed)) {
            return PRESET_MAP.get(trimmed).dataUri;
        }
        const parsed = parseInt(trimmed, 10);
        if (!isNaN(parsed) && PRESET_MAP.has(parsed)) {
            return PRESET_MAP.get(parsed).dataUri;
        }
    } else if (typeof rawVal === "number") {
        if (PRESET_MAP.has(rawVal)) {
            return PRESET_MAP.get(rawVal).dataUri;
        }
        if (PRESET_MAP.has(String(rawVal))) {
            return PRESET_MAP.get(String(rawVal)).dataUri;
        }
    }

    if (options.fallbackToDefault) {
        return getDefaultAvatar(typeof profileOrValue === "object" ? profileOrValue : null, options);
    }
    return "";
}

// --------------------------------------------------------------------------
// 4. RENDER AVATAR (SAFE DOM INJECTION & ERROR FALLBACK)
// --------------------------------------------------------------------------
export function renderAvatar(container, profile, options = {}) {
    if (!container) return null;

    container.classList.add("iw-avatar");

    const sizeClass = options.size ? (typeof options.size === "string" && options.size.startsWith("iw-avatar-") ? options.size : `iw-avatar-${options.size}`) : "";
    if (sizeClass) {
        container.classList.add(sizeClass);
    }
    if (options.className) {
        container.classList.add(options.className);
    }
    if (options.bordered) {
        container.classList.add("iw-avatar-bordered");
    }

    const userId = profile?.id || options.userId || "";
    if (userId) {
        container.dataset.avatarUserId = userId;
    }

    // Keep profile metadata cached without polluting avatar_idx with a URL string
    if (profile && typeof profile === "object" && profile.id) {
        cacheProfile(profile);
    }

    const username = profile?.username || profile?.name || "User";
    const altText = options.alt || `${username}'s profile photo`;

    const targetUrl = getAvatarUrl(profile, { allowBlob: Boolean(options.allowBlob) });
    const presetFallbackUrl = getPresetAvatarUrl(profile);
    const defaultFallbackUrl = getDefaultAvatar(profile);
    const fallbackUrl = presetFallbackUrl || defaultFallbackUrl;

    container.replaceChildren();

    const img = document.createElement("img");
    img.alt = altText;
    img.loading = options.loading || "lazy";
    img.decoding = "async";
    img.draggable = false;
    img.src = targetUrl || fallbackUrl;

    // Graceful error fallback:
    // 1. If a signed URL expired, refresh once from Supabase Storage.
    // 2. Otherwise fall back to the user's preset avatar, then cosmic initials.
    img.onerror = function() {
        const failedSrc = img.src;
        if (userId && registeredSupabaseClient && isSignedStorageUrl(failedSrc) && !retriedSignedUrls.has(failedSrc)) {
            retriedSignedUrls.add(failedSrc);
            resolveUserAvatarFromStorage(registeredSupabaseClient, userId, { force: true }).catch(() => {});
        }
        if (presetFallbackUrl && img.src !== presetFallbackUrl) {
            img.src = presetFallbackUrl;
        } else if (img.src !== defaultFallbackUrl) {
            img.src = defaultFallbackUrl;
        }
    };

    container.appendChild(img);

    if (options.interactive && userId && !container.dataset.avatarClickBound) {
        container.dataset.avatarClickBound = "true";
        container.classList.add("interactive");
        container.setAttribute("role", "button");
        container.setAttribute("tabindex", "0");
        container.addEventListener("click", (e) => {
            e.stopPropagation();
            window.location.href = `profile.html?id=${encodeURIComponent(userId)}`;
        });
    }

    // Trigger background cross-device resolution if this user hasn't been checked yet
    if (!options.skipRemoteResolve && userId && registeredSupabaseClient) {
        const entry = resolvedAvatarMap.get(userId);
        if (!entry || (Date.now() - entry.checkedAt) >= AVATAR_LOOKUP_TTL_MS) {
            resolveUserAvatar(registeredSupabaseClient, userId).catch(() => {});
        }
    }

    return img;
}

// --------------------------------------------------------------------------
// 5. CACHING & PROFILE HELPER
// --------------------------------------------------------------------------
const profileMemoryCache = new Map();

export function cacheProfile(profile) {
    if (!profile || !profile.id) return;
    const prev = profileMemoryCache.get(profile.id) || {};
    const merged = { ...prev, ...profile };
    // Never let a URL string overwrite a numeric avatar_idx inside cache
    if (typeof profile.avatar_idx === "string" && (isHttpUrl(profile.avatar_idx) || isBlobUrl(profile.avatar_idx) || /^data:image\//i.test(profile.avatar_idx))) {
        merged.avatar_idx = typeof prev.avatar_idx === "number" ? prev.avatar_idx : 0;
    }
    profileMemoryCache.set(profile.id, merged);
}

export function getCachedProfile(userId) {
    return profileMemoryCache.get(userId) || null;
}

export async function fetchProfileCached(supabaseClient, userId) {
    const client = getStorageClient(supabaseClient);
    if (client && !registeredSupabaseClient) {
        initAvatarRemoteSync(client);
    }
    if (!userId) return null;
    if (profileMemoryCache.has(userId)) {
        // Ensure remote avatar is checked even on profile memory cache hit
        if (client) {
            const entry = resolvedAvatarMap.get(userId);
            if (!entry || (Date.now() - entry.checkedAt) >= AVATAR_LOOKUP_TTL_MS) {
                resolveUserAvatar(client, userId).catch(() => {});
            }
        }
        return profileMemoryCache.get(userId);
    }
    try {
        const { data, error } = await client
            .from("profiles")
            .select("id, username, name, bio, avatar_idx, is_admin")
            .eq("id", userId)
            .maybeSingle();
        if (!error && data) {
            cacheProfile(data);
            resolveUserAvatar(client, userId).catch(() => {});
            return data;
        }
    } catch (err) {
        console.warn("Avatar fetchProfileCached error:", err);
    }
    return null;
}

// --------------------------------------------------------------------------
// 6. UPDATE AVATAR DISPLAY (DOM + CACHE + LOCALSTORAGE + EVENT)
// --------------------------------------------------------------------------
export function updateAvatarDisplay(userId, avatarData) {
    if (!userId) return;

    let newCustomUrl = undefined;
    let newNumericIdx = undefined;

    if (typeof avatarData === "object" && avatarData !== null) {
        if (typeof avatarData.custom_avatar_url === "string" && isSafeImageUrl(avatarData.custom_avatar_url) && !isBlobUrl(avatarData.custom_avatar_url)) {
            newCustomUrl = avatarData.custom_avatar_url.trim();
        } else if (avatarData.custom_avatar_url === null) {
            newCustomUrl = null;
        }
        const rawIdx = avatarData.avatar_idx;
        if (typeof rawIdx === "number" || (typeof rawIdx === "string" && /^\d+$/.test(rawIdx.trim()))) {
            newNumericIdx = normalizePresetIndex(rawIdx);
        } else if (typeof rawIdx === "string" && isSafeImageUrl(rawIdx) && !isBlobUrl(rawIdx)) {
            newCustomUrl = rawIdx.trim();
        }
    } else if (typeof avatarData === "string") {
        const trimmed = avatarData.trim();
        if (isBlobUrl(trimmed)) {
            return; // Ignore temporary blob URLs completely
        }
        if (isSafeImageUrl(trimmed)) {
            newCustomUrl = trimmed;
        } else if (/^\d+$/.test(trimmed) || PRESET_MAP.has(trimmed)) {
            newNumericIdx = normalizePresetIndex(trimmed);
            newCustomUrl = null;
        }
    } else if (typeof avatarData === "number") {
        newNumericIdx = normalizePresetIndex(avatarData);
        newCustomUrl = null;
    }

    // Update authoritative cache + warm localStorage
    if (typeof newCustomUrl === "string") {
        resolvedAvatarMap.set(userId, {
            url: newCustomUrl,
            updatedAt: Date.now(),
            checkedAt: Date.now(),
            source: "auth"
        });
        setCustomAvatar(userId, newCustomUrl);
    } else if (newCustomUrl === null) {
        resolvedAvatarMap.set(userId, {
            url: null,
            updatedAt: Date.now(),
            checkedAt: Date.now(),
            source: "auth"
        });
        removeCustomAvatar(userId);
    }

    // Update in-memory profile cache without polluting avatar_idx with a URL
    const existing = profileMemoryCache.get(userId) || { id: userId };
    if (newNumericIdx !== undefined) {
        existing.avatar_idx = newNumericIdx;
    }
    profileMemoryCache.set(userId, existing);

    // Update all matching elements in current document
    refreshAvatarElements(userId, existing);

    // Write to localStorage for cross-page/cross-tab sync
    try {
        localStorage.setItem(AVATAR_SYNC_EVENT, JSON.stringify({
            id: userId,
            avatar_idx: newNumericIdx !== undefined ? newNumericIdx : existing.avatar_idx,
            custom_avatar_url: newCustomUrl !== undefined ? newCustomUrl : getCustomAvatar(userId),
            updated_at: Date.now()
        }));
    } catch {
        // Local storage might be restricted
    }

    // Dispatch DOM custom event
    dispatchAvatarChanged(userId, {
        avatar_idx: newNumericIdx !== undefined ? newNumericIdx : existing.avatar_idx,
        customAvatarUrl: newCustomUrl !== undefined ? newCustomUrl : getCustomAvatar(userId)
    });
}

// --------------------------------------------------------------------------
// 7. CROSS-PAGE / CROSS-TAB REALTIME SYNC LISTENER
// --------------------------------------------------------------------------
export function initAvatarSync() {
    window.addEventListener("storage", (e) => {
        if (e.key === AVATAR_SYNC_EVENT && e.newValue) {
            try {
                const parsed = JSON.parse(e.newValue);
                if (parsed && parsed.id) {
                    updateAvatarDisplay(parsed.id, {
                        avatar_idx: parsed.avatar_idx,
                        custom_avatar_url: parsed.custom_avatar_url
                    });
                }
            } catch (err) {
                console.warn("Avatar sync parse error:", err);
            }
        }
    });
}
// Run once on load
if (typeof window !== "undefined") {
    initAvatarSync();
}

// --------------------------------------------------------------------------
// 8. CUSTOM MONOGRAM CREATOR (Palettes & Styles)
// --------------------------------------------------------------------------
export const CREATOR_PALETTES = [
    { id: "nebula", name: "Nebula Violet", c1: "#6366f1", c2: "#a855f7" },
    { id: "supernova", name: "Supernova Cyan", c1: "#06b6d4", c2: "#3b82f6" },
    { id: "aurora", name: "Starlight Emerald", c1: "#10b981", c2: "#06b6d4" },
    { id: "solar", name: "Solar Amber", c1: "#f59e0b", c2: "#ef4444" },
    { id: "rose", name: "Rose Pulsar", c1: "#ec4899", c2: "#8b5cf6" },
    { id: "void", name: "Obsidian Void", c1: "#475569", c2: "#0f172a" },
    { id: "teal", name: "Cosmic Teal", c1: "#14b8a6", c2: "#6366f1" },
    { id: "crimson", name: "Celestial Crimson", c1: "#f43f5e", c2: "#a855f7" }
];

export function createCustomMonogramSvg(initials = "U", paletteId = "nebula", style = "halo") {
    const pal = CREATOR_PALETTES.find(p => p.id === paletteId) || CREATOR_PALETTES[0];
    const text = String(initials || "U").trim().slice(0, 2).toUpperCase() || "U";
    const fontSize = text.length > 1 ? "36" : "44";
    const yPos = text.length > 1 ? "56" : "58";

    let decorative = "";
    if (style === "halo") {
        decorative = `
            <circle cx="50" cy="50" r="43" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" stroke-dasharray="4,3"/>
            <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
        `;
    } else if (style === "starlight") {
        decorative = `
            <circle cx="28" cy="28" r="1.5" fill="#ffffff" opacity="0.9"/>
            <circle cx="72" cy="25" r="1.8" fill="#ffffff" opacity="0.8"/>
            <circle cx="30" cy="74" r="1.2" fill="#ffffff" opacity="0.7"/>
            <circle cx="75" cy="72" r="1.5" fill="#ffffff" opacity="0.85"/>
            <polygon points="50,16 51,20 55,21 51,22 50,26 49,22 45,21 49,20" fill="#ffffff" opacity="0.9"/>
        `;
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <defs>
            <linearGradient id="cm_bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${pal.c1}"/>
                <stop offset="100%" stop-color="${pal.c2}"/>
            </linearGradient>
            <radialGradient id="cm_sheen" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.35"/>
                <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
            </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="50" fill="url(#cm_bg)"/>
        <circle cx="50" cy="50" r="50" fill="url(#cm_sheen)"/>
        <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1"/>
        ${decorative}
        <text x="50" y="${yPos}" font-family="system-ui, -apple-system, sans-serif" font-size="${fontSize}" font-weight="800" fill="#ffffff" text-anchor="middle" dominant-baseline="middle" letter-spacing="-1">${text}</text>
    </svg>`;

    return svgToDataUri(svg);
}

function convertSvgDataUriToPngBlob(svgDataUri, size = 256) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
            try {
                const canvas = document.createElement("canvas");
                canvas.width = size;
                canvas.height = size;
                const ctx = canvas.getContext("2d");
                if (!ctx) {
                    reject(new Error("Canvas unavailable"));
                    return;
                }
                ctx.drawImage(img, 0, 0, size, size);
                canvas.toBlob((blob) => {
                    if (blob) {
                        resolve(blob);
                    } else {
                        reject(new Error("Failed to render custom avatar image."));
                    }
                }, "image/png");
            } catch (err) {
                reject(err);
            }
        };
        img.onerror = () => reject(new Error("Could not load generated monogram preview."));
        img.src = svgDataUri;
    });
}

// --------------------------------------------------------------------------
// 9. LIQUID GLASS AVATAR EDITOR (Mobile Bottom Sheet & Desktop Modal)
// --------------------------------------------------------------------------
let activePickerModal = null;

export function openAvatarPicker(options = {}) {
    const { profile, supabaseClient, onUpdated, onCancel } = options;
    if (!profile || !supabaseClient) {
        console.error("openAvatarPicker requires { profile, supabaseClient }");
        return;
    }

    initAvatarRemoteSync(supabaseClient);

    if (activePickerModal) {
        activePickerModal.remove();
        activePickerModal = null;
    }

    const baseNumericIdx = normalizePresetIndex(profile.avatar_idx);
    const existingCustom = profile?.id ? getCustomAvatar(profile.id) : null;
    let selectedAvatarValue = existingCustom !== null
        ? existingCustom
        : baseNumericIdx;
    let selectedMode = "choose"; // "upload" | "choose" | "create"
    let pendingFile = null;
    let pendingObjectUrl = null;
    let isUploading = false;

    // Default creator options
    const rawName = (profile.name || profile.username || "U").trim();
    let creatorInitials = rawName.includes(" ")
        ? (rawName.split(" ")[0][0] + rawName.split(" ")[1][0]).toUpperCase()
        : rawName.slice(0, 2).toUpperCase();
    let creatorPalette = "nebula";
    let creatorStyle = "halo";

    // Determine initial active tab based on existing avatar
    if (typeof selectedAvatarValue === "string" && selectedAvatarValue.startsWith("data:image/svg+xml")) {
        selectedMode = "create";
    } else if (typeof selectedAvatarValue === "string" && /^https?:\/\//i.test(selectedAvatarValue)) {
        selectedMode = "upload";
    } else {
        selectedMode = "choose";
        selectedAvatarValue = normalizePresetIndex(selectedAvatarValue);
    }

    // Create modal backdrop
    const backdrop = document.createElement("div");
    backdrop.className = "iw-avatar-modal-backdrop";
    activePickerModal = backdrop;

    backdrop.innerHTML = `
        <div class="iw-avatar-modal-panel" role="dialog" aria-modal="true" aria-labelledby="avatarEditorTitle">
            <!-- Mobile pull handle for bottom sheet -->
            <div class="iw-avatar-sheet-handle" aria-hidden="true"></div>

            <!-- Modal Header -->
            <div class="iw-avatar-modal-header">
                <div class="iw-avatar-header-title">
                    <h3 id="avatarEditorTitle">Avatar Studio</h3>
                </div>
                <button type="button" class="iw-avatar-modal-close" aria-label="Close avatar editor">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
            </div>

            <!-- Pinned Live Preview Card (Always visible while exploring options) -->
            <div class="iw-avatar-preview-card">
                <div class="iw-avatar-preview-orb" id="pickerPreviewOrb"></div>
                <div class="iw-avatar-preview-details">
                    <span class="iw-avatar-preview-tag" id="pickerPreviewTag">Live Preview</span>
                    <div class="iw-avatar-preview-username">@${escapeText(profile.username || "user")}</div>
                    <p class="iw-avatar-preview-status" id="pickerPreviewStatus">Choose a preset, upload a photo, or craft your own.</p>
                </div>
            </div>

            <!-- Three Clear Navigation Tabs -->
            <div class="iw-avatar-nav-tabs" role="tablist" aria-label="Avatar Sections">
                <button type="button" class="iw-avatar-nav-tab ${selectedMode === 'upload' ? 'is-active' : ''}" data-tab="upload" role="tab" aria-selected="${selectedMode === 'upload'}">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                    <span>Upload Photo</span>
                </button>
                <button type="button" class="iw-avatar-nav-tab ${selectedMode === 'choose' ? 'is-active' : ''}" data-tab="choose" role="tab" aria-selected="${selectedMode === 'choose'}">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    <span>Choose Avatar</span>
                </button>
                <button type="button" class="iw-avatar-nav-tab ${selectedMode === 'create' ? 'is-active' : ''}" data-tab="create" role="tab" aria-selected="${selectedMode === 'create'}">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                    <span>Create Avatar</span>
                </button>
            </div>

            <!-- Scrollable Body (Safe on all viewports) -->
            <div class="iw-avatar-modal-body">
                <!-- SECTION 1: UPLOAD PHOTO -->
                <div class="iw-avatar-tab-panel ${selectedMode === 'upload' ? 'is-active' : ''}" id="tabPanelUpload" role="tabpanel">
                    <div class="iw-avatar-dropzone" id="pickerDropzone" tabindex="0" role="button" aria-label="Upload photo: drop image here or browse">
                        <div class="iw-avatar-dropzone-icon">
                            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M12 12v9"/><path d="m16 16-4-4-4 4"/></svg>
                        </div>
                        <div class="iw-avatar-dropzone-title">Drop your image here or browse</div>
                        <div class="iw-avatar-dropzone-hint">Supports JPG, PNG, WEBP, or GIF (max 8 MB)</div>
                        <span class="iw-avatar-dropzone-btn">Select Image File</span>
                        <input type="file" id="pickerFileInput" accept="image/jpeg,image/png,image/webp,image/gif" style="display:none">
                    </div>
                    <div id="pickerFileDetails" style="display:none;"></div>
                </div>

                <!-- SECTION 2: CHOOSE AVATAR (PRESETS) -->
                <div class="iw-avatar-tab-panel ${selectedMode === 'choose' ? 'is-active' : ''}" id="tabPanelChoose" role="tabpanel">
                    <div class="iw-avatar-presets-grid" id="pickerPresetsGrid"></div>
                </div>

                <!-- SECTION 3: CREATE AVATAR (CUSTOM MONOGRAM) -->
                <div class="iw-avatar-tab-panel ${selectedMode === 'create' ? 'is-active' : ''}" id="tabPanelCreate" role="tabpanel">
                    <div class="iw-avatar-creator-wrap">
                        <div class="iw-avatar-creator-field">
                            <label class="iw-avatar-creator-label" for="creatorInitialsInput">Monogram Letters (1-2 chars)</label>
                            <input type="text" id="creatorInitialsInput" class="iw-avatar-creator-input" maxlength="2" value="${escapeText(creatorInitials)}" placeholder="e.g. IN" autocomplete="off" spellcheck="false">
                        </div>
                        <div class="iw-avatar-creator-field">
                            <span class="iw-avatar-creator-label">Cosmic Color Palette</span>
                            <div class="iw-avatar-palettes-row" id="creatorPalettesRow"></div>
                        </div>
                        <div class="iw-avatar-creator-field">
                            <span class="iw-avatar-creator-label">Spatial Frame Style</span>
                            <div class="iw-avatar-styles-row" id="creatorStylesRow">
                                <button type="button" class="iw-avatar-style-btn is-selected" data-style="halo">Halo Ring</button>
                                <button type="button" class="iw-avatar-style-btn" data-style="starlight">Starlight</button>
                                <button type="button" class="iw-avatar-style-btn" data-style="minimal">Minimal</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Inline Feedback Banner -->
            <div class="iw-avatar-feedback-banner" id="pickerFeedbackBanner" style="display:none;" role="alert"></div>

            <!-- Pinned Bottom Footer Actions -->
            <div class="iw-avatar-modal-footer">
                <button type="button" class="iw-avatar-btn-reset" id="pickerResetBtn">Reset to Default</button>
                <div class="iw-avatar-btn-group">
                    <button type="button" class="iw-avatar-btn-cancel" id="pickerCancelBtn">Cancel</button>
                    <button type="button" class="iw-avatar-btn-save" id="pickerSaveBtn">Save Avatar</button>
                </div>
            </div>
        </div>
    `;

    document.body.classList.add("iw-avatar-modal-open");
    document.body.appendChild(backdrop);
    // Trigger entrance transition
    requestAnimationFrame(() => {
        backdrop.classList.add("is-open");
    });

    const modalPanel = backdrop.querySelector(".iw-avatar-modal-panel");
    const sheetHandle = backdrop.querySelector(".iw-avatar-sheet-handle");
    const feedbackBanner = backdrop.querySelector("#pickerFeedbackBanner");
    const previewOrb = backdrop.querySelector("#pickerPreviewOrb");
    const previewTag = backdrop.querySelector("#pickerPreviewTag");
    const previewStatus = backdrop.querySelector("#pickerPreviewStatus");
    const presetsGrid = backdrop.querySelector("#pickerPresetsGrid");
    const dropzone = backdrop.querySelector("#pickerDropzone");
    const fileInput = backdrop.querySelector("#pickerFileInput");
    const fileDetails = backdrop.querySelector("#pickerFileDetails");
    const creatorInitialsInput = backdrop.querySelector("#creatorInitialsInput");
    const creatorPalettesRow = backdrop.querySelector("#creatorPalettesRow");
    const creatorStylesRow = backdrop.querySelector("#creatorStylesRow");
    const saveBtn = backdrop.querySelector("#pickerSaveBtn");
    const resetBtn = backdrop.querySelector("#pickerResetBtn");
    const cancelBtn = backdrop.querySelector("#pickerCancelBtn");
    const closeBtn = backdrop.querySelector(".iw-avatar-modal-close");

    function updatePreview() {
        const previewProfile = {
            ...profile,
            avatar_idx: selectedMode === "choose" ? normalizePresetIndex(selectedAvatarValue) : baseNumericIdx
        };
        if (pendingObjectUrl) {
            previewProfile.custom_avatar_url = null;
            previewProfile.avatar_idx = pendingObjectUrl;
        } else if (selectedMode === "choose") {
            previewProfile.custom_avatar_url = null;
        } else if (typeof selectedAvatarValue === "string" && isSafeImageUrl(selectedAvatarValue) && !isBlobUrl(selectedAvatarValue)) {
            previewProfile.custom_avatar_url = selectedAvatarValue;
        }

        previewOrb.classList.add("is-updating");
        renderAvatar(previewOrb, previewProfile, { allowBlob: Boolean(pendingObjectUrl), skipRemoteResolve: true });
        setTimeout(() => {
            previewOrb.classList.remove("is-updating");
        }, 180);

        // Update tag and status
        if (pendingFile) {
            previewTag.textContent = "Photo Ready to Upload";
            previewStatus.textContent = `${pendingFile.name} (${Math.round(pendingFile.size / 1024)} KB)`;
        } else if (selectedMode === "choose") {
            const idx = normalizePresetIndex(selectedAvatarValue);
            const preset = PRESET_AVATARS[idx] || PRESET_AVATARS[0];
            previewTag.textContent = "Preset Avatar";
            previewStatus.textContent = `${preset.name} selected.`;
        } else if (selectedMode === "create") {
            previewTag.textContent = "Custom Monogram";
            previewStatus.textContent = `Monogram "${creatorInitials}" with ${creatorPalette} gradient.`;
        } else if (selectedMode === "upload" && typeof selectedAvatarValue === "string" && isHttpUrl(selectedAvatarValue)) {
            previewTag.textContent = "Uploaded Photo";
            previewStatus.textContent = "Saved profile photo.";
        } else {
            previewTag.textContent = "Current Avatar";
            previewStatus.textContent = "Ready to update.";
        }

        // Highlight active preset card if in choose mode
        const cards = presetsGrid.querySelectorAll(".iw-avatar-preset-card");
        cards.forEach(card => {
            if (selectedMode === "choose" && Number(card.dataset.presetIndex) === Number(selectedAvatarValue)) {
                card.classList.add("is-selected");
            } else {
                card.classList.remove("is-selected");
            }
        });
    }

    // Populate Section 2: Choose Presets Grid
    PRESET_AVATARS.forEach((preset, idx) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "iw-avatar-preset-card" + (Number(selectedAvatarValue) === idx && selectedMode === "choose" ? " is-selected" : "");
        card.dataset.presetId = preset.id;
        card.dataset.presetIndex = String(idx);
        card.innerHTML = `
            <div class="iw-avatar-preset-thumb">
                <img src="${preset.dataUri}" alt="${preset.name}" loading="lazy">
                <div class="iw-avatar-preset-check" aria-hidden="true">✓</div>
            </div>
            <span class="iw-avatar-preset-name">${preset.name}</span>
        `;
        card.addEventListener("click", () => {
            pendingFile = null;
            selectedAvatarValue = idx;
            selectedMode = "choose";
            clearFileDetails();
            updatePreview();
        });
        presetsGrid.appendChild(card);
    });

    // Populate Section 3: Creator Palettes
    CREATOR_PALETTES.forEach((pal) => {
        const swatch = document.createElement("button");
        swatch.type = "button";
        swatch.className = "iw-avatar-palette-swatch" + (creatorPalette === pal.id ? " is-selected" : "");
        swatch.title = pal.name;
        swatch.style.background = `linear-gradient(135deg, ${pal.c1}, ${pal.c2})`;
        swatch.addEventListener("click", () => {
            creatorPalettesRow.querySelectorAll(".iw-avatar-palette-swatch").forEach(s => s.classList.remove("is-selected"));
            swatch.classList.add("is-selected");
            creatorPalette = pal.id;
            applyCreatorAvatar();
        });
        creatorPalettesRow.appendChild(swatch);
    });

    // Creator Styles listeners
    const styleBtns = creatorStylesRow.querySelectorAll(".iw-avatar-style-btn");
    styleBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            styleBtns.forEach(b => b.classList.remove("is-selected"));
            btn.classList.add("is-selected");
            creatorStyle = btn.dataset.style;
            applyCreatorAvatar();
        });
    });

    // Creator Initials input
    creatorInitialsInput.addEventListener("input", () => {
        creatorInitials = creatorInitialsInput.value.trim().toUpperCase() || "U";
        applyCreatorAvatar();
    });

    function applyCreatorAvatar() {
        pendingFile = null;
        clearFileDetails();
        selectedMode = "create";
        selectedAvatarValue = createCustomMonogramSvg(creatorInitials, creatorPalette, creatorStyle);
        updatePreview();
    }

    // Tab Navigation switching
    const navTabs = backdrop.querySelectorAll(".iw-avatar-nav-tab");
    navTabs.forEach(btn => {
        btn.addEventListener("click", () => {
            navTabs.forEach(b => {
                b.classList.remove("is-active");
                b.setAttribute("aria-selected", "false");
            });
            btn.classList.add("is-active");
            btn.setAttribute("aria-selected", "true");

            const tab = btn.dataset.tab;
            selectedMode = tab;
            if (tab === "create" && (typeof selectedAvatarValue !== "string" || !selectedAvatarValue.startsWith("data:image/svg+xml"))) {
                applyCreatorAvatar();
            } else if (tab === "choose") {
                if (typeof selectedAvatarValue !== "number") {
                    selectedAvatarValue = baseNumericIdx;
                }
                updatePreview();
            } else if (tab === "upload") {
                updatePreview();
            }
            backdrop.querySelector("#tabPanelUpload").classList.toggle("is-active", tab === "upload");
            backdrop.querySelector("#tabPanelChoose").classList.toggle("is-active", tab === "choose");
            backdrop.querySelector("#tabPanelCreate").classList.toggle("is-active", tab === "create");
        });
    });

    // Section 1: Upload Photo Dropzone & File Input
    dropzone.addEventListener("click", () => fileInput.click());
    dropzone.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            fileInput.click();
        }
    });
    dropzone.addEventListener("dragover", (e) => {
        e.preventDefault();
        dropzone.classList.add("is-dragover");
    });
    dropzone.addEventListener("dragleave", () => {
        dropzone.classList.remove("is-dragover");
    });
    dropzone.addEventListener("drop", (e) => {
        e.preventDefault();
        dropzone.classList.remove("is-dragover");
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleSelectedFile(e.dataTransfer.files[0]);
        }
    });

    fileInput.addEventListener("change", () => {
        if (fileInput.files && fileInput.files[0]) {
            handleSelectedFile(fileInput.files[0]);
        }
    });

    function handleSelectedFile(file) {
        const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
        if (!allowedTypes.includes(file.type)) {
            previewStatus.textContent = "Please choose a valid JPG, PNG, WEBP, or GIF image.";
            return;
        }
        if (file.size > 8 * 1024 * 1024) {
            previewStatus.textContent = "Image size exceeds 8 MB limit. Please choose a smaller photo.";
            return;
        }

        if (pendingObjectUrl) {
            URL.revokeObjectURL(pendingObjectUrl);
            pendingObjectUrl = null;
        }
        pendingFile = file;
        selectedMode = "upload";
        const objectUrl = URL.createObjectURL(file);
        pendingObjectUrl = objectUrl;
        selectedAvatarValue = objectUrl;

        // Render file details card
        fileDetails.style.display = "block";
        fileDetails.innerHTML = `
            <div class="iw-avatar-file-card">
                <div class="iw-avatar-file-thumb">
                    <img src="${objectUrl}" alt="Preview">
                </div>
                <div class="iw-avatar-file-meta">
                    <div class="iw-avatar-file-name">${escapeText(file.name)}</div>
                    <div class="iw-avatar-file-size">${Math.round(file.size / 1024)} KB · ${file.type.replace("image/", "").toUpperCase()}</div>
                </div>
                <button type="button" class="iw-avatar-file-clear" id="pickerClearFileBtn">Remove</button>
            </div>
        `;

        fileDetails.querySelector("#pickerClearFileBtn").addEventListener("click", (e) => {
            e.stopPropagation();
            clearFileDetails();
            selectedAvatarValue = typeof profile.avatar_idx === "number" ? profile.avatar_idx : 0;
            selectedMode = "choose";
            updatePreview();
        });

        updatePreview();
    }

    function showBanner(message, type = "error") {
        if (!feedbackBanner) return;
        feedbackBanner.className = `iw-avatar-feedback-banner is-${type}`;
        feedbackBanner.textContent = message;
        feedbackBanner.style.display = "block";
    }

    function hideBanner() {
        if (!feedbackBanner) return;
        feedbackBanner.style.display = "none";
        feedbackBanner.textContent = "";
    }

    function clearFileDetails() {
        pendingFile = null;
        if (pendingObjectUrl) {
            URL.revokeObjectURL(pendingObjectUrl);
            pendingObjectUrl = null;
        }
        fileInput.value = "";
        fileDetails.style.display = "none";
        fileDetails.innerHTML = "";
    }

    // Reset to Default Monogram
    resetBtn.addEventListener("click", () => {
        clearFileDetails();
        selectedAvatarValue = 0;
        selectedMode = "choose";
        hideBanner();
        updatePreview();
    });

    function closeModal() {
        window.removeEventListener("keydown", handleKeydown);
        document.body.classList.remove("iw-avatar-modal-open");
        backdrop.classList.remove("is-open");
        backdrop.classList.add("is-closing");
        setTimeout(() => {
            backdrop.remove();
            if (activePickerModal === backdrop) {
                activePickerModal = null;
            }
        }, 260);
        if (onCancel) onCancel();
    }

    cancelBtn.addEventListener("click", closeModal);
    closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal();
    });

    // Touch drag-down gesture to dismiss bottom sheet on mobile
    if (sheetHandle && modalPanel) {
        let touchStartY = 0;
        let isDragging = false;

        sheetHandle.addEventListener("touchstart", (e) => {
            if (window.innerWidth > 640) return;
            touchStartY = e.touches[0].clientY;
            isDragging = true;
            modalPanel.style.transition = "none";
        }, { passive: true });

        sheetHandle.addEventListener("touchmove", (e) => {
            if (!isDragging) return;
            const deltaY = e.touches[0].clientY - touchStartY;
            if (deltaY > 0) {
                modalPanel.style.transform = `translateY(${deltaY}px)`;
            }
        }, { passive: true });

        sheetHandle.addEventListener("touchend", (e) => {
            if (!isDragging) return;
            isDragging = false;
            modalPanel.style.transition = "";
            const deltaY = (e.changedTouches[0]?.clientY || 0) - touchStartY;
            if (deltaY > 80) {
                closeModal();
            } else {
                modalPanel.style.transform = "";
            }
        }, { passive: true });
    }

    // Keyboard support: Escape closes dialog
    const handleKeydown = (e) => {
        if (e.key === "Escape") {
            window.removeEventListener("keydown", handleKeydown);
            closeModal();
        }
    };
    window.addEventListener("keydown", handleKeydown);

    // Save Avatar Action
    saveBtn.addEventListener("click", async () => {
        if (isUploading) return;
        isUploading = true;
        hideBanner();
        saveBtn.disabled = true;
        cancelBtn.disabled = true;
        resetBtn.disabled = true;
        saveBtn.innerHTML = `<span class="iw-avatar-spinner" aria-hidden="true"></span> Saving...`;

        try {
            let uploadedCustomUrl = null;
            let targetNumericIdx = baseNumericIdx;

            if (selectedMode === "choose") {
                targetNumericIdx = normalizePresetIndex(selectedAvatarValue);
            } else if (selectedMode === "upload") {
                // Keep avatar_idx numeric in database
                targetNumericIdx = baseNumericIdx;

                if (pendingFile) {
                    saveBtn.innerHTML = `<span class="iw-avatar-spinner" aria-hidden="true"></span> Uploading...`;
                    const result = await uploadCustomAvatarFile(supabaseClient, profile.id, pendingFile);
                    uploadedCustomUrl = result.publicUrl;
                } else if (typeof selectedAvatarValue === "string" && isHttpUrl(selectedAvatarValue)) {
                    // Already persisted photo URL — re-confirm metadata sync
                    uploadedCustomUrl = selectedAvatarValue.trim();
                    await persistAvatarToAuthMetadata(supabaseClient, uploadedCustomUrl, null);
                } else {
                    throw new Error("Please select an image file to upload first.");
                }
            } else if (selectedMode === "create") {
                // Keep avatar_idx numeric in database and upload rasterized monogram to Storage
                targetNumericIdx = baseNumericIdx;
                saveBtn.innerHTML = `<span class="iw-avatar-spinner" aria-hidden="true"></span> Uploading...`;
                const svgUri = (typeof selectedAvatarValue === "string" && selectedAvatarValue.startsWith("data:image/svg+xml"))
                    ? selectedAvatarValue
                    : createCustomMonogramSvg(creatorInitials, creatorPalette, creatorStyle);
                const pngBlob = await convertSvgDataUriToPngBlob(svgUri, 256);
                const result = await uploadCustomAvatarFile(supabaseClient, profile.id, pngBlob, {
                    extension: "png",
                    contentType: "image/png"
                });
                uploadedCustomUrl = result.publicUrl;
            }

            // Update profiles table in Supabase — ALWAYS keeping avatar_idx an INTEGER.
            // Never write a URL, data URI, or arbitrary string into the integer column.
            saveBtn.innerHTML = `<span class="iw-avatar-spinner" aria-hidden="true"></span> Updating...`;
            const { data: updatedProfile, error: dbError } = await supabaseClient
                .from("profiles")
                .update({ avatar_idx: targetNumericIdx })
                .eq("id", profile.id)
                .select("id, username, name, bio, avatar_idx, is_admin")
                .single();

            if (dbError) {
                throw new Error("Could not update profile: " + dbError.message);
            }

            if (!updatedProfile) {
                throw new Error("Profile update returned no data.");
            }

            if (selectedMode === "choose") {
                await clearCustomAvatarPersisted(supabaseClient, profile.id);
                updateAvatarDisplay(profile.id, {
                    avatar_idx: targetNumericIdx,
                    custom_avatar_url: null
                });
            } else if (uploadedCustomUrl) {
                updateAvatarDisplay(profile.id, {
                    avatar_idx: targetNumericIdx,
                    custom_avatar_url: uploadedCustomUrl
                });
            }

            if (pendingObjectUrl) {
                URL.revokeObjectURL(pendingObjectUrl);
                pendingObjectUrl = null;
            }

            if (onUpdated) {
                // Pass database profile with numeric avatar_idx intact
                onUpdated(updatedProfile);
            }

            showBanner("Avatar saved successfully!", "success");
            saveBtn.innerHTML = `✓ Saved`;

            setTimeout(() => {
                closeModal();
            }, 350);
        } catch (err) {
            console.error("Avatar save error:", err);
            showBanner(err.message || "An error occurred while saving your avatar.", "error");
            saveBtn.disabled = false;
            cancelBtn.disabled = false;
            resetBtn.disabled = false;
            saveBtn.textContent = "Save Avatar";
            isUploading = false;
        }
    });

    // Initial render
    updatePreview();

    // Ensure preview reflects latest cross-device avatar on modal open
    if (profile.id) {
        resolveUserAvatar(supabaseClient, profile.id).then((resolvedUrl) => {
            if (!activePickerModal || activePickerModal !== backdrop) return;
            if (pendingFile) return;
            if (resolvedUrl && selectedMode !== "choose") {
                selectedAvatarValue = resolvedUrl;
                selectedMode = "upload";
                updatePreview();
            }
        }).catch(() => {});
    }
}

function escapeText(str) {
    return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

// Attach universally to window for global access across classic and module scripts
if (typeof window !== "undefined") {
    window.InwareAvatar = {
        PRESET_AVATARS,
        CREATOR_PALETTES,
        createCustomMonogramSvg,
        getAvatarUrl,
        getPresetAvatarUrl,
        getDefaultAvatar,
        renderAvatar,
        updateAvatarDisplay,
        cacheProfile,
        getCachedProfile,
        fetchProfileCached,
        openAvatarPicker,
        initAvatarSync,
        initAvatarRemoteSync,
        syncCurrentUserAvatar,
        resolveUserAvatar,
        resolveUserAvatarFromStorage,
        resolveAvatarsForUsers,
        uploadCustomAvatarFile,
        clearCustomAvatarPersisted,
        persistAvatarToAuthMetadata,
        getCustomAvatar,
        setCustomAvatar,
        removeCustomAvatar
    };
}
