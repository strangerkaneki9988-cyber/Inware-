// ===============================
// ASSET IMPORTS (bundled by Vite)
// ===============================
import skylinePostImg from "./src/assets/images/inware_post_skyline_1797841738376.jpg";
import studioPostImg from "./src/assets/images/inware_post_studio_1797841738846.jpg";
import mayaAvatarImg from "./src/assets/images/inware_avatar_maya_1797841738938.jpg";
import kaiAvatarImg from "./src/assets/images/inware_avatar_kai_1797841739112.jpg";
import lenaAvatarImg from "./src/assets/images/inware_avatar_lena_1797841738308.jpg";

// ===============================
// SUPABASE CONFIGURATION
// ===============================
const SUPABASE_URL = "https://iwsaqcopxhqizduvutdh.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_LUfYdLWIP1Gc83usTvUsFQ_VTjFmF_c";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY,
    {
        auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true
        }
    }
);

// Local UI-only preference keys (NEVER used to fake/bypass authentication)
const REMEMBER_KEY = "inware_remembered_login";
const SAVED_ACCOUNTS_KEY = "inware_saved_accounts";
const RATE_LIMIT_KEY = "inware_login_rate_limit";

const MAX_FAILED_ATTEMPTS = 3;
const LOCKOUT_SECONDS = 30;
const OTP_LENGTH = 6;

// Crisp inline SVG icons for dynamic smart input detection & username availability
const INPUT_ICONS = {
    default: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>`,
    email: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m2 7 10 6 10-6"/></svg>`,
    username: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`
};

const CHECK_ICON_SVG = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
const CROSS_ICON_SVG = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;

// Dark-mode post-login preview feed content (locally bundled editorial photography)
const PREVIEW_STORIES = [
    {
        id: "maya",
        handle: "maya.c",
        name: "Maya Chen",
        time: "18m ago",
        avatar: mayaAvatarImg,
        media: skylinePostImg,
        caption: "Blue hour over the city before the stars come out."
    },
    {
        id: "kai",
        handle: "kai.lens",
        name: "Kai Takahashi",
        time: "2h ago",
        avatar: kaiAvatarImg,
        media: studioPostImg,
        caption: "Espresso, rangefinder, quiet morning edits."
    },
    {
        id: "lena",
        handle: "lena.ui",
        name: "Lena Novak",
        time: "4h ago",
        avatar: lenaAvatarImg,
        media: skylinePostImg,
        caption: "Late studio walk to clear the head."
    }
];

const PREVIEW_POSTS = [
    {
        id: "post-1",
        handle: "maya.c",
        name: "Maya Chen",
        location: "Central Rooftop · 18m",
        avatar: mayaAvatarImg,
        media: skylinePostImg,
        mediaAlt: "Twilight city skyline from a minimalist concrete rooftop",
        likes: 1284,
        liked: false,
        saved: false,
        caption: "Golden dusk fading into lavender midnight. Still the best seat in the city.",
        comments: [
            { handle: "kai.lens", text: "The color grading on those clouds is unreal." }
        ]
    },
    {
        id: "post-2",
        handle: "kai.lens",
        name: "Kai Takahashi",
        location: "Quiet Studio · 2h",
        avatar: kaiAvatarImg,
        media: studioPostImg,
        mediaAlt: "Minimalist charcoal studio desk with espresso cup, rangefinder camera, and sketchbook",
        likes: 842,
        liked: false,
        saved: false,
        caption: "Slow mornings: double espresso, 35mm notes, and zero notifications.",
        comments: [
            { handle: "lena.ui", text: "Need this exact desk setup." }
        ]
    }
];

// ===============================
// STARRY MIDNIGHT GALAXY CANVAS
// ===============================
const canvas = document.getElementById("galaxyCanvas");
const ctx = canvas?.getContext("2d");
const prefersReducedMotion =
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches || false;

let canvasWidth = 0;
let canvasHeight = 0;
let stars = [];
let rotation = 0;
const STAR_COUNT = 520;

function createGalaxy() {
    stars = [];
    const maxRadius = Math.max(canvasWidth, canvasHeight) * 0.78;
    const palette = ["255,255,255", "221,214,254", "249,168,212", "196,181,253"];

    for (let i = 0; i < STAR_COUNT; i++) {
        const radius = Math.pow(Math.random(), 0.6) * maxRadius;
        const arm = Math.floor(Math.random() * 3);
        const baseAngle = arm * ((Math.PI * 2) / 3);
        const angle = baseAngle + radius * 0.0048 + (Math.random() - 0.5) * 0.95;

        stars.push({
            x: Math.cos(angle) * radius,
            y: Math.sin(angle) * radius * 0.62,
            radius: Math.random() * 1.45 + 0.35,
            alpha: Math.random() * 0.7 + 0.18,
            speed: Math.random() * 0.0022 + 0.0007,
            phase: Math.random() * Math.PI * 2,
            color: palette[Math.floor(Math.random() * palette.length)]
        });
    }
}

function resizeCanvas() {
    if (!canvas) return;
    canvasWidth = canvas.width = window.innerWidth;
    canvasHeight = canvas.height = window.innerHeight;
    createGalaxy();
}

function renderGalaxyFrame(timestamp = 0) {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    const cx = canvasWidth / 2;
    const cy = canvasHeight / 2;
    if (!prefersReducedMotion) rotation += 0.00028;

    const cosR = Math.cos(rotation);
    const sinR = Math.sin(rotation);

    for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const rx = s.x * cosR - s.y * sinR;
        const ry = s.x * sinR + s.y * cosR;
        const x = cx + rx;
        const y = cy + ry;
        if (x < -4 || x > canvasWidth + 4 || y < -4 || y > canvasHeight + 4) continue;

        const twinkle = prefersReducedMotion
            ? s.alpha
            : s.alpha + Math.sin(timestamp * s.speed + s.phase) * 0.22;

        ctx.beginPath();
        ctx.arc(x, y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color}, ${Math.max(0.08, Math.min(0.95, twinkle))})`;
        ctx.fill();
    }

    if (!prefersReducedMotion) requestAnimationFrame(renderGalaxyFrame);
}

if (canvas && ctx) {
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    renderGalaxyFrame();
}

// ===============================
// SHARED UI & ERROR HELPERS
// ===============================
const authToast = document.getElementById("authToast");
let toastTimer = null;

function showToast(text, variant = "info") {
    if (!authToast) return;
    authToast.textContent = text;
    authToast.classList.remove("is-error", "is-success", "is-visible");
    if (variant === "error") authToast.classList.add("is-error");
    if (variant === "success") authToast.classList.add("is-success");
    void authToast.offsetWidth;
    authToast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        authToast.classList.remove("is-visible");
    }, 3200);
}

function formatAuthError(err) {
    const raw = typeof err === "string" ? err : (err?.message || err?.error_description || "");
    const lower = raw.toLowerCase();

    if (!raw) return "Something went wrong. Please try again.";
    if (lower.includes("invalid login credentials")) return "Invalid login credentials. Check your email and password.";
    if (lower.includes("email not confirmed")) return "Please confirm your email address before logging in.";
    if (lower.includes("token has expired") || lower.includes("otp_expired") || (lower.includes("expired") && lower.includes("token"))) {
        return "OTP has expired. Please request a new code.";
    }
    if (lower.includes("invalid otp") || lower.includes("invalid token")) {
        return "Invalid verification code. Please check and try again.";
    }
    if (lower.includes("user already registered") || lower.includes("already been registered")) {
        return "An account with this email already exists. Try logging in instead.";
    }
    if (lower.includes("password should be at least") || lower.includes("weak_password")) {
        return "Password must be at least 6 characters long.";
    }
    if (lower.includes("rate limit") || lower.includes("too many requests") || lower.includes("over_email_send_rate_limit")) {
        return "Too many requests. Please wait a moment before trying again.";
    }
    if (lower.includes("provider is not enabled") || lower.includes("unsupported provider")) {
        return "This sign-in provider is not enabled yet in Supabase Auth settings.";
    }
    if (lower.includes("sms") && lower.includes("not")) {
        return "Phone OTP is not configured yet in Supabase Auth settings.";
    }
    if (lower.includes("signups not allowed") || lower.includes("user not found")) {
        return "No account found with those details.";
    }
    if (lower.includes("new password should be different")) {
        return "Choose a new password that differs from your previous password.";
    }
    if (lower.includes("failed to fetch") || lower.includes("network")) {
        return "Network error. Please check your connection and try again.";
    }
    return raw;
}

function setFormMessage(el, text, variant = "info") {
    if (!el) return;
    el.textContent = text;
    el.className = "iw-form-message";
    if (text && variant) el.classList.add(`is-${variant}`);
}

function setButtonLoading(btn, isLoading, loadingLabel, idleLabel) {
    if (!btn) return;
    btn.disabled = isLoading;
    btn.classList.toggle("is-loading", isLoading);
    const labelEl = btn.querySelector(".iw-btn-label");
    if (labelEl) labelEl.textContent = isLoading ? loadingLabel : idleLabel;
    else btn.textContent = isLoading ? loadingLabel : idleLabel;
}

function setFieldError(wrapEl, errorEl, errorText) {
    if (wrapEl) {
        wrapEl.classList.toggle("is-invalid", Boolean(errorText));
        if (errorText) {
            wrapEl.classList.remove("is-valid", "is-available");
        }
    }
    if (errorEl) {
        errorEl.textContent = errorText || "";
        errorEl.hidden = !errorText;
    }
}

function triggerShake(el) {
    if (!el) return;
    el.classList.remove("is-shaking");
    void el.offsetWidth;
    el.classList.add("is-shaking");
}

function safeParseJson(raw, fallback) {
    try {
        return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
        return fallback;
    }
}

