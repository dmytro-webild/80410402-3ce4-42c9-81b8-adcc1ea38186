import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";
import CookieBanner from "@/components/ui/CookieBanner";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="deep" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="Ikram Restaurant"
          cta={{
            text: "Kontakt & Anfahrt",
            href: "#contact-plum-form"
          }}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="deep" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterPlumPhone
          brand="Ikram Restaurant"
          phone="0660 4310222"
          email="info@ikram-restaurant.at"
          address={[
            "Naarner Straße 74",
            "4320 Perg, Österreich"
          ]}
          columns={[
            {
              title: "Restaurant",
              links: [
                {
                  text: "Speisekarte",
                  href: "#speisekarte"
                },
                {
                  text: "Großbestellungen & Catering",
                  href: "#catering"
                },
                {
                  text: "Galerie & Speisen",
                  href: "#food-gallery"
                },
                {
                  text: "Spezialitäten",
                  href: "#statement"
                },
                {
                  text: "Zubereitung",
                  href: "#services"
                }
              ]
            },
            {
              title: "Service",
              links: [
                {
                  text: "Tisch reservieren",
                  href: "#contact-plum-form"
                },
                {
                  text: "Bewertungen",
                  href: "#testimonial"
                },
                {
                  text: "Öffnungszeiten & FAQ",
                  href: "#faq-plus-accordion"
                }
              ]
            },
            {
              title: "Rechtliches",
              links: [
                {
                  text: "Impressum",
                  href: "/impressum"
                },
                {
                  text: "Datenschutzerklärung",
                  href: "/datenschutz"
                },
                {
                  text: "Cookie-Einstellungen",
                  href: "#cookie-settings"
                },
                {
                  text: "Kontakt",
                  href: "#contact-plum-form"
                }
              ]
            }
          ]}
          legal="© 2026 Ikram Restaurant. Alle Rechte vorbehalten."
          toTopText="Nach oben"
        />
      </footer>
      <CookieBanner />
    </div>
  );
}
