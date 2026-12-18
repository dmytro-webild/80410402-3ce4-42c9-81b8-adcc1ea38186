import SpeisekarteMenu from "@/components/sections/pricing/SpeisekarteMenu";
import FoodGallery from "@/components/sections/gallery/FoodGallery";
import SEO from "@/components/SEO";

export default function MenuPage() {
  return (
    <div className="relative bg-background text-foreground min-h-screen">
      <SEO
        title="Speisekarte & Hausbäckerei | IKRAM RESTAURANT Perg - Essen bestellen Perg"
        description="Entdecken Sie die Speisekarte vom IKRAM RESTAURANT in Perg: Holzkohle Grill, Kebap, Pide, Pizza & Hausbäckerei. Jetzt Speisekarte ansehen & Essen bestellen in Perg!"
        keywords="Speisekarte Ikram Restaurant Perg, Essen bestellen Perg, Restaurant Perg Speisekarte, Kebap Perg, Pizza Perg, Pide Perg"
        canonicalPath="/speisekarte"
      />
      {/* Page Header */}
      <section className="relative bg-[#09090b] text-foreground pt-32 pb-16 border-b border-amber-500/20 text-center">
        <div className="mx-auto w-[var(--container)] px-4">
          <span className="text-amber-400 text-xs sm:text-sm font-semibold tracking-widest uppercase mb-2 block">
            Ikram Restaurant Perg
          </span>
          <h1 className="font-[family-name:var(--font-heading-modern)] text-3xl sm:text-5xl font-extrabold uppercase text-amber-100 tracking-wide">
            Speisekarte &amp; Hausbäckerei
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-amber-200/80 text-sm sm:text-base leading-relaxed">
            Entdecken Sie unsere traditionellen türkischen Spezialitäten, knuspriges Fladenbrot aus der eigenen Steinofen-Bäckerei und frische Çiğ Köfte.
          </p>
        </div>
      </section>

      {/* Main Speisekarte Menu */}
      <SpeisekarteMenu title="UNSERE SPEISEKARTE" script="genuss" />

      {/* Food Impressions & Gallery */}
      <FoodGallery />
    </div>
  );
}
