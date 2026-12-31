// Carres only. One small form in the kit Modal, for the Carres actions on Delivery Planning, Delivery Orders and
// Service: every field is required unless marked optional, Save stays off until the form is complete, and a failed
// save (including "Not saved — needs IT item …", carres/pendingBackend.ts) is shown in red and nothing is closed.
import { useState } from 'react';
import { Modal } from '../vendor/scm/components/Modal';

export type FormField =
  | { key: string; label: string; kind: 'text'; placeholder?: string; optional?: boolean; min?: number }
  | { key: string; label: string; kind: 'date'; max?: string; min?: string; optional?: boolean }
  | { key: string; label: string; kind: 'select'; options: Array<[string, string]>; optional?: boolean }
  /** Ringgit amount, e.g. 120.50. `min` is the smallest allowed amount (default above 0). */
  | { key: string; label: string; kind: 'money'; min?: number; optional?: boolean }
  /** A photo or PDF. Picked files go to onSave's second argument. */
  | { key: string; label: string; kind: 'file'; accept?: string; optional?: boolean };

const inputCls = 'mt-1 block h-8 w-full rounded-md border border-border bg-surface px-2 text-[13px] text-ink';

export function CarresFormDialog({ title, intro, fields, initial, saveLabel = 'Save', onSave, onClose }: {
  title: string;
  /** One short line under the title, in plain words. */
  intro?: string;
  fields: FormField[];
  initial?: Record<string, string>;
  saveLabel?: string;
  onSave: (values: Record<string, string>, files: Record<string, File>) => Promise<unknown>;
  onClose: () => void;
}) {
  const [v, setV] = useState<Record<string, string>>(() => ({ ...Object.fromEntries(fields.map((f) => [f.key, ''])), ...initial }));
  const [files, setFiles] = useState<Record<string, File>>({});
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const complete = fields.every((f) => {
    if (f.kind === 'file') return f.optional || !!files[f.key];
    const x = (v[f.key] ?? '').trim();
    if (f.kind === 'money' && x && !(Number(x) > (f.min ?? 0) || (f.min === 0 && Number(x) === 0))) return false;
    if (f.optional) return true;
    if (!x) return false;
    if (f.kind === 'text' && f.min && x.length < f.min) return false;
    if (f.kind === 'date' && f.max && x > f.max) return false;
    if (f.kind === 'date' && f.min && x < f.min) return false;
    return true;
  });
  const save = async () => {
    setBusy(true); setErr(null);
    try { await onSave(Object.fromEntries(Object.entries(v).map(([k, x]) => [k, x.trim()])), files); onClose(); }
    catch (e) { setErr(e instanceof Error ? e.message : 'Not saved.'); }
    finally { setBusy(false); }
  };
  return (
    <Modal title={title} onClose={onClose} width="min(420px, 100%)" ariaLabel={title}>
      <div className="flex flex-col gap-3 text-left text-[13px]">
        {intro && <p className="text-ink-secondary">{intro}</p>}
        {fields.map((f) => (
          <label key={f.key} className="block text-ink">
            {f.label}{f.optional ? <span className="text-ink-muted"> (optional)</span> : null}
            {f.kind === 'file' ? (
              <input aria-label={f.label} className="mt-1 block w-full text-[12.5px] text-ink" type="file" accept={f.accept ?? 'image/*,application/pdf'}
                onChange={(e) => { const file = e.target.files?.[0]; setFiles((o) => { const n = { ...o }; if (file) n[f.key] = file; else delete n[f.key]; return n; }); }} />
            ) : f.kind === 'money' ? (
              <input aria-label={f.label} className={inputCls} type="number" inputMode="decimal" step="0.01" min={f.min ?? 0} placeholder="RM"
                value={v[f.key] ?? ''} onChange={(e) => setV({ ...v, [f.key]: e.target.value })} />
            ) : f.kind === 'select' ? (
              <select aria-label={f.label} className={inputCls} value={v[f.key] ?? ''} onChange={(e) => setV({ ...v, [f.key]: e.target.value })}>
                <option value="">Choose</option>
                {f.options.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
              </select>
            ) : (
              <input aria-label={f.label} className={inputCls} type={f.kind} value={v[f.key] ?? ''}
                {...(f.kind === 'date' ? { max: f.max, min: f.min } : { placeholder: f.placeholder })}
                onChange={(e) => setV({ ...v, [f.key]: e.target.value })} />
            )}
          </label>
        ))}
        {err && <p role="alert" className="text-err">{err}</p>}
        <div className="flex justify-start gap-2">
          <button type="button" disabled={!complete || busy} onClick={() => void save()}
            className="h-8 rounded-md bg-primary px-3 text-[12.5px] font-semibold text-white disabled:opacity-40">
            {busy ? 'Saving…' : saveLabel}
          </button>
          <button type="button" onClick={onClose} className="h-8 rounded-md border border-border px-3 text-[12.5px] text-ink">Cancel</button>
        </div>
      </div>
    </Modal>
  );
}
