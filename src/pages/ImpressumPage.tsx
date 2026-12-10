import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, ShieldCheck, Scale, FileText } from "lucide-react";

export default function ImpressumPage() {
  return (
    <div className="relative bg-background text-foreground min-h-screen pt-28 pb-20">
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
            Informationspflicht gemäß § 5 E-Commerce Gesetz (ECG), § 14 Unternehmensgesetzbuch (UGB) und Offenlegungspflicht gemäß § 25 Mediengesetz (MedienG).
          </p>
        </div>

        {/* Impressum Content Card */}
        <div className="bg-card border border-border rounded-xl p-6 sm:p-10 space-y-8 shadow-xl text-foreground/90 text-sm sm:text-base leading-relaxed">
          {/* Company Details */}
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-normal [font-family:var(--font-heading)] text-foreground uppercase tracking-wide flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
              Medieninhaber &amp; Betreiber
            </h2>
            <p className="text-lg font-semibold text-primary">IKRAM RESTAURANT</p>
            <p className="flex items-start gap-2 text-muted-foreground">
              <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span>Naarner Straße 74, 4320 Perg, Österreich</span>
            </p>
          </div>

          {/* Contact Details */}
          <div className="pt-6 border-t border-border/50 space-y-3">
            <h3 className="text-lg font-normal [font-family:var(--font-heading)] text-foreground uppercase">
              Kontakt
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>Telefon (Restaurant): <a href="tel:06604310222" className="text-primary hover:underline">0660 4310222</a></span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>Großbestellungen: <a href="tel:06601881440" className="text-primary hover:underline">0660 188 1440</a></span>
              </p>
              <p className="flex items-center gap-2 sm:col-span-2">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span>E-Mail: <a href="mailto:info@ikram-restaurant.at" className="text-primary hover:underline">info@ikram-restaurant.at</a></span>
              </p>
            </div>
          </div>

          {/* Legal / Chamber Info */}
          <div className="pt-6 border-t border-border/50 space-y-3">
            <h3 className="text-lg font-normal [font-family:var(--font-heading)] text-foreground uppercase flex items-center gap-2">
              <Scale className="w-5 h-5 text-primary shrink-0" />
              Gewerbe- &amp; Berufsrechtliche Angaben
            </h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><strong className="text-foreground">Unternehmensgegenstand:</strong> Gastronomie, Restaurant &amp; Hausbäckerei</li>
              <li><strong className="text-foreground">Mitgliedschaften:</strong> Wirtschaftskammer Oberösterreich (WKO OÖ), Fachgruppe Gastronomie</li>
              <li><strong className="text-foreground">Gewerbebehörde / Aufsichtsbehörde:</strong> Bezirkshauptmannschaft Perg</li>
              <li><strong className="text-foreground">Anwendbare Rechtsvorschriften:</strong> Gewerbeordnung (GewO), abrufbar unter <a href="https://www.ris.bka.gv.at" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.ris.bka.gv.at</a></li>
            </ul>
          </div>

          {/* Online Dispute Resolution */}
          <div className="pt-6 border-t border-border/50 space-y-3">
            <h3 className="text-lg font-normal [font-family:var(--font-heading)] text-foreground uppercase">
              Online-Streitbeilegung (OS)
            </h3>
            <p className="text-muted-foreground text-xs sm:text-sm">
              Verbraucher haben die Möglichkeit, Beschwerden an die Online-Streitbeilegungsplattform der EU zu richten:{" "}
              <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                https://ec.europa.eu/consumers/odr
              </a>. Sie können allfällige Beschwerden auch an die oben angegebene E-Mail-Adresse richten.
            </p>
          </div>

          {/* Copyright Notice */}
          <div className="pt-6 border-t border-border/50 space-y-3">
            <h3 className="text-lg font-normal [font-family:var(--font-heading)] text-foreground uppercase flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary shrink-0" />
              Urheberrecht &amp; Haftungsausschluss
            </h3>
            <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
              Die Inhalte dieser Website wurden mit größtmöglicher Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Alle Texte, Bilder und visuellen Medien auf dieser Website sind urheberrechtlich geschützt.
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
