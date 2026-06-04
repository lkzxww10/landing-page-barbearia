'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Ricardo Silva',
    role: 'Empresário',
    content: 'Melhor barbearia que já frequentei. Ambiente impecável, profissionais qualificados e atendimento de primeira. Virei cliente fiel!',
    rating: 5,
  },
  {
    name: 'Lucas Mendes',
    role: 'Advogado',
    content: 'O degradê ficou perfeito! Os barbeiros realmente entendem do que fazem. O ambiente é super agradável e relaxante.',
    rating: 5,
  },
  {
    name: 'Fernando Costa',
    role: 'Médico',
    content: 'Pontualidade e qualidade excepcionais. Sempre saio satisfeito com o resultado. Recomendo para todos os amigos.',
    rating: 5,
  },
  {
    name: 'Bruno Oliveira',
    role: 'Engenheiro',
    content: 'Atendimento personalizado que faz toda a diferença. Eles realmente se importam em entender o que você quer.',
    rating: 5,
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="depoimentos" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 md:mb-16">
          <span className="text-primary text-xs md:text-sm tracking-[0.2em] md:tracking-[0.3em] uppercase mb-3 md:mb-4 block">
            Depoimentos
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 md:mb-6 text-balance">
            O Que Dizem Nossos Clientes
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Main Testimonial */}
          <div className="relative bg-card border border-border p-6 md:p-8 lg:p-12">
            <Quote className="w-8 h-8 md:w-12 md:h-12 text-primary/20 absolute top-4 left-4 md:top-6 md:left-6" />
            
            <div className="relative z-10 pt-6 md:pt-0">
              <div className="flex gap-1 mb-4 md:mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 md:w-5 md:h-5 fill-primary text-primary" />
                ))}
              </div>
              
              <p className="text-foreground text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed mb-6 md:mb-8 font-light">
                &quot;{testimonials[currentIndex].content}&quot;
              </p>
              
              <div>
                <p className="font-semibold text-foreground text-base md:text-lg">
                  {testimonials[currentIndex].name}
                </p>
                <p className="text-muted-foreground text-sm md:text-base">
                  {testimonials[currentIndex].role}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6 md:mt-8">
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex ? 'bg-primary w-6 md:w-8' : 'bg-border w-2 hover:bg-muted-foreground'
                  }`}
                  aria-label={`Ir para depoimento ${index + 1}`}
                />
              ))}
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={prevTestimonial}
                className="w-10 h-10 md:w-12 md:h-12 border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                aria-label="Depoimento anterior"
              >
                <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
              </button>
              <button
                onClick={nextTestimonial}
                className="w-10 h-10 md:w-12 md:h-12 border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                aria-label="Próximo depoimento"
              >
                <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