function isSafeAvatarSrc(url) {
    if (typeof url !== "string") return false;
    const trimmed = url.trim();
    if (!trimmed) return false;
    return /^https?:\/\//i.test(trimmed) || (trimmed.startsWith("/") && !trimmed.startsWith("//")) || trimmed.startsWith("./");
}

// ===============================
// SMART MULTI-FORMAT DETECTION & VALIDATION
// ===============================
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const USERNAME_RE = /^@?[a-zA-Z0-9._]{3,30}$/;
const PHONE_CHARS_RE = /^[+\d][\d\s\-()]+$/;

function detectIdentifierType(rawValue) {
    const val = (rawValue || "").trim();
    if (!val) return "empty";
    if (val.includes("@") && !val.startsWith("@")) return "email";
    if (val.startsWith("@")) return "username";
    if (PHONE_CHARS_RE.test(val) && val.replace(/\D/g, "").length >= 3) return "phone";
    if (/^[a-zA-Z0-9._]+$/.test(val) && !/^\d+$/.test(val)) return "username";
    if (/^\d+$/.test(val)) return "phone";
    return "unknown";
}

function normalizePhone(rawValue) {
    const trimmed = (rawValue || "").trim();
    const digits = trimmed.replace(/\D/g, "");
    return trimmed.startsWith("+") ? `+${digits}` : `+${digits}`;
}

function validateIdentifier(rawValue, options = {}) {
    const val = (rawValue || "").trim();
    const allowUsername = options.allowUsername !== false;
    if (!val) {
        return {
            valid: false,
            type: "empty",
            error: allowUsername
                ? "Enter your phone number, username, or email."
                : "Enter your email address or phone number."
        };
    }

    const type = detectIdentifierType(val);

    if (type === "email") {
        if (!EMAIL_RE.test(val)) {
            return {
                valid: false,
                type,
                error: "Enter a valid email address (e.g. name@domain.com)."
            };
        }
        return { valid: true, type, value: val };
    }

    if (type === "phone") {
        const digits = val.replace(/\D/g, "");
        if (digits.length < 7 || digits.length > 15) {
            return {
                valid: false,
                type,
                error: "Enter a valid phone number with country code (7–15 digits)."
            };
        }
        return { valid: true, type, value: normalizePhone(val) };
    }

    if (type === "username" && allowUsername) {
        const clean = val.replace(/^@/, "");
        if (!USERNAME_RE.test(val) || clean.length < 3) {
            return {
                valid: false,
                type,
                error: "Username must be 3–30 chars (letters, numbers, . or _)."
            };
        }
        return { valid: true, type, value: "@" + clean.toLowerCase() };
    }

    return {
        valid: false,
        type,
        error: allowUsername
            ? "Enter a valid email, @username, or phone number."
            : "Enter a valid email address or phone number."
    };
}

function updateSmartIndicator(rawValue, iconEl, badgeEl, wrapEl, allowUsername = true) {
    const type = detectIdentifierType(rawValue);
    let badgeText = "";
    let iconKey = "default";

    if (type === "email") {
        badgeText = "Email";
        iconKey = "email";
    } else if (type === "username" && allowUsername) {
        badgeText = "@username";
        iconKey = "username";
    } else if (type === "phone") {
        badgeText = "Phone";
        iconKey = "phone";
    }

    if (iconEl) iconEl.innerHTML = INPUT_ICONS[iconKey];
    if (badgeEl) {
        badgeEl.textContent = badgeText;
        badgeEl.hidden = !badgeText;
    }
    if (wrapEl) wrapEl.classList.toggle("has-badge", Boolean(badgeText));
    return type;
}

function evaluatePasswordStrength(pw) {
    if (!pw) return { score: 0, label: "Use 8+ chars with a number & symbol" };
    let score = 0;
    if (pw.length >= 6) score += 1;
    if (pw.length >= 8 && /[a-z]/.test(pw) && /[A-Z]/.test(pw)) score += 1;
    if (/\d/.test(pw)) score += 1;
    if (/[^a-zA-Z0-9]/.test(pw) && pw.length >= 8) score += 1;
    score = Math.min(4, Math.max(pw.length < 6 ? 1 : score, 1));
    const labels = [
        "Use 8+ chars with a number & symbol",
        pw.length < 6 ? "Too short — minimum 6 characters" : "Weak password",
        "Fair — add uppercase or a symbol",
        "Good password",
        "Strong password"
    ];
    return { score, label: labels[score] };
}

function bindPasswordToggle(inputEl, btnEl) {
    if (!inputEl || !btnEl) return;
    btnEl.addEventListener("click", () => {
        const reveal = inputEl.type === "password";
        inputEl.type = reveal ? "text" : "password";
        btnEl.setAttribute("aria-pressed", reveal ? "true" : "false");
        const label = reveal ? "Hide password" : "Show password";
        btnEl.setAttribute("aria-label", label);
        btnEl.setAttribute("title", label);
        inputEl.focus({ preventScroll: true });
        try {
            const len = inputEl.value.length;
            inputEl.setSelectionRange(len, len);
        } catch (err) {
            // Ignore selection range issues
        }
    });
}

function bindCapsLockWarning(inputEl, badgeEl) {
    if (!inputEl || !badgeEl) return;
    const sync = (event) => {
        if (typeof event.getModifierState === "function") {
            badgeEl.hidden = !event.getModifierState("CapsLock");
        }
    };
    inputEl.addEventListener("keydown", sync);
    inputEl.addEventListener("keyup", sync);
    inputEl.addEventListener("focus", sync);
    inputEl.addEventListener("blur", () => { badgeEl.hidden = true; });
}

function deriveUserDisplay(rawIdentifier, fallbackName = "") {
    const clean = (rawIdentifier || "").trim();
    const type = detectIdentifierType(clean);
    if (fallbackName) {
        const handleBase = fallbackName.toLowerCase().replace(/[^a-z0-9._]/g, "") || "member";
        return {
            name: fallbackName,
            handle: "@" + handleBase.slice(0, 20),
            initial: fallbackName.charAt(0).toUpperCase()
        };
    }
    if (type === "email") {
        const local = clean.split("@")[0] || "member";
        const pretty = local
            .split(/[._-]+/)
            .filter(Boolean)
            .map(part => part.charAt(0).toUpperCase() + part.slice(1))
            .join(" ");
        return {
            name: pretty || "Member",
            handle: "@" + local.toLowerCase().slice(0, 20),
            initial: (pretty || local || "U").charAt(0).toUpperCase()
        };
    }
    if (type === "username") {
        const h = clean.replace(/^@/, "");
        return {
            name: h.charAt(0).toUpperCase() + h.slice(1),
            handle: "@" + h.toLowerCase().slice(0, 20),
            initial: h.charAt(0).toUpperCase()
        };
    }
    return {
        name: "Inware Member",
        handle: "@member",
        initial: "I"
    };
}

// ===============================
// ELEMENT REFERENCES
// ===============================
const authShell = document.getElementById("authShell");
const authCard = document.getElementById("authCard");
const loginPanel = document.getElementById("loginPanel");
const signupPanel = document.getElementById("signupPanel");

// Saved Accounts switcher
const savedAccountsSection = document.getElementById("savedAccountsSection");
const savedAccountsList = document.getElementById("savedAccountsList");
const useAnotherAccountBtn = document.getElementById("useAnotherAccountBtn");
const backToSavedRow = document.getElementById("backToSavedRow");
const backToSavedBtn = document.getElementById("backToSavedBtn");

// Login elements
const loginForm = document.getElementById("loginForm");
const identifierInput = document.getElementById("identifier");
const identifierWrap = document.getElementById("identifierWrap");
const identifierIcon = document.getElementById("identifierIcon");
const identifierBadge = document.getElementById("identifierBadge");
const identifierError = document.getElementById("identifierError");

const passwordInput = document.getElementById("password");
const passwordWrap = document.getElementById("passwordWrap");
const passwordError = document.getElementById("passwordError");
const togglePasswordBtn = document.getElementById("togglePassword");
const capsLockWarning = document.getElementById("capsLockWarning");

const rememberCheckbox = document.getElementById("remember");
const forgotPasswordLink = document.getElementById("forgotPassword");
const rateLimitBanner = document.getElementById("rateLimitBanner");
const rateLimitText = document.getElementById("rateLimitText");
const loginSubmitBtn = document.getElementById("loginSubmitBtn");
const loginMessage = document.getElementById("message");
const googleLoginBtn = document.getElementById("googleLoginBtn");
const otpLoginBtn = document.getElementById("otpLoginBtn");
const signupLink = document.getElementById("signupLink");

// Signup elements
const signupForm = document.getElementById("signupForm");
const signupNameInput = document.getElementById("signupName");
const signupNameWrap = document.getElementById("signupNameWrap");
const signupNameError = document.getElementById("signupNameError");
const signupUsernameInput = document.getElementById("signupUsername");
const signupUsernameWrap = document.getElementById("signupUsernameWrap");
const usernameAvailability = document.getElementById("usernameAvailability");
const usernameStatusIcon = document.getElementById("usernameStatusIcon");
const signupUsernameError = document.getElementById("signupUsernameError");
const signupContactInput = document.getElementById("signupContact");
const signupContactWrap = document.getElementById("signupContactWrap");
const signupContactIcon = document.getElementById("signupContactIcon");
const signupContactBadge = document.getElementById("signupContactBadge");
const signupContactError = document.getElementById("signupContactError");
const signupPasswordInput = document.getElementById("signupPassword");
const signupPasswordWrap = document.getElementById("signupPasswordWrap");
const signupPasswordError = document.getElementById("signupPasswordError");
const toggleSignupPasswordBtn = document.getElementById("toggleSignupPassword");
const signupCapsWarning = document.getElementById("signupCapsWarning");
const signupStrengthEl = document.getElementById("signupStrength");
const signupStrengthLabel = document.getElementById("signupStrengthLabel");
const signupSubmitBtn = document.getElementById("signupSubmitBtn");
const signupMessage = document.getElementById("signupMessage");
const backToLoginLink = document.getElementById("backToLoginLink");

