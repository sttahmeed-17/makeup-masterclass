import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { BookingForm } from '@/components/booking-form'

export default function BookingPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="space-y-8">
            {/* Header */}
            <div className="text-center space-y-4">
              <h1 className="font-serif text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Secure Your Seat
              </h1>
              <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
                Complete the booking process in just 5 simple steps
              </p>
            </div>

            {/* Booking Form */}
            <BookingForm />
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
