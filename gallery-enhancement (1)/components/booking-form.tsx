'use client'

import { useState } from 'react'
import { CheckCircle, ChevronRight, MessageCircle } from 'lucide-react'

export function BookingForm() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    classId: '',
    fullName: '',
    phone: '',
    email: '',
    paymentMethod: '',
    transactionId: '',
    screenshot: null as File | null,
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    setFormData((prev) => ({ ...prev, screenshot: file }))
  }

  const handleNext = () => {
    if (step < 5) setStep(step + 1)
  }

  const handlePrev = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleSubmit = () => {
    console.log('Booking submitted:', formData)
    setStep(5)
  }

  const steps = [
    { number: 1, title: 'Select Class' },
    { number: 2, title: 'Your Details' },
    { number: 3, title: 'Payment Method' },
    { number: 4, title: 'Upload Proof' },
    { number: 5, title: 'Confirmation' },
  ]

  return (
    <div className="space-y-8">
      {/* Progress Indicator */}
      <div className="flex items-center justify-between mb-12">
        {steps.map((s, idx) => (
          <div key={s.number} className="flex items-center flex-1">
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all ${
                s.number <= step
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                  : 'bg-white/10 text-foreground/50'
              }`}
            >
              {s.number <= step && s.number < step ? <CheckCircle className="w-6 h-6" /> : s.number}
            </div>
            {idx < steps.length - 1 && (
              <div
                className={`flex-1 h-1 mx-2 rounded transition-all ${
                  s.number < step
                    ? 'bg-gradient-to-r from-primary to-secondary'
                    : 'bg-white/10'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <div className="glass p-8 md:p-12 min-h-96">
        {/* Step 1: Select Class */}
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="font-serif text-3xl font-bold text-foreground">Select Your Masterclass</h2>
            <select
              name="classId"
              value={formData.classId}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary transition-colors"
            >
              <option value="">Choose a masterclass...</option>
              <option value="1">Bridal Makeup Masterclass - Dec 15, 2024 - ৳5000</option>
              <option value="2">Advanced Eye Makeup - Dec 18, 2024 - ৳3500</option>
              <option value="3">Party Makeup Masterclass - Dec 22, 2024 - ৳4500</option>
            </select>
          </div>
        )}

        {/* Step 2: User Details */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="font-serif text-3xl font-bold text-foreground">Your Details</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Phone Number (WhatsApp)</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+880 1XX-XXXXXX"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Payment Method */}
        {step === 3 && (
          <div className="space-y-6">
            <h2 className="font-serif text-3xl font-bold text-foreground">Select Payment Method</h2>
            <div className="space-y-3">
              {['bKash', 'Nagad', 'Manual Bank Transfer'].map((method) => (
                <label
                  key={method}
                  className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    formData.paymentMethod === method
                      ? 'bg-primary/20 border-primary'
                      : 'bg-white/10 border-white/20 hover:border-white/30'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method}
                    checked={formData.paymentMethod === method}
                    onChange={handleInputChange}
                    className="mr-3 w-4 h-4"
                  />
                  <span className="font-semibold text-foreground">{method}</span>
                </label>
              ))}
            </div>
            {formData.paymentMethod === 'bKash' && (
              <div className="glass-dark p-4 rounded-lg text-sm text-foreground/70">
                Send money to: <strong>01XXXXX</strong> Amount: <strong>৳5000</strong>
              </div>
            )}
          </div>
        )}

        {/* Step 4: Upload Proof */}
        {step === 4 && (
          <div className="space-y-6">
            <h2 className="font-serif text-3xl font-bold text-foreground">Upload Payment Proof</h2>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Transaction ID</label>
              <input
                type="text"
                name="transactionId"
                value={formData.transactionId}
                onChange={handleInputChange}
                placeholder="e.g., TXN123456789"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Upload Screenshot</label>
              <div className="border-2 border-dashed border-white/30 rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  id="screenshot"
                />
                <label htmlFor="screenshot" className="cursor-pointer block">
                  <div className="text-foreground/70">
                    {formData.screenshot ? (
                      <div>
                        <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-2" />
                        <p className="font-semibold">{formData.screenshot.name}</p>
                      </div>
                    ) : (
                      <div>
                        <p className="mb-2">Click to upload or drag and drop</p>
                        <p className="text-sm text-foreground/50">PNG, JPG up to 10MB</p>
                      </div>
                    )}
                  </div>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Confirmation */}
        {step === 5 && (
          <div className="text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10 text-green-400" />
            </div>
            <h2 className="font-serif text-4xl font-bold text-foreground">Booking Submitted!</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Your booking request has been received. We will verify your payment and confirm your spot within 24 hours.
            </p>

            <div className="glass-dark p-6 space-y-2 text-left">
              <p className="text-sm text-foreground/70">
                <strong>Reference ID:</strong> <span className="font-mono text-primary">BK-20241215-001</span>
              </p>
              <p className="text-sm text-foreground/70">
                <strong>Class:</strong> Bridal Makeup Masterclass
              </p>
              <p className="text-sm text-foreground/70">
                <strong>Date:</strong> Dec 15, 2024
              </p>
            </div>

            <a
              href="https://wa.me/8801XXXXXXXXX?text=I have completed payment for my masterclass booking"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-green-500/20 text-green-400 border border-green-500/30 font-semibold hover:bg-green-500/30 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              Contact via WhatsApp
            </a>
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-4 justify-between">
        <button
          onClick={handlePrev}
          disabled={step === 1}
          className="px-8 py-3 rounded-full bg-white/10 text-foreground font-semibold hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          Previous
        </button>

        {step < 5 ? (
          <button
            onClick={step === 4 ? handleSubmit : handleNext}
            className="flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-lg transition-all hover:scale-105"
          >
            {step === 4 ? 'Submit Booking' : 'Next'} <ChevronRight className="w-5 h-5" />
          </button>
        ) : (
          <a
            href="/"
            className="px-8 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-lg transition-all hover:scale-105"
          >
            Back to Home
          </a>
        )}
      </div>
    </div>
  )
}
