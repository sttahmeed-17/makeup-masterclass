import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { MasterclassSidebar } from '@/components/masterclass-sidebar'
import { CheckCircle, Clock, Users, Award } from 'lucide-react'

export default function MasterclassPage() {
  // Mock data - in production, fetch from query params or database
  const classData = {
    id: '1',
    title: 'Bridal Makeup Masterclass',
    date: 'Dec 15, 2024',
    time: '10:00 AM - 2:00 PM',
    level: 'Beginner',
    price: 5000,
    seatsTotal: 15,
    seatsAvailable: 3,
    instructor: 'Sophia Rahman',
    instructorExperience: '8+ years in professional makeup artistry',
  }

  const curriculum = [
    {
      module: 'Module 1',
      title: 'Foundation & Base Preparation',
      duration: '45 min',
      topics: ['Skin analysis', 'Foundation matching', 'Primer application', 'Base blending techniques'],
    },
    {
      module: 'Module 2',
      title: 'Eye Makeup Mastery',
      duration: '1 hr',
      topics: ['Eyeshadow application', 'Blending techniques', 'Eyeliner precision', 'Eyelash enhancement'],
    },
    {
      module: 'Module 3',
      title: 'Face Contouring & Highlights',
      duration: '1 hr',
      topics: ['Face shaping', 'Contouring methods', 'Highlighting techniques', 'Blush application'],
    },
    {
      module: 'Module 4',
      title: 'Lip & Finishing Touches',
      duration: '30 min',
      topics: ['Lip preparation', 'Color selection', 'Setting techniques', 'Final touch-ups'],
    },
  ]

  const features = [
    { icon: Users, text: 'Small batch classes (max 15 students)' },
    { icon: Clock, text: '4 hours comprehensive training' },
    { icon: Award, text: 'Certificate of completion included' },
    { icon: CheckCircle, text: 'Lifetime access to course materials' },
  ]

  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <div className="relative min-h-96 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-sm font-bold mb-4">
                    {classData.level}
                  </div>
                  <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
                    {classData.title}
                  </h1>
                </div>

                <div className="flex flex-wrap gap-6 text-foreground/70">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    <span>{classData.date} at {classData.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    <span>Max 15 students</span>
                  </div>
                </div>

                <p className="text-lg text-foreground/70 max-w-2xl">
                  Master the art of professional bridal makeup. Learn from industry expert Sophia Rahman with 8+ years of experience in creating stunning bridal looks for top beauty brands.
                </p>
              </div>

              {/* Sidebar */}
              <MasterclassSidebar
                price={classData.price}
                seatsAvailable={classData.seatsAvailable}
                seatsTotal={classData.seatsTotal}
                classId={classData.id}
              />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-20">
          {/* Features */}
          <section>
            <h2 className="font-serif text-4xl font-bold text-foreground mb-8">What You Get</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, idx) => {
                const Icon = feature.icon
                return (
                  <div key={idx} className="glass p-6 flex items-center gap-4">
                    <Icon className="w-8 h-8 text-primary flex-shrink-0" />
                    <span className="text-foreground/80">{feature.text}</span>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Curriculum */}
          <section>
            <h2 className="font-serif text-4xl font-bold text-foreground mb-8">What You Will Learn</h2>
            <div className="space-y-4">
              {curriculum.map((item, idx) => (
                <div key={idx} className="glass p-6 space-y-3 hover:shadow-xl transition-all">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-sm font-bold text-primary mb-1">{item.module}</div>
                      <h3 className="font-serif text-xl font-bold text-foreground">{item.title}</h3>
                    </div>
                    <span className="text-sm text-foreground/60 whitespace-nowrap">{item.duration}</span>
                  </div>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {item.topics.map((topic, tidx) => (
                      <li key={tidx} className="flex items-center gap-2 text-foreground/70 text-sm">
                        <CheckCircle className="w-4 h-4 text-accent" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Instructor */}
          <section>
            <h2 className="font-serif text-4xl font-bold text-foreground mb-8">Meet Your Instructor</h2>
            <div className="glass p-8 flex flex-col md:flex-row gap-8">
              <div className="w-48 h-48 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0">
                <div className="text-center">
                  <div className="text-5xl font-bold text-primary/50 mb-2">SR</div>
                  <p className="text-sm text-foreground/50">Instructor Avatar</p>
                </div>
              </div>
              <div className="flex-1 space-y-4">
                <h3 className="font-serif text-3xl font-bold text-foreground">{classData.instructor}</h3>
                <p className="text-lg text-foreground/70">{classData.instructorExperience}</p>
                <ul className="space-y-2 text-foreground/70">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    500+ Students trained successfully
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    Certified by International Beauty Association
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    Featured in top beauty magazines
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 text-center space-y-6">
            <h2 className="font-serif text-4xl font-bold text-foreground">Ready to Master Makeup?</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Join hundreds of students who have transformed their makeup skills. Limited seats available for {classData.date}.
            </p>
            <a
              href={`/booking?classId=${classData.id}`}
              className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg hover:shadow-2xl transition-all hover:scale-105"
            >
              Enroll Now - ৳{classData.price.toLocaleString()}
            </a>
          </section>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