// OTP / Reset modal elements
const otpModalBackdrop = document.getElementById("otpModalBackdrop");
const otpModalCard = document.getElementById("otpModalCard");
const otpModalClose = document.getElementById("otpModalClose");
const otpModalTitle = document.getElementById("otpModalTitle");
const otpModalSubtitle = document.getElementById("otpModalSubtitle");
const otpDestinationForm = document.getElementById("otpDestinationForm");
const otpDestinationInput = document.getElementById("otpDestinationInput");
const otpDestWrap = document.getElementById("otpDestWrap");
const otpDestIcon = document.getElementById("otpDestIcon");
const otpDestBadge = document.getElementById("otpDestBadge");
const otpDestError = document.getElementById("otpDestError");
const otpSendBtn = document.getElementById("otpSendBtn");

const otpVerifyForm = document.getElementById("otpVerifyForm");
const otpDestDisplay = document.getElementById("otpDestDisplay");
const otpChangeDestBtn = document.getElementById("otpChangeDestBtn");
const otpDigits = Array.from(document.querySelectorAll(".iw-otp-digit"));
const otpStatusHint = document.getElementById("otpStatusHint");
const otpCodeError = document.getElementById("otpCodeError");
const otpVerifyBtn = document.getElementById("otpVerifyBtn");
const otpTimerLabel = document.getElementById("otpTimerLabel");
const otpResendBtn = document.getElementById("otpResendBtn");

const otpResetForm = document.getElementById("otpResetForm");
const resetNewPassword = document.getElementById("resetNewPassword");
const resetNewPwWrap = document.getElementById("resetNewPwWrap");
const toggleResetPassword = document.getElementById("toggleResetPassword");
const resetStrengthEl = document.getElementById("resetStrength");
const resetStrengthLabel = document.getElementById("resetStrengthLabel");
const resetPwError = document.getElementById("resetPwError");
const resetConfirmPassword = document.getElementById("resetConfirmPassword");
const resetConfirmWrap = document.getElementById("resetConfirmWrap");
const resetConfirmError = document.getElementById("resetConfirmError");
const resetSubmitBtn = document.getElementById("resetSubmitBtn");

// Feed preview elements
const feedPreviewView = document.getElementById("feedPreviewView");
const previewUserInitial = document.getElementById("previewUserInitial");
const previewUserHandle = document.getElementById("previewUserHandle");
const previewWelcomeTitle = document.getElementById("previewWelcomeTitle");
const previewWelcomeSub = document.getElementById("previewWelcomeSub");
const previewLogoutBtn = document.getElementById("previewLogoutBtn");
const previewStoriesRow = document.getElementById("previewStoriesRow");
const previewPostsStack = document.getElementById("previewPostsStack");

// Story lightbox elements
const storyLightbox = document.getElementById("storyLightbox");
const storyProgressBar = document.getElementById("storyProgressBar");
const storyLightboxAvatar = document.getElementById("storyLightboxAvatar");
const storyLightboxName = document.getElementById("storyLightboxName");
const storyLightboxTime = document.getElementById("storyLightboxTime");
const storyLightboxImage = document.getElementById("storyLightboxImage");
const storyLightboxCaption = document.getElementById("storyLightboxCaption");
const storyLightboxClose = document.getElementById("storyLightboxClose");

// Local state
let currentAuthUser = null;
let currentProfileDisplay = null;
let isAuthenticated = false;
let identifierTouched = false;
let passwordTouched = false;
let showManualLoginForm = false;
let otpMode = "login"; // "login" | "reset"
let otpDestination = "";
let otpDestinationType = "email"; // "email" | "phone"
let otpCountdownInterval = null;
let otpSecondsLeft = 0;
let rateLimitTimer = null;
let storyAutoCloseTimer = null;
let isHandlingSession = false;

// Username check state
let usernameCheckTimer = null;
let usernameCheckSeq = 0;
let usernameAvailabilityState = "idle"; // idle | checking | available | taken | invalid | error

function setAuthState(user, profileDisplay) {
    currentAuthUser = user || null;
    currentProfileDisplay = profileDisplay || null;
    isAuthenticated = Boolean(user);
}

// ===============================
// SUPABASE HELPERS
// ===============================
async function resolveEmailFromUsername(rawUsername) {
    const clean = (rawUsername || "").trim().replace(/^@/, "").toLowerCase();
    if (!clean) return { email: null, reason: "missing_username" };

    // 1. Try real Supabase profiles.email lookup
    try {
        const { data, error } = await supabaseClient
            .from("profiles")
            .select("email")
            .ilike("username", clean)
            .maybeSingle();

        if (!error && data?.email) {
            return { email: data.email, reason: "profiles" };
        }
        if (error && error.code !== "42703") {
            return { email: null, reason: "lookup_error", message: formatAuthError(error) };
        }
    } catch (err) {
        // Continue to local saved-email lookup below
    }

    // 2. If profiles table has no email column, check if this device saved the email for that @username
    const saved = loadSavedAccounts().find(
        acc => (acc.handle || "").replace(/^@/, "").toLowerCase() === clean && EMAIL_RE.test(acc.email || "")
    );
    if (saved?.email) {
        return { email: saved.email, reason: "saved_device_email" };
    }

    return { email: null, reason: "email_column_missing" };
}

async function fetchProfileAndSyncUi(user, authMethodLabel = "Supabase Auth") {
    if (!user || isHandlingSession) return;
    isHandlingSession = true;

    try {
        const { data: profile, error: profileError } = await supabaseClient
            .from("profiles")
            .select("name, username, avatar_idx, is_blocked")
            .eq("id", user.id)
            .maybeSingle();

        if (profileError) {
            console.warn("Profile fetch warning:", profileError.message);
        }

        if (profile?.is_blocked === true) {
            await supabaseClient.auth.signOut();
            setFormMessage(loginMessage, "Your account has been blocked by the admin.", "error");
            return;
        }

        const fallback = deriveUserDisplay(
            profile?.username || user.email || user.phone || "",
            profile?.name || user.user_metadata?.full_name || ""
        );
        const display = {
            id: user.id,
            email: user.email || "",
            phone: user.phone || "",
            identifier: user.email || user.phone || fallback.handle,
            name: profile?.name || user.user_metadata?.full_name || fallback.name,
            handle: profile?.username ? `@${profile.username}` : fallback.handle,
            initial: (profile?.name || user.user_metadata?.full_name || fallback.name || "U").charAt(0).toUpperCase(),
            avatarUrl: isSafeAvatarSrc(user.user_metadata?.custom_avatar_url)
                ? user.user_metadata.custom_avatar_url
                : (isSafeAvatarSrc(user.user_metadata?.avatar_url) ? user.user_metadata.avatar_url : ""),
            method: authMethodLabel
        };

        setAuthState(user, display);
        saveAccountToSwitcher(display);
        resetRateLimit();

        renderFeedPreview(display);
        if (authShell) authShell.hidden = true;
        if (feedPreviewView) feedPreviewView.hidden = false;
        window.scrollTo({ top: 0, behavior: "smooth" });
        document.title = "inware — Feed preview";
    } finally {
        isHandlingSession = false;
    }
}

function showLoggedOutView() {
    setAuthState(null, null);
    if (feedPreviewView) feedPreviewView.hidden = true;
    if (authShell) authShell.hidden = false;
    switchAuthView("login");
    renderSavedAccountsUI();
    document.title = "inware — Log in";
}

// ===============================
// SAVED ACCOUNTS (PRE-FILL OR ACTIVE SESSION ONLY)
// ===============================
function loadSavedAccounts() {
    const parsed = safeParseJson(localStorage.getItem(SAVED_ACCOUNTS_KEY), []);
    return Array.isArray(parsed) ? parsed : [];
}

function writeSavedAccounts(list) {
    try {
        localStorage.setItem(SAVED_ACCOUNTS_KEY, JSON.stringify(list.slice(0, 4)));
    } catch (e) {
        // Ignore storage errors
    }
}

function saveAccountToSwitcher(display) {
    if (!display?.handle) return;
    const handleLower = display.handle.toLowerCase();
    const existing = loadSavedAccounts().filter(
        acc => (acc.handle || "").toLowerCase() !== handleLower
    );
    existing.unshift({
        id: display.id || "",
        email: display.email || "",
        phone: display.phone || "",
        identifier: display.email || display.phone || display.identifier || display.handle,
        name: display.name || display.handle,
        handle: display.handle,
        initial: display.initial || "U",
        avatarUrl: display.avatarUrl || "",
        savedAt: Date.now()
    });
    writeSavedAccounts(existing);
}

function removeSavedAccount(handle) {
    const next = loadSavedAccounts().filter(
        acc => (acc.handle || "").toLowerCase() !== (handle || "").toLowerCase()
    );
    writeSavedAccounts(next);
    if (next.length === 0) showManualLoginForm = true;
    renderSavedAccountsUI();
    showToast("Saved account removed");
}

