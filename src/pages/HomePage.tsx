import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import StatementPlusConcept from "@/components/sections/statement/StatementPlusConcept";
import SpeisekarteMenu from "@/components/sections/pricing/SpeisekarteMenu";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import FaqPlusAccordion from "@/components/sections/faq/FaqPlusAccordion";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
        <HeroArchPoster
          title="IKRAM RESTAURANT"
          script="Perg"
          labelLeft="Authentische Küche"
          labelRight="7 Tage Geöffnet"
          marquee={[
            "Frischer Kebap",
            "Holzkohle Grill",
            "Warmes Brot",
            "Täglich Frisch"
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/delicious-meat-shish-kebabs-served-table_23-2147852337.jpg?_wi=1"
          imageAlt="delicious meat shish kebabs"
          cta={{
            text: "Speisekarte",
            href: "#speisekarte"
          }}
        />
      </div>

      <div id="services" data-webild-section="ServicesNightList" data-webild-section-id="ServicesNightList-1" data-section="services" data-scene>
        <ServicesNightList
          items={[
            {
              title: "Gegrilltes Fleisch",
              description: "Saftiges Fleisch vom Grill, serviert mit frischen Gewürzen und Beilagen.",
              imageSrc: "https://img.b2bpic.net/free-photo/delicious-meat-shish-kebabs-served-table_23-2147852337.jpg?_wi=2",
              imageAlt: "delicious meat shish kebabs"
            },
            {
              title: "Frisches Brot",
              description: "Täglich im eigenen Ofen frisch gebacken und warm serviert.",
              imageSrc: "https://img.b2bpic.net/free-photo/pakistani-dish-arrangement-high-angle_23-2148825105.jpg",
              imageAlt: "naan bread with hummus dip"
            },
            {
              title: "Frische Salate",
              description: "Knackige Zutaten, verfeinert mit edlem Olivenöl und Feta.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-salad-with-feta-cheese-cutting-board-with-olives-herbs_23-2148700463.jpg",
              imageAlt: "greek salad with feta and olives"
            },
            {
              title: "Köstlicher Kebap",
              description: "Zartes Fleisch mit Reis und frisch gegrilltem Gemüse.",
              imageSrc: "https://img.b2bpic.net/free-photo/lamb-kebab-rice-pepper-onion-tomato-side-view_140725-11282.jpg",
              imageAlt: "lamb kebab with rice and vegetables"
            },
            {
              title: "Traditionelle Speisen",
              description: "Zubereitet nach traditionellen Rezepten für echten Genuss.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-appetizing-ramadan-meal_23-2151182424.jpg",
              imageAlt: "appetizing meal arrangement"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/event-hall-wooden-table-with-rustic-chairs_114579-2233.jpg"
          imageAlt="Event hall wooden table with rustic chairs"
          cta={{
            text: "Speisekarte",
            href: "#speisekarte"
          }}
        />
      </div>

      <div id="statement" data-webild-section="StatementPlusConcept" data-webild-section-id="StatementPlusConcept-1" data-section="statement">
        <StatementPlusConcept
          label="Unsere Küche"
          title="Frisch zubereitete Spezialitäten und saftiger Grill vom Holzfeuer für jeden Geschmack."
          description="Im Ikram Restaurant in Perg erwarten Sie feine Kebab Teller, zartes Lamm und frisches Brot täglich ohne Ruhetag."
        />
      </div>

      <div id="speisekarte" data-webild-section="SpeisekarteMenu" data-webild-section-id="SpeisekarteMenu-1" data-section="speisekarte">
        <SpeisekarteMenu
          title="UNSERE SPEISEKARTE"
          script="genuss"
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial" data-scene>
        <TestimonialPhotoQuote
          items={[
            {
              quote: "Das frisch gegrillte Fleisch und das warme Brot sind absolut köstlich. Ein tolles Lokal!",
              name: "Stefan Wagner",
              role: "Stammgast aus Perg"
            },
            {
              quote: "Frische Speisen und sehr netter Service. Wir kommen immer wieder gerne nach Perg.",
              name: "Lena Hoffmann",
              role: "Besucherin aus Linz"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/top-view-food-banquet_23-2149893449.jpg"
          imageAlt="Top view over food banquet"
        />
      </div>

      <div id="faq-plus-accordion" data-webild-section="FaqPlusAccordion" data-webild-section-id="FaqPlusAccordion-1" data-section="faq-plus-accordion">
        <FaqPlusAccordion
          title="Vor Ihrem Besuch"
          script="Häufige Fragen"
          ariaLabel="Häufig gestellte Fragen zum Ikram Restaurant"
          items={[
            {
              title: "WANN HAT DAS RESTAURANT GEÖFFNET?",
              description: "Wir haben keinen Ruhetag. Wir sind von Sonntag bis Donnerstag von 07:00 bis 21:00 Uhr sowie Freitag und Samstag von 07:00 bis 22:00 Uhr für Sie da."
            },
            {
              title: "WO BEFINDET SICH DAS RESTAURANT?",
              description: "Sie finden unser Restaurant in der Naarner Straße 74 in 4320 Perg, Österreich. Es stehen Parkplätze direkt in der Nähe zur Verfügung."
            },
            {
              title: "SIND ALLE SPEISEN HALAL-ZERTIFIZIERT?",
              description: "Ja, alle servierten Gerichte im Ikram Restaurant sind zu 100% Halal-zertifiziert und werden täglich frisch zubereitet."
            },
            {
              title: "GIBT ES VEGETARISCHE OPTIONEN?",
              description: "Ja, wir servieren auch frische Salate, hausgemachtes Brot, Reisgerichte und reichhaltige vegetarische Spezialitäten."
            },
            {
              title: "WIE KANN MAN UNS ERREICHEN?",
              description: "Sie erreichen uns telefonisch unter 0660 4310222 oder per E-Mail an info@ikram-restaurant.at."
            }
          ]}
          cta={{
            text: "Kontakt aufnehmen",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="Kontakt aufnehmen"
          script="Kontakt"
          options={[
            "Tisch buchen",
            "Gruppe buchen",
            "Fragen zum Menü"
          ]}
          submitText="Jetzt senden"
          labels={{
            name: "Name",
            email: "E-Mail",
            enquiry: "Anliegen",
            message: "Nachricht",
            sending: "Wird gesendet",
            sent: "Gesendet",
            error: "Fehler beim Senden",
            thanks: "Vielen Dank für Ihre Anfrage."
          }}
        />
      </div>
    </>
  );
}
