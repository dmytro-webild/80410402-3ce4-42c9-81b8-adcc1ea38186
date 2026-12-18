import { Link } from "react-router-dom";
import { Shield, Lock, Eye, Mail, Server, Cookie, Globe } from "lucide-react";
import SEO from "@/components/SEO";

export default function DatenschutzPage() {
  return (
    <div className="relative bg-background text-foreground min-h-screen pt-28 pb-20">
      <SEO
        title="Datenschutzerklärung | IKRAM RESTAURANT Perg"
        description="Datenschutzerklärung des IKRAM RESTAURANT in Perg gemäß DSGVO und österreichischem Datenschutzrecht."
        canonicalPath="/datenschutz"
      />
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
            Informationen über die Verarbeitung Ihrer personenbezogenen Daten gemäß der Datenschutz-Grundverordnung (DSGVO) und dem Telekommunikationsgesetz 2021 (TKG 2021).
          </p>
        </div>

        {/* Content Card */}
        <div className="bg-card border border-border rounded-xl p-6 sm:p-10 space-y-8 shadow-xl text-foreground/90 text-sm sm:text-base leading-relaxed">
          {/* Section 1: Responsible Person */}
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-normal [font-family:var(--font-heading)] text-foreground uppercase tracking-wide flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary shrink-0" />
              1. Verantwortlicher für die Datenverarbeitung
            </h2>
            <p className="text-muted-foreground">
              Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der DSGVO ist:
            </p>
            <div className="p-4 rounded-lg bg-secondary border border-border font-medium text-foreground space-y-1">
              <p className="font-bold text-primary">IKRAM RESTAURANT</p>
              <p>Betreiber: Mehmet Sabak</p>
              <p>Naarner Straße 74, 4320 Perg, Österreich</p>
              <p>Telefon: 0660 4310222 | 0660 188 1440</p>
              <p className="text-xs text-amber-500 font-mono pt-1">
                Offizielle E-Mail-Adresse: [Offizielle E-Mail-Adresse noch zu ergänzen]
              </p>
            </div>
          </div>

          {/* Section 2: Technical Hosting & Server Logfiles */}
          <div className="pt-6 border-t border-border/50 space-y-3">
            <h3 className="text-lg font-normal [font-family:var(--font-heading)] text-foreground uppercase flex items-center gap-2">
              <Server className="w-5 h-5 text-primary shrink-0" />
              2. Technical Hosting &amp; Server-Logfiles
            </h3>
            <p className="text-muted-foreground">
              Beim Aufruf unserer Website erfasst der Webhosting-Provider automatisch technische Zugriffsdaten in sogenannten Server-Logfiles. Zu diesen Server-Logfiles gehören:
            </p>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground pl-2 text-xs sm:text-sm">
              <li>IP-Adresse des anfragenen Geräts (in anonymisierter oder pseudonymisierter Form)</li>
              <li>Datum und Uhrzeit des Seitenzugriffs</li>
              <li>Aufgerufene URL / Dateipfad</li>
              <li>Browsertyp und Browserversion sowie Betriebssystem</li>
              <li>Referrer URL (zuvor besuchte Seite)</li>
            </ul>
            <p className="text-muted-foreground text-xs sm:text-sm">
              <strong className="text-foreground">Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Gewährleistung von Systemstabilität, Sicherheit und Betriebsfähigkeit der Website).
            </p>
          </div>

          {/* Section 3: Contact & Table Reservations */}
          <div className="pt-6 border-t border-border/50 space-y-3">
            <h3 className="text-lg font-normal [font-family:var(--font-heading)] text-foreground uppercase flex items-center gap-2">
              <Mail className="w-5 h-5 text-primary shrink-0" />
              3. Kontaktaufnahme per Telefon, Formular oder E-Mail
            </h3>
            <p className="text-muted-foreground">
              Wenn Sie per Telefon oder Kontaktformular bezüglich einer Tischreservierung, Catering-Anfrage oder allgemeiner Fragen Kontakt mit uns aufnehmen, werden Ihre angegebenen Daten (z. B. Name, Telefonnummer, Datum/Uhrzeit der Reservierung, Personenanzahl) zwecks Bearbeitung der Anfrage verarbeitet.
            </p>
            <p className="text-muted-foreground text-xs sm:text-sm">
              <strong className="text-foreground">Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung bzw. vorvertragliche Maßnahmen) bzw. Art. 6 Abs. 1 lit. f DSGVO (Bearbeitung von Anfragen).
            </p>
          </div>

          {/* Section 4: External Fonts, Maps & Third-Party Media */}
          <div className="pt-6 border-t border-border/50 space-y-3">
            <h3 className="text-lg font-normal [font-family:var(--font-heading)] text-foreground uppercase flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary shrink-0" />
              4. Externe Schriften, Bilder &amp; Einbindungen
            </h3>
            <p className="text-muted-foreground">
              Um unsere Website ansprechend zu präsentieren, nutzen wir zur einheitlichen Darstellung von Schriftarten externe Webfonts (z. B. Google Fonts). Beim Aufruf der Seite lädt Ihr Browser die benötigten Schriften in Ihren Browsercache. 
            </p>
            <p className="text-muted-foreground text-xs sm:text-sm">
              Soweit externe Medien oder Karten (z. B. Google Maps für die Anfahrtskarte) eingebunden sind, werden Daten erst geladen, sobald dies technisch erforderlich ist oder Sie dem zugestimmt haben.
            </p>
          </div>

          {/* Section 5: Cookies & Cookie Consent */}
          <div className="pt-6 border-t border-border/50 space-y-3">
            <h3 className="text-lg font-normal [font-family:var(--font-heading)] text-foreground uppercase flex items-center gap-2">
              <Cookie className="w-5 h-5 text-primary shrink-0" />
              5. Cookies &amp; Cookie-Einwilligung
            </h3>
            <p className="text-muted-foreground">
              Unsere Website verwendet Cookies. Das sind kleine Textdateien, die mit Hilfe des Browsers auf Ihrem Endgerät abgelegt werden. Wir nutzen technisch notwendige Cookies, um den Betrieb der Website zu gewährleisten. 
            </p>
            <p className="text-muted-foreground text-xs sm:text-sm">
              Über unser Cookie-Banner können Sie Ihre Einstellungen bezüglich optionaler Cookies jederzeit verwalten und erteilte Einwilligungen mit Wirkung für die Zukunft über den Link „Cookie-Einstellungen“ im Footer widerrufen.
            </p>
          </div>

          {/* Section 6: Rights of Data Subjects */}
          <div className="pt-6 border-t border-border/50 space-y-3">
            <h3 className="text-lg font-normal [font-family:var(--font-heading)] text-foreground uppercase flex items-center gap-2">
              <Eye className="w-5 h-5 text-primary shrink-0" />
              6. Ihre Rechte als betroffene Person
            </h3>
            <p className="text-muted-foreground">
              Ihnen stehen grundsätzlich die Rechte auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16 DSGVO), Löschung (Art. 17 DSGVO), Einschränkung der Verarbeitung (Art. 18 DSGVO), Datenübertragbarkeit (Art. 20 DSGVO) sowie Widerruf erteilter Einwilligungen zu.
            </p>
            <p className="text-muted-foreground text-xs sm:text-sm">
              Wenn Sie der Auffassung sind, dass die Verarbeitung Ihrer Daten gegen das Datenschutzrecht verstößt, steht Ihnen das Recht zur Beschwerde bei der Aufsichtsbehörde zu:
            </p>
            <div className="p-4 rounded-lg bg-secondary border border-border text-xs sm:text-sm text-muted-foreground space-y-1">
              <p className="font-bold text-foreground">Österreichische Datenschutzbehörde</p>
              <p>Barichgasse 40-42, 1030 Wien, Österreich</p>
              <p>Telefon:  | E-Mail: </p>
              <p>Website: <a href="https://www.dsb.gv.at" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">www.dsb.gv.at</a></p>
            </div>
          </div>

          {/* Section 7: SSL Encryption */}
          <div className="pt-6 border-t border-border/50 space-y-3">
            <h3 className="text-lg font-normal [font-family:var(--font-heading)] text-foreground uppercase flex items-center gap-2">
              <Lock className="w-5 h-5 text-primary shrink-0" />
              7. Datensicherheit (SSL/TLS-Verschlüsselung)
            </h3>
            <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
              Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von „http://“ auf „https://“ wechselt und an dem Schloss-Symbol in Ihrer Browserzeile.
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
