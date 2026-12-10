import { Link } from "react-router-dom";
import { Shield, Lock, Eye, Mail, Server } from "lucide-react";

export default function DatenschutzPage() {
  return (
    <div className="relative bg-background text-foreground min-h-screen pt-28 pb-20">
      <div className="mx-auto w-[var(--container)] px-4 max-w-4xl">
        {/* Page Header */}
        <div className="border-b border-border/40 pb-8 mb-10 text-center sm:text-left">
          <span className="text-primary font-semibold text-xs sm:text-sm uppercase tracking-[var(--label-tracking)] block mb-2">
            Rechtliche Informationen
          </span>
          <h1 className="[font-family:var(--font-heading)] text-3xl sm:text-5xl font-normal uppercase text-foreground tracking-tight">
            Datenschutzerklärung
          </h1>
          <p className="mt-3 text-muted-foreground text-sm sm:text-base">
            Information über die Verarbeitung Ihrer personenbezogenen Daten gemäß DSGVO und TKG 2021.
          </p>
        </div>

        {/* Content Card */}
        <div className="bg-card border border-border rounded-xl p-6 sm:p-10 space-y-8 shadow-xl text-foreground/90 text-sm sm:text-base leading-relaxed">
          {/* Section 1: Overview */}
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-normal [font-family:var(--font-heading)] text-foreground uppercase tracking-wide flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary shrink-0" />
              1. Verantwortlicher für die Datenverarbeitung
            </h2>
            <p className="text-muted-foreground">
              Verantwortlich im Sinne der Datenschutz-Grundverordnung (DSGVO) und sonstiger nationaler Datenschutzgesetze ist:
            </p>
            <div className="p-4 rounded-lg bg-secondary border border-border font-medium text-foreground">
              <p className="font-bold text-primary">IKRAM RESTAURANT</p>
              <p>Naarner Straße 74, 4320 Perg, Österreich</p>
              <p>E-Mail: info@ikram-restaurant.at | Telefon: 0660 4310222</p>
            </div>
          </div>

          {/* Section 2: Hosting & Logfiles */}
          <div className="pt-6 border-t border-border/50 space-y-3">
            <h3 className="text-lg font-normal [font-family:var(--font-heading)] text-foreground uppercase flex items-center gap-2">
              <Server className="w-5 h-5 text-primary shrink-0" />
              2. Bereitstellung der Website &amp; Logfiles
            </h3>
            <p className="text-muted-foreground">
              Bei jedem Aufruf unserer Website erfasst unser System automatisiert Daten vom Computersystem des aufrufenden Rechners. Dazu gehören die IP-Adresse, Datum und Uhrzeit des Zugriffs, der verwendete Browser sowie das Betriebssystem. Diese Daten dienen ausschließlich der technischen Funktionsfähigkeit und Sicherheit der Website (Rechtsgrundlage Art. 6 Abs. 1 lit. f DSGVO).
            </p>
          </div>

          {/* Section 3: Contact Form & Inquiries */}
          <div className="pt-6 border-t border-border/50 space-y-3">
            <h3 className="text-lg font-normal [font-family:var(--font-heading)] text-foreground uppercase flex items-center gap-2">
              <Mail className="w-5 h-5 text-primary shrink-0" />
              3. Kontaktaufnahme &amp; Tischreservierungen
            </h3>
            <p className="text-muted-foreground">
              Wenn Sie per Kontaktformular, Telefon oder E-Mail mit uns Kontakt aufnehmen, werden Ihre angegebenen Daten (Name, E-Mail-Adresse, Telefonnummer, Anliegen) zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter (Rechtsgrundlage Art. 6 Abs. 1 lit. b DSGVO).
            </p>
          </div>

          {/* Section 4: Rights */}
          <div className="pt-6 border-t border-border/50 space-y-3">
            <h3 className="text-lg font-normal [font-family:var(--font-heading)] text-foreground uppercase flex items-center gap-2">
              <Eye className="w-5 h-5 text-primary shrink-0" />
              4. Ihre Rechte als betroffene Person
            </h3>
            <p className="text-muted-foreground">
              Ihnen stehen grundsätzlich die Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerruf und Widerspruch zu. Wenn Sie glauben, dass die Verarbeitung Ihrer Daten gegen das Datenschutzrecht verstößt, können Sie sich bei der Aufsichtsbehörde beschweren:
            </p>
            <div className="p-4 rounded-lg bg-secondary border border-border text-xs sm:text-sm text-muted-foreground">
              <p className="font-bold text-foreground">Österreichische Datenschutzbehörde</p>
              <p>Barichgasse 40-42, 1030 Wien, Österreich</p>
              <p>Website: <a href="https://www.dsb.gv.at" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.dsb.gv.at</a></p>
            </div>
          </div>

          {/* Section 5: Security */}
          <div className="pt-6 border-t border-border/50 space-y-3">
            <h3 className="text-lg font-normal [font-family:var(--font-heading)] text-foreground uppercase flex items-center gap-2">
              <Lock className="w-5 h-5 text-primary shrink-0" />
              5. Datensicherheit
            </h3>
            <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
              Wir nutzen aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von „http://“ auf „https://“ wechselt.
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
