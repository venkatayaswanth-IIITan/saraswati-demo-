import type { Metadata } from "next";
import {
  Users, FileText, Download, Phone, BarChart3, Eye,
  TrendingUp, CheckCircle2, Clock, AlertCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Admin dashboard for Sri Saraswathi's Prestige Academy",
};

const stats = [
  { label: "Total Enquiries", value: 247, change: "+18%", icon: Users, color: "from-blue-500 to-blue-700" },
  { label: "Admission Leads", value: 89, change: "+12%", icon: FileText, color: "from-emerald-500 to-emerald-700" },
  { label: "Prospectus Downloads", value: 412, change: "+24%", icon: Download, color: "from-purple-500 to-purple-700" },
  { label: "Contact Requests", value: 156, change: "+9%", icon: Phone, color: "from-orange-500 to-orange-700" },
];

const recentEnquiries = [
  { name: "Ravi Kumar", parent: "Suresh Kumar", phone: "9876543210", program: "MPC (IIT-JEE)", class: "Class 10", status: "New", date: "2024-06-01" },
  { name: "Priya Devi", parent: "Ramaiah", phone: "9876543211", program: "BiPC (NEET)", class: "Class 11", status: "Contacted", date: "2024-05-31" },
  { name: "Arun Babu", parent: "Venkata Rao", phone: "9876543212", program: "Foundation", class: "Class 8", status: "Enrolled", date: "2024-05-30" },
  { name: "Sita Lakshmi", parent: "Krishna", phone: "9876543213", program: "MPC (IIT-JEE)", class: "Class 11", status: "Follow-up", date: "2024-05-29" },
  { name: "Mahesh Reddy", parent: "Narayana", phone: "9876543214", program: "BiPC (NEET)", class: "Class 12", status: "New", date: "2024-05-28" },
];

const statusColors: Record<string, string> = {
  New: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  Contacted: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300",
  Enrolled: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
  "Follow-up": "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
};

const statusIcons: Record<string, React.ElementType> = {
  New: AlertCircle,
  Contacted: Clock,
  Enrolled: CheckCircle2,
  "Follow-up": Eye,
};

export default function AdminPage() {
  return (
    <div className="pt-20 min-h-screen bg-[#f8fafc] dark:bg-[#0A0F1E]">
      <div className="container-custom py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="inline-block bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 text-xs font-bold px-3 py-1 rounded-full mb-2">
              ⚠️ Admin Only — Internal Use
            </div>
            <h1 className="text-3xl font-extrabold text-[#0A0F1E] dark:text-white font-[var(--font-outfit)]">
              Admin Dashboard
            </h1>
            <p className="text-[#64748b] dark:text-[#94a3b8] text-sm mt-1">
              Sri Saraswathi&apos;s Prestige IIT &amp; NEET Academy — Overview
            </p>
          </div>
          <div className="text-right hidden md:block">
            <p className="text-xs text-[#94a3b8]">Last updated</p>
            <p className="text-sm font-semibold text-[#0A0F1E] dark:text-white">Just now</p>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-white dark:bg-[#1e293b] rounded-2xl p-6 border border-[#e2e8f0] dark:border-[#334155] shadow-sm"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <Icon size={20} className="text-white" />
                  </div>
                  <span className="text-[#10B981] text-xs font-bold bg-[#10B981]/10 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <TrendingUp size={10} /> {stat.change}
                  </span>
                </div>
                <p className="text-3xl font-extrabold text-[#0A0F1E] dark:text-white font-[var(--font-outfit)]">
                  {stat.value}
                </p>
                <p className="text-[#64748b] dark:text-[#94a3b8] text-sm mt-1">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Charts row placeholder */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {[
            { label: "Enquiries by Program", value: "MPC 48% | BiPC 38% | Foundation 14%" },
            { label: "Monthly Trend", value: "Jun leads up 24% from May" },
            { label: "Conversion Rate", value: "36% enquiries → enrolled" },
          ].map((c) => (
            <div
              key={c.label}
              className="bg-white dark:bg-[#1e293b] rounded-2xl p-6 border border-[#e2e8f0] dark:border-[#334155] shadow-sm"
            >
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 size={18} className="text-[#0B4F8C]" />
                <h3 className="font-bold text-[#0A0F1E] dark:text-white text-sm">{c.label}</h3>
              </div>
              <div className="h-28 flex items-center justify-center bg-[#f8fafc] dark:bg-[#0A0F1E] rounded-xl">
                <p className="text-[#64748b] dark:text-[#94a3b8] text-sm text-center px-4">{c.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Enquiries Table */}
        <div className="bg-white dark:bg-[#1e293b] rounded-3xl border border-[#e2e8f0] dark:border-[#334155] overflow-hidden shadow-sm">
          <div className="p-6 border-b border-[#e2e8f0] dark:border-[#334155] flex items-center justify-between">
            <h2 className="font-bold text-[#0A0F1E] dark:text-white text-lg font-[var(--font-outfit)]">
              Recent Enquiries
            </h2>
            <span className="text-xs text-[#64748b] dark:text-[#94a3b8] bg-[#f8fafc] dark:bg-[#0A0F1E] px-3 py-1 rounded-full">
              Mock Data
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#f1f5f9] dark:border-[#334155]">
                  {["Student", "Parent", "Phone", "Program", "Class", "Status", "Date"].map((h) => (
                    <th
                      key={h}
                      className="text-left px-6 py-4 text-xs font-bold text-[#64748b] dark:text-[#94a3b8] uppercase tracking-wider"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9] dark:divide-[#334155]">
                {recentEnquiries.map((enq, i) => {
                  const StatusIcon = statusIcons[enq.status] || AlertCircle;
                  return (
                    <tr
                      key={i}
                      className="hover:bg-[#f8fafc] dark:hover:bg-[#0A0F1E] transition-colors"
                    >
                      <td className="px-6 py-4 text-sm font-semibold text-[#0A0F1E] dark:text-white">{enq.name}</td>
                      <td className="px-6 py-4 text-sm text-[#64748b] dark:text-[#94a3b8]">{enq.parent}</td>
                      <td className="px-6 py-4 text-sm text-[#64748b] dark:text-[#94a3b8]">
                        <a href={`tel:${enq.phone}`} className="hover:text-[#0B4F8C] transition-colors">{enq.phone}</a>
                      </td>
                      <td className="px-6 py-4 text-sm text-[#374151] dark:text-[#d1d5db]">{enq.program}</td>
                      <td className="px-6 py-4 text-sm text-[#374151] dark:text-[#d1d5db]">{enq.class}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${statusColors[enq.status]}`}>
                          <StatusIcon size={12} />
                          {enq.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-[#64748b] dark:text-[#94a3b8]">{enq.date}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
