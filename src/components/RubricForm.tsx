import { useMemo, useState } from 'react';
import type { RubricSpec } from '../data/rubrics';

export default function RubricForm({
  spec,
  onSubmit,
  submitText = 'Simpan Rubrik',
}: {
  spec: RubricSpec;
  onSubmit: (scores: Record<string, number>, avg: number) => void;
  submitText?: string;
}) {
  const [values, setValues] = useState<Record<string, number>>({});

  const avg = useMemo(() => {
    let total = 0,
      wsum = 0;
    for (const c of spec.categories) {
      let csum = 0,
        n = 0;
      for (const it of c.items) {
        const v = values[it.id];
        if (v) {
          csum += v;
          n++;
        }
      }
      if (n > 0) {
        const ca = csum / n;
        total += ca * c.weight;
        wsum += c.weight;
      }
    }
    return wsum ? Math.round((total / wsum) * 100) / 100 : 0;
  }, [values, spec]);

  return (
    <div className="space-y-4">
      <div className="text-sm text-gray-600">{spec.title}</div>
      {spec.categories.map((cat) => (
        <div key={cat.id} className="border rounded-xl p-3">
          <div className="font-medium mb-2">{cat.name}</div>
          <div className="space-y-2">
            {cat.items.map((it) => (
              <div
                key={it.id}
                className="flex items-center justify-between gap-2"
              >
                <div className="text-sm">{it.text}</div>
                <div className="flex gap-1">
                  {spec.scale.map((v) => (
                    <button
                      key={v}
                      className={`w-8 h-8 border rounded ${
                        values[it.id] === v
                          ? 'bg-black text-white'
                          : 'hover:bg-gray-100'
                      }`}
                      onClick={() => setValues((s) => ({ ...s, [it.id]: v }))}
                      type="button"
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="flex items-center justify-between">
        <div className="text-sm">
          Rata-rata tertimbang: <b>{avg}</b> (skala 1–5)
        </div>
        <button
          onClick={() => onSubmit(values, avg)}
          className="bg-black text-white px-4 py-2 rounded"
        >
          {submitText}
        </button>
      </div>
    </div>
  );
}
