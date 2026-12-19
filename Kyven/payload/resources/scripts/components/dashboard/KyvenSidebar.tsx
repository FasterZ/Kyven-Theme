import { ThemeBrand } from '@/components/theme/PanelTheme';
import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCogs, faCreditCard, faLayerGroup, faLifeRing, faSearch, faSignOutAlt, faUser } from '@fortawesome/free-solid-svg-icons';
import { useStoreState } from 'easy-peasy';
import { ApplicationStore } from '@/state';
import http from '@/api/http';
import SpinnerOverlay from '@/components/elements/SpinnerOverlay';

export default ({ onOpenSearch }: { onOpenSearch: () => void }) => {
    const rootAdmin = useStoreState((s: ApplicationStore) => s.user.data!.rootAdmin);
    const [loggingOut, setLoggingOut] = useState(false);
    const [unreadTickets, setUnreadTickets] = useState(0);
    const supportPath = rootAdmin ? '/admin/support/tickets' : '/support/tickets';

    useEffect(() => {
        let active = true;
        const endpoint = rootAdmin ? '/admin/support/tickets/unread-count' : '/support/tickets/unread-count';
        http.get<{ count: number }>(endpoint)
            .then(({ data }) => {
                if (active) setUnreadTickets(Math.max(0, Number(data.count) || 0));
            })
            .catch(() => undefined);

        return () => {
            active = false;
        };
    }, [rootAdmin]);

    const logout = () => {
        setLoggingOut(true);
        http.post('/auth/logout').finally(() => window.location.assign('/'));
    };

    return (
        <aside className={'bh-sidebar'}>
            <SpinnerOverlay visible={loggingOut} />
            <NavLink to={'/'} className={'bh-brand'} title={'Kyven'}><ThemeBrand /></NavLink>
            <nav className={'bh-nav'} aria-label={'Workspace navigation'}>
                <NavLink to={'/'} exact className={'bh-nav-link'} activeClassName={'bh-nav-active'} title={'Dashboard'}><FontAwesomeIcon icon={faLayerGroup} /><span>Dashboard</span></NavLink>
                <a href={'/billing'} className={'bh-nav-link'} title={'Billing'}><FontAwesomeIcon icon={faCreditCard} /><span>Billing</span></a>
                <a href={supportPath} className={'bh-nav-link'} title={unreadTickets > 0 ? `Support, ${unreadTickets} unread updates` : 'Support'}>
                    <FontAwesomeIcon icon={faLifeRing} /><span>Support</span>
                    {unreadTickets > 0 && <span className={'bh-nav-badge'} aria-label={`${unreadTickets} unread ticket updates`}>{unreadTickets > 99 ? '99+' : unreadTickets}</span>}
                </a>
                <NavLink to={'/account'} className={'bh-nav-link'} activeClassName={'bh-nav-active'} title={'Account'}><FontAwesomeIcon icon={faUser} /><span>Account</span></NavLink>
                {rootAdmin && <a href={'/admin'} className={'bh-nav-link'} title={'Administration'}><FontAwesomeIcon icon={faCogs} /><span>Admin</span></a>}
                <button className={'bh-nav-link'} onClick={onOpenSearch} title={'Search servers'}><FontAwesomeIcon icon={faSearch} /><span>Search</span></button>
            </nav>
            <button className={'bh-back-dashboard'} onClick={logout} title={'Sign out'}><FontAwesomeIcon icon={faSignOutAlt} /><span>Sign out</span></button>
        </aside>
    );
};
