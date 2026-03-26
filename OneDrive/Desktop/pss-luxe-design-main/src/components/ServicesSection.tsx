import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { serviceCategories, type ServiceCategory } from "@/data/servicesCatalog";
import { cn } from "@/lib/utils";

function CategoryBody({ category }: { category: ServiceCategory }) {
  if (category.groups?.length) {
    return (
      <Accordion type="multiple" className="w-full border border-border/40 rounded-lg px-4 glass-strong">
        {category.groups.map((group) => (
          <AccordionItem key={group.title} value={group.title} className="border-border/30">
            <AccordionTrigger className="font-display text-base text-gradient-gold hover:no-underline py-4">
              {group.title}
            </AccordionTrigger>
            <AccordionContent>
              <ul className="grid sm:grid-cols-2 gap-2 pb-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="font-body text-sm text-foreground/80 border border-border/30 rounded-md px-3 py-2.5 bg-background/40"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    );
  }

  const items = category.items ?? [];
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {items.map((item) => (
        <li
          key={item}
          className="font-body text-sm text-foreground/80 border border-border/30 rounded-lg px-4 py-3 bg-background/30 luxury-shadow"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

const ServicesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const defaultTab = serviceCategories[0]?.id ?? "facials-premium";

  return (
    <section id="services" className="py-16 md:py-20 relative">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10 max-w-2xl mx-auto"
        >
          <div className="text-center">
            <span className="font-sans-serif text-xs tracking-[0.3em] uppercase text-primary mb-3 block">What We Offer</span>
            <h2 className="text-4xl md:text-5xl font-display mb-4 text-balance">
              <span className="text-gradient-gold">Our Services</span>
            </h2>
          </div>
          <p className="font-body text-sm text-muted-foreground leading-relaxed text-justify hyphens-auto">
            Browse by category and expand groups where listed. Signature treatments are featured in the hero at the top of the site.
          </p>
          <div className="mt-6 flex justify-center">
            <Link
              to="/academy"
              className="inline-flex rounded-full border border-primary/45 bg-primary/10 px-5 py-2.5 font-sans-serif text-[11px] uppercase tracking-[0.16em] text-primary transition-all duration-300 hover:border-primary/60 hover:bg-primary/16 hover:gold-glow"
            >
              Academy enrollment open
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.6 }}
        >
          <Tabs defaultValue={defaultTab} className="w-full">
            <TabsList
              className={cn(
                "flex h-auto w-full flex-wrap justify-center gap-2 rounded-xl bg-muted/30 p-2 md:p-3",
                "border border-border/40",
              )}
            >
              {serviceCategories.map((cat) => (
                <TabsTrigger
                  key={cat.id}
                  value={cat.id}
                  className={cn(
                    "font-sans-serif text-[10px] sm:text-xs tracking-wider uppercase px-3 py-2.5 rounded-md",
                    "data-[state=active]:bg-primary/15 data-[state=active]:text-primary data-[state=active]:border data-[state=active]:border-primary/35",
                    "text-muted-foreground border border-transparent transition-all duration-300",
                  )}
                >
                  <span className="hidden sm:inline">{cat.title}</span>
                  <span className="sm:hidden">{cat.title.split(" ")[0]}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {serviceCategories.map((cat, i) => (
              <TabsContent key={cat.id} value={cat.id} className="mt-6 focus-visible:outline-none">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.05 * i, duration: 0.4 }}
                >
                  <h3 className="font-display text-xl md:text-2xl text-gradient-gold mb-2 text-balance">{cat.title}</h3>
                  {cat.tagline ? (
                    <p className="mb-3 max-w-2xl font-body text-sm italic text-muted-foreground md:text-base">
                      {cat.tagline}
                    </p>
                  ) : null}
                  {cat.startingFrom != null ? (
                    <p className="mb-4 inline-flex items-center rounded-full border border-primary/35 bg-primary/10 px-4 py-1.5 font-display text-sm text-primary md:text-base">
                      Starting from ₹{cat.startingFrom.toLocaleString("en-IN")} only
                    </p>
                  ) : null}
                  <CategoryBody category={cat} />
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
