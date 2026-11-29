"use client";

const mockBookings = [
  { id: "BK-0012", material: "Crusher Run 200m3", counterparty: "Cape Quarter Dev", total_rand: 42500, status: "in_transit" },
  { id: "BK-0011", material: "Fill Soil 450m3", counterparty: "Pinelands Project", total_rand: 54000, status: "completed" },
  { id: "BK-0010", material: "Sand 80m3", counterparty: "Atlas Haulage", total_rand: 9600, status: "confirmed" },
];

const statusColors: Record<string, string> = {
  pending_payment: "bg-yellow-50 text-yellow-700",
  confirmed: "bg-teal-50 text-teal-700",
  in_transit: "bg-purple-50 text-purple-700",
  completed: "bg-gray-100 text-gray-600",
};

export default function RecentActivity({ bookings }: { bookings: any[] }) {
  const display = bookings?.length ? bookings : mockBookings;
  return (
    <div className="card">
      <h2 className="font-bold text-navy text-base mb-4">Recent Bookings</h2>
      <table className="w-full text-sm">
        <thead><tr className="text-left"><th className="pb-3 text-xs text-gray-400">ID</th><th className="pb-3 text-xs text-gray-400">Material</th><th className="pb-3 text-xs text-gray-400">Amount</th><th className="pb-3 text-xs text-gray-400">Status</th></tr></thead>
        <tbody>
          {display.map((b: any) => (
            <tr key={b.id}>
              <td className="py-2 text-xs text-gray-500 font-mono">{b.id}</td>
              <td className="py-2 text-navy font-medium">{b.material}</td>
              <td className="py-2 font-semibold text-navy">R {b.total_rand?.toLocaleString()}</td>
              <td className="py-2"><span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-semibold ${statusColors[b.status] || "bg-gray-100 text-gray-600"}`}>{b.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
