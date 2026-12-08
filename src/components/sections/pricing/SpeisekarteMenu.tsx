import { useState } from "react";
import { motion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import EraTitle from "@/components/kit/EraTitle";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type MenuItem = {
  id: number;
  name: string;
  subtitle?: string;
  price: string;
};

type MenuCategory = {
  id: string;
  name: string;
  timeNote?: string;
  extraNote?: string;
  items: MenuItem[];
};

const MENU_DATA: MenuCategory[] = [
  {
    id: "fruehstueck",
    name: "FRÜHSTÜCK",
    timeNote: "07:00 – 11:00 Uhr",
    items: [
      { id: 1, name: "Frühstück Klein", price: "7,50 €" },
      { id: 2, name: "Frühstück Gross", price: "12,90 €" },
      { id: 3, name: "Börek", price: "5,00 €" },
      { id: 4, name: "Sucuk", subtitle: "türkische Knoblauchwurst", price: "9,90 €" },
      { id: 5, name: "Sucuklu Yumurta", subtitle: "türkische Knoblauchwurst mit Ei", price: "9,90 €" },
      { id: 6, name: "Menemen", subtitle: "türkische Eierspeise", price: "9,90 €" },
      { id: 7, name: "Muhlama", subtitle: "türkisches Maismehl-Fondue mit Käse", price: "9,90 €" },
    ],
  },
  {
    id: "suppen",
    name: "SUPPEN",
    items: [
      { id: 8, name: "Mercimek", subtitle: "Linsensuppe mit Brot", price: "6,50 €" },
      { id: 9, name: "İşkembe", subtitle: "Kuttelsuppe mit Brot", price: "7,50 €" },
      { id: 10, name: "Kelle Paça", subtitle: "mit Brot", price: "7,50 €" },
    ],
  },
  {
    id: "salate",
    name: "SALATE",
    items: [
      { id: 11, name: "Gemischter Salat", price: "6,90 €" },
      { id: 12, name: "Bauernsalat", price: "8,90 €" },
      { id: 13, name: "Hühnersalat", price: "9,90 €" },
      { id: 14, name: "Thunfischsalat", price: "9,90 €" },
      { id: 15, name: "Kebapsalat", price: "9,90 €" },
      { id: 16, name: "Chickensalat", price: "9,90 €" },
    ],
  },
  {
    id: "speisen",
    name: "SPEISEN",
    items: [
      { id: 17, name: "Menü", price: "14,90 €" },
      { id: 18, name: "Kebapteller Huhn", price: "13,00 €" },
      { id: 19, name: "Kebapteller Rind", price: "14,90 €" },
      { id: 20, name: "İskender", price: "14,90 €" },
      { id: 21, name: "Çoban Kavurma", price: "14,90 €" },
      { id: 22, name: "Cevapcici Teller", price: "14,00 €" },
      { id: 23, name: "Cevapcici Sandwich", price: "7,50 €" },
      { id: 24, name: "Cevapcici Dürüm", price: "8,00 €" },
      { id: 25, name: "Bosna", subtitle: "Klein 6,00 € / Groß 7,50 €", price: "ab 6,00 €" },
      { id: 26, name: "Pommes", subtitle: "Klein 4,50 € / Groß 5,50 €", price: "ab 4,50 €" },
    ],
  },
  {
    id: "kebap",
    name: "KEBAP",
    items: [
      { id: 27, name: "Kebap Kalb", price: "8,50 €" },
      { id: 28, name: "Dürüm Kalb", price: "9,00 €" },
      { id: 29, name: "Kebap Kalb + Käse", price: "9,50 €" },
      { id: 30, name: "Dürüm Kalb + Käse", price: "10,00 €" },
      { id: 31, name: "Kebap Huhn", price: "6,50 €" },
      { id: 32, name: "Dürüm Huhn", price: "7,00 €" },
      { id: 33, name: "Kebap Huhn + Käse", price: "7,50 €" },
      { id: 34, name: "Dürüm Huhn + Käse", price: "8,00 €" },
      { id: 35, name: "Kebap Vegi", price: "6,50 €" },
      { id: 36, name: "Dürüm Vegi", price: "7,00 €" },
      { id: 37, name: "Kebap Box Huhn", price: "8,00 €" },
      { id: 38, name: "Kebap Box Kalb", price: "9,50 €" },
    ],
  },
  {
    id: "burger",
    name: "BURGER",
    extraNote: "Extra Burgerfleisch (Patty): +4,00 €",
    items: [
      { id: 39, name: "Classic Burger", price: "10,50 €" },
      { id: 40, name: "Cheeseburger", price: "11,00 €" },
      { id: 41, name: "Royal Burger", price: "11,00 €" },
      { id: 42, name: "Bacon Burger", price: "12,00 €" },
      { id: 43, name: "Hot Burger", price: "13,00 €" },
    ],
  },
];

type SpeisekarteMenuProps = {
  title?: string;
  script?: string;
  ariaLabel?: string;
  className?: string;
};

export default function SpeisekarteMenu({
  title = "UNSERE SPEISEKARTE",
  script = "genuss",
  ariaLabel,
  className,
}: SpeisekarteMenuProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredCategories =
    activeCategory === "all"
      ? MENU_DATA
      : MENU_DATA.filter((cat) => cat.id === activeCategory);

  return (
    <section
      id="speisekarte"
      aria-label={ariaLabel ?? title}
      className={cn(
        "relative z-10 text-secondary-foreground -mt-16",
        className
      )}
    >
      <div className="relative z-10 bg-secondary py-[var(--section-space)] [clip-path:polygon(4rem_0,calc(100%-4rem)_0,100%_4rem,100%_100%,0_100%,0_4rem)]">
        <div className="mx-auto w-[var(--container)]">
          <EraTitle text={title} script={script} rule className="max-w-[4.05em]" />

          {/* Category Filter Tabs */}
          <div className="mt-[clamp(2.5rem,5vw,3.5rem)] flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={activeCategory === "all" ? "btn-primary" : "btn-secondary"}
            >
              Alle Kategorien
            </button>
            {MENU_DATA.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={activeCategory === cat.id ? "btn-primary" : "btn-secondary"}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Category Sections */}
          <div className="mt-[clamp(3rem,6vw,4.5rem)] space-y-14 sm:space-y-16">
            {filteredCategories.map((cat) => (
              <div key={cat.id} className="scroll-mt-24" id={`cat-${cat.id}`}>
                {/* Category Header */}
                <div className="mb-6 flex flex-wrap items-baseline justify-between border-b border-border/80 pb-4 gap-3">
                  <div className="flex items-center gap-3">
                    <span className="h-2 w-2 bg-primary" />
                    <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] uppercase tracking-wide text-foreground">
                      {cat.name}
                    </h3>
                  </div>
                  {cat.timeNote && (
                    <span className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-primary border border-primary/30 bg-primary/10 px-3 py-1">
                      ⏰ {cat.timeNote}
                    </span>
                  )}
                  {cat.extraNote && (
                    <span className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-primary border border-primary/30 bg-primary/10 px-3 py-1">
                      💡 {cat.extraNote}
                    </span>
                  )}
                </div>

                {/* Items Grid */}
                <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
                  {cat.items.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-30px" }}
                      transition={{ duration: 0.4 }}
                      className="group relative flex flex-col justify-between rounded-[var(--radius-card)] bg-card/70 p-5 border border-border/60 transition-all duration-300 hover:border-primary/50 hover:bg-card"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-primary/30 bg-primary/10 font-mono text-xs font-semibold text-primary">
                            {item.id}
                          </span>
                          <div>
                            <h4 className="font-[family-name:var(--font-heading)] text-lg sm:text-xl font-medium uppercase tracking-wide text-foreground transition-colors group-hover:text-primary">
                              {item.name}
                            </h4>
                            {item.subtitle && (
                              <p className="mt-1 text-sm text-muted-foreground font-sans leading-relaxed italic">
                                {item.subtitle}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="shrink-0 text-right">
                          <span className="font-[family-name:var(--font-heading)] text-xl sm:text-2xl font-bold text-primary tracking-tight">
                            {item.price}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Footer info box */}
          <div className="mt-16 text-center">
            <p className="max-w-2xl mx-auto text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
              Alle Speisen werden stets frisch und sorgfältig für Sie zubereitet. Haben Sie Fragen zu Inhaltsstoffen oder Allergene? Unser Team berät Sie gerne vor Ort!
            </p>
            <div className="mt-8">
              <a href="#contact-plum-form" className="btn-primary">
                Tisch &amp; Bestellung anfragen
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
