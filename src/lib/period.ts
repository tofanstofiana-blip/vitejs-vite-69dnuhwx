export type Role = "guru" | "kepsek" | "pengawas" | "";

// ISO week calc
export function getISOWeekYear(d: Date): { year: number; week: number } {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  // shift date to nearest Thursday (ISO anchor)
  date.setUTCDate(date.getUTCDate() + 4 - (date.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((date.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  return { year: date.getUTCFullYear(), week: weekNo };
}

// >>> helper publik untuk key minggu <<<
export function weekKey(d: Date): string {
  const { year, week } = getISOWeekYear(d);
  return `${year}-W${String(week).padStart(2, "0")}`;
}

export function periodKey(role: Role, base = new Date()): string {
  if (role === "guru") {
    return weekKey(base);
  }
  if (role === "kepsek") {
    const y = base.getFullYear(), m = base.getMonth() + 1;
    return `${y}-${String(m).padStart(2, "0")}`;
  }
  if (role === "pengawas") {
    const y = base.getFullYear(), m = base.getMonth() + 1;
    const sem = m >= 7 ? "Ganjil" : "Genap";
    return `${y}-Smt-${sem}`;
  }
  return "-";
}

export function periodLabel(role: Role, base = new Date()): string {
  if (role === "guru") {
    const { year, week } = getISOWeekYear(base);
    return `Minggu ${week}, ${year}`;
  }
  if (role === "kepsek") {
    return base.toLocaleDateString("id-ID", { month: "long", year: "numeric" });
  }
  if (role === "pengawas") {
    const y = base.getFullYear(), m = base.getMonth() + 1;
    const sem = m >= 7 ? "Ganjil" : "Genap";
    return `Semester ${sem} ${y}`;
  }
  return "-";
}