function renderSavedAccountsUI() {
    const accounts = loadSavedAccounts();
    const hasSaved = accounts.length > 0;
    const showSwitcher = hasSaved && !showManualLoginForm;

    if (savedAccountsSection) savedAccountsSection.hidden = !showSwitcher;
    if (loginForm) loginForm.hidden = showSwitcher;
    if (backToSavedRow) backToSavedRow.hidden = !(hasSaved && showManualLoginForm);

    if (!showSwitcher || !savedAccountsList) return;
    savedAccountsList.innerHTML = "";

    accounts.forEach(acc => {
        const wrapper = document.createElement("div");

        const card = document.createElement("div");
        card.className = "iw-saved-card";

        const av = document.createElement("div");
        av.className = "iw-saved-avatar";
        if (isSafeAvatarSrc(acc.avatarUrl)) {
            const img = document.createElement("img");
            img.src = acc.avatarUrl;
            img.alt = acc.handle;
            img.referrerPolicy = "no-referrer";
            img.addEventListener("error", () => {
                img.remove();
                av.textContent = acc.initial || "U";
            });
            av.appendChild(img);
        } else {
            av.textContent = acc.initial || "U";
        }

        const info = document.createElement("div");
        info.className = "iw-saved-info";
        const nameEl = document.createElement("strong");
        nameEl.className = "iw-saved-name";
        nameEl.textContent = acc.name || acc.handle;
        const handleEl = document.createElement("span");
        handleEl.className = "iw-saved-handle";
        handleEl.textContent = acc.handle;
        info.append(nameEl, handleEl);

        const handleContinueClick = async (e) => {
            if (e) {
                e.preventDefault();
                e.stopPropagation();
            }

            // Always verify a real Supabase session — never bypass authentication
            try {
                const { data } = await supabaseClient.auth.getSession();
                const sessionUser = data?.session?.user;
                const matchesSaved = sessionUser && (
                    (acc.id && sessionUser.id === acc.id) ||
                    (acc.email && sessionUser.email?.toLowerCase() === acc.email.toLowerCase())
                );

                if (matchesSaved) {
                    await fetchProfileAndSyncUi(sessionUser, "active session");
                    return;
                }
            } catch (err) {
                // Fall through to password/OTP prefill
            }

            // No active session: pre-fill identifier and focus password input cleanly
            const prefillValue = acc.email || acc.phone || acc.identifier || acc.handle || "";
            showManualLoginForm = true;
            renderSavedAccountsUI();
            if (identifierInput) {
                identifierInput.value = prefillValue;
                updateSmartIndicator(prefillValue, identifierIcon, identifierBadge, identifierWrap, true);
                identifierWrap?.classList.remove("is-invalid");
                if (identifierError) identifierError.hidden = true;
            }
            if (passwordInput) {
                passwordInput.value = "";
                setTimeout(() => passwordInput.focus({ preventScroll: true }), 60);
            }
            setFormMessage(loginMessage, `Enter your password or use OTP to continue as ${acc.handle}.`, "info");
        };

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "iw-saved-remove-btn";
        removeBtn.setAttribute("aria-label", `Remove ${acc.handle}`);
        removeBtn.title = `Forget ${acc.handle}`;
        removeBtn.textContent = "×";
        removeBtn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            removeSavedAccount(acc.handle);
        });

        card.addEventListener("click", handleContinueClick);
        card.append(av, info, removeBtn);

        const continueBtn = document.createElement("button");
        continueBtn.type = "button";
        continueBtn.className = "iw-saved-continue-btn";
        const label = document.createElement("span");
        label.className = "iw-btn-label";
        label.textContent = `Continue as ${acc.handle}`;
        continueBtn.appendChild(label);
        continueBtn.addEventListener("click", handleContinueClick);

        wrapper.append(card, continueBtn);
        savedAccountsList.appendChild(wrapper);
    });
}

useAnotherAccountBtn?.addEventListener("click", () => {
    showManualLoginForm = true;
    renderSavedAccountsUI();
    setTimeout(() => identifierInput?.focus({ preventScroll: true }), 60);
});

backToSavedBtn?.addEventListener("click", () => {
    showManualLoginForm = false;
    setFormMessage(loginMessage, "");
    renderSavedAccountsUI();
});

// ===============================
// RATE LIMITING (3 FAILED ATTEMPTS -> 30s LOCKOUT)
// ===============================
function loadRateLimitState() {
    const parsed = safeParseJson(localStorage.getItem(RATE_LIMIT_KEY), null);
    if (!parsed || typeof parsed !== "object") {
        return { failedCount: 0, lockoutUntil: 0 };
    }
    return {
        failedCount: Number(parsed.failedCount) || 0,
        lockoutUntil: Number(parsed.lockoutUntil) || 0
    };
}

function saveRateLimitState(state) {
    try {
        localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(state));
    } catch (e) {
        // Ignore storage errors
    }
}

function isLockedOut() {
    return loadRateLimitState().lockoutUntil > Date.now();
}

function resetRateLimit() {
    clearInterval(rateLimitTimer);
    rateLimitTimer = null;
    saveRateLimitState({ failedCount: 0, lockoutUntil: 0 });
    if (rateLimitBanner) rateLimitBanner.hidden = true;
    if (loginSubmitBtn && !loginSubmitBtn.classList.contains("is-loading")) {
        loginSubmitBtn.disabled = false;
        const lbl = loginSubmitBtn.querySelector(".iw-btn-label");
        if (lbl) lbl.textContent = "Log in";
    }
}

function startLockoutCountdown(lockoutUntil) {
    clearInterval(rateLimitTimer);

    const tick = () => {
        const remainingSec = Math.ceil((lockoutUntil - Date.now()) / 1000);
        if (remainingSec <= 0) {
            resetRateLimit();
            setFormMessage(loginMessage, "");
            return;
        }
        if (rateLimitBanner) rateLimitBanner.hidden = false;
        if (rateLimitText) rateLimitText.textContent = `Too many attempts. Try again in ${remainingSec}s`;
        if (loginSubmitBtn) {
            loginSubmitBtn.disabled = true;
            const lbl = loginSubmitBtn.querySelector(".iw-btn-label");
            if (lbl) lbl.textContent = `Locked (${remainingSec}s)`;
        }
    };

    tick();
    rateLimitTimer = setInterval(tick, 500);
}

function recordFailedLoginAttempt() {
    const state = loadRateLimitState();
    const nextCount = state.failedCount + 1;

    if (nextCount >= MAX_FAILED_ATTEMPTS) {
        const lockoutUntil = Date.now() + LOCKOUT_SECONDS * 1000;
        saveRateLimitState({ failedCount: nextCount, lockoutUntil });
        triggerShake(authCard);
        setFormMessage(loginMessage, "");
        startLockoutCountdown(lockoutUntil);
        return { locked: true, remainingAttempts: 0 };
    }

    saveRateLimitState({ failedCount: nextCount, lockoutUntil: 0 });
    triggerShake(authCard);
    return { locked: false, remainingAttempts: MAX_FAILED_ATTEMPTS - nextCount };
}

// ===============================
// VIEW SWITCHING (LOGIN <-> SIGN UP)
// ===============================
function switchAuthView(view) {
    const isSignup = view === "signup";
    loginPanel.hidden = isSignup;
    loginPanel.classList.toggle("is-active", !isSignup);
    signupPanel.hidden = !isSignup;
    signupPanel.classList.toggle("is-active", isSignup);
    document.title = isSignup ? "inware — Sign up" : "inware — Log in";

    if (isSignup) {
        setFormMessage(signupMessage, "");
        setTimeout(() => signupNameInput?.focus({ preventScroll: true }), 80);
    } else {
        setFormMessage(loginMessage, "");
        renderSavedAccountsUI();
        if (!loginForm.hidden) {
            setTimeout(() => identifierInput?.focus({ preventScroll: true }), 80);
        }
    }
}

signupLink?.addEventListener("click", (e) => {
    e.preventDefault();
    switchAuthView("signup");
});

backToLoginLink?.addEventListener("click", (e) => {
    e.preventDefault();
    switchAuthView("login");
});

// ===============================
// PASSWORD TOGGLES & CAPS LOCK
// ===============================
bindPasswordToggle(passwordInput, togglePasswordBtn);
bindCapsLockWarning(passwordInput, capsLockWarning);

bindPasswordToggle(signupPasswordInput, toggleSignupPasswordBtn);
bindCapsLockWarning(signupPasswordInput, signupCapsWarning);

bindPasswordToggle(resetNewPassword, toggleResetPassword);

signupPasswordInput?.addEventListener("input", () => {
    const { score, label } = evaluatePasswordStrength(signupPasswordInput.value);
    if (signupStrengthEl) signupStrengthEl.dataset.score = String(score);
    if (signupStrengthLabel) signupStrengthLabel.textContent = label;
    if (signupPasswordInput.value.length >= 6) {
        setFieldError(signupPasswordWrap, signupPasswordError, "");
    }
});

resetNewPassword?.addEventListener("input", () => {
    const { score, label } = evaluatePasswordStrength(resetNewPassword.value);
    if (resetStrengthEl) resetStrengthEl.dataset.score = String(score);
    if (resetStrengthLabel) resetStrengthLabel.textContent = label;
    if (resetNewPassword.value.length >= 6) {
        setFieldError(resetNewPwWrap, resetPwError, "");
    }
});

// ===============================
// SMART INPUT LIVE VALIDATION
// ===============================
identifierInput?.addEventListener("input", () => {
    const raw = identifierInput.value;
    updateSmartIndicator(raw, identifierIcon, identifierBadge, identifierWrap, true);
    if (identifierTouched) {
        const res = validateIdentifier(raw, { allowUsername: true });
        setFieldError(identifierWrap, identifierError, res.valid ? "" : res.error);
        identifierWrap?.classList.toggle("is-valid", res.valid);
    }
});

identifierInput?.addEventListener("blur", () => {
    if (!identifierInput.value.trim()) return;
    identifierTouched = true;
    const res = validateIdentifier(identifierInput.value, { allowUsername: true });
    setFieldError(identifierWrap, identifierError, res.valid ? "" : res.error);
    identifierWrap?.classList.toggle("is-valid", res.valid);
});

passwordInput?.addEventListener("input", () => {
    if (passwordTouched) {
        const err = passwordInput.value ? "" : "Enter your password.";
        setFieldError(passwordWrap, passwordError, err);
        passwordWrap?.classList.toggle("is-valid", Boolean(passwordInput.value));
    }
});

