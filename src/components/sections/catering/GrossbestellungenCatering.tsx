import { motion } from "motion/react";
import { Phone, Users, CheckCircle2, UtensilsCrossed, PackageCheck } from "lucide-react";

type GrossbestellungenCateringProps = {
  phone?: string;
  className?: string;
};

export default function GrossbestellungenCatering({
  phone = "0660 188 1440",
  className,
}: GrossbestellungenCateringProps) {
  const cleanPhone = phone.replace(/[^\d+]/g, "");

  const cateringItems = [
    {
      title: "Pide mit Faschiertem",
      minQuantity: "ab 50 Stück",
      description: "Saftig gewürztes Rinderhackfleisch auf traditionellem Teigschiffchen frisch aus dem Steinofen.",
      icon: "🍕",
    },
    {
      title: "Pide mit Käse",
      minQuantity: "ab 50 Stück",
      description: "Knuspriges Holzofen-Teigschiffchen reich belegt mit schmelzendem Gouda und Schafskäse.",
      icon: "🧀",
    },
    {
      title: "Lahmacun",
      minQuantity: "ab 20 Stück",
      description: "Hauchdünne türkische Pizza mit feingewürztem Hackfleischbelag, ideal für Feiern & Catering.",
      icon: "🌯",
    },
  ];

  return (
    <section
      id="catering"
      aria-label="Großbestellungen & Catering"
      className={`relative z-10 bg-background py-[var(--section-space)] text-foreground border-t border-border/40 ${className || ""}`}
    >
      <div className="relative z-10 mx-auto w-[var(--container)] px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)]">
            <Users className="w-4 h-4" /> Catering &amp; Events
          </div>
          <h2 className="[font-family:var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-normal uppercase tracking-tight text-foreground">
            Großbestellungen &amp; Catering
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Planen Sie ein Event, eine Firmenfeier oder eine Familienfeier in Perg und Umgebung? 
            Wir liefern frisch gebackene Pide &amp; Lahmacun in großen Mengen pünktlich und heiß zu Ihrem Anlass.
          </p>
        </div>

        {/* Minimum Order Items Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {cateringItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative rounded-xl bg-card p-6 sm:p-8 border border-border hover:border-primary/50 transition-all duration-300 shadow-lg group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl" role="img" aria-label={item.title}>
                    {item.icon}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/15 border border-primary/40 text-primary font-semibold text-xs uppercase tracking-wider">
                    <PackageCheck className="w-3.5 h-3.5" />
                    {item.minQuantity}
                  </span>
                </div>
                <h3 className="[font-family:var(--font-heading)] text-xl sm:text-2xl font-medium uppercase text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="mt-3 text-muted-foreground text-xs sm:text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-border/50 flex items-center text-xs text-primary font-medium gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                Steinofenfrische Zubereitung für Großmengen
              </div>
            </motion.div>
          ))}
        </div>

        {/* Phone CTA Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-12 rounded-xl bg-secondary p-6 sm:p-10 border border-border shadow-xl relative overflow-hidden text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl relative z-10">
            <span className="text-primary font-medium text-xs uppercase tracking-[var(--label-tracking)] flex items-center justify-center sm:justify-start gap-2">
              <UtensilsCrossed className="w-4 h-4" /> Direktkontakt für Großbestellungen
            </span>
            <h3 className="[font-family:var(--font-heading)] text-xl sm:text-2xl md:text-3xl font-normal text-foreground uppercase tracking-wide">
              Möchten Sie eine Großbestellung aufgeben?
            </h3>
            <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
              Für ein individuelles Angebot oder zur Terminabsprache erreichen Sie unseren Großbestellungs-Service direkt unter 
              <strong className="text-primary font-semibold ml-1">{phone}</strong>.
            </p>
          </div>

          <div className="shrink-0 relative z-10 w-full sm:w-auto">
            <a
              href={`tel:${cleanPhone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm sm:text-base hover:opacity-90 transition-all shadow-md"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>Großbestellung telefonisch anfragen ({phone})</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
