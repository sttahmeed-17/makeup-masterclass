import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { Star } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Asha Patel',
    role: 'Makeup Artist',
    rating: 5,
    text: 'Sophia\'s masterclass completely transformed my makeup skills. The techniques are professional-grade and easy to follow. Highly recommend!',
    avatar: 'AP',
  },
  {
    id: 2,
    name: 'Noor Khan',
    role: 'Fashion Blogger',
    rating: 5,
    text: 'Best investment in my beauty skills! The bridal makeup masterclass was incredibly detailed and comprehensive. Worth every taka!',
    avatar: 'NK',
  },
  {
    id: 3,
    name: 'Priya Gupta',
    role: 'Aspiring MUA',
    rating: 5,
    text: 'I learned more in 4 hours than I did in months of watching YouTube tutorials. The personalized attention is amazing!',
    avatar: 'PG',
  },
  {
    id: 4,
    name: 'Zara Ahmed',
    role: 'Student',
    rating: 5,
    text: 'The step-by-step approach makes everything so easy to understand. I\'m now confident doing bridal makeup for my friends!',
    avatar: 'ZA',
  },
  {
    id: 5,
    name: 'Mina Roy',
    role: 'Freelance MUA',
    rating: 5,
    text: 'This masterclass gave me the techniques to charge premium rates. My clients love my new skills. Thank you, Sophia!',
    avatar: 'MR',
  },
  {
    id: 6,
    name: 'Saira Ahmed',
    role: 'Salon Owner',
    rating: 5,
    text: 'I sent my team to this masterclass and the improvement in their work is incredible. Best professional development investment!',
    avatar: 'SA',
  },
]

export default function TestimonialsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="space-y-12">
            {/* Header */}
            <div className="text-center space-y-4">
              <h1 className="font-serif text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Student Testimonials
              </h1>
              <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
                Real stories from students who transformed their makeup skills
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { stat: '500+', label: 'Happy Students' },
                { stat: '4.9/5', label: 'Average Rating' },
                { stat: '98%', label: 'Recommend Us' },
                { stat: '8+', label: 'Years Running' },
              ].map((item, idx) => (
                <div key={idx} className="glass p-6 text-center space-y-2">
                  <div className="text-3xl font-bold text-primary">{item.stat}</div>
                  <p className="text-sm text-foreground/70">{item.label}</p>
                </div>
              ))}
            </div>

            {/* Testimonials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="glass p-6 space-y-4 hover:shadow-2xl transition-all">
                  {/* Avatar */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                    <span className="text-white font-bold text-sm">{testimonial.avatar}</span>
                  </div>

                  {/* Rating */}
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-foreground/80 leading-relaxed">"{testimonial.text}"</p>

                  {/* Name and Role */}
                  <div className="pt-4 border-t border-white/10">
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-foreground/60">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Video Testimonials Section */}
            <section className="space-y-8 mt-16">
              <div className="text-center space-y-4">
                <h2 className="font-serif text-4xl font-bold text-foreground">Video Testimonials</h2>
                <p className="text-lg text-foreground/60">See real students sharing their experiences</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map((idx) => (
                  <div key={idx} className="aspect-video rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-white/10 flex items-center justify-center hover:shadow-2xl transition-all group cursor-pointer">
                    <div className="text-center space-y-3">
                      <div className="w-16 h-16 rounded-full bg-primary/30 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                        <span className="text-3xl">▶</span>
                      </div>
                      <p className="text-foreground/70 text-sm">Student Testimonial {idx}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* CTA */}
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-12 text-center space-y-6 mt-16">
              <h2 className="font-serif text-4xl font-bold text-foreground">Join Hundreds of Successful Students</h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                Start your makeup journey today and become part of our thriving community
              </p>
              <a
                href="/schedule"
                className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg hover:shadow-2xl transition-all hover:scale-105"
              >
                View Schedule
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
