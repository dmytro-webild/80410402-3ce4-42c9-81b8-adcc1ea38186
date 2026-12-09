import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ZoomIn, Utensils } from "lucide-react";
import Media from "@/components/kit/Media";
import EraTitle from "@/components/kit/EraTitle";

type GalleryItem = {
  id: string;
  title: string;
  subtitle: string;
  category: "all" | "suppen" | "pide" | "desserts" | "frische";
  categoryLabel: string;
  imageSrc: string;
  imageAlt: string;
  badge?: string;
};

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "pide-1",
    title: "Frisch gebackene Pide",
    subtitle: "Klassische türkische Teigschiffchen mit feinem Hackfleisch, Paprika und Kräutern",
    category: "pide",
    categoryLabel: "Pide & Grill",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MZanlG94AIyna37dBtEWiw9mWS/uploaded-1796767959799-ljzyd72q.jpg",
    imageAlt: "Authentische türkische Pide auf einem Holzbrett serviert",
    badge: "Original Holzofen",
  },
  {
    id: "suppen-1",
    title: "Traditionelle Suppenstation",
    subtitle: "Täglich frisch gekochte Suppen: Mercimek, İşkembe und Kelle Paça mit Zitronenscheiben",
    category: "suppen",
    categoryLabel: "Suppen",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MZanlG94AIyna37dBtEWiw9mWS/uploaded-1796767959800-s562gjky.jpg?_wi=1",
    imageAlt: "Traditionelle türkische Suppenbehälter mit Mercimek, İşkembe und Kelle Paça",
    badge: "Täglich Frisch",
  },
  {
    id: "desserts-1",
    title: "Hausgemachte Törtchen",
    subtitle: "Exquisite Dessertauswahl mit Lotus, Pistazien, Himbeeren und edler Schokolade",
    category: "desserts",
    categoryLabel: "Desserts & Törtchen",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MZanlG94AIyna37dBtEWiw9mWS/uploaded-1796767959798-7wr6uxj5.jpg?_wi=1",
    imageAlt: "Auswahl verschiedener bunter Dessert-Törtchen auf goldenen Tellern",
    badge: "Eigene Bäckerei",
  },
  {
    id: "grill-1",
    title: "Holzkohle Grill Spezialitäten",
    subtitle: "Saftiger Spieß vom Lamm und Huhn mit gebratenem Gemüse und aromatischem Reis",
    category: "pide",
    categoryLabel: "Pide & Grill",
    imageSrc: "https://img.b2bpic.net/free-photo/delicious-meat-shish-kebabs-served-table_23-2147852337.jpg?_wi=1",
    imageAlt: "Frisch gegrillter Shish Kebab Teller",
    badge: "Holzkohlegrill",
  },
  {
    id: "frische-1",
    title: "Ofenfrisches Fladenbrot",
    subtitle: "Knuspriges Brot direkt aus dem Steinofen zu jeder Suppe und Hauptspeise",
    category: "frische",
    categoryLabel: "Ambiente & Frische",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MZanlG94AIyna37dBtEWiw9mWS/uploaded-1796832018423-7b7yrmvh.jpg?_wi=1",
    imageAlt: "Ofenfrisches türkisches Fladenbrot aus dem Steinofen",
    badge: "Ofenfrisch",
  },
  {
    id: "frische-2",
    title: "Çiğ Köfte & Frische Salate",
    subtitle: "Traditionelle Spezialitäten garniert mit frischer Minze, Granatapfelsirup und Zitronen",
    category: "frische",
    categoryLabel: "Ambiente & Frische",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MZanlG94AIyna37dBtEWiw9mWS/uploaded-1796831621207-deiq7prf.png?_wi=1",
    imageAlt: "Frische traditionelle Çiğ-Köfte-Röllchen auf Salatblättern mit Zitronenspalten und Gemüse",
    badge: "Hausgemacht",
  },
];

const CATEGORIES = [
  { id: "all", label: "Alle Spezialitäten" },
  { id: "pide", label: "Pide & Grill" },
  { id: "suppen", label: "Suppen" },
  { id: "desserts", label: "Desserts" },
  { id: "frische", label: "Frische & Brot" },
];

export default function FoodGallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filteredItems = selectedCategory === "all"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section aria-label="Food Galerie" className="relative bg-background py-[var(--section-space)] text-foreground overflow-hidden">
      <div className="relative mx-auto flex w-[var(--container)] flex-col items-center">
        {/* Section Header with EraTitle */}
        <EraTitle text="GASTRONOMIE & IMPRESSIONEN" script="küche & vitrine" rule />

        <p className="mt-6 max-w-2xl text-center text-balance text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">
          Erleben Sie den echten Geschmack von Ikram Restaurant – frisch zubereitete türkische Spezialitäten,
          knusprige Pide aus dem Holzofen, dampfende Suppen und edle Desserts.
        </p>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-12">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative px-5 py-2.5 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] font-semibold transition-all duration-300 cursor-pointer border ${
                  isActive
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-muted-foreground hover:text-foreground hover:border-foreground/30 border-border"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-card text-card-foreground border border-border overflow-hidden transition-all duration-300 hover:border-primary/50"
              >
                {/* Image Container */}
                <div
                  className="relative aspect-[4/3] overflow-hidden cursor-pointer bg-muted"
                  onClick={() => setActiveItem(item)}
                >
                  <Media
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-70 group-hover:opacity-40 transition-opacity" />

                  {/* Badge */}
                  {item.badge && (
                    <div className="absolute top-4 left-4 px-3 py-1 bg-background/90 backdrop-blur-md border border-border text-primary text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] font-semibold">
                      {item.badge}
                    </div>
                  )}

                  {/* Zoom Hint Icon */}
                  <div className="absolute top-4 right-4 p-2 bg-background/80 backdrop-blur-md text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ZoomIn className="w-4 h-4 text-primary" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary font-semibold mb-1">
                    {item.categoryLabel}
                  </div>
                  <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] uppercase tracking-[-0.01em] text-foreground mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                    {item.subtitle}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-4xl bg-card border border-border text-card-foreground overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 z-10 p-2.5 bg-background/80 text-foreground hover:bg-primary hover:text-primary-foreground border border-border transition-colors cursor-pointer"
                aria-label="Schließen"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="relative aspect-[4/3] md:aspect-auto h-full min-h-[300px] bg-muted">
                  <Media
                    src={activeItem.imageSrc}
                    alt={activeItem.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 md:p-10 flex flex-col justify-center bg-card">
                  <div className="inline-flex items-center gap-2 text-[length:var(--text-label)] font-semibold text-primary uppercase tracking-[var(--label-tracking)] mb-3">
                    <Utensils className="w-4 h-4" />
                    <span>{activeItem.categoryLabel}</span>
                  </div>
                  <h3 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] uppercase tracking-[-0.01em] text-foreground mb-4">
                    {activeItem.title}
                  </h3>
                  <p className="text-muted-foreground text-base leading-relaxed mb-6">
                    {activeItem.subtitle}
                  </p>
                  {activeItem.badge && (
                    <div className="inline-block self-start px-4 py-1.5 border border-primary/40 bg-primary/10 text-primary text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] font-semibold">
                      {activeItem.badge}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
