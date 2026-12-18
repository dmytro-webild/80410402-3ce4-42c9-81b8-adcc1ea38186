import { Link } from "react-router-dom";
import { MapPin, Phone, ShieldCheck, Scale, FileText, UserCheck, Building } from "lucide-react";
import SEO from "@/components/SEO";

export default function ImpressumPage() {
  return (
    <div className="relative bg-background text-foreground min-h-screen pt-28 pb-20">
      <SEO
        title="Impressum | IKRAM RESTAURANT Perg"
        description="Impressum und gesetzliche Offenlegung des IKRAM RESTAURANT in Perg (Mehmet Sabak, Naarner Straße 74, 4320 Perg)."
        canonicalPath="/impressum"
      />
      <div className="mx-auto w-[var(--container)] px-4 max-w-4xl">
        {/* Page Header */}
        <div className="border-b border-border/40 pb-8 mb-10 text-center sm:text-left">
          <span className="text-primary font-semibold text-xs sm:text-sm uppercase tracking-[var(--label-tracking)] block mb-2">
            Rechtliche Informationen
          </span>
          <h1 className="[font-family:var(--font-heading)] text-3xl sm:text-5xl font-normal uppercase text-foreground tracking-tight">
            Impressum
          </h1>
          <p className="mt-3 text-muted-foreground text-sm sm:text-base">
            Informationspflicht gemäß § 5 E-Commerce Gesetz (ECG), § 14 Unternehmensgesetzbuch (UGB), § 63 Gewerbeordnung (GewO) und Offenlegungspflicht gemäß § 25 Mediengesetz (MedienG).
          </p>
        </div>

        {/* Impressum Content Card */}
        <div className="bg-card border border-border rounded-xl p-6 sm:p-10 space-y-8 shadow-xl text-foreground/90 text-sm sm:text-base leading-relaxed">
          {/* Company & Operator Details */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-normal [font-family:var(--font-heading)] text-foreground uppercase tracking-wide flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
              Unternehmens- &amp; Betreiberdaten
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-lg bg-secondary/50 border border-border/60 space-y-1">
                <span className="text-xs uppercase tracking-wider text-muted-foreground block font-semibold">Geschäftsname</span>
                <p className="text-lg font-bold text-primary">IKRAM RESTAURANT</p>
              </div>

              <div className="p-4 rounded-lg bg-secondary/50 border border-border/60 space-y-1">
                <span className="text-xs uppercase tracking-wider text-muted-foreground block font-semibold flex items-center gap-1">
                  <UserCheck className="w-3.5 h-3.5 text-primary" />
                  Betreiber (laut Gewerbeunterlagen)
                </span>
                <p className="text-base font-semibold text-foreground">Mehmet Sabak</p>
              </div>

              <div className="p-4 rounded-lg bg-secondary/50 border border-border/60 space-y-1">
                <span className="text-xs uppercase tracking-wider text-muted-foreground block font-semibold flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  Geschäftsadresse
                </span>
                <p className="text-base text-foreground">Naarner Straße 74, 4320 Perg, Österreich</p>
              </div>

              <div className="p-4 rounded-lg bg-secondary/50 border border-border/60 space-y-1">
                <span className="text-xs uppercase tracking-wider text-muted-foreground block font-semibold flex items-center gap-1">
                  <Building className="w-3.5 h-3.5 text-primary" />
                  UID-Nummer
                </span>
                <p className="text-base font-mono text-foreground">ATU64417624</p>
              </div>
            </div>
          </div>

          {/* Trade Licences & Regulatory Authority */}
          <div className="pt-6 border-t border-border/50 space-y-4">
            <h3 className="text-lg font-normal [font-family:var(--font-heading)] text-foreground uppercase flex items-center gap-2">
              <Scale className="w-5 h-5 text-primary shrink-0" />
              Gewerberechtliche Angaben &amp; Aufsichtsbehörde
            </h3>
            
            <ul className="space-y-3 text-muted-foreground">
              <li>
                <strong className="text-foreground">Gewerbeberechtigung:</strong> Gastgewerbe gemäß § 111 Abs. 1 Z 2 GewO 1994, Betriebsart Buffet
              </li>
              <li>
                <strong className="text-foreground">Zusätzlich eingetragenes Handelsgewerbe:</strong> Handelsgewerbe mit Ausnahme der reglementierten Handelsgewerbe und Handelsagent
              </li>
              <li>
                <strong className="text-foreground">Zuständige Behörde (Aufsichtsbehörde):</strong> Bezirkshauptmannschaft Perg
              </li>
              <li>
                <strong className="text-foreground">Mitgliedschaften:</strong> Wirtschaftskammer Oberösterreich (WKO OÖ)
              </li>
              <li>
                <strong className="text-foreground">Anwendbare Rechtsvorschriften:</strong> Gewerbeordnung (GewO 1994), abrufbar unter{" "}
                <a href="https://www.ris.bka.gv.at" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  www.ris.bka.gv.at
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="pt-6 border-t border-border/50 space-y-3">
            <h3 className="text-lg font-normal [font-family:var(--font-heading)] text-foreground uppercase">
              Kontaktmöglichkeiten
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>Telefon (Restaurant): <a href="tel:06604310222" className="text-primary hover:underline font-semibold">0660 4310222</a></span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>Großbestellungen: <a href="tel:06601881440" className="text-primary hover:underline font-semibold">0660 188 1440</a></span>
              </p>
              <p className="flex items-center gap-2 sm:col-span-2 text-muted-foreground">
                <span className="font-semibold text-foreground">Offizielle E-Mail-Adresse:</span>{" "}
                <span className="italic text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded text-xs font-mono">
                  [Offizielle E-Mail-Adresse noch zu ergänzen]
                </span>
              </p>
            </div>
          </div>

          {/* Online Dispute Resolution */}
          <div className="pt-6 border-t border-border/50 space-y-3">
            <h3 className="text-lg font-normal [font-family:var(--font-heading)] text-foreground uppercase">
              Online-Streitbeilegung (OS) &amp; Verbraucherschlichtung
            </h3>
            <p className="text-muted-foreground text-xs sm:text-sm">
              Verbraucher haben die Möglichkeit, Beschwerden an die Online-Streitbeilegungsplattform der EU zu richten:{" "}
              <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                https://ec.europa.eu/consumers/odr
              </a>. Allfällige Beschwerden können auch direkt an die angegebene Adresse oder Telefonnummer gerichtet werden.
            </p>
          </div>

          {/* Copyright & Disclaimer */}
          <div className="pt-6 border-t border-border/50 space-y-3">
            <h3 className="text-lg font-normal [font-family:var(--font-heading)] text-foreground uppercase flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary shrink-0" />
              Urheberrecht &amp; Haftungsausschluss
            </h3>
            <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
              Die Inhalte dieser Webseite wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte übernehmen wir jedoch keine Gewähr. Alle Inhalte, Texte und visuellen Elemente dieser Webseite unterliegen dem Urheberrecht.
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link to="/" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-secondary text-secondary-foreground border border-border font-medium text-sm hover:border-primary/50 transition-all">
            ← Zurück zur Startseite
          </Link>
        </div>
      </div>
    </div>
  );
}
