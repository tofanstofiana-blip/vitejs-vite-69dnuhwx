"use client";
import { useMemo, useState } from "react";
import { getPeriodKey, Role } from "../lib/period";

type Props = {
  role: Role;
  selectedDate: Date;   // tanggal acuan periode
  periodKey: string;    // kunci periode aktif (untuk highlight)
  onSelect: (d: Date) => void;
};

const DAY_NAMES = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

function startOfMonth(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}
function addDays(d: Date, n: number) {
  const x = new Date(d); x.setDate(x.getDate() + n); return x;
}
function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

/** Hitung matriks 6x7 (mulai Senin) untuk satu bulan */
function buildMonthMatrix(viewDate: Date): Date[][] {
  const first = startOfMonth(viewDate);
  const w = (first.getDay() + 6) % 7; // 0=Sen ... 6=Min
  const start = addDays(first, -w);
  const weeks: Date[][] = [];
  for (let r = 0; r < 6; r++) {
    const row: Date[] = [];
    for (let c = 0; c < 7; c++) row.push(addDays(start, r * 7 + c));
    weeks.push(row);
  }
  return weeks;
}

export default function CalendarPicker({ role, selectedDate, periodKey, onSelect }: Props) {
  const [viewDate, setViewDate] = useState<Date>(new Date(selectedDate));
  const matrix = useMemo(() => buildMonthMatrix(viewDate), [viewDate]);
  const today = new Date();

  function isInCurrentMonth(d: Date) {
    return d.getMonth() === viewDate.getMonth() && d.getFullYear() === viewDate.getFullYear();
  }

  /** Highlight sel sesuai periode aktif */
  function isInSelectedPeriod(d: Date): boolean {
    if (!role) return false;
    const pk = getPeriodKey(role, d);
    return pk === periodKey;
  }

  return (
    <div className="w-full border rounded-2xl p-3">
      {/* Header bulan */}
      <div className="flex items-center justify-between mb-2">
        <div className="font-semibold">
          {viewDate.toLocaleDateString("id-ID", { month: "long", year: "numeric" })}
        </div>
        <div className="flex gap-2">
          <button className="border px-2 py-1 rounded" onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1))}>←</button>
          <button className="border px-2 py-1 rounded" onClick={() => setViewDate(new Date())}>Hari ini</button>
          <button className="border px-2 py-1 rounded" onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1))}>→</button>
        </div>
      </div>

      {/* Nama hari */}
      <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-500 mb-1">
        {DAY_NAMES.map((d) => <div key={d} className="py-1">{d}</div>)}
      </div>

      {/* Grid tanggal */}
      <div className="grid grid-cols-7 gap-1">
        {matrix.flat().map((d, i) => {
          const dim = !isInCurrentMonth(d);
          const isToday = sameDay(d, today);
          const active = isInSelectedPeriod(d);

          const baseCls = "h-9 flex items-center justify-center rounded cursor-pointer select-none";
          const colorCls = active
            ? "bg-black text-white"
            : isToday
            ? "border border-black text-black"
            : dim
            ? "text-gray-400 hover:bg-gray-50"
            : "hover:bg-gray-100";

          return (
            <div
              key={i}
              className={`${baseCls} ${colorCls}`}
              onClick={() => onSelect(d)}
              title={d.toLocaleDateString("id-ID")}
            >
              {d.getDate()}
            </div>
          );
        })}
      </div>

      <p className="text-xs text-gray-500 mt-2">
        Pilih tanggal untuk menetapkan periode berdasarkan peran:
        {" "}{role === "guru" ? "Mingguan" : role === "kepsek" ? "Bulanan" : role === "pengawas" ? "Semester" : "-"}
      </p>
    </div>
  );
}