passwordInput?.addEventListener("blur", () => {
    if (passwordTouched && !passwordInput.value) {
        setFieldError(passwordWrap, passwordError, "Enter your password.");
    }
});

// ===============================
// REAL-TIME USERNAME AVAILABILITY CHECK (SUPABASE `profiles`)
// ===============================
function renderUsernameAvailability(state, messageText = "") {
    usernameAvailabilityState = state;
    if (!usernameAvailability || !usernameStatusIcon || !signupUsernameWrap) return;

    signupUsernameWrap.classList.add("has-status-icon");
    signupUsernameWrap.classList.remove("is-available", "is-invalid");
    usernameAvailability.className = "iw-username-status";
    usernameStatusIcon.className = "iw-availability-icon";

    if (state === "idle") {
        usernameAvailability.hidden = true;
        usernameStatusIcon.hidden = true;
        signupUsernameWrap.classList.remove("has-status-icon");
        return;
    }

    if (state === "checking") {
        usernameAvailability.textContent = "Checking...";
        usernameAvailability.classList.add("is-checking");
        usernameAvailability.hidden = false;
        usernameStatusIcon.innerHTML = `<span class="iw-mini-spin"></span>`;
        usernameStatusIcon.classList.add("is-checking");
        usernameStatusIcon.hidden = false;
        return;
    }

    if (state === "available") {
        usernameAvailability.innerHTML = `${CHECK_ICON_SVG}<span>Available</span>`;
        usernameAvailability.classList.add("is-available");
        usernameAvailability.hidden = false;
        usernameStatusIcon.innerHTML = CHECK_ICON_SVG;
        usernameStatusIcon.classList.add("is-available");
        usernameStatusIcon.hidden = false;
        signupUsernameWrap.classList.add("is-available");
        setFieldError(null, signupUsernameError, "");
        return;
    }

    if (state === "taken") {
        usernameAvailability.innerHTML = `${CROSS_ICON_SVG}<span>Already taken</span>`;
        usernameAvailability.classList.add("is-taken");
        usernameAvailability.hidden = false;
        usernameStatusIcon.innerHTML = CROSS_ICON_SVG;
        usernameStatusIcon.classList.add("is-taken");
        usernameStatusIcon.hidden = false;
        signupUsernameWrap.classList.add("is-invalid");
        return;
    }

    if (state === "error") {
        usernameAvailability.textContent = messageText || "Couldn't check availability";
        usernameAvailability.classList.add("is-checking");
        usernameAvailability.hidden = false;
        usernameStatusIcon.hidden = true;
        signupUsernameWrap.classList.remove("has-status-icon");
        return;
    }

    if (state === "invalid") {
        usernameAvailability.hidden = true;
        usernameStatusIcon.hidden = true;
        signupUsernameWrap.classList.remove("has-status-icon");
        if (messageText) setFieldError(signupUsernameWrap, signupUsernameError, messageText);
    }
}

async function checkUsernameAvailabilityNow(rawValue) {
    const clean = (rawValue || "").trim().replace(/^@/, "").toLowerCase();
    const mySeq = ++usernameCheckSeq;

    if (!clean) {
        renderUsernameAvailability("idle");
        setFieldError(signupUsernameWrap, signupUsernameError, "");
        return false;
    }

    if (!/^[a-z0-9._]{3,30}$/.test(clean)) {
        renderUsernameAvailability("invalid", "Use 3–30 letters, numbers, . or _");
        return false;
    }

    renderUsernameAvailability("checking");

    try {
        const { data, error } = await supabaseClient
            .from("profiles")
            .select("id")
            .ilike("username", clean)
            .limit(1);

        if (mySeq !== usernameCheckSeq) return false;
        if (error) {
            renderUsernameAvailability("error", "Unable to verify");
            return true; // Let Supabase signup proceed if read RLS restricts anon lookup
        }

        if (Array.isArray(data) && data.length > 0) {
            renderUsernameAvailability("taken");
            return false;
        }

        renderUsernameAvailability("available");
        return true;
    } catch (err) {
        if (mySeq !== usernameCheckSeq) return false;
        renderUsernameAvailability("error", "Unable to verify");
        return true;
    }
}

signupNameInput?.addEventListener("input", () => {
    if (signupNameInput.value.trim().length >= 2) {
        setFieldError(signupNameWrap, signupNameError, "");
    }
});

signupUsernameInput?.addEventListener("input", () => {
    clearTimeout(usernameCheckTimer);
    setFieldError(null, signupUsernameError, "");
    const raw = signupUsernameInput.value.trim();
    if (!raw) {
        renderUsernameAvailability("idle");
        return;
    }
    const clean = raw.replace(/^@/, "").toLowerCase();
    if (!/^[a-z0-9._]{3,30}$/.test(clean)) {
        renderUsernameAvailability("invalid", "Use 3–30 letters, numbers, . or _");
        return;
    }
    renderUsernameAvailability("checking");
    usernameCheckTimer = setTimeout(() => {
        checkUsernameAvailabilityNow(raw);
    }, 260);
});

signupContactInput?.addEventListener("input", () => {
    const val = signupContactInput.value;
    updateSmartIndicator(val, signupContactIcon, signupContactBadge, signupContactWrap, false);
    const res = validateIdentifier(val, { allowUsername: false });
    if (res.valid) setFieldError(signupContactWrap, signupContactError, "");
});

otpDestinationInput?.addEventListener("input", () => {
    updateSmartIndicator(otpDestinationInput.value, otpDestIcon, otpDestBadge, otpDestWrap, true);
    const res = validateIdentifier(otpDestinationInput.value, { allowUsername: true });
    if (res.valid) setFieldError(otpDestWrap, otpDestError, "");
});

// ===============================
// REAL EMAIL / USERNAME / PHONE PASSWORD LOGIN
// ===============================
loginForm?.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (isLockedOut()) {
        triggerShake(authCard);
        startLockoutCountdown(loadRateLimitState().lockoutUntil);
        return;
    }

    identifierTouched = true;
    passwordTouched = true;
    setFormMessage(loginMessage, "");

    const idCheck = validateIdentifier(identifierInput.value, { allowUsername: true });
    const pw = passwordInput.value;

    setFieldError(identifierWrap, identifierError, idCheck.valid ? "" : idCheck.error);
    setFieldError(passwordWrap, passwordError, pw ? "" : "Enter your password.");

    if (!idCheck.valid || !pw) {
        triggerShake(loginForm);
        if (!idCheck.valid) identifierInput.focus();
        else passwordInput.focus();
        return;
    }

    const remember = Boolean(rememberCheckbox?.checked);
    setButtonLoading(loginSubmitBtn, true, "Logging in...", "Log in");

    try {
        let authPayload = null;

        if (idCheck.type === "email") {
            authPayload = { email: idCheck.value, password: pw };
        } else if (idCheck.type === "phone") {
            authPayload = { phone: idCheck.value, password: pw };
        } else if (idCheck.type === "username") {
            const resolved = await resolveEmailFromUsername(idCheck.value);
            if (!resolved.email) {
                setButtonLoading(loginSubmitBtn, false, "Logging in...", "Log in");
                setFormMessage(
                    loginMessage,
                    resolved.message || "Please enter your email address to log in with a password.",
                    "error"
                );
                triggerShake(loginForm);
                return;
            }
            authPayload = { email: resolved.email, password: pw };
        }

        const { data, error } = await supabaseClient.auth.signInWithPassword(authPayload);

        if (error) {
            setButtonLoading(loginSubmitBtn, false, "Logging in...", "Log in");
            const rl = recordFailedLoginAttempt();
            if (!rl.locked) {
                const attemptNote = rl.remainingAttempts === 1
                    ? "1 attempt remaining before lockout."
                    : `${rl.remainingAttempts} attempts remaining.`;
                setFormMessage(loginMessage, `${formatAuthError(error)} (${attemptNote})`, "error");
            }
            return;
        }

        if (remember) {
            try {
                localStorage.setItem(REMEMBER_KEY, JSON.stringify({ identifier: idCheck.value }));
            } catch (e) {
                // Ignore
            }
        } else {
            try {
                localStorage.removeItem(REMEMBER_KEY);
            } catch (e) {
                // Ignore
            }
        }

        resetRateLimit();
        if (data?.user) {
            await fetchProfileAndSyncUi(data.user, idCheck.type === "phone" ? "phone" : "email");
        }
    } catch (err) {
        setFormMessage(loginMessage, formatAuthError(err), "error");
    } finally {
        if (!isLockedOut()) {
            setButtonLoading(loginSubmitBtn, false, "Logging in...", "Log in");
        } else {
            loginSubmitBtn.classList.remove("is-loading");
        }
    }
});

// ===============================
// REAL GOOGLE OAUTH LOGIN
// ===============================
googleLoginBtn?.addEventListener("click", async () => {
    setFormMessage(loginMessage, "");
    setButtonLoading(googleLoginBtn, true, "Redirecting to Google...", "Continue with Google");

    try {
        const { error } = await supabaseClient.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: window.location.origin + window.location.pathname
            }
        });

        if (error) {
            setFormMessage(loginMessage, formatAuthError(error), "error");
            showToast(formatAuthError(error), "error");
            setButtonLoading(googleLoginBtn, false, "Redirecting to Google...", "Continue with Google");
        }
    } catch (err) {
        setFormMessage(loginMessage, formatAuthError(err), "error");
        setButtonLoading(googleLoginBtn, false, "Redirecting to Google...", "Continue with Google");
    }
});

