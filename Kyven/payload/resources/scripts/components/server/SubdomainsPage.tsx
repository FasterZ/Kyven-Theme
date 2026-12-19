import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGlobe, faCopy, faTrash, faPlus, faSyncAlt } from '@fortawesome/free-solid-svg-icons';
import http, { httpErrorToHuman } from '@/api/http';
import Can from '@/components/elements/Can';
import { Dialog } from '@/components/elements/dialog';
import { ServerContext } from '@/state/server';
import useSWR from 'swr';
import { Empty, LoadError, PageHeading } from './minecraft/shared';

interface ManagedDomain { id: number | null; domain: string; record_type?: string; }
interface SubdomainRecord { id: number; label: string; hostname: string; domain?: string; target: string; port: number; created_at: string; }
interface SubdomainData { enabled: boolean; domain: string; domains: ManagedDomain[]; record: SubdomainRecord | null; }

export default () => {
    const server = ServerContext.useStoreState((state) => state.server.data!);
    const url = `/api/client/servers/${server.id}/kyven/subdomain`;
    const { data, error, mutate } = useSWR<SubdomainData>(url, () => http.get(url).then((response) => response.data));
    const [label, setLabel] = useState('');
    const [domainId, setDomainId] = useState('');
    const [pending, setPending] = useState(false);
    const [failure, setFailure] = useState('');
    const [message, setMessage] = useState('');
    const [confirmDelete, setConfirmDelete] = useState(false);

    const domains = data?.domains || [];
    useEffect(() => {
        if (!domains.length) return;
        const selectedStillExists = domains.some((item) => String(item.id ?? '') === domainId);
        if (!selectedStillExists) setDomainId(String(domains[0].id ?? ''));
    }, [data?.domains, domainId]);
    const selectedDomain = domains.find((item) => String(item.id ?? '') === domainId) || domains[0];

    const create = (event: React.FormEvent) => {
        event.preventDefault();
        if (pending || !selectedDomain || !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label)) return;
        setPending(true); setFailure(''); setMessage('');
        const payload: { label: string; domain_id?: number } = { label };
        if (selectedDomain.id) payload.domain_id = selectedDomain.id;
        http.post(url, payload).then(({ data: result }) => {
            mutate({ ...data!, record: { ...result.record, domain: selectedDomain.domain } }, false);
            setLabel('');
            setMessage('DNS records created. DNS changes can take time to propagate.');
        }).catch((e) => setFailure(httpErrorToHuman(e))).finally(() => setPending(false));
    };

    const remove = () => {
        if (!data?.record || pending) return;
        setPending(true); setFailure(''); setMessage('');
        http.delete(`${url}/${data.record.id}`).then(() => {
            mutate({ ...data, record: null }, false);
            setConfirmDelete(false);
            setMessage('The managed DNS records were removed.');
        }).catch((e) => setFailure(httpErrorToHuman(e))).finally(() => setPending(false));
    };

    const copy = async () => {
        if (!data?.record) return;
        try {
            await navigator.clipboard.writeText(data.record.hostname);
            setMessage('Hostname copied.');
        } catch {
            setFailure('Clipboard access is unavailable. Select and copy the hostname manually.');
        }
    };

    return <div className={'mc-page'}>
        <PageHeading title={'Subdomains'} description={'Create a DNS-backed game address for this server.'}><button className={'bh-button'} type={'button'} onClick={() => mutate()}><FontAwesomeIcon icon={faSyncAlt} />Refresh</button></PageHeading>
        <LoadError error={error} />
        {failure && <p className={'bh-error'} role={'alert'}>{failure}</p>}{message && <p className={'mc-success'} role={'status'}>{message}</p>}
        {!data && !error ? <Empty>Loading subdomain settings…</Empty> : data && !data.enabled ? <section className={'bh-panel mc-detail-block'}><h2>Subdomains are not enabled</h2><p className={'mc-muted'}>Ask a panel administrator to enable Cloudflare DNS, add a managed domain and configure the scoped DNS token.</p></section> : data && <>
            <section className={'bh-panel mc-detail-block mc-subdomain-card'}>
                <div className={'mc-subdomain-heading'}><span className={'mc-overview-icon'}><FontAwesomeIcon icon={faGlobe} /></span><div><h2>Managed address</h2><p className={'mc-muted'}>{data.record?.domain || selectedDomain?.domain || data.domain}</p></div></div>
                <p>Kyven creates DNS-only records for the server's primary allocation. A Minecraft SRV record is added automatically when the allocation uses a non-default port.</p>
                {data.record ? <div className={'mc-subdomain-record'}>
                    <div><small>Server address</small><strong>{data.record.hostname}</strong><span>Target {data.record.target} · Port {data.record.port}{data.record.port !== 25565 ? ' · SRV configured' : ''}</span></div>
                    <div className={'mc-subdomain-actions'}><button className={'bh-button'} type={'button'} onClick={copy}><FontAwesomeIcon icon={faCopy} />Copy address</button><Can action={'allocation.update'}><button className={'bh-button mc-rcon-danger'} type={'button'} disabled={pending} onClick={() => setConfirmDelete(true)}><FontAwesomeIcon icon={faTrash} />Remove</button></Can></div>
                </div> : <Can action={'allocation.create'}><form className={'mc-subdomain-create'} onSubmit={create}>
                    {domains.length > 1 && <label>Domain<select value={domainId} onChange={(event) => setDomainId(event.target.value)} disabled={pending} required>{domains.map((item) => <option key={item.id ?? item.domain} value={String(item.id ?? '')}>{item.domain}</option>)}</select></label>}
                    <label>Choose a subdomain<input value={label} onChange={(event) => setLabel(event.target.value.toLowerCase())} placeholder={'my-server'} pattern={'[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?'} maxLength={63} autoComplete={'off'} required /><small>{label ? `${label}.${selectedDomain?.domain || data.domain}` : `your-name.${selectedDomain?.domain || data.domain}`} · lowercase letters, numbers, and interior hyphens</small></label>
                    <button className={'bh-button bh-primary'} type={'submit'} disabled={pending || !selectedDomain || !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label)}><FontAwesomeIcon icon={faPlus} />{pending ? 'Creating…' : 'Create subdomain'}</button>
                </form></Can>}
            </section>
            <p className={'mc-notice'}>Only DNS records created by Kyven are managed here. Existing records are never overwritten. Removing this hostname does not change the server's allocation.</p>
        </>}
        <Dialog.Confirm open={confirmDelete} onClose={() => setConfirmDelete(false)} title={'Remove this subdomain?'} confirm={pending ? 'Removing…' : 'Remove DNS records'} onConfirmed={remove}><p>Kyven will delete its Cloudflare game and SRV records for <strong>{data?.record?.hostname}</strong>. This does not delete any other records or alter the server allocation.</p></Dialog.Confirm>
    </div>;
};
