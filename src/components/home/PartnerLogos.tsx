import { Factory, Zap, ShieldCheck, Hexagon, Anchor, Cpu } from 'lucide-react';

export function PartnerLogos() {
  const partners = [
    { name: "EnergiTech", icon: Zap, color: "text-blue-500" },
    { name: "Manufaktura", icon: Factory, color: "text-slate-700" },
    { name: "SafeBuild", icon: ShieldCheck, color: "text-emerald-500" },
    { name: "PolymerInd", icon: Hexagon, color: "text-orange-500" },
    { name: "MarineParts", icon: Anchor, color: "text-blue-800" },
    { name: "AutoTech", icon: Cpu, color: "text-indigo-500" },
  ];

  return (
    <section className="py-12 bg-white border-t border-border overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <p className="text-center text-sm font-semibold text-text-secondary uppercase tracking-widest mb-10">
          Dipercaya oleh Perusahaan Terkemuka
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
          {partners.map((partner, index) => {
            const Icon = partner.icon;
            return (
              <div key={index} className="flex items-center justify-center group cursor-default">
                <div className="flex items-center gap-2 transition-transform duration-300 group-hover:scale-110">
                  <Icon className={`w-8 h-8 ${partner.color}`} strokeWidth={2.5} />
                  <span className="font-heading font-black text-xl tracking-tight text-gray-800">
                    {partner.name}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
