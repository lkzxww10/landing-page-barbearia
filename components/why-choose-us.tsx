import { Award, Clock, Users, Shield } from 'lucide-react'

const reasons = [
  {
    icon: Award,
    title: 'Profissionais Qualificados',
    description: 'Nossa equipe é formada por barbeiros experientes e constantemente atualizados com as últimas tendências.',
  },
  {
    icon: Clock,
    title: 'Pontualidade Garantida',
    description: 'Respeitamos seu tempo. Agendamentos pontuais para você não perder nenhum minuto do seu dia.',
  },
  {
    icon: Users,
    title: 'Atendimento Personalizado',
    description: 'Cada cliente é único. Oferecemos consultoria de estilo para encontrar o corte ideal para você.',
  },
  {
    icon: Shield,
    title: 'Produtos Premium',
    description: 'Utilizamos apenas produtos de alta qualidade para garantir os melhores resultados.',
  },
]

export function WhyChooseUs() {
  return (
    <section id="diferenciais" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-start lg:items-center">
          <div>
            <span className="text-primary text-xs md:text-sm tracking-[0.2em] md:tracking-[0.3em] uppercase mb-3 md:mb-4 block">
              Por Que Nos Escolher
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 md:mb-6 text-balance">
              A Experiência{' '}
              <span className="text-primary">Prime</span>
            </h2>
            <p className="text-muted-foreground text-sm md:text-base lg:text-lg leading-relaxed mb-6 md:mb-8">
              Na Barbearia Prime, acreditamos que um corte de cabelo vai além da estética. 
              É uma experiência que eleva sua confiança e reflete quem você é.
            </p>
            
            <div className="grid grid-cols-3 gap-4 md:gap-8">
              <div className="text-center">
                <span className="text-primary font-serif text-2xl sm:text-3xl md:text-5xl font-bold block">5+</span>
                <p className="text-muted-foreground text-xs md:text-sm mt-1">Anos de Experiência</p>
              </div>
              <div className="text-center border-x border-border">
                <span className="text-primary font-serif text-2xl sm:text-3xl md:text-5xl font-bold block">3k+</span>
                <p className="text-muted-foreground text-xs md:text-sm mt-1">Clientes Satisfeitos</p>
              </div>
              <div className="text-center">
                <span className="text-primary font-serif text-2xl sm:text-3xl md:text-5xl font-bold block">4.9</span>
                <p className="text-muted-foreground text-xs md:text-sm mt-1">Avaliação Google</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {reasons.map((reason) => (
              <div
                key={reason.title}
                className="bg-card border border-border p-4 md:p-6 hover:border-primary/50 transition-all duration-300"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 flex items-center justify-center mb-3 md:mb-4">
                  <reason.icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground text-sm md:text-base mb-1 md:mb-2">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
