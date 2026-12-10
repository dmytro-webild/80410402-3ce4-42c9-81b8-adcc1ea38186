import { motion } from "motion/react";
import { Flame, Sparkles } from "lucide-react";
import Media from "@/components/kit/Media";

type GrillHighlightBannerProps = {
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
};

export default function GrillHighlightBanner({
  imageSrc = "https://img.b2bpic.net/free-photo/delicious-meat-shish-kebabs-served-table_23-2147852337.jpg",
  imageAlt = "Saftige Grillgerichte frisch vom Holzkohlegrill",
  className,
}: GrillHighlightBannerProps) {
  return (
    <section
      aria-label="Täglich frisch vom Grill"
      className={`relative z-10 py-6 sm:py-8 ${className || ""}`}
    >
      <div className="mx-auto w-[var(--container)]">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-xl bg-secondary border border-border p-6 sm:p-8 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8 group"
        >
          {/* Left Text Content */}
          <div className="relative z-10 flex-1 space-y-4 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary font-semibold text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">
              <Flame className="w-4 h-4 text-primary" />
              <span>Holzkohlegrill Spezialität</span>
            </div>

            <h3 className="[font-family:var(--font-heading)] text-2xl sm:text-3xl md:text-4xl font-normal text-foreground uppercase tracking-wide leading-snug">
              Täglich frisch vom Grill – genießen Sie unsere köstlichen Grillgerichte jeden Tag!
            </h3>

            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-2xl">
              Von zarten Lammspießen, Adana Kebab und Cevapcici bis hin zu saftigem Hühner- &amp; Kalbfleisch: 
              Unsere Grillmeister bereiten jedes Gericht auf echter Holzkohle frisch für Sie zu.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs sm:text-sm font-medium text-primary">
              <span className="flex items-center gap-1.5 bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
                <Sparkles className="w-4 h-4 text-primary" /> 100% Halal Fleisch
              </span>
              <span className="flex items-center gap-1.5 bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
                <Flame className="w-4 h-4 text-primary" /> Echte Holzkohle
              </span>
              <span className="flex items-center gap-1.5 bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
                ✨ Täglich Ohne Ruhetag
              </span>
            </div>
          </div>

          {/* Right Image Feature */}
          <div className="relative z-10 shrink-0 w-full lg:w-80 sm:w-96 h-56 sm:h-64 rounded-xl overflow-hidden border border-border shadow-lg group-hover:border-primary/50 transition-colors">
            <Media
              src={imageSrc}
              alt={imageAlt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
              <span className="text-foreground font-medium text-xs sm:text-sm flex items-center gap-1.5 drop-shadow">
                <Flame className="w-4 h-4 text-primary" /> Echte Grillaromen in Perg
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
