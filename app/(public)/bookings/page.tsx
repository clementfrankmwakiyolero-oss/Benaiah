'use client'

import { useState } from 'react'
import { Calendar, Clock, Users, CheckCircle } from 'lucide-react'

const courses = [
  {
    id: 1,
    title: 'Beginner Jewelry Making',
    duration: '2 weeks',
    price: 1500,
    maxStudents: 8,
    description: 'Learn the fundamentals of jewelry making including basic techniques, tool handling, and safety.',
    image: '/images/courses/beginner.jpg',
  },
  {
    id: 2,
    title: 'Advanced Gemstone Cutting',
    duration: '1 month',
    price: 3500,
    maxStudents: 6,
    description: 'Master the art of gemstone cutting, polishing, and evaluation with expert guidance.',
    image: '/images/courses/advanced.jpg',
  },
  {
    id: 3,
    title: 'Jewelry Design Fundamentals',
    duration: '3 weeks',
    price: 2500,
    maxStudents: 10,
    description: 'Learn design principles, sketching, and CAD software to create your own jewelry line.',
    image: '/images/courses/design.jpg',
  },
]

export default function BookingsPage() {
  const [selectedCourse, setSelectedCourse] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    preferredDate: '',
    notes: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-2xl p-8 text-center shadow-sm">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Booking Submitted!</h2>
          <p className="text-gray-600 mb-6">
            Thank you for your booking request. We will contact you shortly to confirm your reservation.
          </p>
          <button
            onClick={() => {
              setIsSubmitted(false)
              setSelectedCourse(null)
              setFormData({ name: '', email: '', phone: '', preferredDate: '', notes: '' })
            }}
            className="bg-teal-700 text-white px-6 py-2 rounded-full font-semibold hover:bg-teal-800 transition"
          >
            Book Another Course
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-teal-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Book a Workshop</h1>
          <p className="text-white/90 max-w-2xl mx-auto">
            Join our hands-on jewelry-making classes led by experienced artisans. Limited seats available.
          </p>
        </div>
      </section>

      <section className="py-16 container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Course Selection */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Select a Course</h2>
            <div className="space-y-4">
              {courses.map((course) => (
                <div
                  key={course.id}
                  onClick={() => setSelectedCourse(course.id)}
                  className={`bg-white rounded-2xl p-6 cursor-pointer transition border-2 ${
                    selectedCourse === course.id
                      ? 'border-teal-700 shadow-md'
                      : 'border-transparent hover:border-gray-200'
                  }`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{course.title}</h3>
                      <p className="text-gray-600 text-sm mt-1">{course.description}</p>
                    </div>
                    <span className="text-teal-700 font-bold text-xl">${course.price}</span>
                  </div>
                  <div className="flex gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" /> {course.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-4 w-4" /> Max {course.maxStudents} students
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Booking Form */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Your Details</h2>
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-teal-700"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-teal-700"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-teal-700"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Start Date</label>
                <input
                  type="date"
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-teal-700"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-teal-700 resize-none"
                  placeholder="Any special requirements or questions..."
                />
              </div>

              <button
                type="submit"
                disabled={!selectedCourse || isSubmitting}
                className="w-full bg-teal-700 text-white py-3 rounded-xl font-semibold hover:bg-teal-800 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Booking Request'}
                <Calendar className="h-5 w-5" />
              </button>

              {!selectedCourse && (
                <p className="text-center text-sm text-gray-500">Please select a course above to continue</p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}