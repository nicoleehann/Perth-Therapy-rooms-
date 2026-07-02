'use client'

import Image from 'next/image'
import { Mail, Phone, MapPin, Clock, DoorOpen, Waves } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-slate-50">
      {/* Availability Banner */}
      <div className="bg-emerald-700 text-white py-3 text-center font-semibold">
        Available from mid-August
      </div>

      {/* Header */}
      <header className="bg-white border-b border-emerald-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-emerald-900 mb-2">Perth EMDR Therapy</h1>
          <p className="text-emerald-700">Professional Consulting Rooms Available</p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-semibold text-slate-900 mb-4">A Welcoming Space for Healing</h2>
            <p className="text-lg text-slate-700 leading-relaxed mb-6">
              Perth EMDR Therapy is a trauma-informed practice located in Perth's northern suburbs, approximately 5 minutes from Hillarys. We currently have <span className="font-semibold text-emerald-700">three consulting rooms</span> available for psychologists, counsellors, and EMDR therapists.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-slate-700">
                <MapPin className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span>Perth's northern suburbs, 5 mins from Hillarys</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <Clock className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span>Monday to Saturday, 8:00am – 6:00pm (from mid-August)</span>
              </div>
            </div>
          </div>
          <div className="relative rounded-lg overflow-hidden shadow-lg border border-emerald-200 h-96">
            <Image
              src="/therapy-room.jpg"
              alt="Calm, welcoming therapy room with sage green accents"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Rental Options */}
      <section className="bg-white py-12 border-t border-emerald-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold text-slate-900 mb-8 text-center">Flexible Rental Options</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Option 1 */}
            <div className="bg-gradient-to-br from-emerald-50 to-slate-50 rounded-lg p-6 border border-emerald-200 shadow-sm hover:shadow-md transition">
              <DoorOpen className="w-8 h-8 text-emerald-600 mb-3" />
              <h3 className="text-xl font-semibold text-emerald-900 mb-2">Casual Day-Rate</h3>
              <p className="text-slate-700">
                Perfect for flexible scheduling. Book rooms as needed with no long-term commitment.
              </p>
            </div>

            {/* Option 2 */}
            <div className="bg-gradient-to-br from-emerald-50 to-slate-50 rounded-lg p-6 border border-emerald-200 shadow-sm hover:shadow-md transition">
              <DoorOpen className="w-8 h-8 text-emerald-600 mb-3" />
              <h3 className="text-xl font-semibold text-emerald-900 mb-2">Ongoing Weekly Rental</h3>
              <p className="text-slate-700">
                Full-time dedicated room rental. Ideal for established practices and regular schedules.
              </p>
            </div>

            {/* Option 3 */}
            <div className="bg-gradient-to-br from-emerald-50 to-slate-50 rounded-lg p-6 border border-emerald-200 shadow-sm hover:shadow-md transition">
              <DoorOpen className="w-8 h-8 text-emerald-600 mb-3" />
              <h3 className="text-xl font-semibold text-emerald-900 mb-2">Room + Support Package</h3>
              <p className="text-slate-700">
                Room rental combined with marketing and referral support to grow your practice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="bg-emerald-50 border-y border-emerald-100 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg p-8 shadow-md border border-emerald-200">
            <Waves className="w-12 h-12 text-emerald-600 mb-4" />
            <h3 className="text-2xl font-semibold text-emerald-900 mb-3">Our Commitment</h3>
            <p className="text-emerald-800 text-lg">
              To maintain our culture and support psychological safety, all clinicians must be trauma-informed in their approach. We welcome like-minded practitioners seeking a warm and collaborative environment.
            </p>
          </div>
        </div>
      </section>

      {/* Space Gallery */}
      <section className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-semibold text-slate-900 mb-8 text-center">Our Welcoming Practice</h2>
        <div className="relative rounded-lg overflow-hidden shadow-lg border border-emerald-200 h-96 md:h-[500px]">
          <Image
            src="/reception-area.jpg"
            alt="Bright, welcoming reception area at Perth EMDR Therapy with sage green accents and vaulted ceiling"
            fill
            className="object-cover"
            priority
          />
        </div>
        <p className="text-slate-700 mt-6 text-center text-lg">
          A bright, calm reception area designed to support both clinicians and clients. Our practice features professional amenities in a warm, therapeutic environment.
        </p>
      </section>

      {/* Facilities */}
      <section className="bg-emerald-50 border-y border-emerald-100 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold text-slate-900 mb-8 text-center">What We Offer</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6 border border-emerald-200 shadow-sm">
              <h3 className="text-lg font-semibold text-emerald-900 mb-3">✓ Free Onsite Parking</h3>
              <p className="text-slate-700">Convenient parking available for you and your clients.</p>
            </div>
            <div className="bg-white rounded-lg p-6 border border-emerald-200 shadow-sm">
              <h3 className="text-lg font-semibold text-emerald-900 mb-3">✓ Bathroom & Shower Facilities</h3>
              <p className="text-slate-700">Professional amenities to support client comfort.</p>
            </div>
            <div className="bg-white rounded-lg p-6 border border-emerald-200 shadow-sm">
              <h3 className="text-lg font-semibold text-emerald-900 mb-3">✓ Calm Professional Environment</h3>
              <p className="text-slate-700">Thoughtfully designed spaces that support both clinician and client wellbeing.</p>
            </div>
            <div className="bg-white rounded-lg p-6 border border-emerald-200 shadow-sm">
              <h3 className="text-lg font-semibold text-emerald-900 mb-3">✓ Collaborative Community</h3>
              <p className="text-slate-700">Warm, supportive practice culture with like-minded professionals.</p>
            </div>
            <div className="bg-white rounded-lg p-6 border border-emerald-200 shadow-sm">
              <h3 className="text-lg font-semibold text-emerald-900 mb-3">✓ Modern Kitchen & Break Areas</h3>
              <p className="text-slate-700">Professional facilities for clinician comfort and wellbeing between sessions.</p>
            </div>
            <div className="bg-white rounded-lg p-6 border border-emerald-200 shadow-sm">
              <h3 className="text-lg font-semibold text-emerald-900 mb-3">✓ Natural Light & Greenery</h3>
              <p className="text-slate-700">Bright, airy spaces with plants and natural elements throughout.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Kitchen Gallery */}
      <section className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-semibold text-slate-900 mb-4 text-center">Modern Kitchen & Break Facilities</h2>
        <p className="text-slate-700 text-center mb-8 max-w-2xl mx-auto">
          Enjoy comfortable break areas with modern amenities. Our bright, welcoming kitchen space is perfect for taking time between sessions.
        </p>
        <div className="relative rounded-lg overflow-hidden shadow-lg border border-emerald-200 h-96 md:h-[500px]">
          <Image
            src="/kitchen-area.jpg"
            alt="Modern, bright kitchen area with vaulted ceilings and natural light"
            fill
            className="object-cover"
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-emerald-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-semibold mb-4">Ready to Learn More?</h2>
          <p className="text-lg text-emerald-100 mb-8 max-w-2xl mx-auto">
            We'd love to discuss room options with you or show you around our welcoming practice.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="tel:0458676995"
              className="flex items-center gap-2 bg-white text-emerald-900 px-6 py-3 rounded-lg font-semibold hover:bg-emerald-50 transition"
            >
              <Phone className="w-5 h-5" />
              Call: 04 586 76 995
            </a>
            <a
              href="mailto:nicolehannpsychology@gmail.com"
              className="flex items-center gap-2 bg-emerald-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-emerald-800 transition"
            >
              <Mail className="w-5 h-5" />
              Email Nicole
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 border-t border-slate-700">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>Perth EMDR Therapy — Supporting trauma-informed practice</p>
          <p className="text-sm mt-2">Perth's northern suburbs</p>
        </div>
      </footer>
    </main>
  )
}
