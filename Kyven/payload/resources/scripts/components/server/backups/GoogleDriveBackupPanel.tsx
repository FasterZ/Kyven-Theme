import React, { useCallback, useEffect, useRef, useState } from 'react';
import useSWR from 'swr';
import tw from 'twin.macro';
import http, { httpErrorToHuman } from '@/api/http';
import loadDirectory, { FileObject } from '@/api/server/files/loadDirectory';
import Can from '@/components/elements/Can';
import Spinner from '@/components/elements/Spinner';
import { usePermissions } from '@/plugins/usePermissions';
import { ServerContext } from '@/state/server';

type DriveBackup = {
    id: number;
    file_name: string;
    google_email: string | null;
    file_size: number;
    status: 'queued' | 'processing' | 'completed' | 'failed' | 'expired' | string;
    drive_url: string | null;
    created_at: string;
    completed_at: string | null;
    error_message: string | null;
};
type DriveSettings = { auto_enabled: boolean; interval_hours: number; retention_count: number; ignored_paths: string[]; next_run_at: string | null };
type DriveData = { available: boolean; queue_ready: boolean; account: { email: string } | null; settings: DriveSettings; backups: DriveBackup[] };

const formatBytes = (value: number): string => {
    if (!value) return '—';
    if (value < 1024 * 1024) return `${(value / 1024).toFixed(0)} KB`;
    if (value < 1024 * 1024 * 1024) return `${(value / (1024 * 1024)).toFixed(1)} MB`;
    return `${(value / (1024 * 1024 * 1024)).toFixed(2)} GB`;
};

const dateLabel = (value: string | null): string => value ? new Date(value).toLocaleString() : '—';

const DriveHistory = ({ backups }: { backups: DriveBackup[] }) => <div css={tw`mt-6`}>
    <h3 css={tw`mb-2 text-sm font-semibold text-neutral-100`}>Google Drive backup history</h3>
    {!backups.length ? <p css={tw`rounded border border-neutral-700 p-3 text-sm text-neutral-400`}>No Kyven Drive backups have been created for this server yet.</p> : <div css={tw`overflow-x-auto rounded border border-neutral-700`}>
        <table css={tw`w-full min-w-[620px] text-left text-sm`}>
            <thead css={tw`bg-neutral-900 text-xs uppercase text-neutral-400`}><tr><th css={tw`p-3`}>File</th><th css={tw`p-3`}>Status</th><th css={tw`p-3`}>Size</th><th css={tw`p-3`}>Created</th><th css={tw`p-3`}></th></tr></thead>
            <tbody>{backups.map((backup) => <tr key={backup.id} css={tw`border-t border-neutral-700`}>
                <td css={tw`max-w-[240px] truncate p-3 text-neutral-200`}>{backup.file_name}{backup.google_email && <small css={tw`block truncate text-neutral-500`}>Google account: {backup.google_email}</small>}{backup.error_message && <small css={tw`block whitespace-normal text-red-300`}>{backup.error_message}</small>}</td>
                <td css={tw`p-3 capitalize text-neutral-300`}>{backup.status}</td>
                <td css={tw`p-3 text-neutral-300`}>{formatBytes(backup.file_size)}</td>
                <td css={tw`p-3 text-neutral-400`}>{dateLabel(backup.completed_at || backup.created_at)}</td>
                <td css={tw`p-3 text-right`}>{backup.drive_url && <a href={backup.drive_url} target={'_blank'} rel={'noopener noreferrer'} css={tw`text-blue-300 hover:text-blue-200`}>Open in Drive</a>}</td>
            </tr>)}</tbody>
        </table>
    </div>}
    <p css={tw`mt-2 text-xs text-neutral-500`}>Drive files belong to the Google account shown for each backup. Disconnecting stops scheduled backups but does not delete files already stored there.</p>
</div>;

