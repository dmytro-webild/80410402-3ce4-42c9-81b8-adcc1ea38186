import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import StatementPlusConcept from "@/components/sections/statement/StatementPlusConcept";
import SpeisekarteMenu from "@/components/sections/pricing/SpeisekarteMenu";
import GrossbestellungenCatering from "@/components/sections/catering/GrossbestellungenCatering";
import GrillHighlightBanner from "@/components/sections/features/GrillHighlightBanner";
import FoodGallery from "@/components/sections/gallery/FoodGallery";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import FaqPlusAccordion from "@/components/sections/faq/FaqPlusAccordion";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";
import SEO from "@/components/SEO";

export default function HomePage() {
  return (
    <>
      <SEO
        title="IKRAM RESTAURANT Perg | Restaurant Perg & Essen bestellen"
        description="IKRAM RESTAURANT in Perg (Naarner Straße 74). Holzkohle Grill, Pide, Kebap, Pizza & hausgemachtes Fladenbrot. Jetzt im IKRAM Restaurant Perg genießen oder Essen bestellen!"
        keywords="Ikram Restaurant Perg, Restaurant Perg, Essen bestellen Perg, Kebab Perg, Türkisches Restaurant Perg, Pizza Perg, Naarner Straße 74 Perg"
        canonicalPath="/"
      />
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
          imageSrc="https://storage.googleapis.com/webild/users/user_3MZanlG94AIyna37dBtEWiw9mWS/uploaded-1796767959799-ljzyd72q.jpg?_wi=1"
          imageAlt="Authentische türkische Pide im Ikram Restaurant Perg"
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
              title: "Frische Pide",
              description: "Knusprige Pide frisch aus dem Holzofen mit feinem Hackfleisch und Kräutern.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MZanlG94AIyna37dBtEWiw9mWS/uploaded-1796767959799-ljzyd72q.jpg?_wi=2",
              imageAlt: "Authentische türkische Pide"
            },
            {
              title: "Traditionelle Suppen",
              description: "Mercimek, İşkembe und Kelle Paça täglich frisch gekocht und warm serviert.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MZanlG94AIyna37dBtEWiw9mWS/uploaded-1796767959800-s562gjky.jpg?_wi=2",
              imageAlt: "Echte Türkische Suppenstation"
            },
            {
              title: "Feine Desserts",
              description: "Hausgemachte Törtchen mit Lotus, Pistazien, Himbeeren und edler Schokolade.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MZanlG94AIyna37dBtEWiw9mWS/uploaded-1796767959798-7wr6uxj5.jpg?_wi=2",
              imageAlt: "Hausgemachte Dessert-Törtchen"
            },
            {
              title: "Çiğ Köfte & Frische",
              description: "Traditionell gewürzte Çiğ Köfte Röllchen serviert in knackigen Salatblättern mit frischer Zitrone & Granatapfelsirup.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MZanlG94AIyna37dBtEWiw9mWS/uploaded-1796831621207-deiq7prf.png?_wi=3",
              imageAlt: "Traditionelle Çiğ Köfte auf Salatblättern mit Zitronen und frischem Gemüse"
            },
            {
              title: "Gegrilltes Fleisch",
              description: "Saftiges Fleisch vom Holzkohlegrill, serviert mit Reis und frischem Salat.",
              imageSrc: "https://img.b2bpic.net/free-photo/delicious-meat-shish-kebabs-served-table_23-2147852337.jpg?_wi=2",
              imageAlt: "Gegrillter Shish Kebab Teller"
            },
            {
              title: "Frisches Brot",
              description: "Täglich im eigenen Ofen frisch gebacken und warm serviert.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MZanlG94AIyna37dBtEWiw9mWS/uploaded-1796832018423-7b7yrmvh.jpg?_wi=2",
              imageAlt: "Ofenfrisches türkisches Fladenbrot"
            }
          ]}
          imageSrc="https://storage.googleapis.com/webild/users/user_3MZanlG94AIyna37dBtEWiw9mWS/uploaded-1796767959799-ljzyd72q.jpg?_wi=3"
          imageAlt="Ikram Restaurant Perg Spezialitäten"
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

      <div id="catering" data-webild-section="GrossbestellungenCatering" data-webild-section-id="GrossbestellungenCatering-1" data-section="catering">
        <GrossbestellungenCatering phone="0660 188 1440" />
      </div>

      <div id="grill-banner" data-webild-section="GrillHighlightBanner" data-webild-section-id="GrillHighlightBanner-1" data-section="grill-banner">
        <GrillHighlightBanner imageSrc="https://storage.googleapis.com/webild/users/user_3MZanlG94AIyna37dBtEWiw9mWS/uploaded-1796914662462-jvim4dtb.webp" imageAlt="Täglich frisch vom Grill" />
      </div>

      <div id="speisekarte" data-webild-section="SpeisekarteMenu" data-webild-section-id="SpeisekarteMenu-1" data-section="speisekarte">
        <SpeisekarteMenu
          title="UNSERE SPEISEKARTE"
          script="genuss"
        />
      </div>

      <div id="food-gallery" data-webild-section="FoodGallery" data-webild-section-id="FoodGallery-1" data-section="food-gallery">
        <FoodGallery />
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
