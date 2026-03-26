import { motion, useInView } from "framer-motion";
import { useRef, useMemo } from "react";

const awardModules = import.meta.glob<string>("../assets/awards/*.{jpeg,jpg,png,webp}", {
  eager: true,
  import: "default",
});

function awardImageEntries(): { path: string; src: string }[] {
  const paths = Object.keys(awardModules).sort((a, b) =>
    a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }),
  );
  return paths.map((path) => ({ path, src: awardModules[path]! }));
}

const AwardsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const awards = useMemo(() => awardImageEntries(), []);

  if (awards.length === 0) return null;

  return (
    <section id="awards" className="relative overflow-hidden py-16 md:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(43_76%_52%/_0.06),transparent_55%)]" />
      <div className="container relative mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-10 max-w-2xl text-center md:mb-12"
        >
          <span className="mb-3 block font-sans-serif text-xs uppercase tracking-[0.28em] text-primary">
            Recognition
          </span>
          <h2 className="font-display text-3xl leading-tight text-balance md:text-4xl lg:text-5xl">
            <span className="text-gradient-gold">Awards</span>{" "}
            <span className="text-foreground">&amp; honours</span>
          </h2>
          <p className="mt-4 font-body text-sm text-muted-foreground md:text-base">
            Celebrating milestones and recognition earned by <span className="text-foreground/90">Srimathi N</span>,
            our founder, through dedication to the craft of beauty and artistry.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {awards.map(({ path, src }, i) => (
            <motion.div
              key={path}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: Math.min(i * 0.06, 0.48) }}
              className="group overflow-hidden rounded-xl border border-border/35 bg-muted/10 luxury-shadow"
            >
              <div className="aspect-[4/5] overflow-hidden bg-background/40 sm:aspect-square">
                <img
                  src={src}
                  alt={`Award and recognition ${i + 1}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  loading="lazy"
                  width={600}
                  height={600}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AwardsSection;
