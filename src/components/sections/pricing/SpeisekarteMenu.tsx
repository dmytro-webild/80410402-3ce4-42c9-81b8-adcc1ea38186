import { useState, useId } from "react";
import { motion, AnimatePresence } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { X, Search, Sparkles, Utensils, Phone, CalendarCheck } from "lucide-react";
import EraTitle from "@/components/kit/EraTitle";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type MenuItem = {
  id: number | string;
  name: string;
  subtitle?: string;
  price: string;
  description?: string;
};

type MenuCategory = {
  id: string;
  name: string;
  timeNote?: string;
  extraNote?: string;
  footerNote?: string;
  items: MenuItem[];
};

const MENU_DATA: MenuCategory[] = [
  {
    id: "fruehstueck",
    name: "FRÜHSTÜCK",
    timeNote: "07:00 – 11:00 Uhr",
    items: [
      { id: 1, name: "Frühstück Klein", price: "7,50 €", subtitle: "Klassisches Frühstück für den perfekten Start in den Tag" },
      { id: 2, name: "Frühstück Gross", price: "12,90 €", subtitle: "Reichhaltiges Frühstücksangebot mit vielfältigen Beilagen" },
      { id: 3, name: "Börek", price: "5,00 €", subtitle: "Hausgemachtes Knuspergebäck mit feiner Füllung" },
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
    extraNote: "Extra Burgerfleisch (Patty) – +4,00 €",
    items: [
      { id: 39, name: "Classic Burger", price: "10,50 €" },
      { id: 40, name: "Cheeseburger", price: "11,00 €" },
      { id: 41, name: "Royal Burger", price: "11,00 €" },
      { id: 42, name: "Bacon Burger", price: "12,00 €" },
      { id: 43, name: "Hot Burger", price: "13,00 €" },
    ],
  },
  {
    id: "pasta",
    name: "PASTA",
    items: [
      { id: 44, name: "Spaghetti Bolognese", subtitle: "mit Rinderfaschiertem und Tomatensauce", price: "10,90 €" },
      { id: 45, name: "Spaghetti Carbonara", subtitle: "mit Putenschinken, Ei und Oberssauce", price: "10,90 €" },
      { id: 46, name: "Penne Arrabiata", subtitle: "mit scharfer Tomatensauce und Knoblauch", price: "9,90 €" },
      { id: 47, name: "Penne Pollo", subtitle: "mit Hühnerbruststreifen und Oberssauce", price: "11,50 €" },
      { id: 48, name: "Pasta Quattro Formaggi", subtitle: "mit vier verschiedenen Käsesorten", price: "11,50 €" },
      { id: 49, name: "Tortellini Panna", subtitle: "mit Putenschinken und Oberssauce", price: "10,50 €" },
      { id: 50, name: "Spaghetti Aglio e Olio", subtitle: "mit Knoblauch, Olivenöl und Chili", price: "9,50 €" },
      { id: 51, name: "Penne Vegetaria", subtitle: "mit frischem Gemüse und Tomatensauce", price: "10,00 €" },
      { id: 52, name: "Lasagne al Forno", subtitle: "hausgemachte Schichten-Pasta mit Rinderfaschiertem", price: "11,90 €" },
    ],
  },
  {
    id: "pide",
    name: "PIDE",
    items: [
      { id: 53, name: "Pide Sade", subtitle: "mit Käse", price: "7,00 €" },
      { id: 54, name: "Pide Kiymali", subtitle: "mit Rinderfaschiertem", price: "9,50 €" },
      { id: 55, name: "Pide Kusbasi", subtitle: "mit geschnittenem Fleisch und Käse", price: "10,50 €" },
      { id: 56, name: "Pide Sucuklu", subtitle: "mit türkischer Knoblauchwurst und Käse", price: "9,50 €" },
      { id: 57, name: "Pide Peynirli", subtitle: "mit Schafskäse und Petersilie", price: "8,50 €" },
      { id: 58, name: "Pide Yumurtali", subtitle: "mit Ei und Käse", price: "9,00 €" },
      { id: 59, name: "Pide Tavuklu", subtitle: "mit Hühnerfleisch und Käse", price: "10,00 €" },
      { id: 60, name: "Pide Karisik", subtitle: "gemischte Pide mit Hackfleisch, Sucuk und Käse", price: "11,50 €" },
      { id: 61, name: "Pide Vegi", subtitle: "mit frischem Gemüse und Käse", price: "8,50 €" },
      { id: 62, name: "Pide Ispanakli", subtitle: "mit Blattspinat und Käse", price: "9,00 €" },
      { id: 63, name: "Lahmacun", subtitle: "türkische Pizza mit Hackfleisch", price: "6,00 €" },
      { id: 64, name: "Lahmacun mit Salat", price: "7,00 €" },
      { id: 65, name: "Lahmacun mit Kebapfleisch", price: "8,50 €" },
    ],
  },
  {
    id: "pizza",
    name: "PIZZA",
    items: [
      { id: 66, name: "Pizza Margherita", subtitle: "Tomatensauce, Käse", price: "7,50 €" },
      { id: 67, name: "Pizza Salami", subtitle: "Putensalami, Tomatensauce, Käse", price: "9,00 €" },
      { id: 68, name: "Pizza Cardinale", subtitle: "Putenschinken, Tomatensauce, Käse", price: "9,00 €" },
      { id: 69, name: "Pizza Tonno", subtitle: "Thunfisch, Zwiebeln, Käse", price: "9,50 €" },
      { id: 70, name: "Pizza Funghi", subtitle: "Champignons, Tomatensauce, Käse", price: "8,50 €" },
      { id: 71, name: "Pizza Hawaii", subtitle: "Putenschinken, Ananas, Käse", price: "9,50 €" },
      { id: 72, name: "Pizza Diavolo", subtitle: "Putensalami, Pfefferoni (scharf), Käse", price: "10,00 €" },
      { id: 73, name: "Pizza Quattro Formaggi", subtitle: "vier Käsesorten", price: "10,00 €" },
      { id: 74, name: "Pizza Vegetaria", subtitle: "frisches Gemüse, Mais, Oliven", price: "9,50 €" },
      { id: 75, name: "Pizza Kebap", subtitle: "Kebapfleisch, Zwiebeln, Knoblauchsauce", price: "10,50 €" },
      { id: 76, name: "Pizza Sucuk", subtitle: "türkische Knoblauchwurst, Oliven", price: "9,50 €" },
      { id: 77, name: "Pizza Spinaci", subtitle: "Spinat, Schafskäse, Knoblauch", price: "9,00 €" },
      { id: 78, name: "Pizza Calzone", subtitle: "gefüllte Pizza mit Schinken, Champignons", price: "10,00 €" },
      { id: 79, name: "Pizza Ikram Hauspizza", subtitle: "Spezialität des Hauses mit Mix-Belag", price: "11,50 €" },
      { id: 80, name: "Pizza Capricciosa", subtitle: "Putenschinken, Champignons, Artischocken", price: "10,00 €" },
      { id: 81, name: "Pizza Frutti di Mare", subtitle: "Meeresfrüchte, Knoblauch", price: "11,00 €" },
      { id: 82, name: "Pizza Chicken", subtitle: "Hühnerfleisch, Mais, Paprika", price: "10,00 €" },
      { id: 83, name: "Pizza Mozzarella", subtitle: "frische Tomaten, Mozzarella, Basilikum", price: "9,00 €" },
      { id: 84, name: "Pizza Mafiosi", subtitle: "Putensalami, Schinken, scharfe Pfefferoni", price: "10,50 €" },
      { id: 85, name: "Pizza Rusticana", subtitle: "Putenschinken, Champignons, Ei", price: "10,00 €" },
      { id: 86, name: "Pizza Mix", subtitle: "Zutaten nach Wahl", price: "11,00 €" },
      { id: 87, name: "Pizza Provenciale", subtitle: "Putenschinken, Speck, Mais, Pfefferoni", price: "10,00 €" },
      { id: 88, name: "Pizza Quattro Stagioni", subtitle: "Putenschinken, Salami, Champignons", price: "10,00 €" },
    ],
  },
  {
    id: "cig-koefte",
    name: "ÇİĞ KÖFTE",
    items: [
      { id: 89, name: "Dürüm", price: "6,50 €" },
      { id: 90, name: "Sushi", price: "8,50 €" },
      { id: 91, name: "250 g", price: "8,50 €" },
      { id: 92, name: "500 g", price: "16,00 €" },
      { id: 93, name: "1 kg", price: "20,00 €" },
    ],
  },
  {
    id: "nachspeisen",
    name: "NACHSPEISEN",
    items: [
      { id: 94, name: "Sütlaç", subtitle: "Milchreis", price: "5,50 €" },
      { id: 95, name: "Kuchen", subtitle: "Stück Kuchen, verschiedene Sorten", price: "5,50 €" },
      { id: 96, name: "Künefe", subtitle: "mit Eis", price: "8,50 €" },
      { id: 97, name: "Baklava", subtitle: "1 Stück", price: "5,00 €" },
      { id: 98, name: "Baklava", subtitle: "1 kg, mit Walnüssen", price: "21,90 €" },
      { id: 99, name: "Baklava", subtitle: "1 kg, mit Pistazien", price: "27,90 €" },
      { id: 100, name: "Baklava", subtitle: "1 kg, Mix aus Pistazien und Walnüssen", price: "25,90 €" },
    ],
  },
  {
    id: "getraenke",
    name: "GETRÄNKE",
    items: [
      { id: 101, name: "Doseng Getränke", subtitle: "0,33 l", price: "2,50 €" },
      { id: 102, name: "PET Flaschen", subtitle: "0,50 l", price: "2,80 €" },
      { id: 103, name: "Mineralwasser", subtitle: "0,50 l", price: "2,00 €" },
      { id: 104, name: "Red Bull", subtitle: "0,25 l", price: "3,00 €" },
      { id: 105, name: "Red Bull", subtitle: "0,25 l Flasche", price: "3,50 €" },
      { id: 106, name: "Ayran", subtitle: "0,25 l", price: "1,50 €" },
      { id: 107, name: "Wasser", subtitle: "0,50 l", price: "1,50 €" },
    ],
  },
  {
    id: "extra",
    name: "EXTRA",
    footerNote: "Hinweis: Wir verwenden ausschließlich Putenschinken, Putensalami und Rinderspeck.",
    items: [
      { id: "E1", name: "Extra Zutaten", price: "+1,00 €" },
      { id: "E2", name: "Extra Fleisch", subtitle: "Kebapfleisch, Meeresfrüchte, Salami usw.", price: "+2,00 €" },
    ],
  },
  {
    id: "baeckerei",
    name: "UNSERE BÄCKEREI IM HAUS",
    items: [
      { id: "B1", name: "Pide", subtitle: "Fladenbrot", price: "2,00 €" },
      { id: "B2", name: "Somun", subtitle: "türkisches Brot", price: "2,50 €" },
      { id: "B3", name: "Blumenbrot", price: "2,50 €" },
      { id: "B4", name: "Balkankbrot", price: "3,00 €" },
      { id: "B5", name: "Simit", subtitle: "Sesamring", price: "1,50 €" },
      { id: "B6", name: "Poğaça", subtitle: "Pogatschen", price: "1,50 €" },
      { id: "B7", name: "Açma", subtitle: "Butterkringel", price: "1,50 €" },
      { id: "B8", name: "Börek", subtitle: "Portion", price: "5,00 €" },
      { id: "B9", name: "Kl. Pide", subtitle: "verschiedene Sorten", price: "2,50 €" },
      { id: "B10", name: "Baklava", subtitle: "3 Stück", price: "5,00 €" },
    ],
  },
];

function RedBrushstrokeTitle({ title }: { title: string }) {
  const titleId = useId();

  return (
    <div className="relative inline-flex items-center justify-center my-3 py-2 px-6 sm:px-8 group">
      {/* Dynamic Red Brushstroke SVG Background */}
      <svg
        className="absolute inset-0 w-full h-full text-red-700 pointer-events-none drop-shadow-[0_4px_16px_rgba(185,28,28,0.7)] transition-transform duration-300 group-hover:scale-105"
        viewBox="0 0 340 68"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={titleId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#991b1b" />
            <stop offset="50%" stopColor="#dc2626" />
            <stop offset="100%" stopColor="#7f1d1d" />
          </linearGradient>
        </defs>
        <path
          d="M6,20 C45,6 95,12 170,8 C245,4 290,12 332,18 C338,36 328,54 318,58 C265,63 190,58 140,61 C75,64 30,57 8,52 C2,36 10,26 6,20 Z"
          fill={`url(#${titleId})`}
        />
        <path
          d="M16,24 C70,14 130,18 195,15 C260,12 295,20 314,24 C320,40 308,50 300,53 C245,56 185,53 130,55 C70,57 35,52 18,46 Z"
          fill="#b91c1c"
          opacity="0.8"
        />
      </svg>
      {/* Title Content with Gold Accents */}
      <div className="relative z-10 flex items-center gap-2.5 sm:gap-3">
        <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]" />
        <h3 className="font-[family-name:var(--font-heading)] text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-widest text-amber-100 drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)]">
          {title}
        </h3>
        <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]" />
      </div>
    </div>
  );
}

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
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedItem, setSelectedItem] = useState<{
    item: MenuItem;
    categoryName: string;
    extraNote?: string;
    timeNote?: string;
  } | null>(null);

  // Filter categories based on selection and search query
  const filteredCategories = MENU_DATA.map((cat) => {
    if (activeCategory !== "all" && cat.id !== activeCategory) {
      return null;
    }
    if (!searchQuery.trim()) {
      return cat;
    }
    const q = searchQuery.toLowerCase().trim();
    const matchesItems = cat.items.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(q)) ||
        String(item.id) === q
    );
    if (matchesItems.length > 0 || cat.name.toLowerCase().includes(q)) {
      return {
        ...cat,
        items: matchesItems.length > 0 ? matchesItems : cat.items,
      };
    }
    return null;
  }).filter((cat): cat is MenuCategory => cat !== null);

  return (
    <section
      id="speisekarte"
      aria-label={ariaLabel ?? title}
      className={cn(
        "relative z-10 text-foreground bg-[#09090b] pt-12 pb-24 border-t border-amber-500/20",
        className
      )}
    >
      {/* Background ambient lighting */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-black to-black opacity-80" />

      <div className="relative z-10 mx-auto w-[var(--container)]">
        {/* Main Title Section */}
        <div className="text-center flex flex-col items-center">
          <EraTitle text={title} script={script} rule className="max-w-[4.05em]" />
          <p className="mt-4 max-w-xl text-amber-200/80 text-sm sm:text-base font-sans leading-relaxed">
            Tippen Sie auf ein Gericht für Details & Inhaltsstoffe.
          </p>
        </div>

        {/* Search Bar & Category Navigation */}
        <div className="mt-8 space-y-6">
          {/* Search Input */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400/70" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Gericht oder Nummer suchen..."
              className="w-full bg-[#141419] border border-amber-500/30 rounded-full py-2.5 pl-11 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-1 no-scrollbar justify-start md:justify-center px-1">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-medium tracking-wide uppercase transition-all duration-200 border",
                activeCategory === "all"
                  ? "bg-gradient-to-r from-amber-500 to-amber-600 text-black border-amber-400 font-bold shadow-[0_0_15px_rgba(245,158,11,0.3)]"
                  : "bg-[#141419] text-amber-100/80 border-amber-500/20 hover:border-amber-500/50 hover:bg-[#1c1c24]"
              )}
            >
              Alle ({MENU_DATA.reduce((acc, c) => acc + c.items.length, 0)})
            </button>
            {MENU_DATA.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-medium tracking-wide uppercase transition-all duration-200 border flex items-center gap-1.5",
                  activeCategory === cat.id
                    ? "bg-gradient-to-r from-amber-500 to-amber-600 text-black border-amber-400 font-bold shadow-[0_0_15px_rgba(245,158,11,0.3)]"
                    : "bg-[#141419] text-amber-100/80 border-amber-500/20 hover:border-amber-500/50 hover:bg-[#1c1c24]"
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Categories List */}
        <div className="mt-12 space-y-16">
          {filteredCategories.length === 0 ? (
            <div className="text-center py-16 bg-[#121216] rounded-2xl border border-amber-500/20">
              <Utensils className="w-12 h-12 text-amber-400/50 mx-auto mb-3" />
              <p className="text-amber-200 font-medium">Keine Gerichte für Ihre Suche gefunden.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("all");
                }}
                className="mt-4 btn-secondary text-xs"
              >
                Filter zurücksetzen
              </button>
            </div>
          ) : (
            filteredCategories.map((cat) => (
              <div key={cat.id} className="scroll-mt-24" id={`cat-${cat.id}`}>
                {/* Category Header with Red Brushstroke Title */}
                <div className="mb-6 flex flex-col items-center sm:flex-row sm:items-baseline justify-between border-b border-amber-500/20 pb-4 gap-3">
                  <RedBrushstrokeTitle title={cat.name} />

                  <div className="flex flex-wrap items-center gap-2">
                    {cat.timeNote && (
                      <span className="text-xs font-semibold uppercase tracking-wider text-amber-300 border border-amber-500/30 bg-amber-500/10 px-3 py-1 rounded-full flex items-center gap-1">
                        ⏰ {cat.timeNote}
                      </span>
                    )}
                    {cat.extraNote && (
                      <span className="text-xs font-semibold uppercase tracking-wider text-amber-300 border border-amber-500/30 bg-amber-500/10 px-3 py-1 rounded-full flex items-center gap-1">
                        💡 {cat.extraNote}
                      </span>
                    )}
                  </div>
                </div>

                {/* Items Grid */}
                <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
                  {cat.items.map((item) => (
                    <motion.div
                      key={String(item.id) + item.name}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-20px" }}
                      transition={{ duration: 0.3 }}
                      onClick={() =>
                        setSelectedItem({
                          item,
                          categoryName: cat.name,
                          extraNote: cat.extraNote,
                          timeNote: cat.timeNote,
                        })
                      }
                      className="group cursor-pointer relative flex flex-col justify-between rounded-xl bg-[#121216] p-4 sm:p-5 border border-amber-500/20 hover:border-amber-400/60 hover:bg-[#18181f] transition-all duration-200 shadow-md hover:shadow-[0_0_20px_rgba(212,175,55,0.15)]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          {/* Item number badge */}
                          <span className="flex h-7 min-w-7 px-1.5 shrink-0 items-center justify-center rounded-md border border-amber-500/30 bg-amber-500/10 font-mono text-xs font-bold text-amber-400 group-hover:bg-amber-500 group-hover:text-black transition-colors">
                            {item.id}
                          </span>
                          <div>
                            <h4 className="font-[family-name:var(--font-heading)] text-base sm:text-lg font-bold uppercase tracking-wide text-foreground group-hover:text-amber-300 transition-colors">
                              {item.name}
                            </h4>
                            {item.subtitle && (
                              <p className="mt-1 text-xs sm:text-sm text-amber-100/70 font-sans leading-relaxed italic">
                                {item.subtitle}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="shrink-0 text-right flex flex-col items-end">
                          <span className="font-[family-name:var(--font-heading)] text-lg sm:text-xl font-bold text-amber-400 tracking-tight">
                            {item.price}
                          </span>
                          <span className="text-[10px] text-amber-400/60 uppercase tracking-wider group-hover:text-amber-300 transition-colors flex items-center gap-0.5 mt-1">
                            Details <Sparkles className="w-2.5 h-2.5" />
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Footer note for category if present */}
                {cat.footerNote && (
                  <div className="mt-4 p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs sm:text-sm font-medium">
                    📌 {cat.footerNote}
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Global info footer */}
        <div className="mt-20 text-center bg-[#121216] p-8 rounded-2xl border border-amber-500/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl" />
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-amber-100/80 leading-relaxed font-sans">
            Alle Speisen werden stets frisch und sorgfältig für Sie zubereitet. Wir verwenden ausschließlich Putenschinken, Putensalami und Rinderspeck.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a href="tel:06604310222" className="btn-primary flex items-center gap-2">
              <Phone className="w-4 h-4" /> Telefonisch Bestellen (0660 4310222)
            </a>
            <a href="#contact-plum-form" className="btn-secondary flex items-center gap-2">
              <CalendarCheck className="w-4 h-4" /> Tisch reservieren
            </a>
          </div>
        </div>
      </div>

      {/* Interactive Item Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.35 }}
              className="relative w-full max-w-lg bg-[#141419] border border-amber-500/50 rounded-2xl p-6 sm:p-8 shadow-[0_0_50px_rgba(212,175,55,0.25)] text-foreground z-10 my-auto"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-amber-500/10 text-amber-300 hover:bg-amber-500 hover:text-black transition-colors"
                aria-label="Schließen"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Category & Item Number Header */}
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold tracking-wider uppercase">
                  {selectedItem.categoryName}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-red-950/80 border border-red-500/40 text-red-300 text-xs font-mono font-bold">
                  N° {selectedItem.item.id}
                </span>
              </div>

              {/* Dish Name */}
              <h3 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold uppercase text-amber-100 tracking-wide">
                {selectedItem.item.name}
              </h3>

              {/* Ingredients / Description */}
              <div className="mt-4 p-4 rounded-xl bg-[#09090b] border border-amber-500/20">
                <h4 className="text-xs uppercase tracking-wider font-semibold text-amber-400 mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Zutaten &amp; Beschreibung
                </h4>
                <p className="text-sm text-amber-100/90 leading-relaxed font-sans">
                  {selectedItem.item.subtitle
                    ? selectedItem.item.subtitle
                    : "Frisch und sorgfältig nach traditioneller Rezeptur des Ikram Restaurants zubereitet."}
                </p>
                {selectedItem.timeNote && (
                  <p className="mt-2 text-xs text-amber-400/80 italic">
                    ⏰ Bestellzeiten: {selectedItem.timeNote}
                  </p>
                )}
                {selectedItem.extraNote && (
                  <p className="mt-2 text-xs text-amber-400/80 italic">
                    💡 Hinweis: {selectedItem.extraNote}
                  </p>
                )}
              </div>

              {/* Price & Action */}
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-amber-500/20 pt-4">
                <div>
                  <span className="block text-xs uppercase text-amber-400/70 tracking-wider">Preis</span>
                  <span className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-amber-400">
                    {selectedItem.item.price}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href="tel:06604310222"
                    className="btn-primary py-2.5 px-4 text-xs sm:text-sm flex items-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5" /> Anrufen
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="btn-secondary py-2.5 px-4 text-xs sm:text-sm"
                  >
                    Schließen
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
