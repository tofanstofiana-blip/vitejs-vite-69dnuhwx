'use client';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

export default function LineTrend({
  data,
  title,
}: {
  data: { x: string; y: number }[];
  title: string;
}) {
  return (
    <section className="rounded-xl border bg-white p-4">
      <h3 className="font-semibold mb-3">{title}</h3>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="x" />
            <YAxis domain={[0, 5]} allowDecimals={false} />
            <Tooltip />
            <Line type="monotone" dataKey="y" stroke="currentColor" dot />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
