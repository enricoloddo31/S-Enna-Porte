import { Ruler, ShieldCheck, Building2, Headphones } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Ruler,
      title: 'Soluzioni su misura',
      description: 'Ogni installazione viene valutata in base allo spazio, all\'utilizzo e al tipo di struttura.'
    },
    {
      icon: ShieldCheck,
      title: 'Qualità e durata',
      description: 'Prodotti pensati per garantire affidabilità, sicurezza e resa nel tempo.'
    },
    {
      icon: Building2,
      title: 'Civile e industriale',
      description: 'Lavoriamo sia in ambito residenziale sia per attività commerciali e industriali.'
    },
    {
      icon: Headphones,
      title: 'Contatto diretto',
      description: 'Un rapporto semplice, rapido e professionale dalla richiesta fino all\'installazione.'
    }
  ];

  return (
    <section className="py-22 bg-dark-bg text-white">
      <div className="container mx-auto max-w-[1180px] px-4">
        <h2 className="text-center mb-4 text-4xl font-bold text-white">
          Perché scegliere <span className="text-neon-green">S'Enna Porte</span>
        </h2>
        <p className="text-center max-w-[760px] mx-auto mb-12 text-gray-400 text-[17px]">
          Un servizio diretto e concreto, con attenzione al risultato finale e alle esigenze specifiche di ogni cliente.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="border border-white/10 rounded-2xl p-7 text-center bg-dark-card hover:transform hover:-translate-y-1 hover:border-neon-green/50 hover:shadow-[0_0_20px_rgba(57,255,20,0.1)] transition-all"
              >
                <div className="flex justify-center mb-4">
                  <Icon size={40} className="text-neon-green" strokeWidth={1.5} />
                </div>
                <h3 className="mb-3 text-white text-xl font-bold">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