const GoogleDriveBackupPanel = () => {
    const server = ServerContext.useStoreState((state) => state.server.data!);
    const endpoint = `/api/client/servers/${server.id}/kyven/drive`;
    const [canReadFiles] = usePermissions('file.read');
    const { data, error, mutate } = useSWR<DriveData>(endpoint, () => http.get(endpoint).then((response) => response.data));
    const hydrated = useRef(false);
    const [autoEnabled, setAutoEnabled] = useState(false);
    const [intervalHours, setIntervalHours] = useState(24);
    const [retentionCount, setRetentionCount] = useState(10);
    const [ignoredPaths, setIgnoredPaths] = useState<string[]>([]);
    const [directory, setDirectory] = useState('/');
    const [files, setFiles] = useState<FileObject[]>([]);
    const [loadingFiles, setLoadingFiles] = useState(false);
    const [fileError, setFileError] = useState('');
    const [pending, setPending] = useState(false);
    const [failure, setFailure] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (!data || hydrated.current) return;
        setAutoEnabled(data.settings.auto_enabled);
        setIntervalHours(data.settings.interval_hours || 24);
        setRetentionCount(data.settings.retention_count || 10);
        setIgnoredPaths(data.settings.ignored_paths || []);
        hydrated.current = true;
    }, [data]);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const result = params.get('kyvenDrive');
        if (!result) return;
        const messages: Record<string, string> = {
            connected: 'Google Drive account linked. Your OAuth tokens are stored encrypted by the panel.',
            cancelled: 'Google Drive account linking was cancelled.',
            expired: 'The Google Drive link request expired. Start the account link again.',
            license: 'The Kyven license is not currently authorized, so Google Drive linking could not finish.',
            permission: 'Your server backup permissions changed before Google Drive linking completed.',
            refresh: 'Google did not return offline access. Re-link the account and approve offline access.',
            busy: 'Wait for the active Drive backup to finish before switching Google accounts.',
            error: 'Google Drive account linking failed. Check the OAuth setup and try again.',
        };
        setMessage(messages[result] || messages.error);
        params.delete('kyvenDrive');
        const query = params.toString();
        window.history.replaceState({}, '', `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`);
        mutate();
    }, [mutate]);

    const refreshFiles = useCallback(async () => {
        if (!canReadFiles) {
            setFiles([]);
            setFileError('');
            setLoadingFiles(false);
            return;
        }
        setLoadingFiles(true);
        setFileError('');
        try {
            setFiles(await loadDirectory(server.uuid, directory));
        } catch (e) {
            setFileError(httpErrorToHuman(e));
        } finally {
            setLoadingFiles(false);
        }
    }, [server.uuid, directory, canReadFiles]);

    useEffect(() => { refreshFiles(); }, [refreshFiles]);

    const hasActiveBackup = (data?.backups || []).some((backup) => ['queued', 'processing'].includes(backup.status));
    useEffect(() => {
        if (!hasActiveBackup) return;
        const timer = window.setInterval(() => mutate(), 10000);
        return () => window.clearInterval(timer);
    }, [hasActiveBackup, mutate]);

    const connect = async () => {
        setPending(true); setFailure(''); setMessage('');
        try {
            const { data: response } = await http.post(`${endpoint}/connect`);
            if (!response?.authorization_url) throw new Error('The panel did not return a Google authorization URL.');
            window.location.assign(response.authorization_url);
        } catch (e) {
            setFailure(httpErrorToHuman(e));
            setPending(false);
        }
    };

    const disconnect = async () => {
        if (!window.confirm('Disconnect this Google Drive account? Existing files in Drive will remain.')) return;
        setPending(true); setFailure(''); setMessage('');
        try {
            await http.delete(`${endpoint}/connect`);
            setMessage('Google Drive disconnected. Existing files in Drive were not deleted.');
            hydrated.current = false;
            await mutate();
        } catch (e) {
            setFailure(httpErrorToHuman(e));
        } finally {
            setPending(false);
        }
    };

    const saveSettings = async (event: React.FormEvent) => {
        event.preventDefault();
        setPending(true); setFailure(''); setMessage('');
        try {
            await http.put(`${endpoint}/settings`, { auto_enabled: autoEnabled, interval_hours: intervalHours, retention_count: retentionCount, ignored_paths: ignoredPaths });
            setMessage('Google Drive backup settings saved.');
            await mutate();
        } catch (e) {
            setFailure(httpErrorToHuman(e));
        } finally {
            setPending(false);
        }
    };

    const createBackup = async () => {
        setPending(true); setFailure(''); setMessage('');
        try {
            await http.post(`${endpoint}/backups`);
            setMessage('Google Drive backup queued. This page refreshes the status automatically.');
            await mutate();
        } catch (e) {
            setFailure(httpErrorToHuman(e));
        } finally {
            setPending(false);
        }
    };

    const toggleExcluded = (path: string) => setIgnoredPaths((current) => current.includes(path) ? current.filter((item) => item !== path) : [...current, path]);
    const pathFor = (name: string) => {
        const rootRelativeDirectory = directory.replace(/^\/+|\/+$/g, '');
        return rootRelativeDirectory ? `${rootRelativeDirectory}/${name}` : name;
    };
    const parentDirectory = directory === '/' ? null : `/${directory.split('/').filter(Boolean).slice(0, -1).join('/')}${directory.split('/').filter(Boolean).length > 1 ? '/' : ''}`;

    return <section css={tw`mt-8 rounded-lg border border-neutral-700 bg-neutral-800 p-4 sm:p-5`}>
        <header css={tw`mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-neutral-700 pb-4`}>
            <div><h2 css={tw`text-lg font-semibold text-neutral-100`}>Google Drive backups</h2><p css={tw`mt-1 text-sm text-neutral-400`}>Store server archives in the linked Google account, independently of the panel’s normal backup listing.</p></div>
            {data?.account ? <div css={tw`flex flex-wrap items-center gap-2`}><span css={tw`rounded-full bg-neutral-700 px-3 py-1 text-xs text-neutral-200`}>{data.account.email}</span><Can action={['backup.create', 'backup.download']}><button type={'button'} css={tw`rounded bg-neutral-700 px-3 py-2 text-sm text-neutral-100 hover:bg-neutral-600 disabled:opacity-50`} onClick={disconnect} disabled={pending || hasActiveBackup}>{hasActiveBackup ? 'Backup running' : 'Disconnect'}</button></Can></div> : null}
        </header>

        {failure && <p css={tw`mb-3 rounded border border-red-700 bg-red-900/20 p-3 text-sm text-red-200`} role={'alert'}>{failure}</p>}
        {message && <p css={tw`mb-3 rounded border border-green-700 bg-green-900/20 p-3 text-sm text-green-200`} role={'status'}>{message}</p>}
        {error && <p css={tw`mb-3 rounded border border-red-700 p-3 text-sm text-red-200`} role={'alert'}>{httpErrorToHuman(error)}</p>}
        {data && !data.queue_ready && <p css={tw`mb-3 rounded border border-yellow-700 bg-yellow-900/20 p-3 text-sm text-yellow-100`} role={'status'}>Drive backups need an asynchronous queue connection and active queue worker. Manual and automatic uploads are disabled while the queue connection is set to sync.</p>}
        {!data ? <Spinner size={'small'} centered /> : !data.available ? <>
            <div css={tw`rounded border border-yellow-700 bg-yellow-900/20 p-3 text-sm text-yellow-100`}>
                Google Drive OAuth is not configured by the panel administrator. The OAuth client ID, client secret, and approved callback URL must be set in the panel environment.
            </div>
            <DriveHistory backups={data.backups} />
        </> : !data.account ? <>
            <Can action={['backup.create', 'backup.download']} renderOnError={<p css={tw`text-sm text-neutral-300`}>Ask a server administrator to grant backup create and download permissions before linking Google Drive.</p>}>
                <div css={tw`flex flex-col items-start gap-3`}>
                    <p css={tw`text-sm text-neutral-300`}>Link your Google account to create manual or scheduled backups. Kyven requests Drive file access only for backup files and folders it creates.</p>
                    <button type={'button'} css={tw`rounded bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-50`} onClick={connect} disabled={pending}>{pending ? 'Opening Google…' : 'Link Google Drive'}</button>
                </div>
            </Can>
            <DriveHistory backups={data.backups} />
        </> : <>
            <div css={tw`mb-4 grid gap-3 rounded border border-neutral-700 bg-neutral-900/40 p-3 sm:grid-cols-3`}>
                <div><strong css={tw`block text-sm text-neutral-100`}>Manual backup</strong><span css={tw`text-xs text-neutral-400`}>Creates an archive, uploads it, then removes the temporary panel copy.</span></div>
                <div><strong css={tw`block text-sm text-neutral-100`}>Automatic schedule</strong><span css={tw`text-xs text-neutral-400`}>{data.settings.auto_enabled ? `Every ${data.settings.interval_hours} hour(s)` : 'Off'}{data.settings.next_run_at ? ` · next ${dateLabel(data.settings.next_run_at)}` : ''}</span></div>
                <div><strong css={tw`block text-sm text-neutral-100`}>Retention</strong><span css={tw`text-xs text-neutral-400`}>Keep the newest {data.settings.retention_count} backups in this linked account.</span></div>
            </div>

            <Can action={['backup.create', 'backup.download']}>
                <form onSubmit={saveSettings} css={tw`space-y-4`}>
                    <div css={tw`grid gap-3 sm:grid-cols-3`}>
                        <label css={tw`flex items-center gap-2 text-sm text-neutral-200`}><input type={'checkbox'} checked={autoEnabled} onChange={(event) => setAutoEnabled(event.target.checked)} disabled={!data.queue_ready && !autoEnabled} />Automatic backups</label>
                        <label css={tw`text-sm text-neutral-200`}>Interval (hours)<input css={tw`mt-1 block w-full rounded border border-neutral-600 bg-neutral-900 px-3 py-2 text-neutral-100`} type={'number'} min={1} max={168} value={intervalHours} onChange={(event) => setIntervalHours(Math.max(1, Math.min(168, Number(event.target.value) || 1)))} disabled={!autoEnabled} /></label>
                        <label css={tw`text-sm text-neutral-200`}>Retention count<input css={tw`mt-1 block w-full rounded border border-neutral-600 bg-neutral-900 px-3 py-2 text-neutral-100`} type={'number'} min={1} max={100} value={retentionCount} onChange={(event) => setRetentionCount(Math.max(1, Math.min(100, Number(event.target.value) || 1)))} /></label>
                    </div>

                    <Can action={'file.read'}>
                        <div css={tw`rounded border border-neutral-700 p-3`}>
                            <div css={tw`mb-2 flex flex-wrap items-center justify-between gap-2`}>
                                <strong css={tw`text-sm text-neutral-100`}>Files and folders to exclude</strong>
                                <div css={tw`flex gap-2`}>
                                    {parentDirectory !== null && <button type={'button'} css={tw`rounded bg-neutral-700 px-2 py-1 text-xs text-neutral-100`} onClick={() => setDirectory(parentDirectory)}>Up one level</button>}
                                    <button type={'button'} css={tw`rounded bg-neutral-700 px-2 py-1 text-xs text-neutral-100`} onClick={() => setDirectory('/')}>Root</button>
                                </div>
                            </div>
                            <p css={tw`mb-2 text-xs text-neutral-400`}>Current folder: <code>{directory}</code>. Checked paths are excluded; leave everything unchecked to include the full server tree and respect its <code>.pteroignore</code>.</p>
                            {fileError && <p css={tw`mb-2 text-xs text-red-300`} role={'alert'}>{fileError}</p>}
                            {loadingFiles ? <Spinner size={'small'} /> : !files.length ? <p css={tw`py-2 text-xs text-neutral-400`}>This folder is empty.</p> : <ul css={tw`max-h-64 divide-y divide-neutral-700 overflow-auto`}>
                                {files.map((file) => {
                                    const path = pathFor(file.name);
                                    return <li key={file.key + path} css={tw`flex items-center justify-between gap-3 py-2`}>
                                        <div css={tw`flex min-w-0 items-center gap-2`}>
                                            {file.isFile ? <span aria-hidden={true}>📄</span> : <span aria-hidden={true}>📁</span>}
                                            {file.isFile ? <span css={tw`truncate text-sm text-neutral-200`}>{file.name}</span> : <button type={'button'} css={tw`truncate text-left text-sm text-blue-300 hover:text-blue-200`} onClick={() => setDirectory(`${directory === '/' ? '' : directory.replace(/\/$/, '')}/${file.name}/`)}>{file.name}/</button>}
                                        </div>
                                        <label css={tw`flex flex-shrink-0 items-center gap-2 text-xs text-neutral-300`}><input type={'checkbox'} checked={ignoredPaths.includes(path)} disabled={!ignoredPaths.includes(path) && ignoredPaths.length >= 100} onChange={() => toggleExcluded(path)} />Exclude</label>
                                    </li>;
                                })}
                            </ul>}
                            {ignoredPaths.length > 0 && <p css={tw`mt-2 text-xs text-yellow-100`}>Custom exclusions replace the server’s <code>.pteroignore</code> file for this archive. {ignoredPaths.length} path(s) selected.</p>}
                            {ignoredPaths.length >= 100 && <p css={tw`mt-1 text-xs text-yellow-100`}>Maximum of 100 excluded paths reached.</p>}
                        </div>
                    </Can>

                    <div css={tw`flex flex-wrap items-center justify-between gap-3`}>
                        <button type={'submit'} css={tw`rounded bg-neutral-700 px-4 py-2 text-sm font-semibold text-neutral-100 hover:bg-neutral-600 disabled:opacity-50`} disabled={pending}>{pending ? 'Saving…' : 'Save Drive settings'}</button>
                        <button type={'button'} css={tw`rounded bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-50`} disabled={pending || hasActiveBackup || !data.queue_ready} onClick={createBackup}>{hasActiveBackup ? 'Backup running…' : pending ? 'Working…' : 'Create Drive backup'}</button>
                    </div>
                </form>
            </Can>

            <DriveHistory backups={data.backups} />
        </>}
    </section>;
};

export default () => <Can action={'backup.read'}><GoogleDriveBackupPanel /></Can>;
