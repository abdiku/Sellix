(function () {
    const CONFIG_KEY = "sellix_rebrand_config";

    const defaultConfig = {
        appName: "Sellix.ai",
        primary: "#6366f1",
        accent: "#ec4899",
        byLabel: "Ady Sheva",
        byUrl: "https://adysheva.com/",
        footerHtml: "&copy; 2026 Sellix. Built with ❤️ Ady Sheva",
        faviconText: "S",
        faviconBg: "#6366f1",
        faviconColor: "#ffffff",
        gatePassword: "cuanvirtual"
    };

    function isValidHexColor(value) {
        return typeof value === "string" && /^#[0-9A-Fa-f]{6}$/.test(value.trim());
    }

    function hexToRgba(hex, alpha) {
        if (!isValidHexColor(hex)) return null;
        const value = hex.replace("#", "");
        const r = parseInt(value.slice(0, 2), 16);
        const g = parseInt(value.slice(2, 4), 16);
        const b = parseInt(value.slice(4, 6), 16);
        if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return null;
        const a = typeof alpha === "number" && alpha >= 0 && alpha <= 1 ? alpha : 1;
        return "rgba(" + r + "," + g + "," + b + "," + a + ")";
    }

    function normalizeConfig(raw) {
        const cfg = raw && typeof raw === "object" ? raw : {};
        const appName = typeof cfg.appName === "string" && cfg.appName.trim() ? cfg.appName.trim() : defaultConfig.appName;
        const primary = isValidHexColor(cfg.primary) ? cfg.primary.trim() : defaultConfig.primary;
        const accent = isValidHexColor(cfg.accent) ? cfg.accent.trim() : defaultConfig.accent;
        const byLabel = typeof cfg.byLabel === "string" && cfg.byLabel.trim() ? cfg.byLabel.trim() : defaultConfig.byLabel;
        const byUrlRaw = typeof cfg.byUrl === "string" ? cfg.byUrl.trim() : "";
        const byUrl = byUrlRaw ? byUrlRaw : defaultConfig.byUrl;
        const footerHtmlRaw = typeof cfg.footerHtml === "string" ? cfg.footerHtml.trim() : "";
        const footerHtml = footerHtmlRaw ? footerHtmlRaw : defaultConfig.footerHtml;
        const faviconTextRaw = typeof cfg.faviconText === "string" && cfg.faviconText.trim() ? cfg.faviconText.trim() : "";
        const faviconText = faviconTextRaw ? faviconTextRaw.charAt(0).toUpperCase() : (appName && appName.trim() ? appName.trim().charAt(0).toUpperCase() : defaultConfig.faviconText);
        const faviconBg = isValidHexColor(cfg.faviconBg) ? cfg.faviconBg.trim() : primary;
        const faviconColor = isValidHexColor(cfg.faviconColor) ? cfg.faviconColor.trim() : defaultConfig.faviconColor;
        const gatePasswordRaw = typeof cfg.gatePassword === "string" ? cfg.gatePassword.trim() : "";
        const gatePassword = gatePasswordRaw ? gatePasswordRaw : defaultConfig.gatePassword;
        return {
            appName,
            primary,
            accent,
            byLabel,
            byUrl,
            footerHtml,
            faviconText,
            faviconBg,
            faviconColor,
            gatePassword
        };
    }

    function getConfig() {
        try {
            const stored = localStorage.getItem(CONFIG_KEY);
            if (!stored) return defaultConfig;
            const parsed = JSON.parse(stored);
            return normalizeConfig(parsed);
        } catch (e) {
            return defaultConfig;
        }
    }

    function generateFavicon(config) {
        try {
            const cfg = config || defaultConfig;
            let text = typeof cfg.faviconText === "string" && cfg.faviconText.trim() ? cfg.faviconText.trim().charAt(0).toUpperCase() : null;
            if (!text) {
                const name = cfg.appName || defaultConfig.appName;
                text = name && typeof name === "string" && name.trim() ? name.trim().charAt(0).toUpperCase() : defaultConfig.faviconText;
            }
            const bg = isValidHexColor(cfg.faviconBg) ? cfg.faviconBg.trim() : (isValidHexColor(cfg.primary) ? cfg.primary.trim() : defaultConfig.faviconBg);
            const color = isValidHexColor(cfg.faviconColor) ? cfg.faviconColor.trim() : defaultConfig.faviconColor;
            const safeText = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
            const svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='12' fill='" + bg + "'></rect><text x='50%' y='50%' dy='8' text-anchor='middle' fill='" + color + "' font-family='system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif' font-size='34'>" + safeText + "</text></svg>";
            const url = "data:image/svg+xml," + encodeURIComponent(svg);
            const doc = document;
            const head = doc.head || doc.getElementsByTagName("head")[0];
            if (!head) return;
            let link = doc.getElementById("dynamicFavicon");
            if (!link) {
                const existing = head.querySelector("link[rel='icon']");
                if (existing) {
                    link = existing;
                    if (!link.id) link.id = "dynamicFavicon";
                } else {
                    link = doc.createElement("link");
                    link.rel = "icon";
                    link.id = "dynamicFavicon";
                    head.appendChild(link);
                }
            }
            link.type = "image/svg+xml";
            link.href = url;
        } catch (e) {
            try {
                const fallback = defaultConfig;
                const name = fallback.appName || "S";
                const text = name && typeof name === "string" && name.trim() ? name.trim().charAt(0).toUpperCase() : "S";
                const svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='12' fill='" + fallback.faviconBg + "'></rect><text x='50%' y='50%' dy='8' text-anchor='middle' fill='" + fallback.faviconColor + "' font-family='system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif' font-size='34'>" + text + "</text></svg>";
                const url = "data:image/svg+xml," + encodeURIComponent(svg);
                const doc = document;
                const head = doc.head || doc.getElementsByTagName("head")[0];
                if (!head) return;
                let link = doc.getElementById("dynamicFavicon");
                if (!link) {
                    link = doc.createElement("link");
                    link.rel = "icon";
                    link.id = "dynamicFavicon";
                    head.appendChild(link);
                }
                link.type = "image/svg+xml";
                link.href = url;
            } catch (e2) {}
        }
    }

    function applyBranding(config) {
        if (!config) return;

        const titleSuffix = " — AI Copywriting";
        const name = config.appName || defaultConfig.appName;
        try {
            document.title = name + titleSuffix;
        } catch (e) {}

        try {
            const root = document.documentElement;
            if (root && root.style) {
                root.style.setProperty("--primary", config.primary);
                root.style.setProperty("--accent", config.accent);
                const weak = hexToRgba(config.primary, 0.12);
                const accentSoft = hexToRgba(config.accent, 0.18);
                const ring = hexToRgba(config.primary, 0.35);
                if (weak) root.style.setProperty("--primary-weak", weak);
                if (accentSoft) root.style.setProperty("--accent-soft", accentSoft);
                if (ring) root.style.setProperty("--ring", ring);
            }
        } catch (e) {}

        const brandEl = document.getElementById("brandName");
        if (brandEl) {
            if (name.toLowerCase().endsWith(".ai")) {
                const mainName = name.slice(0, -3);
                brandEl.innerHTML = mainName + '<span class="text-brand-primary">.ai</span>';
            } else {
                brandEl.textContent = name;
            }
        }

        const gateTitle = document.getElementById("gateTitle");
        if (gateTitle) {
            gateTitle.textContent = "Masuk " + name;
        }

        const gateButtonText = document.getElementById("gateButtonText");
        if (gateButtonText) {
            gateButtonText.textContent = "Masuk ke " + name;
        }

        const byBadgeEl = document.getElementById("byBadge");
        if (byBadgeEl) {
            byBadgeEl.setAttribute("href", config.byUrl || defaultConfig.byUrl);
            byBadgeEl.innerHTML =
                '<span class="text-xs text-slate-500 dark:text-slate-400 font-medium">By</span>' +
                '<span class="text-xs font-bold gradient-text">' +
                config.byLabel +
                "</span>" +
                '<i data-lucide="external-link" class="w-3 h-3 text-slate-400 group-hover:text-brand-primary ml-0.5 transition-colors"></i>';
            if (typeof lucide !== "undefined" && lucide && typeof lucide.createIcons === "function") {
                lucide.createIcons();
            }
        }

        const footer = document.getElementById("appFooter");
        if (footer) {
            footer.innerHTML = config.footerHtml;
        }

        const gradients = document.querySelectorAll(".gradient-text");
        gradients.forEach(function (el) {
            try {
                el.style.backgroundImage = "linear-gradient(to right, var(--primary), var(--accent))";
            } catch (e) {}
        });

        try {
            window.REBRAND_CONFIG = config;
        } catch (e) {}
    }

    function init() {
        const initialConfig = getConfig();
        applyBranding(initialConfig);
        generateFavicon(initialConfig);

        try {
            if (typeof fetch === "function") {
                fetch("./sellix_config.json", { cache: "no-store" })
                    .then(function (res) {
                        if (!res || !res.ok) return null;
                        return res.json();
                    })
                    .then(function (json) {
                        if (!json) return;
                        const cfg = normalizeConfig(json);
                        try {
                            localStorage.setItem(CONFIG_KEY, JSON.stringify(cfg));
                        } catch (e) {}
                        applyBranding(cfg);
                        generateFavicon(cfg);
                    })
                    .catch(function () {});
            }
        } catch (e) {}
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
