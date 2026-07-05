'use client'

import { Eye, Check, X } from 'lucide-react'
import { KPICard } from '@/components/admin/kpi-card'
import { CreditCard, TrendingUp } from 'lucide-react'

const payments = [
  {
    id: 1,
    studentName: 'Asha Patel',
    amount: 5000,
    method: 'bKash',
    txnId: 'TXN123456789',
    date: 'Dec 14, 2024',
    status: 'Verified',
  },
  {
    id: 2,
    studentName: 'Noor Khan',
    amount: 3500,
    method: 'Nagad',
    txnId: 'TXN987654321',
    date: 'Dec 17, 2024',
    status: 'Pending Review',
  },
  {
    id: 3,
    studentName: 'Priya Gupta',
    amount: 4500,
    method: 'bKash',
    txnId: 'TXN456789123',
    date: 'Dec 21, 2024',
    status: 'Verified',
  },
  {
    id: 4,
    studentName: 'Mina Roy',
    amount: 12000,
    method: 'Bank Transfer',
    txnId: 'BANK2024001',
    date: 'Dec 10, 2024',
    status: 'Verified',
  },
  {
    id: 5,
    studentName: 'Saira Ahmed',
    amount: 2500,
    method: 'Nagad',
    txnId: 'TXN111222333',
    date: 'Dec 19, 2024',
    status: 'Rejected',
  },
]

export default function PaymentsPage() {
  const totalRevenue = payments
    .filter((p) => p.status === 'Verified')
    .reduce((sum, p) => sum + p.amount, 0)
  
  const pending = payments.filter((p) => p.status === 'Pending Review').length
  const rejected = payments.filter((p) => p.status === 'Rejected').length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Payments</h1>
        <p className="text-white/60 text-sm mt-1">Verify and manage payment transactions</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KPICard
          title="Total Revenue"
          value={`৳${totalRevenue.toLocaleString()}`}
          icon={<CreditCard className="w-6 h-6" />}
          color="purple"
        />
        <KPICard
          title="Pending Review"
          value={pending}
          icon={<TrendingUp className="w-6 h-6" />}
          color="gold"
        />
        <KPICard
          title="Rejected"
          value={rejected}
          icon={<X className="w-6 h-6" />}
          color="pink"
        />
      </div>

      {/* Payments Table */}
      <div className="glass-saas p-6 saas-glow">
        <h2 className="text-lg font-semibold text-white mb-4">Payment Transactions</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-4 px-4 font-semibold text-white/60">Student</th>
                <th className="text-left py-4 px-4 font-semibold text-white/60">Amount</th>
                <th className="text-left py-4 px-4 font-semibold text-white/60">Method</th>
                <th className="text-left py-4 px-4 font-semibold text-white/60">Transaction ID</th>
                <th className="text-left py-4 px-4 font-semibold text-white/60">Date</th>
                <th className="text-left py-4 px-4 font-semibold text-white/60">Status</th>
                <th className="text-left py-4 px-4 font-semibold text-white/60">Actions</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-4 font-medium text-white">{payment.studentName}</td>
                  <td className="py-4 px-4 font-bold text-purple-400">৳{payment.amount.toLocaleString()}</td>
                  <td className="py-4 px-4 text-white/80">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold border ${
                        payment.method === 'bKash'
                          ? 'bg-pink-500/20 text-pink-400 border-pink-500/30'
                          : payment.method === 'Nagad'
                            ? 'bg-orange-500/20 text-orange-400 border-orange-500/30'
                            : 'bg-blue-500/20 text-blue-400 border-blue-500/30'
                      }`}
                    >
                      {payment.method}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-mono text-white/80 text-xs">{payment.txnId}</td>
                  <td className="py-4 px-4 text-white/80">{payment.date}</td>
                  <td className="py-4 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold border ${
                        payment.status === 'Verified'
                          ? 'bg-green-500/20 text-green-400 border-green-500/30'
                          : payment.status === 'Pending Review'
                            ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                            : 'bg-red-500/20 text-red-400 border-red-500/30'
                      }`}
                    >
                      {payment.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 flex gap-2">
                    <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-white/70">
                      <Eye className="w-4 h-4" />
                    </button>
                    {payment.status === 'Pending Review' && (
                      <>
                        <button className="p-2 rounded-lg bg-green-500/20 hover:bg-green-500/30 transition-colors text-green-400">
                          <Check className="w-4 h-4" />
                        </button>
                        <button className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 transition-colors text-red-400">
                          <X className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
