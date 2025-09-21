'use client';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

type Props = {
  docs: number;
  rubrik: number;
  refleksi: number;
  title?: string;
};

const COLORS = ['#2563eb', '#16a34a', '#f59e0b']; // biru, hijau, kuning

export default function StatsCharts({
  docs,
  rubrik,
  refleksi,
  title = 'Ringkasan Aktivitas',
}: Props) {
  const barData = [
    { name: 'Dokumen', value: docs },
    { name: 'Rubrik', value: rubrik },
    { name: 'Refleksi/Catatan', value: refleksi },
  ];
  const pieData = barData.map((d) => ({ name: d.name, value: d.value }));
  const total = Math.max(1, docs + rubrik + refleksi); // hindari bagi 0

  return (
    <section className="border p-4 rounded-2xl">
      <h2 className="font-semibold mb-3">{title}</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {/* Bar */}
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={barData}
              margin={{ top: 10, right: 10, bottom: 10, left: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {barData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie */}
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={95}
                paddingAngle={3}
              >
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip formatter={(v: number) => [v, 'Jumlah']} />
            </PieChart>
          </ResponsiveContainer>
          <p className="text-center text-sm text-gray-500 mt-2">
            Total {total} aktivitas
          </p>
        </div>
      </div>
    </section>
  );
}