// ===============================
// REAL SUPABASE SIGN UP
// ===============================
signupForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    setFormMessage(signupMessage, "");

    const fullName = signupNameInput.value.trim();
    const rawUsername = signupUsernameInput.value.trim();
    const contactCheck = validateIdentifier(signupContactInput.value, { allowUsername: false });
    const pw = signupPasswordInput.value;

    const nameValid = fullName.length >= 2;
    const pwValid = pw.length >= 6;
    const cleanUsername = rawUsername.replace(/^@/, "").toLowerCase();
    const formatUserValid = /^[a-z0-9._]{3,30}$/.test(cleanUsername);

    setFieldError(signupNameWrap, signupNameError, nameValid ? "" : "Enter your full name.");
    setFieldError(signupContactWrap, signupContactError, contactCheck.valid ? "" : contactCheck.error);
    setFieldError(signupPasswordWrap, signupPasswordError, pwValid ? "" : "Password must be at least 6 characters.");

    let usernameOk = formatUserValid;
    if (!formatUserValid) {
        renderUsernameAvailability("invalid", "Use 3–30 letters, numbers, . or _");
    } else if (usernameAvailabilityState === "taken") {
        usernameOk = false;
        setFieldError(signupUsernameWrap, signupUsernameError, "That username is already taken.");
    } else if (usernameAvailabilityState !== "available") {
        usernameOk = await checkUsernameAvailabilityNow(rawUsername);
        if (!usernameOk) {
            setFieldError(signupUsernameWrap, signupUsernameError, "That username is already taken.");
        }
    }

    if (!nameValid || !usernameOk || !contactCheck.valid || !pwValid) {
        triggerShake(signupForm);
        return;
    }

    setButtonLoading(signupSubmitBtn, true, "Creating account...", "Create account");

    try {
        const signUpPayload = contactCheck.type === "phone"
            ? {
                phone: contactCheck.value,
                password: pw,
                options: {
                    data: { full_name: fullName, username: cleanUsername }
                }
            }
            : {
                email: contactCheck.value,
                password: pw,
                options: {
                    data: { full_name: fullName, username: cleanUsername },
                    emailRedirectTo: window.location.origin + window.location.pathname
                }
            };

        const { data, error } = await supabaseClient.auth.signUp(signUpPayload);

        if (error) {
            setFormMessage(signupMessage, formatAuthError(error), "error");
            triggerShake(signupForm);
            return;
        }

        // If a session is returned immediately, ensure profile row exists (integer avatar_idx!)
        if (data?.user && data?.session) {
            try {
                const { data: existingProfile } = await supabaseClient
                    .from("profiles")
                    .select("id")
                    .eq("id", data.user.id)
                    .maybeSingle();

                if (!existingProfile) {
                    await supabaseClient.from("profiles").insert({
                        id: data.user.id,
                        username: cleanUsername,
                        name: fullName,
                        bio: "",
                        avatar_idx: 0,
                        is_admin: false,
                        is_blocked: false
                    });
                }
            } catch (profileErr) {
                console.warn("Profile creation fallback notice:", profileErr?.message);
            }

            await fetchProfileAndSyncUi(data.user, "new account");
            showToast("Account created!", "success");
            return;
        }

        // Email/phone confirmation required by Supabase project settings
        showManualLoginForm = true;
        switchAuthView("login");
        if (identifierInput) {
            identifierInput.value = contactCheck.value;
            updateSmartIndicator(contactCheck.value, identifierIcon, identifierBadge, identifierWrap, true);
        }
        setFormMessage(
            loginMessage,
            contactCheck.type === "phone"
                ? "Account created! Please verify your phone number to log in."
                : "Account created! Please check your email to confirm your account, then log in.",
            "success"
        );
        showToast("Please verify your account", "success");
    } catch (err) {
        setFormMessage(signupMessage, formatAuthError(err), "error");
    } finally {
        setButtonLoading(signupSubmitBtn, false, "Creating account...", "Create account");
    }
});

// ===============================
// REAL SUPABASE OTP LOGIN & FORGOT PASSWORD (6-DIGIT)
// ===============================
function stopOtpCountdown() {
    clearInterval(otpCountdownInterval);
    otpCountdownInterval = null;
}

function startOtpCountdown(seconds = 30) {
    stopOtpCountdown();
    otpSecondsLeft = seconds;
    const render = () => {
        const mm = Math.floor(otpSecondsLeft / 60);
        const ss = String(otpSecondsLeft % 60).padStart(2, "0");
        if (otpTimerLabel) {
            otpTimerLabel.textContent = otpSecondsLeft > 0
                ? `Resend code in ${mm}:${ss}`
                : "Didn't receive a code?";
        }
        if (otpResendBtn) otpResendBtn.disabled = otpSecondsLeft > 0;
    };
    render();
    otpCountdownInterval = setInterval(() => {
        otpSecondsLeft -= 1;
        if (otpSecondsLeft <= 0) {
            otpSecondsLeft = 0;
            stopOtpCountdown();
        }
        render();
    }, 1000);
}

function clearOtpDigits() {
    otpDigits.forEach(d => {
        d.value = "";
        d.classList.remove("is-filled", "is-error");
    });
    if (otpCodeError) {
        otpCodeError.textContent = "";
        otpCodeError.hidden = true;
    }
}

function showOtpStep(step) {
    otpDestinationForm.hidden = step !== "destination";
    otpVerifyForm.hidden = step !== "verify";
    otpResetForm.hidden = step !== "reset";

    if (step === "destination") {
        otpModalTitle.textContent = otpMode === "reset" ? "Reset password" : "Log in with OTP";
        otpModalSubtitle.textContent = otpMode === "reset"
            ? "Enter your email or phone number to receive a recovery code."
            : "Enter your email address or phone number to receive a 6-digit code.";
        setTimeout(() => otpDestinationInput?.focus(), 60);
    } else if (step === "verify") {
        otpModalTitle.textContent = "Enter verification code";
        otpModalSubtitle.textContent = otpMode === "reset"
            ? "Enter the 6-digit code sent to reset your password."
            : "Enter the 6-digit code sent to sign in to your account.";
        otpDestDisplay.textContent = otpDestination;
        if (otpStatusHint) {
            otpStatusHint.textContent = "Code sent! Please check your email or phone.";
        }
        clearOtpDigits();
        startOtpCountdown(30);
        setTimeout(() => otpDigits[0]?.focus(), 80);
    } else if (step === "reset") {
        stopOtpCountdown();
        otpModalTitle.textContent = "Create new password";
        otpModalSubtitle.textContent = "Verified. Choose a new password for your account.";
        resetNewPassword.value = "";
        resetConfirmPassword.value = "";
        if (resetStrengthEl) resetStrengthEl.dataset.score = "0";
        if (resetStrengthLabel) resetStrengthLabel.textContent = "Choose a strong password";
        setFieldError(resetNewPwWrap, resetPwError, "");
        setFieldError(resetConfirmWrap, resetConfirmError, "");
        setTimeout(() => resetNewPassword?.focus(), 60);
    }
}

function openOtpModal(mode) {
    otpMode = mode;
    otpModalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";

    const prefill = identifierInput?.value.trim() || "";
    otpDestinationInput.value = prefill;
    updateSmartIndicator(prefill, otpDestIcon, otpDestBadge, otpDestWrap, true);
    setFieldError(otpDestWrap, otpDestError, "");
    showOtpStep("destination");
}

function closeOtpModal() {
    stopOtpCountdown();
    otpModalBackdrop.hidden = true;
    document.body.style.overflow = "";
}

async function sendRealSupabaseOtp(destination, type, mode) {
    if (mode === "reset" && type === "email") {
        return await supabaseClient.auth.resetPasswordForEmail(destination, {
            redirectTo: window.location.origin + "/reset-password.html"
        });
    }
    if (type === "phone") {
        return await supabaseClient.auth.signInWithOtp({
            phone: destination,
            options: { shouldCreateUser: mode === "login" }
        });
    }
    return await supabaseClient.auth.signInWithOtp({
        email: destination,
        options: {
            shouldCreateUser: mode === "login",
            emailRedirectTo: window.location.origin + window.location.pathname
        }
    });
}

otpLoginBtn?.addEventListener("click", () => openOtpModal("login"));

forgotPasswordLink?.addEventListener("click", (e) => {
    e.preventDefault();
    openOtpModal("reset");
});

otpModalClose?.addEventListener("click", closeOtpModal);
otpModalBackdrop?.addEventListener("click", (e) => {
    if (e.target === otpModalBackdrop) closeOtpModal();
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        if (!otpModalBackdrop.hidden) closeOtpModal();
        if (!storyLightbox.hidden) closeStoryLightbox();
    }
});

otpChangeDestBtn?.addEventListener("click", () => {
    stopOtpCountdown();
    showOtpStep("destination");
});

otpDestinationForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const check = validateIdentifier(otpDestinationInput.value, { allowUsername: true });
    if (!check.valid) {
        setFieldError(otpDestWrap, otpDestError, check.error);
        triggerShake(otpDestinationForm);
        return;
    }

    setFieldError(otpDestWrap, otpDestError, "");
    setButtonLoading(otpSendBtn, true, "Sending code...", "Send code");

    try {
        let targetValue = check.value;
        let targetType = check.type;

        if (targetType === "username") {
            const resolved = await resolveEmailFromUsername(targetValue);
            if (!resolved.email) {
                setFieldError(
                    otpDestWrap,
                    otpDestError,
                    resolved.message || "Enter your email address or phone number to receive an OTP."
                );
                triggerShake(otpDestinationForm);
                return;
            }
            targetValue = resolved.email;
            targetType = "email";
        }

        const { error } = await sendRealSupabaseOtp(targetValue, targetType, otpMode);
        if (error) {
            setFieldError(otpDestWrap, otpDestError, formatAuthError(error));
            triggerShake(otpDestinationForm);
            return;
        }

        otpDestination = targetValue;
        otpDestinationType = targetType;
        showToast("Code sent! Please check your email or phone.", "success");
        showOtpStep("verify");
    } catch (err) {
        setFieldError(otpDestWrap, otpDestError, formatAuthError(err));
    } finally {
        setButtonLoading(otpSendBtn, false, "Sending code...", "Send code");
    }
});

