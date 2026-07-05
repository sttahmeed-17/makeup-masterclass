import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { ScheduleFilter } from '@/components/schedule-filter'
import { ClassCard } from '@/components/class-card'

const mockClasses = [
  {
    id: '1',
    title: 'Bridal Makeup Masterclass',
    date: 'Dec 15, 2024',
    time: '10:00 AM',
    level: 'Beginner' as const,
    location: 'Dhaka Studio',
    price: 5000,
    seatsTotal: 15,
    seatsAvailable: 3,
    mode: 'Offline' as const,
  },
  {
    id: '2',
    title: 'Advanced Eye Makeup Techniques',
    date: 'Dec 18, 2024',
    time: '2:00 PM',
    level: 'Advanced' as const,
    location: 'Online',
    price: 3500,
    seatsTotal: 20,
    seatsAvailable: 8,
    mode: 'Online' as const,
  },
  {
    id: '3',
    title: 'Party Makeup Masterclass',
    date: 'Dec 22, 2024',
    time: '11:00 AM',
    level: 'Beginner' as const,
    location: 'Dhaka Studio',
    price: 4500,
    seatsTotal: 15,
    seatsAvailable: 12,
    mode: 'Offline' as const,
  },
  {
    id: '4',
    title: 'Professional Makeup Artist Certification',
    date: 'Jan 5, 2025',
    time: '9:00 AM',
    level: 'Advanced' as const,
    location: 'Dhaka Studio',
    price: 12000,
    seatsTotal: 10,
    seatsAvailable: 2,
    mode: 'Offline' as const,
  },
  {
    id: '5',
    title: 'Makeup for Beginners',
    date: 'Jan 10, 2025',
    time: '3:00 PM',
    level: 'Beginner' as const,
    location: 'Online',
    price: 2500,
    seatsTotal: 30,
    seatsAvailable: 15,
    mode: 'Online' as const,
  },
  {
    id: '6',
    title: 'Bridal Party Makeup',
    date: 'Jan 15, 2025',
    time: '10:00 AM',
    level: 'Bridal' as const,
    location: 'Dhaka Studio',
    price: 8000,
    seatsTotal: 12,
    seatsAvailable: 4,
    mode: 'Offline' as const,
  },
]

export default function SchedulePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 min-h-[calc(100vh-8rem)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="space-y-8">
            {/* Header */}
            <div className="text-center space-y-4">
              <h1 className="font-serif text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Masterclass Schedule
              </h1>
              <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
                Browse our upcoming luxury beauty masterclasses and book your seat today
              </p>
            </div>

            {/* Filters */}
            <ScheduleFilter />

            {/* Class Cards Grid */}
            <div className="grid gap-6">
              {mockClasses.map((classItem) => (
                <ClassCard key={classItem.id} {...classItem} />
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
