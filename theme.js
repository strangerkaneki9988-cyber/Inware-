/**
 * INWARE - GLOBAL THEME SYSTEM & SPATIAL ADAPTATION ENGINE
 * Manages System default (device matching), Light mode (luminous pearl glass),
 * and Dark mode (Liquid Glass Cosmic Obsidian) with zero FOUC/flash across all pages.
 */

(function () {
    const STORAGE_KEY = "inware_theme_preference";
    const THEMES = {
        SYSTEM: "system",
        LIGHT: "light",
        DARK: "dark"
    };

    /**
     * Safely reads stored preference from localStorage
     * Handles Safari private browsing or disabled storage gracefully.
     * @returns {"system" | "light" | "dark"}
     */
    function getThemePreference() {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored === THEMES.LIGHT || stored === THEMES.DARK || stored === THEMES.SYSTEM) {
                return stored;
            }
        } catch (err) {
            console.warn("[InwareTheme] Unable to read localStorage preference:", err);
        }
        return THEMES.SYSTEM;
    }

    /**
     * Determines effective theme ("light" | "dark") based on current preference and system match
     * @param {"system" | "light" | "dark"} [pref]
     * @returns {"light" | "dark"}
     */
    function getEffectiveTheme(pref) {
        const preference = pref || getThemePreference();
        if (preference === THEMES.DARK) return THEMES.DARK;
        if (preference === THEMES.LIGHT) return THEMES.LIGHT;

        // Auto system match
        if (typeof window !== "undefined" && window.matchMedia) {
            const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
            return isDark ? THEMES.DARK : THEMES.LIGHT;
        }
        return THEMES.DARK; // Default fallback to Inware's signature dark aesthetic
    }

    /**
     * Applies the theme to the document and updates browser meta tags
     * @param {"system" | "light" | "dark"} [pref]
     * @returns {{"preference": string, "effectiveTheme": string}}
     */
    function applyTheme(pref) {
        const preference = pref || getThemePreference();
        const effectiveTheme = getEffectiveTheme(preference);
        const root = document.documentElement;

        // Set attributes on root for CSS targeting
        root.setAttribute("data-theme", effectiveTheme);
        root.setAttribute("data-theme-preference", preference);
        root.style.colorScheme = effectiveTheme;

        // Update mobile browser status bar & theme-color
        const metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (metaThemeColor) {
            metaThemeColor.setAttribute("content", effectiveTheme === THEMES.DARK ? "#05070d" : "#f8fafc");
        }

        // Dispatch universal custom event for components listening to theme changes
        if (typeof window !== "undefined") {
            const event = new CustomEvent("inware-theme-changed", {
                detail: {
                    preference,
                    effectiveTheme,
                    isDark: effectiveTheme === THEMES.DARK,
                    isLight: effectiveTheme === THEMES.LIGHT,
                    isSystem: preference === THEMES.SYSTEM
                }
            });
            window.dispatchEvent(event);
        }

        return { preference, effectiveTheme };
    }

    /**
     * Saves user choice to localStorage and applies immediately
     * @param {"system" | "light" | "dark"} newPref
     */
    function setThemePreference(newPref) {
        const valid = newPref === THEMES.LIGHT || newPref === THEMES.DARK ? newPref : THEMES.SYSTEM;
        try {
            localStorage.setItem(STORAGE_KEY, valid);
        } catch (err) {
            console.warn("[InwareTheme] Unable to save preference to localStorage:", err);
        }
        return applyTheme(valid);
    }

    /**
     * Returns human-readable label and status description for UI indicators
     * @returns {{ label: string, desc: string, activeOption: string }}
     */
    function getThemeStatusInfo() {
        const preference = getThemePreference();
        const effective = getEffectiveTheme(preference);

        if (preference === THEMES.SYSTEM) {
            return {
                preference: THEMES.SYSTEM,
                effective,
                label: "System default",
                desc: `System default — Following device (${effective === THEMES.DARK ? "Dark" : "Light"})`,
                tagText: "System default — Following device"
            };
        } else if (preference === THEMES.LIGHT) {
            return {
                preference: THEMES.LIGHT,
                effective: THEMES.LIGHT,
                label: "Light mode",
                desc: "Light mode — Active",
                tagText: "Light mode — Active"
            };
        } else {
            return {
                preference: THEMES.DARK,
                effective: THEMES.DARK,
                label: "Dark mode",
                desc: "Dark mode — Active",
                tagText: "Dark mode — Active"
            };
        }
    }

    /**
     * Initializes theme listeners and handles OS preference change events
     */
    function initTheme() {
        // Apply immediately
        applyTheme();

        // Listen for OS system theme changes
        if (typeof window !== "undefined" && window.matchMedia) {
            const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
            const changeHandler = () => {
                const currentPref = getThemePreference();
                if (currentPref === THEMES.SYSTEM) {
                    applyTheme(THEMES.SYSTEM);
                }
            };

            if (mediaQuery.addEventListener) {
                mediaQuery.addEventListener("change", changeHandler);
            } else if (mediaQuery.addListener) {
                mediaQuery.addListener(changeHandler);
            }
        }
    }

    // Export to global window object
    const InwareTheme = {
        THEMES,
        STORAGE_KEY,
        getThemePreference,
        getEffectiveTheme,
        applyTheme,
        setThemePreference,
        getThemeStatusInfo,
        initTheme
    };

    window.InwareTheme = InwareTheme;

    // Auto-init as early as possible
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initTheme, { once: true });
    } else {
        initTheme();
    }
})();
