import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Cookie, Settings, Check, X, ShieldCheck } from "lucide-react";

interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  external: boolean;
}

const STORAGE_KEY = "ikram_cookie_consent";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [prefs, setPrefs] = useState<CookiePreferences>({
    necessary: true,
    analytics: false,
    external: false,
  });

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      setIsVisible(true);
    } else {
      try {
        setPrefs(JSON.parse(saved));
      } catch {
        setIsVisible(true);
      }
    }

    const handleOpenSettings = () => {
      setIsVisible(true);
      setShowSettings(true);
    };

    window.addEventListener("open-cookie-settings", handleOpenSettings);
    return () => {
      window.removeEventListener("open-cookie-settings", handleOpenSettings);
    };
  }, []);

  const saveConsent = (newPrefs: CookiePreferences) => {
    setPrefs(newPrefs);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newPrefs));
    setIsVisible(false);
    setShowSettings(false);
  };

  const handleAcceptAll = () => {
    saveConsent({ necessary: true, analytics: true, external: true });
  };

  const handleAcceptNecessary = () => {
    saveConsent({ necessary: true, analytics: false, external: false });
  };

  const handleSaveSettings = () => {
    saveConsent(prefs);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-[90] p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in slide-in-from-bottom duration-300">
      <div className="mx-auto max-w-4xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-2xl text-[var(--foreground)]">
        {!showSettings ? (
          /* Main Banner View */
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-[var(--primary)] font-semibold text-xs uppercase tracking-[var(--label-tracking)]">
                <Cookie className="size-4" />
                <span>Datenschutz &amp; Cookie-Einstellungen</span>
              </div>
              <h4 className="text-lg font-normal uppercase tracking-tight [font-family:var(--font-heading)] text-[var(--foreground)]">
                Wir schätzen Ihre Privatsphäre
              </h4>
              <p className="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                Wir nutzen Cookies und ähnliche Technologien, um die einwandfreie Funktion unserer Website zu gewährleisten. Sie können Ihre Einwilligung jederzeit in unseren{" "}
                <Link to="/datenschutz" className="text-[var(--primary)] underline hover:opacity-80 transition-opacity">
                  Datenschutzbestimmungen
                </Link>{" "}
                anpassen oder widerrufen.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setShowSettings(true)}
                className="flex items-center justify-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--deep)] px-4 py-2 text-xs font-semibold uppercase tracking-[var(--label-tracking)] text-[var(--foreground)] transition-all hover:border-[var(--primary)]"
              >
                <Settings className="size-3.5" />
                <span>Einstellungen</span>
              </button>

              <button
                type="button"
                onClick={handleAcceptNecessary}
                className="flex items-center justify-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--deep)] px-4 py-2 text-xs font-semibold uppercase tracking-[var(--label-tracking)] text-[var(--foreground)] transition-all hover:border-[var(--primary)]"
              >
                <span>Nur notwendige</span>
              </button>

              <button
                type="button"
                onClick={handleAcceptAll}
                className="flex items-center justify-center gap-1.5 rounded-full bg-[var(--primary)] px-5 py-2 text-xs font-semibold uppercase tracking-[var(--label-tracking)] text-[var(--primary-foreground)] transition-all hover:opacity-90 shadow-md"
              >
                <Check className="size-3.5 stroke-[3]" />
                <span>Alle akzeptieren</span>
              </button>
            </div>
          </div>
        ) : (
          /* Granular Settings View */
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-5 text-[var(--primary)]" />
                <h4 className="text-lg font-normal uppercase tracking-tight [font-family:var(--font-heading)] text-[var(--foreground)]">
                  Cookie-Einstellungen anpassen
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setShowSettings(false)}
                className="rounded-full p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                aria-label="Schließen"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs sm:text-sm">
              {/* Notwendig */}
              <div className="flex items-start justify-between border border-[var(--border)] bg-[var(--deep)] p-3.5">
                <div className="pr-4">
                  <p className="font-semibold text-[var(--foreground)]">Technisch notwendige Cookies</p>
                  <p className="text-[var(--muted-foreground)] text-xs mt-0.5">
                    Diese Cookies sind für den Betrieb und die Sicherheit der Website zwingend erforderlich und können nicht deaktiviert werden.
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-[var(--primary)]/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--primary)] font-mono">
                  Immer aktiv
                </span>
              </div>

              {/* Analytics */}
              <div className="flex items-start justify-between border border-[var(--border)] bg-[var(--deep)] p-3.5">
                <div className="pr-4">
                  <p className="font-semibold text-[var(--foreground)]">Analyse &amp; Performance</p>
                  <p className="text-[var(--muted-foreground)] text-xs mt-0.5">
                    Helfen uns zu verstehen, wie Besucher mit der Website interagieren, um das Angebot stetig zu verbessern.
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
                  <input
                    type="checkbox"
                    checked={prefs.analytics}
                    onChange={(e) => setPrefs({ ...prefs, analytics: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-[var(--border)] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--primary)]"></div>
                </label>
              </div>

              {/* External Media */}
              <div className="flex items-start justify-between border border-[var(--border)] bg-[var(--deep)] p-3.5">
                <div className="pr-4">
                  <p className="font-semibold text-[var(--foreground)]">Externe Medien &amp; Karten</p>
                  <p className="text-[var(--muted-foreground)] text-xs mt-0.5">
                    Ermöglicht das Laden von externen Inhalten wie interaktiven Standort-Karten (z.B. Google Maps).
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
                  <input
                    type="checkbox"
                    checked={prefs.external}
                    onChange={(e) => setPrefs({ ...prefs, external: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-[var(--border)] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--primary)]"></div>
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowSettings(false)}
                className="rounded-full border border-[var(--border)] bg-[var(--deep)] px-4 py-2 text-xs font-semibold uppercase tracking-[var(--label-tracking)] text-[var(--foreground)] transition-all hover:border-[var(--primary)]"
              >
                Abbrechen
              </button>
              <button
                type="button"
                onClick={handleSaveSettings}
                className="rounded-full bg-[var(--primary)] px-5 py-2 text-xs font-semibold uppercase tracking-[var(--label-tracking)] text-[var(--primary-foreground)] transition-all hover:opacity-90 shadow-md"
              >
                Einstellungen speichern
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
