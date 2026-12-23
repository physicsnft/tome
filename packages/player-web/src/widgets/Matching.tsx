import { useMemo, useState } from 'react';
import { Md } from '../render/Inline.tsx';
import { useWidgetState } from '../lib/progress.ts';
import { Frame, Feedback } from './common.tsx';
import { AudioClip, itemText, type ItemDef, type MediaDef } from './Media.tsx';
import type { WidgetProps } from './index.tsx';

interface Def { id: string; explanation?: string; prompt: string; audio?: MediaDef; pairs: { left: ItemDef; right: ItemDef }[]; hint?: string; solutionAfterAttempts?: number }

/** Tap a left item, then a right item, to pair them. Pairs can be re-made until Check. */
export function Matching({ def, courseId, assetUrl }: WidgetProps<Def>) {
  const st = useWidgetState<{ match: Record<number, number>; attempts?: number }>(courseId, def.id);
  const [attempt, setAttempt] = useState(st.data?.attempts ?? 0);
  const rightOrder = useMemo(() => { const o = def.pairs.map((_, i) => i); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; }, [def]);
  const [match, setMatch] = useState<Record<number, number>>(st.data?.match ?? {});
  const [sel, setSel] = useState<number | null>(null);
  const [checked, setChecked] = useState(st.complete || attempt > 0);
  const [showSol, setShowSol] = useState(false);
  const n = def.pairs.length;
  const ok = def.pairs.every((_, i) => match[i] === i);
  const pickRight = (r: number) => {
    if (sel === null) return;
    const m = { ...match }; for (const k of Object.keys(m)) if (m[+k] === r) delete m[+k]; m[sel] = r; setMatch(m); setSel(null); setChecked(false);
  };
  const submit = () => { setChecked(true); if (!ok) setAttempt((a) => a + 1); st.save({ match, attempts: attempt + (ok ? 0 : 1) }, ok); };
  const letter = (r: number) => String.fromCharCode(65 + rightOrder.indexOf(r));
  // The play control is separate from the answer, including after completion.
  const choice = (item: ItemDef, index: number, left: boolean) => {
    const audio = typeof item === 'string' ? undefined : item.audio;
    const state = left ? `${sel === index ? 'sel' : ''} ${checked ? (match[index] === index ? 'right' : 'wrong') : ''}` : sel !== null ? 'target' : '';
    return <div key={index} className="match-choice">
      <button type="button" className={`match-item ${state}`} aria-pressed={left ? sel === index : undefined}
        style={audio ? { flexWrap: 'wrap' } : undefined}
        disabled={st.complete} onClick={() => left ? setSel(index) : pickRight(index)}>
        {!left && <span className="tag">{letter(index)}</span>}
        <span><Md src={itemText(item)} /></span>
        {left && match[index] !== undefined && <span className="tag">{letter(match[index])}</span>}
      </button>
      {audio && <AudioClip media={audio} assetUrl={assetUrl} compact />}
    </div>;
  };
  return (
    <Frame kind="Match the pairs" complete={st.complete} audio={def.audio} assetUrl={assetUrl} attemptKey={attempt}>
      <div className="prompt"><Md src={def.prompt} block /></div>
      <div className="match">
        <div className="match-col">
          {def.pairs.map((p, i) => choice(p.left, i, true))}
        </div>
        <div className="match-col">
          {rightOrder.map((r) => choice(def.pairs[r].right, r, false))}
        </div>
      </div>
      {!st.complete && <button className="btn primary" onClick={submit} disabled={Object.keys(match).length < n}>Check</button>}
      <Feedback ok={checked ? ok : null} why={def.explanation} hint={def.hint} attempts={attempt}
        solution={{ after: def.solutionAfterAttempts, attempts: attempt, shown: showSol, show: () => setShowSol(true),
          content: <ul className="sol-list">{def.pairs.map((p, i) => <li key={i}>{itemText(p.left)} → {itemText(p.right)}</li>)}</ul> }}>
        {ok ? 'All matched.' : `${def.pairs.filter((_, i) => match[i] === i).length} of ${n} correct.`}
      </Feedback>
    </Frame>
  );
}
