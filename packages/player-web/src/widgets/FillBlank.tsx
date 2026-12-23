import { useState } from 'react';
import { checkBlank, parseFillBlank } from '@tome/core';
import { Md } from '../render/Inline.tsx';
import { useWidgetState } from '../lib/progress.ts';
import { Frame, Feedback } from './common.tsx';
import type { WidgetProps } from './index.tsx';

import type { MediaDef } from './Media.tsx';
interface Def { id: string; explanation?: string; prompt?: string; audio?: MediaDef; text: string; caseSensitive?: boolean; hint?: string; solutionAfterAttempts?: number }

export function FillBlank({ def, courseId, assetUrl }: WidgetProps<Def>) {
  const st = useWidgetState<{ values: string[]; attempts?: number }>(courseId, def.id);
  const [attempt, setAttempt] = useState(st.data?.attempts ?? 0);
  const { blanks, tokenised, problems } = parseFillBlank(def.text);
  const [values, setValues] = useState<string[]>(st.data?.values ?? blanks.map(() => ''));
  const [checked, setChecked] = useState(st.complete || !!st.data?.attempts);
  const [showSol, setShowSol] = useState(false);

  if (problems.length) return <div className="widget widget-placeholder">{problems.join(' ')}</div>;
  const results = blanks.map((b, i) => checkBlank(b, values[i] ?? '', def.caseSensitive));
  const allOk = results.every(Boolean);
  const submit = () => { setChecked(true); if (!allOk) setAttempt((a) => a + 1); st.save({ values, attempts: attempt + (allOk ? 0 : 1) }, allOk); };

  // Blanks become invisible tokens, the whole text is parsed as inline Markdown, then the tokens are swapped for inputs —
  // so *emphasis {{can}} span* a blank.
  const inputs = blanks.map((_, k) => <input key={k} className={`input blank ${checked ? (results[k] ? 'right' : 'wrong') : ''}`} value={values[k] ?? ''} size={Math.max(3, (values[k] ?? '').length + 1)} disabled={st.complete}
    onChange={(e) => { const v = [...values]; v[k] = e.target.value; setValues(v); setChecked(false); }} aria-label={`Blank ${k + 1}`} />);
  return (
    <Frame kind="Fill in the blanks" complete={st.complete} audio={def.audio} assetUrl={assetUrl} attemptKey={attempt}>
      {def.prompt && <div className="prompt"><Md src={def.prompt} block /></div>}
      <p className="fill-text"><Md src={tokenised} slots={inputs} /></p>
      {!st.complete && <button className="btn primary" onClick={submit}>Check</button>}
      <Feedback ok={checked ? allOk : null} why={def.explanation} hint={def.hint} attempts={attempt}
        solution={{ after: def.solutionAfterAttempts, attempts: attempt, shown: showSol, show: () => setShowSol(true),
          content: <ol className="sol-list">{blanks.map((b, k) => <li key={k}>{b.numeric ? b.value : b.answers[0]}</li>)}</ol> }}>
        {allOk ? 'All correct.' : `${results.filter(Boolean).length} of ${results.length} correct.`}
      </Feedback>
    </Frame>
  );
}
