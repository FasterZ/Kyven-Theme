import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPuzzlePiece, faSearch, faDownload, faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import http, { httpErrorToHuman } from '@/api/http';
import Can from '@/components/elements/Can';
import { Dialog } from '@/components/elements/dialog';
import { minecraftFeatures, runtimeProfile } from '@/components/runtime/profile';
import { useServer, apiBase, useData, FeatureGate, PageHeading, LoadError, Empty } from './shared';

type Provider = 'modrinth' | 'hangar';
interface Project { id: string; slug: string; title: string; description: string; author: string; downloads: number; icon: string | null; }
interface Dependency { project_id?: string | null; version_id?: string | null; name?: string; provider?: Provider; }
interface Version { id: string; name: string; number: string; published: string; game_versions: string[]; loaders: string[]; dependencies: Dependency[]; }

export const PluginsPanel = ({ mods = false }: { mods?: boolean }) => {
    const server = useServer();
    const base = apiBase(server.id);
    const features = minecraftFeatures(server);
    const loader = mods ? features.modLoader : features.loader;
    const [provider, setProvider] = useState<Provider>('modrinth');
    const [game, setGame] = useState(runtimeProfile(server).version || '');
    const [draft, setDraft] = useState('');
    const [query, setQuery] = useState('');
    const [offset, setOffset] = useState(0);
    const [project, setProject] = useState<Project | null>(null);
    const [version, setVersion] = useState('');
    const [confirm, setConfirm] = useState(false);
    const [pending, setPending] = useState(false);
    const [failure, setFailure] = useState('');
    const [message, setMessage] = useState('');
    const catalog = mods ? 'mods' : 'plugins';
    const { data: games, error: gameError } = useData<{ versions: string[] }>(base + '/game-versions');
    const providerQuery = mods ? '' : `&provider=${provider}`;
    const { data, error } = useData<{ total: number; provider?: Provider; items: Project[] }>(
        game ? `${base}/${catalog}?game_version=${encodeURIComponent(game)}&query=${encodeURIComponent(query)}&offset=${offset}${providerQuery}` : null,
    );
    const { data: versions, error: versionError } = useData<{ versions: Version[] }>(
        project && game ? `${base}/${catalog}/${project.id}/versions?game_version=${encodeURIComponent(game)}${mods ? '' : `&provider=${provider}`}` : null,
    );

    useEffect(() => { setOffset(0); setProject(null); setVersion(''); setMessage(''); }, [game, query, provider]);
    useEffect(() => { if (project) document.getElementById('mc-version-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, [project]);
    useEffect(() => { if (!mods && loader !== 'paper' && provider === 'hangar') setProvider('modrinth'); }, [loader, mods, provider]);
    const selected = versions?.versions.find((item) => item.id === version);
    const installButton = <button className={'bh-button bh-primary'} disabled={!selected || pending} onClick={() => setConfirm(true)}><FontAwesomeIcon icon={faDownload} />{pending ? 'Installing…' : 'Install add-on'}</button>;

    const install = () => {
        if (!project || !selected || pending) return;
        setConfirm(false); setPending(true); setFailure(''); setMessage('');
        const body: Record<string, string> = { project: project.id, version: selected.id, game_version: game };
        if (!mods) body.provider = provider;
        http.post(`${base}/${catalog}/install`, body, { timeout: 180000 })
            .then(({ data: result }) => setMessage(`Installed ${result.path}. Restart your server to load this add-on.${result.dependencies?.length ? ' Install its required dependencies before restarting.' : ''}`))
            .catch((e) => setFailure(httpErrorToHuman(e)))
            .finally(() => setPending(false));
    };

    const heading = mods ? 'Mods Manager' : 'Plugins Manager';
    const providerLabel = provider === 'hangar' ? 'Hangar' : 'Modrinth';

    return <div className={'mc-page'}>
        <PageHeading title={heading} description={mods ? 'Find compatible mod releases and install them to /mods.' : 'Find compatible Paper plugins from Modrinth or Hangar.'}>
            <span className={'mc-chip'}>{loader === 'paper' ? 'Paper' : loader === 'spigot' ? 'Spigot' : loader} server</span>
        </PageHeading>
        <section className={'bh-panel mc-plugin-toolbar'}>
            {!mods && <label>Catalog<select aria-label={'Plugin catalog'} value={provider} onChange={(event) => setProvider(event.target.value as Provider)} disabled={pending || loader !== 'paper' && provider === 'hangar'}><option value={'modrinth'}>Modrinth</option>{loader === 'paper' && <option value={'hangar'}>Hangar</option>}</select><small>{loader === 'paper' ? 'Hangar results are filtered to stable Paper releases.' : 'Hangar is available for Paper servers; Modrinth remains available here.'}</small></label>}
            <label>Minecraft version<select aria-label={mods ? 'Mod Minecraft version' : 'Plugin Minecraft version'} value={game} onChange={(event) => setGame(event.target.value)} disabled={pending}><option value={''}>Select your server version</option>{games?.versions.map((item) => <option value={item} key={item}>{item}</option>)}</select></label>
            <form onSubmit={(event) => { event.preventDefault(); setQuery(draft); setOffset(0); }}><label className={'mc-search'}><FontAwesomeIcon icon={faSearch} /><input aria-label={'Search add-ons'} placeholder={'Search add-ons, e.g. LuckPerms…'} value={draft} onChange={(event) => setDraft(event.target.value)} disabled={!game || pending} /></label><button className={'bh-button bh-primary'} type={'submit'} disabled={!game || pending}>Search</button></form>
        </section>
        <LoadError error={gameError || error} />{failure && <div className={'bh-error'} role={'alert'}>{failure}</div>}{message && <div className={'mc-success'} role={'status'}>{message}</div>}
        {!game ? <Empty>Choose the Minecraft version currently running on your server to find compatible add-ons.</Empty> : !data && !error ? <Empty>Loading compatible add-ons…</Empty> : data && <>
            <div className={'mc-result-meta'}><span>{data.total.toLocaleString()} matching projects</span><span>Stable releases · {providerLabel} · {loader} compatibility</span></div>
            <div className={'mc-plugin-grid'}>{data.items.map((item) => <article className={`bh-panel mc-plugin-card ${project?.id === item.id ? 'selected' : ''}`} key={item.id}>
                <div className={'mc-plugin-card-title'}><span className={'mc-plugin-icon'}>{item.icon ? <img src={item.icon} alt={''} loading={'lazy'} onError={(event) => { event.currentTarget.style.display = 'none'; }} /> : <FontAwesomeIcon icon={faPuzzlePiece} />}</span><div><h2>{item.title}</h2><small>by {item.author}</small></div></div>
                <p>{item.description}</p>
                <div className={'mc-plugin-card-footer'}><span><FontAwesomeIcon icon={faDownload} />{item.downloads.toLocaleString()}</span><button className={'bh-button'} disabled={pending} onClick={() => { setProject(item); setVersion(''); setFailure(''); }}>Choose version</button></div>
            </article>)}</div>
            {!data.items.length && <Empty>No compatible projects found. Try another search or page.</Empty>}
            <div className={'mc-pagination'}><button className={'bh-button'} disabled={offset === 0 || pending} onClick={() => setOffset(Math.max(0, offset - 12))}><FontAwesomeIcon icon={faChevronLeft} />Previous</button><span>{Math.floor(offset / 12) + 1}</span><button className={'bh-button'} disabled={offset + 12 >= data.total || pending} onClick={() => setOffset(offset + 12)}>Next<FontAwesomeIcon icon={faChevronRight} /></button></div>
        </>}
        {project && <section id={'mc-version-panel'} className={'bh-panel mc-plugin-version-panel'}>
            <div><h2>Install {project.title}</h2><p>Minecraft {game} · {loader} · {mods ? 'Modrinth' : providerLabel} stable releases</p></div>
            <LoadError error={versionError} />
            {!versions && !versionError ? <Empty>Loading release versions…</Empty> : !versions?.versions.length ? <Empty>No stable compatible JAR releases were found.</Empty> : <>
                <div className={'mc-download-controls'}><label>Add-on release<select aria-label={'Add-on release'} value={version} onChange={(event) => setVersion(event.target.value)} disabled={pending}><option value={''}>Select a release</option>{versions.versions.map((item) => <option value={item.id} key={item.id}>{item.name} — {item.published ? new Date(item.published).toLocaleDateString() : 'Release'}</option>)}</select></label><Can action={'file.create'}><Can action={'file.read'}>{mods ? <Can action={'file.update'}>{installButton}</Can> : installButton}</Can></Can></div>
                {selected && selected.dependencies.length > 0 && <div className={'mc-notice'}>Required dependencies must also be installed: {selected.dependencies.map((dependency, index) => dependency.provider === 'hangar' ? <span key={index}>{dependency.name || `Hangar project ${dependency.project_id}`}</span> : dependency.project_id ? <a href={`https://modrinth.com/project/${encodeURIComponent(dependency.project_id)}`} target={'_blank'} rel={'noreferrer'} key={index}>{dependency.project_id}</a> : <span key={index}>{dependency.version_id || dependency.name || 'See project documentation'}</span>)}</div>}
                <p className={'mc-notice'}>Existing JAR files are preserved. When updating an add-on, remove its older JAR before restarting so only one version is loaded.</p>
            </>}
        </section>}
        <Dialog.Confirm open={confirm} onClose={() => setConfirm(false)} title={`Install ${project?.title || (mods ? 'mod' : 'plugin')}?`} confirm={'Install add-on'} onConfirmed={install}>Install {selected?.name} for Minecraft {game} into {mods ? '/mods' : '/plugins'}. A server restart is needed to load it.{selected?.dependencies.length ? ' This release also requires dependencies listed on the page.' : ''}</Dialog.Confirm>
    </div>;
};
export default () => <FeatureGate plugins><PluginsPanel /></FeatureGate>;
