import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Md } from '../render/Inline.tsx';
import { useWidgetState } from '../lib/progress.ts';
import { Frame, Feedback } from './common.tsx';
import { Item, itemText, type ItemDef, type MediaDef } from './Media.tsx';
import type { WidgetProps } from './index.tsx';

interface Def { id: string; explanation?: string; prompt: string; audio?: MediaDef; items: ItemDef[]; hint?: string; solutionAfterAttempts?: number }

export function moveItem(order: number[], from: number, to: number) {
  if (from === to || to < 0 || to >= order.length || from < 0 || from >= order.length) return order;
  const next = [...order];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export function Ordering({ def, courseId, assetUrl }: WidgetProps<Def>) {
  const st = useWidgetState<{ order: number[]; attempts?: number }>(courseId, def.id);
  const [attempt, setAttempt] = useState(st.data?.attempts ?? 0);
  const shuffled = useMemo(() => { const o = def.items.map((_, i) => i); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o.every((v, i) => v === i) ? o.reverse() : o; }, [def]);
  const [order, setOrder] = useState<number[]>(st.data?.order ?? shuffled);
  const [checked, setChecked] = useState(st.complete || attempt > 0);
  const [showSol, setShowSol] = useState(false);
  const ok = order.every((v, i) => v === i);
  // Reordering a keyed row can detach its focused control. At the ends
  // the arrow also becomes disabled, so focus the position picker instead.
  const moved = useRef<HTMLSelectElement | HTMLButtonElement | null>(null);
  useLayoutEffect(() => {
    const control = moved.current;
    moved.current = null;
    if (!control) return;
    const target = control.disabled ? control.closest('li')?.querySelector('select') : control;
    target?.focus();
    target?.scrollIntoView({ block: 'nearest' });
  }, [order]);
  const move = (from: number, to: number, control: HTMLSelectElement | HTMLButtonElement) => {
    moved.current = control;
    setOrder(moveItem(order, from, to));
    setChecked(false);
  };
  const submit = () => { setChecked(true); if (!ok) setAttempt((a) => a + 1); st.save({ order, attempts: attempt + (ok ? 0 : 1) }, ok); };
  return (
    <Frame kind="Put in order" complete={st.complete} audio={def.audio} assetUrl={assetUrl} attemptKey={attempt}>
      <div className="prompt"><Md src={def.prompt} block /></div>
      {!st.complete && <p className="small dim">Choose a position to move an item directly, or use the arrows.</p>}
      <ol className="order-list">
        {order.map((idx, i) => (
          <li key={idx} className={checked ? (idx === i ? 'right' : 'wrong') : ''}>
            {st.complete ? <strong>{i + 1}.</strong> : (
              <select className="order-position" aria-label={`Position of ${itemText(def.items[idx])}`}
                value={i + 1} onChange={(e) => move(i, Number(e.target.value) - 1, e.currentTarget)}>
                {order.map((_, n) => <option key={n} value={n + 1}>{n + 1}</option>)}
              </select>
            )}
            <span className="order-text"><Item item={def.items[idx]} assetUrl={assetUrl} /></span>
            {!st.complete && <span className="order-btns">
              <button type="button" className="btn small" onClick={(e) => move(i, i - 1, e.currentTarget)} disabled={i === 0} aria-label={`Move ${itemText(def.items[idx])} up`}>↑</button>
              <button type="button" className="btn small" onClick={(e) => move(i, i + 1, e.currentTarget)} disabled={i === order.length - 1} aria-label={`Move ${itemText(def.items[idx])} down`}>↓</button>
            </span>}
          </li>
        ))}
      </ol>
      {!st.complete && <button className="btn primary" onClick={submit}>Check</button>}
      <Feedback ok={checked ? ok : null} why={def.explanation} hint={def.hint} attempts={attempt}
        solution={{ after: def.solutionAfterAttempts, attempts: attempt, shown: showSol, show: () => setShowSol(true),
          content: <ol className="sol-list">{def.items.map((it, i) => <li key={i}>{itemText(it)}</li>)}</ol> }}>
        {ok ? 'Correct order.' : `${order.filter((v, i) => v === i).length} of ${order.length} in the right place.`}
      </Feedback>
    </Frame>
  );
}
