import { useEffect, useRef, useState } from 'react';
import { Md } from '../render/Inline.tsx';
import { useWidgetState } from '../lib/progress.ts';
import { deleteAttachment, download, getAttachment, putAttachment } from '../lib/attachments.ts';
import { Frame, Feedback } from './common.tsx';
import { AudioClip, type MediaDef } from './Media.tsx';
import type { WidgetProps } from './index.tsx';

interface Def { id: string; prompt: string; model?: MediaDef; maxSeconds?: number; rubric?: string[]; explanation?: string }
type Saved = { hasRecording: boolean; ticks: boolean[]; skipped?: boolean };

export function Record({ def, courseId, assetUrl }: WidgetProps<Def>) {
  const st = useWidgetState<Saved>(courseId, def.id);
  const [url, setUrl] = useState<string | null>(null);
  const [phase, setPhase] = useState<'loading' | 'idle' | 'starting' | 'recording' | 'saving'>('loading');
  const recording = phase === 'recording';
  const busy = phase !== 'idle';
  const [seconds, setSeconds] = useState(0);
  const [err, setErr] = useState<string | null>(null);
  const [ticks, setTicks] = useState<boolean[]>(st.data?.ticks ?? (def.rubric ?? []).map(() => false));
  const rec = useRef<MediaRecorder | null>(null);
  const active = useRef(false);
  const max = Math.min(def.maxSeconds ?? 30, 120);

  useEffect(() => {
    let cancelled = false;
    active.current = true;
    getAttachment(courseId, def.id, 'recording').then((blob) => {
      if (!cancelled && blob) setUrl(URL.createObjectURL(blob));
    }).catch(() => setErr('Could not load the saved recording.'))
      .finally(() => { if (!cancelled) setPhase('idle'); });
    return () => {
      cancelled = true;
      active.current = false;
      const r = rec.current;
      if (!r) return;
      r.stream.getTracks().forEach((track) => track.stop());
      if (r.state !== 'inactive') r.stop();
    };
  }, [courseId, def.id]);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  const stop = () => {
    const r = rec.current;
    if (!r || r.state === 'inactive') return;
    setPhase('saving');
    r.stop();
    r.stream.getTracks().forEach((track) => track.stop());
  };
  useEffect(() => {
    if (!recording) return;
    const tick = setInterval(() => setSeconds((s) => s + 1), 1000);
    const limit = setTimeout(stop, max * 1000);
    return () => { clearInterval(tick); clearTimeout(limit); };
  }, [recording, max]);

  const start = async () => {
    setErr(null);
    setPhase('starting');
    let stream: MediaStream | undefined;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!active.current) { stream.getTracks().forEach((t) => t.stop()); return; }
      const mime = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus'].find((m) => MediaRecorder.isTypeSupported(m));
      const r = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
      const chunks: Blob[] = [];
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = async () => {
        r.stream.getTracks().forEach((t) => t.stop());
        rec.current = null;
        if (!active.current) return;
        try {
          const blob = new Blob(chunks, { type: r.mimeType });
          if (!blob.size) throw new Error('Empty recording');
          await putAttachment(courseId, def.id, 'recording', blob);
          if (!active.current) return;
          setUrl(URL.createObjectURL(blob));
          st.save({ hasRecording: true, ticks });
        } catch { setErr('Could not save your recording. Try again or skip this exercise.'); }
        finally { setPhase('idle'); }
      };
      r.start(); rec.current = r; setSeconds(0); setPhase('recording');
    } catch {
      stream?.getTracks().forEach((t) => t.stop());
      setPhase('idle');
      setErr('Microphone unavailable. You can listen to the model and skip this exercise.');
    }
  };
  const remove = async () => {
    if (!confirm('Delete your saved recording from this device?')) return;
    await deleteAttachment(courseId, def.id, 'recording');
    setUrl(null);
    st.save({ hasRecording: false, ticks }, st.complete);
  };
  const done = (skipped = false) => st.save({ hasRecording: !!url, ticks, skipped }, true);

  return (
    <Frame kind="Speak" complete={st.complete}>
      <div className="prompt"><Md src={def.prompt} block /></div>
      {def.model && <div className="model-row"><span className="eyebrow">Model</span><AudioClip media={def.model} assetUrl={assetUrl} complete /></div>}
      <div className="rec">
        {!recording ? <button type="button" className="btn primary" onClick={start} disabled={busy || st.complete}>{phase === 'saving' ? 'Saving…' : url ? 'Record again' : 'Record'}</button>
          : <button type="button" className="btn danger" onClick={stop}>■ Stop ({max - seconds}s)</button>}
        {url && <audio controls src={url} className="rec-audio" />}
        {url && <button type="button" className="btn ghost small" disabled={busy} onClick={remove}>Delete</button>}
        {url && <button type="button" className="btn ghost small" onClick={async () => { const b = await getAttachment(courseId, def.id, 'recording'); if (b) download(b, `${def.id}.${b.type.includes('mp4') ? 'm4a' : b.type.includes('ogg') ? 'ogg' : 'webm'}`); }}>Export</button>}
      </div>
      {err && <p className="dim small">{err}</p>}
      {def.rubric && (
        <ul className="rubric">{def.rubric.map((r, i) => <li key={i}><label><input type="checkbox" checked={ticks[i]} disabled={busy || st.complete} onChange={(e) => { const t = [...ticks]; t[i] = e.target.checked; setTicks(t); }} /> <span><Md src={r} /></span></label></li>)}</ul>
      )}
      {!st.complete && <div className="row"><button className="btn primary" onClick={() => done()} disabled={!url || busy}>Done</button><button className="btn ghost small" disabled={busy} onClick={() => done(true)}>Skip — I can't record on this device</button></div>}
      {st.complete && st.data?.skipped && <p className="dim small">Skipped.</p>}
      {st.complete && def.explanation && <Feedback ok why={def.explanation}>Done.</Feedback>}
    </Frame>
  );
}
