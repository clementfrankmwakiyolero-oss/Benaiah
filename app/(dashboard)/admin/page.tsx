import { Users, ShoppingBag, MessageSquare, TrendingUp } from 'lucide-react'

const stats = [
  { label: 'Total Products', value: '24', icon: ShoppingBag, change: '+12%' },
  { label: 'Total Inquiries', value: '156', icon: MessageSquare, change: '+8%' },
  { label: 'Active Users', value: '89', icon: Users, change: '+23%' },
  { label: 'Revenue', value: '$12,450', icon: TrendingUp, change: '+15%' },
]

const recentInquiries = [
  { id: 1, name: 'John Doe', email: 'john@example.com', subject: 'Custom Ring Order', status: 'NEW', date: '2024-01-15' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', subject: 'Workshop Booking', status: 'IN_PROGRESS', date: '2024-01-14' },
  { id: 3, name: 'Mike Johnson', email: 'mike@example.com', subject: 'Repair Inquiry', status: 'RESOLVED', date: '2024-01-13' },
]

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-teal-700 text-white py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-white/80 mt-2">Welcome back! Here&apos;s what&apos;s happening today.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-teal-700/10 rounded-xl flex items-center justify-center">
                    <Icon className="h-6 w-6 text-teal-700" />
                  </div>
                  <span className="text-green-600 text-sm font-semibold">{stat.change}</span>
                </div>
                <h3 className="text-gray-500 text-sm">{stat.label}</h3>
                <p className="text-2xl font-bold mt-1">{stat.value}</p>
              </div>
            )
          })}
        </div>

        {/* Recent Inquiries */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold">Recent Inquiries</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {recentInquiries.map((inquiry) => (
                  <tr key={inquiry.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">{inquiry.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">{inquiry.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{inquiry.subject}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        inquiry.status === 'NEW' ? 'bg-blue-100 text-blue-700' :
                        inquiry.status === 'IN_PROGRESS' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {inquiry.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">{inquiry.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}