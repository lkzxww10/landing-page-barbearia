import { MapPin, Clock, Phone } from 'lucide-react'

export function Location() {
  return (
    <section id="localizacao" className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 md:mb-16">
          <span className="text-primary text-xs md:text-sm tracking-[0.2em] md:tracking-[0.3em] uppercase mb-3 md:mb-4 block">
            Localização
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 md:mb-6 text-balance">
            Venha Nos Visitar
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 items-stretch">
          {/* Map */}
          <div className="relative h-64 sm:h-80 lg:h-auto bg-card border border-border overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975!2d-46.6523!3d-23.5505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMzJzAyLjAiUyA0NsKwMzknMDguMyJX!5e0!3m2!1spt-BR!2sbr!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '256px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização da Barbearia Prime"
              className="grayscale"
            />
          </div>

          {/* Info */}
          <div className="bg-card border border-border p-5 md:p-8 lg:p-12 flex flex-col justify-center">
            <div className="space-y-6 md:space-y-8">
              <div className="flex gap-3 md:gap-4">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 md:w-7 md:h-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm md:text-base mb-1 md:mb-2">Endereço</h3>
                  <address className="text-muted-foreground text-sm md:text-base leading-relaxed not-italic">
                    <span className="block">Av. Paulista, 1234 - Sala 101</span>
                    <span className="block">Bela Vista, São Paulo - SP</span>
                    <span className="block">CEP: 01310-100</span>
                  </address>
                </div>
              </div>

              <div className="flex gap-3 md:gap-4">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-primary/10 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 md:w-7 md:h-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm md:text-base mb-1 md:mb-2">Horário de Funcionamento</h3>
                  <div className="text-muted-foreground text-sm md:text-base space-y-1">
                    <p>Segunda a Sexta: 09h às 20h</p>
                    <p>Sábado: 09h às 18h</p>
                    <p>Domingo: Fechado</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 md:gap-4">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 md:w-7 md:h-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm md:text-base mb-1 md:mb-2">Contato</h3>
                  <div className="text-muted-foreground text-sm md:text-base">
                    <span className="block">(11) 99999-9999</span>
                    <span className="block">contato@barbeariaprime.com.br</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
