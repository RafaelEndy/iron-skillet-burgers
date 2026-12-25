import { motion } from 'motion/react';
import { Droplets, Flame, ShoppingBag, UtensilsCrossed } from 'lucide-react';
import type { Language } from '../data/menuData';

const PILLARS: Record<
  Language,
  Array<{ icon: typeof Flame; title: string; description: string }>
> = {
  en: [
    {
      icon: Flame,
      title: 'Fresh Never Frozen Beef',
      description: '100% Certified Angus smashed to order on 450°F iron.',
    },
    {
      icon: UtensilsCrossed,
      title: 'Hand-Cut Fries',
      description: 'Idaho Russets cut daily, double-fried golden & sea-salted.',
    },
    {
      icon: Droplets,
      title: 'House-Made Sauces',
      description: 'Signature skillet sauce, smoky BBQ & jalapeño ranch.',
    },
    {
      icon: ShoppingBag,
      title: 'Fast Pickup & Delivery',
      description: 'Hot counter pickup in 10 mins or DoorDash & UberEats.',
    },
  ],
  es: [
    {
      icon: Flame,
      title: 'Carne Fresca Nunca Congelada',
      description: '100% Certified Angus sellada al momento a 450°F.',
    },
    {
      icon: UtensilsCrossed,
      title: 'Papas Cortadas a Mano',
      description: 'Papas Russet cortadas cada día, doradas y con sal de mar.',
    },
    {
      icon: Droplets,
      title: 'Salsas Hechas en Casa',
      description: 'Salsa skillet especial, BBQ ahumada y ranch de jalapeño.',
    },
    {
      icon: ShoppingBag,
      title: 'Recolección y Envío Rápido',
      description: 'Recoge en mostrador en 10 min o por DoorDash y UberEats.',
    },
  ],
};

export function PillarsStrip({ language }: { language: Language }) {
  const pillars = PILLARS[language];

  return (
    <section
      aria-label={language === 'es' ? 'Por qué Iron Skillet Burgers' : 'Why Iron Skillet Burgers'}
      className="bg-[#141414] border-y border-white/10 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.28,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex items-start gap-3.5"
              >
                <div className="w-11 h-11 rounded-lg border border-[#F5B81D]/40 bg-[#F5B81D]/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#F5B81D]" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-base sm:text-lg font-bold uppercase tracking-wide text-white leading-tight">
                    {pillar.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-400 mt-1 leading-snug">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