otpResendBtn?.addEventListener("click", async () => {
    if (otpSecondsLeft > 0 || !otpDestination) return;
    otpResendBtn.disabled = true;

    try {
        const { error } = await sendRealSupabaseOtp(otpDestination, otpDestinationType, otpMode);
        if (error) {
            showToast(formatAuthError(error), "error");
            otpResendBtn.disabled = false;
            return;
        }
        clearOtpDigits();
        startOtpCountdown(30);
        otpDigits[0]?.focus();
        if (otpStatusHint) otpStatusHint.textContent = "Code sent! Please check your email or phone.";
        showToast("Code sent! Please check your email or phone.", "success");
    } catch (err) {
        showToast(formatAuthError(err), "error");
        otpResendBtn.disabled = false;
    }
});

otpDigits.forEach((input, idx) => {
    input.addEventListener("input", () => {
        const cleaned = input.value.replace(/\D/g, "");
        input.value = cleaned.slice(-1);
        input.classList.toggle("is-filled", Boolean(input.value));
        input.classList.remove("is-error");
        if (otpCodeError) otpCodeError.hidden = true;

        if (input.value && idx < otpDigits.length - 1) otpDigits[idx + 1].focus();

        const code = otpDigits.map(d => d.value).join("");
        if (code.length === OTP_LENGTH) {
            setTimeout(() => verifyOtpCode(code), 120);
        }
    });

    input.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && !input.value && idx > 0) {
            otpDigits[idx - 1].focus();
            otpDigits[idx - 1].value = "";
            otpDigits[idx - 1].classList.remove("is-filled");
        } else if (e.key === "ArrowLeft" && idx > 0) {
            e.preventDefault();
            otpDigits[idx - 1].focus();
        } else if (e.key === "ArrowRight" && idx < otpDigits.length - 1) {
            e.preventDefault();
            otpDigits[idx + 1].focus();
        }
    });

    input.addEventListener("paste", (e) => {
        e.preventDefault();
        const pasted = (e.clipboardData?.getData("text") || "").replace(/\D/g, "").slice(0, OTP_LENGTH);
        if (!pasted) return;
        pasted.split("").forEach((ch, i) => {
            if (otpDigits[i]) {
                otpDigits[i].value = ch;
                otpDigits[i].classList.add("is-filled");
                otpDigits[i].classList.remove("is-error");
            }
        });
        otpDigits[Math.min(pasted.length, otpDigits.length - 1)]?.focus();
        if (pasted.length === OTP_LENGTH) {
            setTimeout(() => verifyOtpCode(pasted), 120);
        }
    });
});

async function verifyOtpCode(rawCode) {
    const token = (rawCode ?? otpDigits.map(d => d.value).join("")).trim();
    if (token.length < OTP_LENGTH) {
        otpDigits.forEach(d => { if (!d.value) d.classList.add("is-error"); });
        otpCodeError.textContent = `Enter all ${OTP_LENGTH} digits.`;
        otpCodeError.hidden = false;
        triggerShake(otpVerifyForm.querySelector(".iw-otp-inputs"));
        return;
    }

    setButtonLoading(otpVerifyBtn, true, "Verifying...", "Verify & continue");
    try {
        let verifyPayload;
        if (otpDestinationType === "phone") {
            verifyPayload = { phone: otpDestination, token, type: "sms" };
        } else if (otpMode === "reset") {
            verifyPayload = { email: otpDestination, token, type: "recovery" };
        } else {
            verifyPayload = { email: otpDestination, token, type: "email" };
        }

        const { data, error } = await supabaseClient.auth.verifyOtp(verifyPayload);

        if (error) {
            otpDigits.forEach(d => d.classList.add("is-error"));
            otpCodeError.textContent = formatAuthError(error);
            otpCodeError.hidden = false;
            triggerShake(otpModalCard);
            otpDigits[0]?.focus();
            otpDigits[0]?.select();
            return;
        }

        if (otpMode === "reset") {
            showOtpStep("reset");
            showToast("Code verified — set a new password", "success");
            return;
        }

        closeOtpModal();
        if (data?.user) {
            await fetchProfileAndSyncUi(data.user, "OTP");
            showToast("Signed in with OTP", "success");
        }
    } catch (err) {
        otpCodeError.textContent = formatAuthError(err);
        otpCodeError.hidden = false;
        triggerShake(otpModalCard);
    } finally {
        setButtonLoading(otpVerifyBtn, false, "Verifying...", "Verify & continue");
    }
}

otpVerifyForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    verifyOtpCode();
});

otpResetForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const pw = resetNewPassword.value;
    const confirm = resetConfirmPassword.value;
    const pwValid = pw.length >= 6;
    const matchValid = confirm === pw && confirm.length > 0;

    setFieldError(resetNewPwWrap, resetPwError, pwValid ? "" : "Password must be at least 6 characters.");
    setFieldError(resetConfirmWrap, resetConfirmError, matchValid ? "" : "Passwords do not match.");

    if (!pwValid || !matchValid) {
        triggerShake(otpResetForm);
        return;
    }

    setButtonLoading(resetSubmitBtn, true, "Updating...", "Update password");
    try {
        const { data, error } = await supabaseClient.auth.updateUser({ password: pw });
        if (error) {
            setFieldError(resetNewPwWrap, resetPwError, formatAuthError(error));
            triggerShake(otpResetForm);
            return;
        }

        closeOtpModal();
        resetRateLimit();
        if (data?.user) {
            await fetchProfileAndSyncUi(data.user, "password reset");
        }
        showToast("Password updated!", "success");
    } catch (err) {
        setFieldError(resetNewPwWrap, resetPwError, formatAuthError(err));
    } finally {
        setButtonLoading(resetSubmitBtn, false, "Updating...", "Update password");
    }
});

// ===============================
// POST-LOGIN FEED PREVIEW RENDERER
// ===============================
function renderFeedPreview(display) {
    if (previewUserInitial) {
        previewUserInitial.innerHTML = "";
        if (isSafeAvatarSrc(display.avatarUrl)) {
            const img = document.createElement("img");
            img.src = display.avatarUrl;
            img.alt = display.handle;
            img.referrerPolicy = "no-referrer";
            img.addEventListener("error", () => {
                img.remove();
                previewUserInitial.textContent = display.initial || "U";
            });
            previewUserInitial.appendChild(img);
        } else {
            previewUserInitial.textContent = display.initial || "U";
        }
    }
    if (previewUserHandle) previewUserHandle.textContent = display.handle || "@member";
    if (previewWelcomeTitle) {
        previewWelcomeTitle.textContent = `Welcome back, ${(display.name || "Member").split(" ")[0]}`;
    }
    if (previewWelcomeSub) {
        previewWelcomeSub.textContent = `Signed in via ${display.method} · Dark-mode feed preview`;
    }

    renderStoriesStrip(display);
    renderPostsStack(display);
}

function renderStoriesStrip(display) {
    if (!previewStoriesRow) return;
    previewStoriesRow.innerHTML = "";

    const ownBtn = document.createElement("button");
    ownBtn.type = "button";
    ownBtn.className = "iw-story-btn";
    ownBtn.addEventListener("click", () => { window.location.href = "home.html"; });

    const ownRing = document.createElement("div");
    ownRing.className = "iw-story-ring is-own";
    const ownInner = document.createElement("div");
    ownInner.className = "iw-story-avatar-inner";
    if (isSafeAvatarSrc(display.avatarUrl)) {
        const avImg = document.createElement("img");
        avImg.src = display.avatarUrl;
        avImg.alt = "Your story";
        avImg.referrerPolicy = "no-referrer";
        avImg.addEventListener("error", () => {
            avImg.remove();
            ownInner.textContent = display.initial || "U";
        });
        ownInner.appendChild(avImg);
    } else {
        ownInner.textContent = display.initial || "U";
    }
    const plus = document.createElement("span");
    plus.className = "iw-story-plus";
    plus.textContent = "+";
    ownRing.append(ownInner, plus);

    const ownName = document.createElement("span");
    ownName.className = "iw-story-name";
    ownName.textContent = "Your story";
    ownBtn.append(ownRing, ownName);
    previewStoriesRow.appendChild(ownBtn);

    PREVIEW_STORIES.forEach(story => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "iw-story-btn";
        btn.addEventListener("click", () => openStoryLightbox(story));

        const ring = document.createElement("div");
        ring.className = "iw-story-ring";
        const inner = document.createElement("div");
        inner.className = "iw-story-avatar-inner";
        const img = document.createElement("img");
        img.src = story.avatar;
        img.alt = `${story.name} story`;
        img.referrerPolicy = "no-referrer";
        img.addEventListener("error", () => {
            img.remove();
            inner.textContent = story.name.charAt(0);
        });
        inner.appendChild(img);
        ring.appendChild(inner);

        const label = document.createElement("span");
        label.className = "iw-story-name";
        label.textContent = story.handle;
        btn.append(ring, label);
        previewStoriesRow.appendChild(btn);
    });
}

function openStoryLightbox(story) {
    if (!storyLightbox) return;
    storyLightboxAvatar.src = story.avatar;
    storyLightboxAvatar.alt = story.name;
    storyLightboxName.textContent = story.handle;
    storyLightboxTime.textContent = story.time;
    storyLightboxImage.src = story.media;
    storyLightboxImage.alt = story.caption;
    storyLightboxCaption.textContent = story.caption;

    storyLightbox.hidden = false;
    storyProgressBar.classList.remove("is-running");
    void storyProgressBar.offsetWidth;
    storyProgressBar.classList.add("is-running");

    clearTimeout(storyAutoCloseTimer);
    storyAutoCloseTimer = setTimeout(closeStoryLightbox, 4600);
}

