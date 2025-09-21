export default function StatCard({
  title,
  value,
  subtitle,
}: {
  title: string;
  value: string | number;
  subtitle?: string;
}) {
  return (
    <div className="rounded-2xl border border-border dark:border-border-dark bg-card dark:bg-card-dark p-4 shadow-card dark:shadow-card-dark">
      <div className="text-xs uppercase tracking-wide text-gray-500 dark:text-neutral-400">
        {title}
      </div>
      <div className="text-3xl font-semibold mt-1 leading-none">{value}</div>
      {subtitle && <div className="text-xs text-gray-400 mt-1">{subtitle}</div>}
    </div>
  );
}
