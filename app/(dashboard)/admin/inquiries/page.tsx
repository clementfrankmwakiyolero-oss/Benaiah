'use client'

import { useState } from 'react'
import { Search, Mail, Phone, Calendar, CheckCircle, Clock, XCircle } from 'lucide-react'

type InquiryStatus = 'NEW' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED'
type Inquiry = {
  id: number
  name: string
  email: string
  phone: string
  subject: string
  message: string
  status: InquiryStatus
  date: string
}

const statuses: Array<InquiryStatus | 'ALL'> = ['ALL', 'NEW', 'IN_PROGRESS', 'RESOLVED', 'CLOSED']

const initialInquiries: Inquiry[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', phone: '+265 991 234 567', subject: 'Custom Ring Order', message: 'I would like to order a custom engagement ring...', status: 'NEW', date: '2024-01-15' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '+265 992 345 678', subject: 'Workshop Booking', message: 'Interested in the beginner jewelry making course...', status: 'IN_PROGRESS', date: '2024-01-14' },
  { id: 3, name: 'Mike Johnson', email: 'mike@example.com', phone: '+265 993 456 789', subject: 'Repair Inquiry', message: 'I have a broken necklace that needs repair...', status: 'RESOLVED', date: '2024-01-13' },
  { id: 4, name: 'Sarah Williams', email: 'sarah@example.com', phone: '+265 994 567 890', subject: 'Gemstone Consultation', message: 'Looking for advice on purchasing an emerald...', status: 'CLOSED', date: '2024-01-12' },
]

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState(initialInquiries)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<InquiryStatus | 'ALL'>('ALL')
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null)

  const filteredInquiries = inquiries.filter((inquiry) => {
    const query = searchQuery.toLowerCase()
    const matchesSearch = inquiry.name.toLowerCase().includes(query) ||
      inquiry.email.toLowerCase().includes(query) ||
      inquiry.subject.toLowerCase().includes(query)
    const matchesStatus = statusFilter === 'ALL' || inquiry.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusIcon = (status: InquiryStatus) => {
    switch (status) {
      case 'NEW':
        return <Clock className="h-4 w-4 text-blue-600" />
      case 'IN_PROGRESS':
        return <Clock className="h-4 w-4 text-amber-600" />
      case 'RESOLVED':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'CLOSED':
        return <XCircle className="h-4 w-4 text-gray-500" />
    }
  }

  const updateStatus = (id: number, status: InquiryStatus) => {
    setInquiries((current) => current.map((inquiry) =>
      inquiry.id === id ? { ...inquiry, status } : inquiry,
    ))
    setSelectedInquiry((current) =>
      current?.id === id ? { ...current, status } : current,
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-teal-700 py-8 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold">Manage Inquiries</h1>
          <p className="mt-2 text-white/80">Review and manage customer messages.</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-6 grid gap-4 rounded-2xl bg-white p-4 shadow-sm md:grid-cols-[1fr_auto]">
          <label className="relative block">
            <span className="sr-only">Search inquiries</span>
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              placeholder="Search by name, email, or subject..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="w-full rounded-full border border-gray-200 py-2 pl-10 pr-4 focus:border-teal-700 focus:outline-none"
            />
          </label>
          <label className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-600">Status</span>
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value as InquiryStatus | 'ALL')}
              className="rounded-full border border-gray-200 bg-white px-4 py-2 focus:border-teal-700 focus:outline-none"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>{status.replace('_', ' ')}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Customer</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Subject</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredInquiries.map((inquiry) => (
                  <tr key={inquiry.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-900">{inquiry.name}</p>
                      <p className="text-sm text-gray-500">{inquiry.email}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-800">{inquiry.subject}</p>
                      <p className="max-w-sm truncate text-sm text-gray-500">{inquiry.message}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-2 rounded-full bg-gray-50 px-3 py-1 text-sm">
                        {getStatusIcon(inquiry.status)}
                        {inquiry.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">{inquiry.date}</td>
                    <td className="px-6 py-4">
                      <button
                        type="button"
                        onClick={() => setSelectedInquiry(inquiry)}
                        className="font-medium text-teal-700 hover:text-teal-900"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredInquiries.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-10 text-center text-gray-500">
                      No inquiries match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {selectedInquiry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedInquiry(null)
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="inquiry-title"
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h2 id="inquiry-title" className="text-xl font-bold text-gray-900">{selectedInquiry.subject}</h2>
                <p className="mt-1 text-sm text-gray-500">{selectedInquiry.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                className="text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                Close
              </button>
            </div>
            <p className="whitespace-pre-wrap text-gray-700">{selectedInquiry.message}</p>
            <div className="mt-5 space-y-2 border-t pt-4 text-sm text-gray-600">
              <p className="flex items-center gap-2"><Mail className="h-4 w-4" />{selectedInquiry.email}</p>
              {selectedInquiry.phone && (
                <p className="flex items-center gap-2"><Phone className="h-4 w-4" />{selectedInquiry.phone}</p>
              )}
              <p className="flex items-center gap-2"><Calendar className="h-4 w-4" />{selectedInquiry.date}</p>
            </div>
            <label className="mt-5 block text-sm font-medium text-gray-700">
              Update status
              <select
                value={selectedInquiry.status}
                onChange={(event) => updateStatus(selectedInquiry.id, event.target.value as InquiryStatus)}
                className="mt-2 w-full rounded-lg border border-gray-200 bg-white px-3 py-2"
              >
                {statuses.filter((status) => status !== 'ALL').map((status) => (
                  <option key={status} value={status}>{status.replace('_', ' ')}</option>
                ))}
              </select>
            </label>
          </section>
        </div>
      )}
    </div>
  )
}