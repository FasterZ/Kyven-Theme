import React, { useMemo, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBolt, faSyncAlt, faUserShield, faBan, faUserMinus, faUserPlus } from '@fortawesome/free-solid-svg-icons';
import http, { httpErrorToHuman } from '@/api/http';
import { Dialog } from '@/components/elements/dialog';
import { useServer, apiBase, useData, LoadError, Empty } from './shared';

interface RconRoster {
    online: number;
    max: number;
    players: string[];
    updated_at: string;
}

const actions = [
    { id: 'kick', title: 'Kick', icon: faUserMinus, tone: '' },
    { id: 'ban', title: 'Ban', icon: faBan, tone: 'danger' },
    { id: 'pardon', title: 'Unban', icon: faUserPlus, tone: '' },
    { id: 'whitelist_add', title: 'Whitelist', icon: faUserShield, tone: '' },
    { id: 'whitelist_remove', title: 'Remove whitelist', icon: faUserMinus, tone: '' },
    { id: 'op', title: 'Make operator', icon: faBolt, tone: '' },
    { id: 'deop', title: 'Remove operator', icon: faBolt, tone: '' },
] as const;

export default () => {
    const server = useServer();
    const base = apiBase(server.id);
    const { data, error, mutate } = useData<RconRoster>(`${base}/rcon/players`, 10000);
    const [player, setPlayer] = useState('');
    const [reason, setReason] = useState('');
    const [confirm, setConfirm] = useState<(typeof actions)[number] | null>(null);
    const [pending, setPending] = useState(false);
    const [failure, setFailure] = useState('');
    const [message, setMessage] = useState('');
    const validPlayer = useMemo(() => /^[A-Za-z0-9_]{1,16}$/.test(player), [player]);

    const send = () => {
        if (!confirm || !validPlayer || pending) return;
        setPending(true);
        setFailure('');
        setMessage('');
        http.post(`${base}/rcon/actions`, {
            action: confirm.id,
            player,
            reason: ['kick', 'ban'].includes(confirm.id) ? reason : undefined,
            confirm: true,
        }).then(({ data: result }) => {
            setMessage(result.message || 'RCON action sent.');
            setConfirm(null);
            setReason('');
            mutate();
        }).catch((e) => setFailure(httpErrorToHuman(e))).finally(() => setPending(false));
    };

    return <section className={'bh-panel mc-detail-block mc-rcon-card'}>
        <header className={'mc-rcon-heading'}>
            <div><h2><FontAwesomeIcon icon={faBolt} />RCON controls</h2><p className={'mc-muted'}>Direct Java RCON · independent from Kyven Utils Bridge</p></div>
            <button type={'button'} className={'bh-button'} onClick={() => mutate()} disabled={pending}><FontAwesomeIcon icon={faSyncAlt} />Refresh</button>
        </header>
        <p className={'mc-notice'}>Requires <code>enable-rcon=true</code> and a strong <code>rcon.password</code> in <code>server.properties</code>. Assign <code>rcon.port</code> as an additional allocation for this server and allow the panel host to reach that node port. RCON is unencrypted; keep it restricted to trusted network paths.</p>
        <LoadError error={error} />
        {!data && !error ? <Empty>Connecting to server RCON…</Empty> : data && <>
            <div className={'mc-rcon-roster-meta'}><strong>{data.online} / {data.max} players online</strong><small>RCON list · {new Date(data.updated_at).toLocaleTimeString()}</small></div>
            {data.players.length ? <div className={'mc-rcon-players'} aria-label={'RCON online player list'}>{data.players.map((name) => <button type={'button'} key={name} className={player === name ? 'selected' : ''} onClick={() => setPlayer(name)}>{name}</button>)}</div> : <p className={'mc-muted'}>No online player names were returned by RCON.</p>}
        </>}
        <div className={'mc-rcon-target'}>
            <label>Player name<input aria-label={'RCON player name'} value={player} onChange={(e) => setPlayer(e.target.value)} placeholder={'Minecraft username'} maxLength={16} autoComplete={'off'} /></label>
            <small>Use a Java username (1–16 letters, numbers or underscores). For unban and whitelist removal, the player may be offline.</small>
        </div>
        <div className={'mc-rcon-actions'}>{actions.map((action) => <button type={'button'} key={action.id} className={`bh-button ${action.id === 'ban' ? 'mc-rcon-danger' : ''}`} disabled={!validPlayer || pending} onClick={() => { setFailure(''); setMessage(''); setConfirm(action); }}><FontAwesomeIcon icon={action.icon} />{action.title}</button>)}</div>
        {failure && <p className={'bh-error'} role={'alert'}>{failure}</p>}{message && <p className={'mc-success'} role={'status'}>{message}</p>}
        <Dialog.Confirm open={!!confirm} onClose={() => setConfirm(null)} title={`${confirm?.title ?? 'Confirm'} ${player || 'player'}?`} confirm={pending ? 'Sending…' : `Confirm ${confirm?.title ?? 'action'}`} onConfirmed={send}>
            <p>This command is sent directly to the Minecraft server over RCON. It is recorded in the panel activity log.</p>
            {confirm && ['kick', 'ban'].includes(confirm.id) && <label>Reason (optional)<input value={reason} onChange={(e) => setReason(e.target.value)} maxLength={100} placeholder={'Reason shown to the player'} /></label>}
        </Dialog.Confirm>
    </section>;
};
