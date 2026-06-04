'use client'

import { Scissors, CircleDot, Sparkles, Baby } from 'lucide-react'

const services = [
  {
    icon: Scissors,
    title: 'Corte Masculino',
    description: 'Cortes clássicos e modernos executados com precisão por nossos especialistas.',
    price: 'R$ 50',
  },
  {
    icon: CircleDot,
    title: 'Barba',
    description: 'Modelagem e aparação de barba com toalha quente e produtos premium.',
    price: 'R$ 40',
  },
  {
    icon: Sparkles,
    title: 'Degradê',
    description: 'Técnica de degradê perfeito que garante um visual impecável e moderno.',
    price: 'R$ 60',
  },
  {
    icon: Sparkles,
    title: 'Sobrancelha',
    description: 'Design de sobrancelha masculina para um olhar mais definido.',
    price: 'R$ 20',
  },
  {
    icon: Baby,
    title: 'Corte Infantil',
    description: 'Cortes para os pequenos com paciência e carinho em ambiente acolhedor.',
    price: 'R$ 40',
  },
]

export function Services() {
  return (
    <section id="servicos" className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 md:mb-16">
          <span className="text-primary text-xs md:text-sm tracking-[0.2em] md:tracking-[0.3em] uppercase mb-3 md:mb-4 block">
            Nossos Serviços
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 md:mb-6 text-balance">
            Excelência em Cada Detalhe
          </h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto leading-relaxed px-2">
            Oferecemos uma gama completa de serviços de barbearia para você sair 
            sempre com o visual impecável.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card border border-border p-5 md:p-8 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 md:w-14 md:h-14 bg-primary/10 flex items-center justify-center mb-4 md:mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-6 h-6 md:w-7 md:h-7 text-primary" />
              </div>
              
              <h3 className="font-serif text-xl md:text-2xl font-semibold text-foreground mb-2 md:mb-3">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground text-sm md:text-base mb-4 md:mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <div className="flex items-center justify-between pt-3 md:pt-4 border-t border-border">
                <span className="text-primary font-semibold text-base md:text-lg">
                  {service.price}
                </span>
                <span className="text-muted-foreground text-xs md:text-sm">
                  A partir de
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
