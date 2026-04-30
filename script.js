(() => {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // Theme toggle (persists in localStorage)
    const root = document.documentElement;
    const toggle = document.getElementById("themeToggle");
    const STORAGE_KEY = "theme";

    const getPreferredTheme = () => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === "light" || saved === "dark") return saved;
        return window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
    };

    const applyTheme = (t) => {
        root.setAttribute("data-theme", t);
        localStorage.setItem(STORAGE_KEY, t);
    };

    applyTheme(getPreferredTheme());

    if (toggle) {
        toggle.addEventListener("click", () => {
            const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
            applyTheme(current === "light" ? "dark" : "light");
        });
    }

    // Copy email
    const copyBtn = document.getElementById("copyEmail");
    const emailLink = document.getElementById("emailLink");

    if (copyBtn && emailLink) {
        copyBtn.addEventListener("click", async () => {
            const email = emailLink.textContent.trim();
            try {
                await navigator.clipboard.writeText(email);
                const old = copyBtn.textContent;
                copyBtn.textContent = "Copied";
                setTimeout(() => (copyBtn.textContent = old), 900);
            } catch {
                // Fallback: select text (best-effort)
                alert(email);
            }
        });
    }
})();