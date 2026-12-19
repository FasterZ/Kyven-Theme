import React, { useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPalette, faSave, faCopy, faSyncAlt } from '@fortawesome/free-solid-svg-icons';
import http, { httpErrorToHuman } from '@/api/http';
import Can from '@/components/elements/Can';
import { useServer, apiBase, useData, FeatureGate, PageHeading, LoadError, Empty } from './shared';

interface OptionsData { options: Record<string, string | number | boolean>; revision: string; backup?: string; }
const colors: Array<[string, string, string]> = [
    ['0', 'Black', '#000000'], ['1', 'Dark blue', '#0000aa'], ['2', 'Dark green', '#00aa00'], ['3', 'Dark aqua', '#00aaaa'],
    ['4', 'Dark red', '#aa0000'], ['5', 'Dark purple', '#aa00aa'], ['6', 'Gold', '#ffaa00'], ['7', 'Gray', '#aaaaaa'],
    ['8', 'Dark gray', '#555555'], ['9', 'Blue', '#5555ff'], ['a', 'Green', '#55ff55'], ['b', 'Aqua', '#55ffff'],
    ['c', 'Red', '#ff5555'], ['d', 'Light purple', '#ff55ff'], ['e', 'Yellow', '#ffff55'], ['f', 'White', '#ffffff'],
];
const formats: Array<[string, string]> = [['l', 'Bold'], ['o', 'Italic'], ['n', 'Underline'], ['m', 'Strikethrough'], ['r', 'Reset']];

const renderPreview = (text: string) => {
    const tokens = text.split(/(§[0-9a-fk-or])/gi);
    let color = '#e5e7eb'; let bold = false; let italic = false; let underline = false; let strike = false;
    return tokens.map((part, index) => {
        if (/^§[0-9a-f]$/i.test(part)) { color = colors.find(([code]) => code === part.slice(1).toLowerCase())?.[2] || '#e5e7eb'; bold = false; italic = false; underline = false; strike = false; return null; }
        if (/^§[k-or]$/i.test(part)) {
            const code = part.slice(1).toLowerCase();
            if (code === 'l') bold = true;
            else if (code === 'o') italic = true;
            else if (code === 'n') underline = true;
            else if (code === 'm') strike = true;
            else if (code === 'r') { color = '#e5e7eb'; bold = false; italic = false; underline = false; strike = false; }
            return null;
        }
        if (!part) return null;
        return <span key={index} style={{ color, fontWeight: bold ? 800 : 500, fontStyle: italic ? 'italic' : 'normal', textDecoration: [underline ? 'underline' : '', strike ? 'line-through' : ''].filter(Boolean).join(' ') }}>{part}</span>;
    });
};

const MotdMaker = () => {
    const server = useServer(); const url = `${apiBase(server.id)}/options`;
    const { data, error, mutate } = useData<OptionsData>(url);
    const [draft, setDraft] = useState<string | null>(null); const [pending, setPending] = useState(false); const [failure, setFailure] = useState(''); const [message, setMessage] = useState('');
    const input = useRef<HTMLInputElement>(null);
    const value = draft ?? String(data?.options.motd ?? '');
    const changed = !!data && value !== String(data.options.motd ?? '');

    const insert = (code: string) => {
        const element = input.current; const start = element?.selectionStart ?? value.length; const end = element?.selectionEnd ?? start;
        const updated = value.slice(0, start) + `§${code}` + value.slice(end);
        setDraft(updated); setMessage('');
        requestAnimationFrame(() => { element?.focus(); element?.setSelectionRange(start + 2, start + 2); });
    };

    const save = () => {
        if (!data || !changed || pending) return;
        setPending(true); setFailure(''); setMessage('');
        http.put(url, { revision: data.revision, options: { motd: value } }).then(({ data: result }: { data: OptionsData }) => {
            mutate(result, false); setDraft(null); setMessage(`MOTD saved. Restart the server to apply it. Previous file backed up as ${result.backup}.`);
        }).catch((e) => setFailure(httpErrorToHuman(e))).finally(() => setPending(false));
    };

    const copy = async () => {
        try { await navigator.clipboard.writeText(value); setMessage('Formatted MOTD copied.'); }
        catch { setFailure('Clipboard access is unavailable. Select and copy the formatted MOTD manually.'); }
    };

    return <div className={'mc-page'}><PageHeading title={'MOTD Maker'} description={'Format and preview the Minecraft server list message.'}><button type={'button'} className={'bh-button'} onClick={() => mutate()}><FontAwesomeIcon icon={faSyncAlt} />Reload</button></PageHeading>
        <LoadError error={error} />{failure && <p className={'bh-error'} role={'alert'}>{failure}</p>}{message && <p className={'mc-success'} role={'status'}>{message}</p>}
        {!data && !error ? <Empty>Loading server properties…</Empty> : data && <>
            <section className={'bh-panel mc-detail-block mc-motd-card'}><h2><FontAwesomeIcon icon={faPalette} />Formatting</h2><p className={'mc-muted'}>Click a colour or style to insert its legacy Minecraft code at the cursor. The code is saved as a Unicode section sign in <code>server.properties</code>.</p>
                <div className={'mc-motd-colors'}>{colors.map(([code, name, color]) => <button type={'button'} key={code} title={`${name} · §${code}`} aria-label={`${name} colour`} style={{ '--motd-color': color } as React.CSSProperties} onClick={() => insert(code)}><span>§{code}</span></button>)}</div>
                <div className={'mc-motd-formats'}>{formats.map(([code, name]) => <button type={'button'} key={code} className={'bh-button'} onClick={() => insert(code)}>{name} <code>§{code}</code></button>)}</div>
                <label className={'mc-motd-input'}>Server list message<input ref={input} type={'text'} value={value} maxLength={500} onChange={(event) => { setDraft(event.target.value); setMessage(''); }} disabled={pending} placeholder={'A Minecraft Server'} aria-label={'Formatted Minecraft MOTD'} /><small>{value.length} / 500 characters · use <code>§r</code> to reset styles</small></label>
                <div className={'mc-motd-preview-wrap'}><small>Server list preview</small><div className={'mc-motd-preview'}><span className={'mc-motd-icon'}>✦</span><div><strong>{renderPreview(value) || 'Your server name'}</strong><span>Version 1.21.x · Click to join</span></div><span className={'mc-motd-signal'}>▂▄▆█</span></div></div>
                <div className={'mc-options-actions'}><p>{changed ? 'Unsaved MOTD change' : 'No unsaved changes'}</p><button type={'button'} className={'bh-button'} onClick={copy}><FontAwesomeIcon icon={faCopy} />Copy</button><Can action={'file.update'}><Can action={'file.create'}><button type={'button'} className={'bh-button bh-primary'} disabled={!changed || pending} onClick={save}><FontAwesomeIcon icon={faSave} />{pending ? 'Saving…' : 'Save MOTD'}</button></Can></Can></div>
            </section>
            <p className={'mc-notice'}>Saving updates only the <code>motd</code> property, creates a timestamped backup, and does not restart the server. Restart it when convenient to apply the new message.</p>
        </>}
    </div>;
};
export default () => <FeatureGate options><MotdMaker /></FeatureGate>;