function closeStoryLightbox() {
    clearTimeout(storyAutoCloseTimer);
    if (storyLightbox) storyLightbox.hidden = true;
    storyProgressBar?.classList.remove("is-running");
}

storyLightboxClose?.addEventListener("click", closeStoryLightbox);
storyLightbox?.addEventListener("click", (e) => {
    if (e.target === storyLightbox) closeStoryLightbox();
});

function renderPostsStack(display) {
    if (!previewPostsStack) return;
    previewPostsStack.innerHTML = "";

    PREVIEW_POSTS.forEach(post => {
        const card = document.createElement("article");
        card.className = "iw-post-card";

        const head = document.createElement("div");
        head.className = "iw-post-head";
        const author = document.createElement("div");
        author.className = "iw-post-author";
        const av = document.createElement("div");
        av.className = "iw-post-author-avatar";
        const avImg = document.createElement("img");
        avImg.src = post.avatar;
        avImg.alt = post.name;
        avImg.referrerPolicy = "no-referrer";
        avImg.addEventListener("error", () => {
            avImg.remove();
            av.textContent = post.name.charAt(0);
        });
        av.appendChild(avImg);

        const meta = document.createElement("div");
        meta.className = "iw-post-author-meta";
        const nameEl = document.createElement("strong");
        nameEl.textContent = post.handle;
        const locEl = document.createElement("span");
        locEl.textContent = post.location;
        meta.append(nameEl, locEl);
        author.append(av, meta);
        head.appendChild(author);

        const media = document.createElement("div");
        media.className = "iw-post-media";
        media.setAttribute("role", "button");
        media.setAttribute("tabindex", "0");
        media.setAttribute("aria-label", `Double-tap to like post by ${post.handle}`);

        const img = document.createElement("img");
        img.src = post.media;
        img.alt = post.mediaAlt;
        img.referrerPolicy = "no-referrer";

        const burst = document.createElement("div");
        burst.className = "iw-heart-burst";
        burst.innerHTML = `<svg viewBox="0 0 24 24" width="88" height="88" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
        media.append(img, burst);

        const body = document.createElement("div");
        body.className = "iw-post-body";

        const actions = document.createElement("div");
        actions.className = "iw-post-actions";
        const leftActions = document.createElement("div");
        leftActions.className = "iw-post-actions-left";

        const likeBtn = document.createElement("button");
        likeBtn.type = "button";
        likeBtn.className = "iw-post-action-btn" + (post.liked ? " is-liked" : "");
        likeBtn.setAttribute("aria-label", post.liked ? "Unlike post" : "Like post");
        likeBtn.setAttribute("aria-pressed", post.liked ? "true" : "false");
        likeBtn.innerHTML = `<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;

        const commentBtn = document.createElement("button");
        commentBtn.type = "button";
        commentBtn.className = "iw-post-action-btn";
        commentBtn.setAttribute("aria-label", "Comment on post");
        commentBtn.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`;

        const shareBtn = document.createElement("button");
        shareBtn.type = "button";
        shareBtn.className = "iw-post-action-btn";
        shareBtn.setAttribute("aria-label", "Share post");
        shareBtn.innerHTML = `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`;

        const saveBtn = document.createElement("button");
        saveBtn.type = "button";
        saveBtn.className = "iw-post-action-btn" + (post.saved ? " is-saved" : "");
        saveBtn.setAttribute("aria-label", post.saved ? "Remove bookmark" : "Save post");
        saveBtn.setAttribute("aria-pressed", post.saved ? "true" : "false");
        saveBtn.innerHTML = `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`;

        leftActions.append(likeBtn, commentBtn, shareBtn);
        actions.append(leftActions, saveBtn);

        const likesCount = document.createElement("p");
        likesCount.className = "iw-post-likes tabular-nums";
        likesCount.textContent = `${post.likes.toLocaleString()} likes`;

        const caption = document.createElement("p");
        caption.className = "iw-post-caption";
        const capHandle = document.createElement("strong");
        capHandle.textContent = post.handle;
        caption.append(capHandle, document.createTextNode(post.caption));

        const commentsList = document.createElement("div");
        commentsList.className = "iw-post-comments-list";
        const renderComments = () => {
            commentsList.innerHTML = "";
            post.comments.forEach(c => {
                const row = document.createElement("p");
                row.className = "iw-post-comment-item";
                const h = document.createElement("strong");
                h.textContent = c.handle;
                row.append(h, document.createTextNode(c.text));
                commentsList.appendChild(row);
            });
        };
        renderComments();

        const commentForm = document.createElement("form");
        commentForm.className = "iw-post-comment-form";
        const commentInput = document.createElement("input");
        commentInput.type = "text";
        commentInput.placeholder = "Add a comment...";
        commentInput.setAttribute("aria-label", `Add a comment on ${post.handle}'s post`);
        const commentSubmit = document.createElement("button");
        commentSubmit.type = "submit";
        commentSubmit.textContent = "Post";
        commentForm.append(commentInput, commentSubmit);

        const syncLikeUi = () => {
            likeBtn.classList.toggle("is-liked", post.liked);
            likeBtn.setAttribute("aria-pressed", post.liked ? "true" : "false");
            likeBtn.setAttribute("aria-label", post.liked ? "Unlike post" : "Like post");
            likesCount.textContent = `${post.likes.toLocaleString()} likes`;
        };

        const fireHeartBurst = () => {
            burst.classList.remove("is-bursting");
            void burst.offsetWidth;
            burst.classList.add("is-bursting");
        };

        likeBtn.addEventListener("click", () => {
            post.liked = !post.liked;
            post.likes += post.liked ? 1 : -1;
            syncLikeUi();
        });

        let lastTap = 0;
        media.addEventListener("click", () => {
            const now = Date.now();
            if (now - lastTap < 300) {
                if (!post.liked) {
                    post.liked = true;
                    post.likes += 1;
                    syncLikeUi();
                }
                fireHeartBurst();
            }
            lastTap = now;
        });

        media.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                if (!post.liked) {
                    post.liked = true;
                    post.likes += 1;
                    syncLikeUi();
                }
                fireHeartBurst();
            }
        });

        commentBtn.addEventListener("click", () => commentInput.focus());
        shareBtn.addEventListener("click", () => showToast("Link copied"));

        saveBtn.addEventListener("click", () => {
            post.saved = !post.saved;
            saveBtn.classList.toggle("is-saved", post.saved);
            saveBtn.setAttribute("aria-pressed", post.saved ? "true" : "false");
            showToast(post.saved ? "Saved to bookmarks" : "Removed from bookmarks");
        });

        commentForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const text = commentInput.value.trim();
            if (!text) return;
            post.comments.push({
                handle: (display.handle || "@member").replace(/^@/, ""),
                text
            });
            commentInput.value = "";
            renderComments();
        });

        body.append(actions, likesCount, caption, commentsList, commentForm);
        card.append(head, media, body);
        previewPostsStack.appendChild(card);
    });
}

// ===============================
// REAL SUPABASE LOG OUT
// ===============================
previewLogoutBtn?.addEventListener("click", async () => {
    const previousDisplay = currentProfileDisplay;
    if (previousDisplay) saveAccountToSwitcher(previousDisplay);

    previewLogoutBtn.disabled = true;
    try {
        await supabaseClient.auth.signOut();
    } catch (err) {
        showToast(formatAuthError(err), "error");
    } finally {
        previewLogoutBtn.disabled = false;
    }

    showManualLoginForm = false;
    showLoggedOutView();
    if (passwordInput) passwordInput.value = "";
    setFormMessage(loginMessage, "");
    showToast(previousDisplay?.handle ? `Logged out · Saved ${previousDisplay.handle}` : "Logged out");
});

// ===============================
// AUTH STATE LISTENER & BOOTSTRAP
// ===============================
supabaseClient.auth.onAuthStateChange(async (event, session) => {
    if (event === "SIGNED_OUT") {
        showLoggedOutView();
        return;
    }
    if ((event === "SIGNED_IN" || event === "TOKEN_REFRESHED" || event === "USER_UPDATED") && session?.user) {
        // Stay inside the OTP reset modal if user just verified a recovery code
        if (!otpModalBackdrop.hidden && otpMode === "reset" && !otpResetForm.hidden) {
            return;
        }
        if (!isAuthenticated || currentAuthUser?.id !== session.user.id) {
            const provider = session.user.app_metadata?.provider || "Supabase";
            await fetchProfileAndSyncUi(session.user, provider);
        }
    }
});

async function bootstrapAuthPage() {
    // Restore active rate-limit lockout if still running
    const rateState = loadRateLimitState();
    if (rateState.lockoutUntil > Date.now()) {
        startLockoutCountdown(rateState.lockoutUntil);
    } else if (rateState.lockoutUntil > 0) {
        resetRateLimit();
    }

    // Pre-fill remembered identifier if saved
    const remembered = safeParseJson(localStorage.getItem(REMEMBER_KEY), null);
    if (remembered?.identifier && identifierInput) {
        identifierInput.value = remembered.identifier;
        updateSmartIndicator(remembered.identifier, identifierIcon, identifierBadge, identifierWrap, true);
        if (rememberCheckbox) rememberCheckbox.checked = true;
    }

    renderSavedAccountsUI();

    // Check real Supabase session on load
    try {
        const { data, error } = await supabaseClient.auth.getSession();
        if (error) {
            console.warn("Session check error:", error.message);
            return;
        }
        if (data?.session?.user) {
            const provider = data.session.user.app_metadata?.provider || "active session";
            await fetchProfileAndSyncUi(data.session.user, provider);
        }
    } catch (err) {
        console.warn("Session bootstrap warning:", err);
    }
}

bootstrapAuthPage();
